import { motion } from "framer-motion";
import { content } from "@/data/content";

export default function Testimonials() {
  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <section className="bg-secondary/30 pt-16 pb-20 px-4 md:px-8">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-medium mb-6"
          >
            Client Stories
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-muted-foreground max-w-2xl mx-auto"
          >
            Read what others have to say about working with Orderly Office and Home.
          </motion.p>
        </div>
      </section>

      <section className="container mx-auto px-4 md:px-8 mt-16 max-w-4xl">
        <div className="grid gap-8">
          {content.testimonials.map((testimonial, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-card border border-border rounded-3xl p-8 md:p-10"
            >
              <svg className="w-8 h-8 text-primary/20 mb-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
              <p className="text-xl text-foreground font-serif italic mb-6 leading-relaxed">
                "{testimonial.text}"
              </p>
              <div className="font-medium text-muted-foreground flex items-center gap-3">
                <div className="w-8 h-px bg-border"></div>
                {testimonial.author}
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
