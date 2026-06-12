import { motion } from "framer-motion";
import { Link } from "wouter";
import { content } from "@/data/content";
import { Check, ArrowRight, Star, Gift, Phone } from "lucide-react";

const plans = [
  { key: "discovery", data: content.pricing.discovery, highlight: false },
  { key: "session", data: content.pricing.session, highlight: true, badge: "Most popular" },
  { key: "voucher", data: content.pricing.voucher, highlight: false },
];

export default function Pricing() {
  return (
    <div className="min-h-screen bg-background">

      {/* Header */}
      <section className="bg-[#085041] pt-16 pb-36 px-4 md:px-8">
        <div className="container mx-auto max-w-5xl">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-xs font-medium tracking-widest uppercase text-[#9FE1CB] mb-5"
          >
            Pricing
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-medium text-white mb-6 leading-tight"
          >
            Simple, clear pricing
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-white/70 max-w-xl leading-relaxed"
          >
            No hidden extras. Sessions from £140 for 3 hours. Start with a free 30-minute discovery call — no obligation.
          </motion.p>
        </div>
      </section>

      {/* Cards — overlap header */}
      <section className="container mx-auto px-4 md:px-8 -mt-24 max-w-5xl relative z-10 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {plans.map(({ key, data, highlight, badge }, i) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`relative bg-card rounded-3xl border flex flex-col overflow-hidden ${
                highlight
                  ? "border-primary shadow-2xl shadow-primary/15 md:-mt-4 md:mb-4"
                  : "border-border shadow-md"
              }`}
            >
              {badge && (
                <div className="bg-primary px-4 py-2 text-center">
                  <span className="text-xs font-medium text-primary-foreground tracking-wide uppercase">{badge}</span>
                </div>
              )}
              <div className="p-8 flex flex-col flex-grow">
                <div className="mb-6">
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-widest mb-2">{data.duration}</p>
                  <h2 className="text-xl font-medium mb-3">{data.title}</h2>
                  <div className="flex items-baseline gap-1 mb-3">
                    <span className={`text-5xl font-medium ${highlight ? "text-primary" : ""}`}>{data.price}</span>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{data.description}</p>
                </div>

                <ul className="space-y-3 mb-8 flex-grow">
                  {data.includes.map((item, j) => (
                    <li key={j} className="flex items-start gap-3 text-sm text-muted-foreground">
                      <Check className={`w-4 h-4 shrink-0 mt-0.5 ${highlight ? "text-primary" : "text-primary/60"}`} />
                      {item}
                    </li>
                  ))}
                </ul>

                {key === "discovery" && (
                  <a
                    href={content.discoveryCallUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full text-center py-3.5 rounded-xl text-sm font-medium bg-secondary text-foreground hover:bg-secondary/70 transition-colors"
                  >
                    Book free call
                  </a>
                )}
                {key === "session" && (
                  <a
                    href={content.discoveryCallUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full text-center py-3.5 rounded-xl text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
                  >
                    Book a session
                  </a>
                )}
                {key === "voucher" && (
                  <Link
                    href="/contact"
                    className="block w-full text-center py-3.5 rounded-xl text-sm font-medium bg-secondary text-foreground hover:bg-secondary/70 transition-colors"
                  >
                    Enquire about vouchers
                  </Link>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Good to know + coverage */}
      <section className="container mx-auto px-4 md:px-8 pb-16 max-w-5xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-secondary/40 rounded-3xl border border-border p-8"
          >
            <h2 className="text-lg font-medium mb-5">Good to know</h2>
            <ul className="space-y-4">
              {content.pricing.notes.map((note, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary/60 mt-2 shrink-0" />
                  {note}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-5"
          >
            <div className="bg-secondary/40 rounded-3xl border border-border p-8">
              <h2 className="text-lg font-medium mb-3">Coverage area</h2>
              <p className="text-muted-foreground text-sm leading-relaxed">{content.coverageArea}</p>
            </div>

            <div className="bg-secondary/40 rounded-3xl border border-border p-8 flex flex-col items-center text-center">
              <div className="flex gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-sm text-muted-foreground mb-2">5-star Google reviews</p>
              <Link href="/testimonials" className="text-primary text-sm font-medium inline-flex items-center gap-1 hover:gap-2 transition-all">
                Read client stories <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="container mx-auto px-4 md:px-8 pb-24 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-[#E1F5EE] rounded-3xl p-10 md:p-14 flex flex-col md:flex-row md:items-center gap-8"
        >
          <div className="flex-1">
            <h2 className="text-2xl font-medium text-[#085041] mb-2">Still have questions?</h2>
            <p className="text-[#0F6E56] text-sm leading-relaxed">
              Happy to chat through the process, answer questions about booking, or just have a no-pressure conversation about what's possible.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row md:flex-col gap-3 shrink-0">
            <a
              href={content.discoveryCallUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#085041] text-white px-7 py-3.5 rounded-full text-sm font-medium hover:bg-[#0F6E56] transition-colors group whitespace-nowrap"
            >
              Book free call <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 border border-[#0F6E56]/40 text-[#085041] px-7 py-3.5 rounded-full text-sm font-medium hover:bg-[#0F6E56]/10 transition-colors whitespace-nowrap"
            >
              <Phone className="w-4 h-4" /> Get in touch
            </Link>
          </div>
        </motion.div>
      </section>

    </div>
  );
}
