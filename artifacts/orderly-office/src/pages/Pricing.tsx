import { motion } from "framer-motion";
import { Link } from "wouter";
import { content } from "@/data/content";
import { Check } from "lucide-react";

export default function Pricing() {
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
            Pricing & Details
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-muted-foreground max-w-2xl mx-auto"
          >
            Clear, straightforward pricing with no hidden surprises.
          </motion.p>
        </div>
      </section>

      <section className="container mx-auto px-4 md:px-8 mt-16 max-w-4xl">
        <div className="bg-card border border-border rounded-3xl p-8 md:p-12 mb-12 shadow-sm">
          <h2 className="text-2xl font-medium mb-8 text-foreground border-b border-border pb-4">How it works</h2>
          <ul className="space-y-6">
            {content.pricing.map((item, i) => (
              <li key={i} className="flex items-start">
                <div className="bg-secondary rounded-full p-1 mr-4 mt-0.5 shrink-0">
                  <Check className="w-4 h-4 text-primary" />
                </div>
                <span className="text-lg text-muted-foreground leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div className="bg-secondary/30 rounded-3xl p-8 border border-border/50">
            <h3 className="font-serif text-xl font-medium mb-3">Coverage Area</h3>
            <p className="text-muted-foreground leading-relaxed">
              {content.coverageArea}
            </p>
          </div>
          
          <div className="bg-secondary/30 rounded-3xl p-8 border border-border/50">
            <h3 className="font-serif text-xl font-medium mb-3">What happens to waste?</h3>
            <p className="text-muted-foreground leading-relaxed">
              I can take one car-load of items to a local charity shop per session (subject to size and condition). For general waste and recycling, this remains the client's responsibility, though I will help bag and organise it.
            </p>
          </div>
        </div>

        <div className="text-center">
          <p className="text-lg text-foreground mb-6 font-medium">Ready to restore your space?</p>
          <Link 
            href="/contact"
            className="inline-flex bg-primary text-primary-foreground px-8 py-4 rounded-full text-base font-medium hover:bg-primary/90 transition-all"
          >
            Request a Session
          </Link>
        </div>
      </section>
    </div>
  );
}
