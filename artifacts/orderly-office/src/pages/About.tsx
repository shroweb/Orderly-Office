import { Link } from "wouter";
import { motion } from "framer-motion";
import { Check, ArrowRight, Phone } from "lucide-react";
import { content, images } from "@/data/content";

export default function About() {
  return (
    <div className="min-h-screen bg-background">

      {/* Full-width split header */}
      <section className="bg-[#085041] overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2 min-h-[520px]">
          {/* Photo — bleeds to edge */}
          <motion.div
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            className="relative min-h-[360px] md:min-h-full"
          >
            <img
              src={images.amandaSeated}
              alt="Amanda Manson, professional home organiser in Manchester"
              className="absolute inset-0 w-full h-full object-cover object-[center_15%]"
            />
          </motion.div>

          {/* Text panel */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center px-10 md:px-14 py-16 md:py-20"
          >
            <div className="max-w-md">
              <p className="text-xs font-medium tracking-widest uppercase text-[#9FE1CB] mb-5">About Amanda</p>
              <h1 className="text-3xl md:text-5xl font-medium text-white leading-tight mb-6">
                Professional organiser.<br />
                <span className="text-white/50">Manchester & Cheshire.<br />Since 2011.</span>
              </h1>
              <p className="text-white/75 leading-relaxed mb-8">
                I'm not there simply to tidy up. <strong className="text-white">I'm with you all the way</strong> — calm, patient, and completely non-judgemental.
              </p>
              <a
                href={content.discoveryCallUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white text-[#085041] px-7 py-3.5 rounded-full font-medium text-sm hover:bg-white/90 transition-colors group"
              >
                Book a free discovery call <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main content */}
      <section className="container mx-auto px-4 md:px-8 py-20 max-w-5xl">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">

          {/* Bio */}
          <div className="lg:col-span-3 space-y-14">

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-xs font-medium tracking-widest uppercase text-primary mb-3">My approach</p>
              <h2 className="text-2xl font-medium mb-4">Restoring calm to your home</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  I understand that bringing someone into your home to help sort through your belongings is a big step. It requires trust, vulnerability, and readiness for change.
                </p>
                <p>
                  Since starting <strong className="text-foreground">Orderly Office and Home</strong> in 2011, my philosophy has remained the same: practical, hands-on help in a calm, patient, and entirely non-judgemental way. The mess doesn't define you, and there is no space too daunting.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-xs font-medium tracking-widest uppercase text-primary mb-3">How it works</p>
              <h2 className="text-2xl font-medium mb-4">You're always in control</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  I act as a guide and an extra pair of hands. You are always the decision-maker — I will never pressure you to let go of anything you truly value. Instead, I help you ask the right questions so you can make confident choices.
                </p>
                <p>
                  Depending on your preference, we can work closely together throughout the session, or I can work independently on a specific area once we've agreed on a plan.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-xs font-medium tracking-widest uppercase text-primary mb-3">Discretion</p>
              <h2 className="text-2xl font-medium mb-4">Absolute privacy</h2>
              <p className="text-muted-foreground leading-relaxed">
                Your privacy is paramount. I arrive in an unmarked car and wear plain clothing. What happens in your home stays completely confidential — always.
              </p>
            </motion.div>

            {/* Photo pair */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              <img
                src={images.amandaShelves}
                alt="Amanda sorting items on shelves"
                className="rounded-2xl w-full object-cover aspect-square"
              />
              <img
                src={images.problemAreas}
                alt="Cluttered area — before"
                className="rounded-2xl w-full object-cover aspect-square"
              />
            </motion.div>
          </div>

          {/* Credentials sidebar */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="sticky top-28 bg-[#085041] rounded-3xl p-8 text-white"
            >
              <p className="text-xs font-medium tracking-widest uppercase text-[#9FE1CB] mb-5">Credentials & trust</p>
              <ul className="space-y-3.5">
                {content.credentials.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-white/80">
                    <Check className="w-4 h-4 text-[#9FE1CB] shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-8 pt-6 border-t border-white/15 space-y-3">
                <a
                  href={content.discoveryCallUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full bg-white text-[#085041] py-3 rounded-xl text-center text-sm font-medium hover:bg-white/90 transition-colors"
                >
                  Book a free discovery call
                </a>
                <a
                  href={`tel:${content.phone.replace(/\s/g, "")}`}
                  className="flex items-center justify-center gap-2 text-sm text-white/60 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4" /> {content.phone}
                </a>
              </div>
            </motion.div>
          </div>

        </div>
      </section>
    </div>
  );
}
