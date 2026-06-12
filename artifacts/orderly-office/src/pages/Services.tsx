import { Link } from "wouter";
import { motion } from "framer-motion";
import { content } from "@/data/content";
import { ArrowRight, Check } from "lucide-react";

export default function Services() {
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
            What I do
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-medium text-white mb-6 leading-tight max-w-2xl"
          >
            Hands-on help, tailored to you
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-white/70 max-w-xl leading-relaxed"
          >
            Whether it's a single chaotic cupboard or a whole house move, I provide practical, judgement-free support — at home or in the office.
          </motion.p>
        </div>
      </section>

      {/* Services list */}
      <section className="container mx-auto px-4 md:px-8 py-16 max-w-5xl">
        <div className="space-y-5">
          {content.services.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="group bg-card border border-border rounded-3xl overflow-hidden hover:border-primary/40 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex flex-col md:flex-row">
                {/* Number accent */}
                <div className="bg-secondary/60 flex items-center justify-center px-6 py-4 md:py-0 md:w-20 shrink-0 border-b md:border-b-0 md:border-r border-border">
                  <span className="text-3xl md:text-4xl font-medium text-primary/25 select-none leading-none">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>

                {/* Content */}
                <div className="flex-1 p-8 md:p-10">
                  <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                    <div className="flex-1">
                      <h2 className="text-xl md:text-2xl font-medium mb-2 group-hover:text-primary transition-colors">
                        {service.title}
                      </h2>
                      <p className="text-muted-foreground leading-relaxed mb-5">
                        {service.shortDescription}
                      </p>
                      {service.benefits && (
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                          {service.benefits.map((b, j) => (
                            <li key={j} className="flex items-start gap-2 text-sm text-muted-foreground">
                              <Check className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                              {b}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                    <div className="shrink-0 lg:pt-1">
                      <Link
                        href={`/services/${service.id}`}
                        className="inline-flex items-center gap-2 border border-border text-foreground px-5 py-2.5 rounded-full text-sm font-medium hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all"
                      >
                        Learn more <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 bg-[#085041] rounded-3xl p-10 md:p-14 text-white text-center"
        >
          <p className="text-xs font-medium tracking-widest uppercase text-[#9FE1CB] mb-4">Get started</p>
          <h2 className="text-2xl md:text-3xl font-medium mb-4">Not sure what you need?</h2>
          <p className="text-white/70 mb-8 max-w-md mx-auto">
            Every client is different. Book a free 30-minute discovery call and we'll figure out the best approach together.
          </p>
          <a
            href={content.discoveryCallUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex bg-white text-[#085041] px-8 py-4 rounded-full text-base font-medium hover:bg-white/90 transition-all gap-2 items-center group"
          >
            Book a free discovery call <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>
      </section>
    </div>
  );
}
