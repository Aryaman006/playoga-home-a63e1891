import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Layout from "@/components/Layout";
import CourseCard from "@/components/CourseCard";
import CourseCardSkeleton from "@/components/CourseCardSkeleton";
import { supabaseFetch } from "@/lib/supabase";
import { BookOpen } from "lucide-react";

const CoursesPage = () => {
  const [courses, setCourses] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const [coursesData, catsData] = await Promise.all([
          supabaseFetch(
            "courses?select=*,category:course_categories(name),author:course_authors(name,avatar)&published=eq.true&order=created_at.desc"
          ),
          supabaseFetch("course_categories?select=*&order=name.asc"),
        ]);

        const mappedCourses = coursesData.map((c: any) => ({
          ...c,
          category: c.category?.name,
          author: c.author?.name,
          avatar: c.author?.avatar,
        }));

        setCourses(mappedCourses);
        setCategories(catsData);
      } catch (error) {
        console.error("Error fetching courses:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  const filteredCourses =
    activeCategory === "All"
      ? courses
      : courses.filter((c) => c.category === activeCategory);

  return (
    <Layout>
      {/* HERO */}
      <section className="pt-20 pb-12">
        <div className="container mx-auto px-4 md:px-6 text-center max-w-3xl">
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-serif font-bold mb-4"
          >
            Explore Our <span className="text-primary">Courses</span>
          </motion.h1>

          <p className="text-muted-foreground text-lg">
            Discover expert-curated yoga programs for health, therapy,
            meditation, and wellness.
          </p>
        </div>
      </section>

      {/* CATEGORY FILTER */}
      {categories.length > 0 && (
        <section className="py-6 border-b border-border">
          <div className="container mx-auto px-4 md:px-6 flex flex-wrap justify-center gap-2">
            <button
              onClick={() => setActiveCategory("All")}
              className={`px-4 py-2 rounded-full text-sm ${
                activeCategory === "All"
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground"
              }`}
            >
              All
            </button>

            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.name)}
                className={`px-4 py-2 rounded-full text-sm ${
                  activeCategory === cat.name
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </section>
      )}

      {/* COURSES GRID */}
      <section className="py-16">
        <div className="container mx-auto px-4 md:px-6">
          {loading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {Array.from({ length: 6 }).map((_, i) => (
                <CourseCardSkeleton key={i} />
              ))}
            </div>
          ) : filteredCourses.length === 0 ? (
            <div className="text-center py-20">
              <BookOpen className="w-14 h-14 mx-auto text-muted-foreground/40 mb-4" />
              <h3 className="text-xl font-serif font-semibold mb-2">
                No courses found
              </h3>
              <p className="text-muted-foreground">
                Courses will appear here once they are published.
              </p>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredCourses.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </motion.div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default CoursesPage;