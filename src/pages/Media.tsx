import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Layout from "@/components/Layout";
import { Loader2, X } from "lucide-react";

/* ================= CONFIG ================= */

const SUPABASE_URL =
  "https://xoampivltwofgecadktc.supabase.co/rest/v1/media_events?select=*&order=created_at.desc";

const API_KEY = 
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhvYW1waXZsdHdvZmdlY2Fka3RjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzAxOTg4OTksImV4cCI6MjA4NTc3NDg5OX0.Vo2-tIrsOegAC6aYpmSwa1U6cRQUHbFxszxX2pQuKG4";
;

/* ================= TYPES ================= */

interface MediaEvent {
  id: string;
  title: string;
  description: string;
  image_url?: string;
  video_url?: string;
  created_at: string;
}

/* ================= PAGE ================= */

export default function MediaEvents() {
  const [events, setEvents] = useState<MediaEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<MediaEvent | null>(null);
  const [tab, setTab] = useState<"images" | "videos">("images");

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await fetch(SUPABASE_URL, {
          headers: {
            apikey: API_KEY,
            Authorization: `Bearer ${API_KEY}`,
          },
        });

        const data = await res.json();

        if (Array.isArray(data)) {
          setEvents(data);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  const imageEvents = events.filter((e) => e.image_url && !e.video_url);
  const videoEvents = events.filter((e) => e.video_url);

  return (
    <Layout>
      {/* HERO */}
      <section className="pt-28 pb-16 text-center px-4">
        <h1 className="text-5xl font-bold">
          Media & <span className="text-gradient-gold">Gallery</span>
        </h1>

        <p className="text-muted-foreground mt-4 max-w-xl mx-auto text-lg">
          Highlights from Playoga workshops, retreats and community events.
        </p>
      </section>

      {/* GALLERY */}
      <section className="pb-24 container mx-auto px-4">

        {/* TABS */}
        <div className="flex justify-center mb-10">
          <div className="bg-muted p-1 rounded-full flex gap-2">
            <button
              onClick={() => setTab("images")}
              className={`px-5 py-2 rounded-full text-sm font-medium transition ${
                tab === "images"
                  ? "bg-white text-black shadow"
                  : "text-muted-foreground"
              }`}
            >
              Images
            </button>

            <button
              onClick={() => setTab("videos")}
              className={`px-5 py-2 rounded-full text-sm font-medium transition ${
                tab === "videos"
                  ? "bg-white text-black shadow"
                  : "text-muted-foreground"
              }`}
            >
              Videos
            </button>
          </div>
        </div>

        {/* LOADING */}
        {loading ? (
          <div className="flex justify-center py-24">
            <Loader2 className="animate-spin w-8 h-8" />
          </div>
        ) : events.length === 0 ? (
          <div className="text-center text-muted-foreground py-24">
            No media available.
          </div>
        ) : (
          <>
            {/* IMAGES TAB */}
            {tab === "images" && (
              <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-6 space-y-6">
  {imageEvents.map((event) => (
    <motion.div
      key={event.id}
      whileHover={{ scale: 1.02 }}
      className="break-inside-avoid cursor-pointer group relative overflow-hidden rounded-3xl"
      onClick={() => setSelected(event)}
    >
      <img
        src={event.image_url}
        className="break-inside-avoid cursor-pointer group relative overflow-hidden rounded-3xl shadow-md hover:shadow-xl transition-all"
        // className="w-full h-auto object-cover rounded-3xl transition duration-700 group-hover:scale-110"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition flex items-end">
        <div className="p-5 text-white">
          <h3 className="font-semibold text-lg">{event.title}</h3>
        </div>
      </div>
    </motion.div>
  ))}
</div>
            )}

            {/* VIDEOS TAB */}
            {tab === "videos" && (
             <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-6 space-y-6">
  {(tab === "images" ? imageEvents : videoEvents).map((event) => (
   <motion.div
    key={event.id}
    whileHover={{ scale: 1.03 }}
    className="break-inside-avoid cursor-pointer group relative overflow-hidden rounded-3xl shadow-md hover:shadow-xl transition-all"
    onClick={() => setSelected(event)}
  >

    {/* VIDEO */}
    <video
      src={event.video_url}
      className="w-full h-auto rounded-3xl object-cover transition-transform duration-500 group-hover:scale-105"
      muted
      loop
      playsInline
    />

    {/* DARK OVERLAY */}
    <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition" />

    {/* PLAY BUTTON */}
    <div className="absolute inset-0 flex items-center justify-center opacity-80 group-hover:scale-110 transition">
      <div className="bg-white/90 text-black rounded-full p-3 shadow-lg">
        ▶
      </div>
    </div>

    {/* TEXT OVERLAY */}
    <div className="absolute bottom-0 w-full p-4 bg-gradient-to-t from-black/80 to-transparent">
      <h3 className="text-white font-semibold text-sm">
        {event.title}
      </h3>
    </div>

  </motion.div>
  ))}
</div>
            )}
          </>
        )}
      </section>

      {/* MODAL */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-6"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="relative max-w-5xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="absolute -top-12 right-0 text-white hover:scale-110 transition"
                onClick={() => setSelected(null)}
              >
                <X size={30} />
              </button>

              {/* MEDIA */}
              {selected.video_url ? (
                <video
                  src={selected.video_url}
                  controls
                  autoPlay
                  className="w-full rounded-2xl shadow-2xl"
                />
              ) : (
                <img
                  src={selected.image_url}
                  className="w-full rounded-2xl shadow-2xl"
                />
              )}

              <div className="text-white mt-5">
                <h3 className="text-2xl font-semibold">
                  {selected.title}
                </h3>

                {selected.description && (
                  <p className="text-white/80 mt-2 max-w-2xl">
                    {selected.description}
                  </p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Layout>
  );
}