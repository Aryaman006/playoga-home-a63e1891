import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import Layout from "@/components/Layout";
import RelatedCourses from "@/components/RelatedCourses";
import { Skeleton } from "@/components/ui/skeleton";
import { supabaseFetch } from "@/lib/supabase";
import { ArrowLeft, Share2, Clock, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/components/ui/use-toast";

const CourseDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const [course, setCourse] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (!slug) return;

    const fetchCourse = async () => {
      setLoading(true);

      try {
        const data = await supabaseFetch(`courses?slug=eq.${slug}&limit=1`);

        if (!data || data.length === 0) {
          setNotFound(true);
          return;
        }

        setCourse(data[0]);
      } catch {
        setNotFound(true);
      } finally {
        setLoading(false);
      }
    };

    fetchCourse();
  }, [slug]);

  const handleShare = async () => {
    const shareData = {
      title: course.title,
      text: course.description || "Check out this course on Playoga",
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(window.location.href);
        toast({ title: "Link copied to clipboard!" });
      }
    } catch (err) {
      console.error("Share failed:", err);
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="container mx-auto px-4 md:px-6 py-20">
          <Skeleton className="h-[50vh] w-full rounded-xl mb-8" />
          <div className="max-w-3xl mx-auto space-y-4">
            <Skeleton className="h-8 w-2/3" />
            <Skeleton className="h-4 w-1/3" />
            <Skeleton className="h-4 w-full" />
          </div>
        </div>
      </Layout>
    );
  }

  if (notFound || !course) {
    return (
      <Layout>
        <div className="container mx-auto px-4 md:px-6 py-32 text-center">
          <h1 className="text-3xl font-serif font-bold mb-4">
            Course Not Found
          </h1>
          <p className="text-muted-foreground mb-8">
            The course you're looking for doesn't exist.
          </p>
          <Button variant="gold" asChild>
            <Link to="/courses">Browse All Courses</Link>
          </Button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>

      {/* Back Button */}
      <div className="container mx-auto px-4 md:px-6 pt-8">
        <Link
          to="/courses"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Courses
        </Link>
      </div>

      {/* HERO */}
      <section className="py-12">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">

          {course.featured_image && (
            <div className="relative mb-10">
              <img
                src={course.featured_image}
                alt={course.title}
                className="w-full h-[420px] object-cover rounded-2xl shadow-xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent rounded-2xl" />
            </div>
          )}

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-serif font-bold mb-6 leading-tight"
          >
            {course.title}
          </motion.h1>

          {/* Meta Info */}
          <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground mb-6">

            {course.author_name && (
              <span className="font-medium text-foreground">
                By {course.author_name}
              </span>
            )}

            {course.reading_time && (
              <span className="flex items-center gap-1">
                <Clock size={16} />
                {course.reading_time} min read
              </span>
            )}

            {course.views !== null && (
              <span className="flex items-center gap-1">
                <Eye size={16} />
                {course.views} views
              </span>
            )}
          </div>

          {course.description && (
            <p className="text-lg text-muted-foreground max-w-3xl">
              {course.description}
            </p>
          )}
        </div>
      </section>

      {/* CONTENT */}
      <section className="pb-16">
        <div className="container mx-auto px-4 md:px-6">

          <div
            className="max-w-3xl mx-auto prose prose-lg
              prose-headings:font-serif
              prose-headings:text-foreground
              prose-p:text-muted-foreground
              prose-p:leading-relaxed
              prose-img:rounded-xl
              prose-img:shadow-lg"
            dangerouslySetInnerHTML={{
              __html:
                course.content_formatted ||
                course.content ||
                "<p>Content coming soon.</p>",
            }}
          />

          {/* Tags */}
          {course.tags && course.tags.length > 0 && (
            <div className="max-w-3xl mx-auto mt-12 pt-8 border-t border-border">

              <h3 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground mb-4">
                Tags
              </h3>

              <div className="flex flex-wrap gap-2">
                {course.tags.map((tag: string) => (
                  <Badge key={tag} variant="secondary" className="px-3 py-1">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {/* Share Button */}
          <div className="max-w-3xl mx-auto mt-12 pt-8 border-t border-border">
            <button
              onClick={handleShare}
              className="flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground hover:opacity-90 transition"
            >
              <Share2 size={18} />
              Share this course
            </button>
          </div>

        </div>
      </section>

      {/* Related Courses */}
      <RelatedCourses
        currentSlug={course.slug}
        categoryId={course.category_id}
      />

    </Layout>
  );
};

export default CourseDetail;