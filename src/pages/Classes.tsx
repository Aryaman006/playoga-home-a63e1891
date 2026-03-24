import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import {
  Clock,
  ArrowRight,
  Circle,
  Loader2,
} from "lucide-react";
import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";

/* CONFIG */

const SUPABASE_URL = "https://xoampivltwofgecadktc.supabase.co";
const SUPABASE_ANON_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhvYW1waXZsdHdvZmdlY2Fka3RjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzAxOTg4OTksImV4cCI6MjA4NTc3NDg5OX0.Vo2-tIrsOegAC6aYpmSwa1U6cRQUHbFxszxX2pQuKG4";

/* ANIMATIONS */

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

/* TYPES */

interface LiveSession {
  id: string;
  title: string;
  description: string;
  scheduled_at: string;
  duration_minutes: number;
  thumbnail_url: string | null;
  instructor_name: string;
  stream_url: string;
  is_completed: boolean;
}

/* HELPERS */

const formatDate = (dateStr: string) =>
  new Date(dateStr).toLocaleDateString("en-IN", {
    month: "short",
    day: "numeric",
  });

const formatTime = (dateStr: string) =>
  new Date(dateStr).toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
  });

const getSessionStatus = (
  start: string,
  duration: number,
  completed: boolean
) => {
  if (completed) return "completed";

  const startTime = new Date(start).getTime();
  const endTime = startTime + duration * 60000;
  const now = Date.now();

  if (now >= startTime && now <= endTime) return "live";
  if (now < startTime) return "upcoming";

  return "completed";
};

/* SESSION CARD */

const SessionCard = ({ cls }: { cls: LiveSession }) => {
  const status = getSessionStatus(
    cls.scheduled_at,
    cls.duration_minutes,
    cls.is_completed
  );

  return (
    <motion.div
      variants={fadeInUp}
      className="group bg-card border rounded-2xl overflow-hidden hover:-translate-y-1 hover:shadow-xl transition-all"
    >
      {/* IMAGE */}

      <div className="relative aspect-video overflow-hidden">

        <img
          src={
            cls.thumbnail_url ||
            "https://images.unsplash.com/photo-1554344058-2d5a5a8c0f65"
          }
          className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

        {status === "live" && (
          <div className="absolute top-4 left-4 bg-red-600 px-3 py-1 rounded-full text-xs text-white flex items-center gap-2">
            <Circle size={8} fill="currentColor" />
            LIVE
          </div>
        )}
      </div>

      {/* CONTENT */}

      <div className="p-5">

        <h3 className="font-semibold text-lg mb-1 line-clamp-1">
          {cls.title}
        </h3>

        <p className="text-sm text-muted-foreground mb-3">
          {cls.instructor_name}
        </p>

        <div className="flex items-center justify-between text-xs text-muted-foreground">

          <span className="flex items-center gap-1">
            <Clock size={14} />
            {cls.duration_minutes} min
          </span>

          <span>
            {formatDate(cls.scheduled_at)} • {formatTime(cls.scheduled_at)}
          </span>

        </div>

        <div className="mt-4">

          {status === "live" && (
            <Button
              className="bg-red-600 hover:bg-red-700 w-full"
              asChild
            >
              <a href={cls.stream_url} target="_blank">
                Join Live
              </a>
            </Button>
          )}

          {status === "upcoming" && (
            <Button variant="outline" className="w-full">
              Upcoming
            </Button>
          )}

          {status === "completed" && (
            <Button disabled className="w-full">
              Completed
            </Button>
          )}

        </div>

      </div>
    </motion.div>
  );
};

/* MAIN COMPONENT */

export default function Classes() {
  const [classes, setClasses] = useState<LiveSession[]>([]);
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const fetchSessions = async () => {
      const timer = setInterval(
        () => setProgress((p) => Math.min(p + 10, 90)),
        200
      );

      try {
        const res = await fetch(
          `${SUPABASE_URL}/rest/v1/live_sessions?select=*`,
          {
            headers: {
              apikey: SUPABASE_ANON_KEY,
              Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
            },
          }
        );

        const data = await res.json();
        setClasses(data);
      } catch (err) {
        console.error(err);
      } finally {
        clearInterval(timer);
        setProgress(100);
        setTimeout(() => setLoading(false), 300);
      }
    };

    fetchSessions();
  }, []);

  const live = classes.filter(
    (c) =>
      getSessionStatus(c.scheduled_at, c.duration_minutes, c.is_completed) ===
      "live"
  );

  const upcoming = classes.filter(
    (c) =>
      getSessionStatus(c.scheduled_at, c.duration_minutes, c.is_completed) ===
      "upcoming"
  );

  const completed = classes.filter(
    (c) =>
      getSessionStatus(c.scheduled_at, c.duration_minutes, c.is_completed) ===
      "completed"
  );

  return (
    <Layout>

      {/* HERO */}

      <section className="pt-24 pb-16 text-center px-4">
        <h1 className="text-4xl md:text-5xl font-bold">
          Yoga <span className="text-gradient-gold">Live Classes</span>
        </h1>

        <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
          Join expert-led live yoga sessions and practice from anywhere.
        </p>
      </section>

      {/* FEATURED LIVE */}

      {live.length > 0 && (
        <section className="container mx-auto px-4 mb-16">
          <div className="relative rounded-3xl overflow-hidden">

            <img
              src={
                live[0].thumbnail_url ||
                "https://images.unsplash.com/photo-1554344058-2d5a5a8c0f65"
              }
              className="w-full h-[420px] object-cover"
            />

            <div className="absolute inset-0 bg-black/50 flex items-center">

              <div className="max-w-2xl p-10 text-white">

                <div className="flex items-center gap-2 mb-4 text-red-500 font-semibold">
                  <Circle size={10} fill="currentColor" />
                  LIVE SESSION
                </div>

                <h2 className="text-4xl font-bold mb-4">
                  {live[0].title}
                </h2>

                <p className="text-white/80 mb-6">
                  {live[0].description}
                </p>

                <Button size="lg" className="bg-red-600 hover:bg-red-700" asChild>
                  <a href={live[0].stream_url} target="_blank">
                    Join Live Class
                  </a>
                </Button>

              </div>
            </div>
          </div>
        </section>
      )}

      {/* CONTENT */}

     <section className="pb-24 container mx-auto px-4">

  {loading ? (
    <div className="text-center py-20">
      <Loader2 className="animate-spin mx-auto mb-4" />
      <Progress value={progress} className="max-w-md mx-auto" />
    </div>
  ) : (

    <Tabs defaultValue="live" className="max-w-7xl mx-auto">

      {/* TAB HEADER */}

      <TabsList className="grid grid-cols-3 w-full max-w-lg mx-auto mb-12">

        <TabsTrigger value="live" className="flex items-center gap-2">
          🔴 Live
        </TabsTrigger>

        <TabsTrigger value="upcoming">
          Upcoming
        </TabsTrigger>

        <TabsTrigger value="completed">
          Completed
        </TabsTrigger>

      </TabsList>


      {/* LIVE TAB */}

      <TabsContent value="live">

        {live.length === 0 ? (

          <div className="text-center py-20 text-muted-foreground">
            No live classes right now.
          </div>

        ) : (

          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
          >

            {live.map((cls) => (
              <SessionCard key={cls.id} cls={cls} />
            ))}

          </motion.div>

        )}

      </TabsContent>


      {/* UPCOMING TAB */}

      <TabsContent value="upcoming">

        {upcoming.length === 0 ? (

          <div className="text-center py-20 text-muted-foreground">
            No upcoming classes scheduled.
          </div>

        ) : (

          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
          >

            {upcoming.map((cls) => (
              <SessionCard key={cls.id} cls={cls} />
            ))}

          </motion.div>

        )}

      </TabsContent>


      {/* COMPLETED TAB */}

      <TabsContent value="completed">

        {completed.length === 0 ? (

          <div className="text-center py-20 text-muted-foreground">
            No past sessions yet.
          </div>

        ) : (

          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 opacity-80"
          >

            {completed.map((cls) => (
              <SessionCard key={cls.id} cls={cls} />
            ))}

          </motion.div>

        )}

      </TabsContent>

    </Tabs>

  )}

</section>

      {/* CTA */}

      <section className="py-24 text-center px-4">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">
          Never Miss a{" "}
          <span className="text-gradient-gold">Session</span>
        </h2>

        <p className="text-muted-foreground mb-8">
          Unlock unlimited classes with Playoga Premium.
        </p>

        <Button size="lg" variant="hero" asChild>
          <a href="https://app.playoga.co.in" target="_blank">
            Get All-Access — ₹999/year
            <ArrowRight className="ml-2" size={18} />
          </a>
        </Button>
      </section>

    </Layout>
  );
}