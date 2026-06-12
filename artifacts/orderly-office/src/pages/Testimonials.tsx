import { motion } from "framer-motion";
import { Link } from "wouter";
import { content } from "@/data/content";
import { Star, ArrowRight } from "lucide-react";

function TestimonialCard({ t, i }: { t: typeof content.testimonials[0]; i: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: i * 0.06 }}
      className="bg-card border border-border rounded-3xl p-8 break-inside-avoid"
    >
      <div className="flex gap-0.5 mb-4">
        {[...Array(5)].map((_, j) => (
          <Star key={j} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
        ))}
      </div>
      <p className="text-foreground font-serif italic leading-relaxed mb-6 text-lg">
        "{t.text}"
      </p>
      <div className="flex items-center gap-3">
        <div className="w-8 h-0.5 bg-primary/30 shrink-0" />
        <div>
          <p className="font-medium text-sm">{t.author}</p>
          <p className="text-xs text-muted-foreground">{t.role}</p>
        </div>
      </div>
    </motion.div>
  );
}

export default function Testimonials() {
  const homeTestimonials = content.testimonials.filter((t) => t.category === "home");
  const officeTestimonials = content.testimonials.filter((t) => t.category === "office");

  return (
    <div className="min-h-screen bg-background">

      {/* Header */}
      <section className="bg-[#085041] pt-16 pb-24 px-4 md:px-8">
        <div className="container mx-auto max-w-5xl">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-xs font-medium tracking-widest uppercase text-[#9FE1CB] mb-5"
          >
            Client stories
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-medium text-white mb-6 leading-tight max-w-2xl"
          >
            Real results, real people
          </motion.h1>
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-lg text-white/70 max-w-xl leading-relaxed"
            >
              From overflowing lofts to chaotic offices — here's what clients across Manchester and Cheshire have to say.
            </motion.p>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-5 py-2.5 shrink-0"
            >
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <span className="text-white/80 text-sm whitespace-nowrap">5-star Google</span>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 md:px-8 py-16 max-w-5xl space-y-16">

        {/* At home */}
        <div>
          <div className="flex items-center gap-4 mb-8">
            <span className="w-10 h-0.5 bg-primary" />
            <h2 className="text-2xl font-medium">At home</h2>
            <span className="text-xs font-medium text-muted-foreground bg-secondary px-3 py-1 rounded-full">
              {homeTestimonials.length} reviews
            </span>
          </div>
          <div className="columns-1 md:columns-2 lg:columns-3 gap-5 space-y-5">
            {homeTestimonials.map((t, i) => (
              <TestimonialCard key={i} t={t} i={i} />
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border" />

        {/* In the office */}
        <div>
          <div className="flex items-center gap-4 mb-8">
            <span className="w-10 h-0.5 bg-primary" />
            <h2 className="text-2xl font-medium">In the office</h2>
            <span className="text-xs font-medium text-muted-foreground bg-secondary px-3 py-1 rounded-full">
              {officeTestimonials.length} reviews
            </span>
          </div>
          <div className="columns-1 md:columns-2 lg:columns-3 gap-5 space-y-5">
            {officeTestimonials.map((t, i) => (
              <TestimonialCard key={i} t={t} i={i} />
            ))}
          </div>
        </div>

      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 md:px-8 pb-24 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-[#085041] rounded-3xl p-10 md:p-14 text-white text-center"
        >
          <p className="text-xs font-medium tracking-widest uppercase text-[#9FE1CB] mb-4">Get started</p>
          <h2 className="text-2xl md:text-3xl font-medium mb-4">Ready to write your own story?</h2>
          <p className="text-white/70 mb-8 max-w-sm mx-auto">
            Start with a free, no-obligation 30-minute discovery call. No pressure — just a conversation.
          </p>
          <a
            href={content.discoveryCallUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white text-[#085041] px-8 py-4 rounded-full font-medium hover:bg-white/90 transition-colors group"
          >
            Book a free discovery call <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>
      </section>

    </div>
  );
}
