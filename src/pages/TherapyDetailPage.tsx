import { useParams, Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Layout from "@/components/Layout";
import { therapyData } from "@/lib/therapyData";
import {
  ArrowLeft,
  Share2,
  Facebook,
  Twitter,
  Linkedin,
  Sparkles
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect } from "react";

const TherapyDetailPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const program = slug ? therapyData[slug] : null;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!program) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-32 text-center">
          <h1 className="text-3xl font-serif font-bold mb-4">Program Not Found</h1>
          <Button variant="gold" onClick={() => navigate("/")}>
            Back to Home
          </Button>
        </div>
      </Layout>
    );
  }

  const shareUrl = typeof window !== "undefined" ? window.location.href : "";

  return (
    <Layout>
      <title>{program.title} | Playoga Therapy</title>

      {/* HERO */}
<section className="relative h-[70vh] min-h-[520px] flex items-center justify-center overflow-hidden">

  {/* background image */}
  <img
    src={program.heroImage}
    alt={program.title}
    className="absolute inset-0 w-full h-full object-cover object-[center_25%]"
  />

  {/* dark overlay */}
  <div className="absolute inset-0 bg-black/60" />

  {/* soft gradient */}
  <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-background" />

  <div className="container mx-auto px-4 relative z-10">

    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      className="max-w-3xl mx-auto text-center"
    >

      <Link
        to="/"
        className="inline-flex items-center gap-2 text-gold-light/90 hover:text-gold-light transition mb-6"
      >
        <ArrowLeft size={16} />
        Back to Programs
      </Link>

      {/* GLASS CARD */}
      <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl px-8 py-10 shadow-xl">

        <p className="text-gold-light uppercase tracking-[0.3em] text-xs mb-4">
          {program.age}
        </p>

        <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white leading-tight mb-6">
          {program.title}
        </h1>

        <p className="text-white/80 text-lg leading-relaxed">
          {program.description}
        </p>

      </div>

    </motion.div>

  </div>
</section>

      {/* FLOATING CARD INTRO */}
      <section className="relative -mt-24 z-20">
        <div className="container mx-auto px-4">

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto bg-card backdrop-blur rounded-3xl shadow-2xl p-10 border border-border"
          >

            <div
              className="
                prose prose-lg max-w-none
                prose-headings:font-serif
                prose-headings:text-foreground
                prose-p:text-muted-foreground
                prose-p:leading-relaxed
                prose-img:rounded-xl
              "
              dangerouslySetInnerHTML={{ __html: program.content }}
            />

          </motion.div>

        </div>
      </section>

      {/* SHARE SECTION */}
      <section className="py-20">
        <div className="container mx-auto px-4">

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="max-w-xl mx-auto text-center"
          >

            <h3 className="text-2xl font-serif font-bold mb-3">
              Share this program
            </h3>

            <p className="text-muted-foreground mb-8">
              Help others discover the healing power of yoga therapy.
            </p>

            <div className="flex justify-center gap-4">

              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition"
              >
                <Facebook size={20} />
              </a>

              <a
                href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(program.title)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition"
              >
                <Twitter size={20} />
              </a>

              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition"
              >
                <Linkedin size={20} />
              </a>

              <button
                onClick={() => navigator.clipboard.writeText(shareUrl)}
                className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition"
              >
                <Share2 size={20} />
              </button>

            </div>

          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-28">
        <div className="container mx-auto px-4">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="
            max-w-4xl mx-auto
            rounded-3xl
            bg-gradient-to-br from-primary/10 via-primary/5 to-sage/20
            border border-primary/10
            p-12 text-center
            shadow-xl
            "
          >

            <Sparkles className="w-12 h-12 text-primary mx-auto mb-6" />

            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">
              Begin Your Healing Journey
            </h2>

            <p className="text-muted-foreground max-w-lg mx-auto mb-8">
              Join thousands of people transforming their health through
              evidence-based yoga therapy programs.
            </p>

            <Button variant="hero" size="xl" asChild>
              <a
                href="https://app.playoga.co.in"
                target="_blank"
                rel="noopener noreferrer"
              >
                Start Your Practice
              </a>
            </Button>

          </motion.div>

        </div>
      </section>

    </Layout>
  );
};

export default TherapyDetailPage;