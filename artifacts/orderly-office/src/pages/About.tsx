import { Link } from "wouter";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { content } from "@/data/content";

export default function About() {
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
            About Amanda
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-muted-foreground"
          >
            Your personal trainer for clutter.
          </motion.p>
        </div>
      </section>

      <div className="container mx-auto px-4 md:px-8 mt-16 max-w-4xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          
          <div className="md:col-span-2 prose prose-lg prose-headings:font-medium prose-a:text-primary prose-a:no-underline hover:prose-a:underline max-w-none text-muted-foreground">
            <h2 className="text-foreground">Restoring calm to your home</h2>
            <p>
              I understand that making the decision to bring someone into your home to help sort through your belongings is a big step. It requires trust, vulnerability, and readiness for change.
            </p>
            <p>
              Since starting <strong>{content.businessName}</strong> in 2011, my philosophy has remained the same: to provide practical, hands-on help in a calm, patient, and entirely non-judgemental way. The mess doesn't define you, and there is no space too daunting.
            </p>
            
            <h2 className="text-foreground mt-10">My Approach</h2>
            <p>
              I act as a guide and an extra pair of hands. You are always the decision-maker. I will never pressure you to let go of anything you truly value. Instead, I help you ask the right questions about your belongings so you can make confident choices.
            </p>
            <p>
              Depending on your preference, we can work closely together throughout the session, or I can work independently on a specific area once we've agreed on a plan.
            </p>

            <h2 className="text-foreground mt-10">Absolute Discretion</h2>
            <p>
              Your privacy is paramount. I arrive in an unmarked car and wear plain clothing. What happens in your home stays completely confidential. 
            </p>
          </div>

          <div>
            <div className="bg-secondary/50 rounded-2xl p-6 border border-border/50 sticky top-32">
              <h3 className="font-serif text-xl font-medium mb-4 text-foreground">Credentials & Trust</h3>
              <ul className="space-y-4">
                {[
                  "APDO Accredited Member (since 2012)",
                  "Adheres to APDO Code of Ethics",
                  "Public Liability Insurance",
                  "Professional Indemnity Insurance",
                  "Enhanced DBS Checked",
                  "ICO Registered (Data Protection)",
                  "Dementia Friend Registered"
                ].map((item, i) => (
                  <li key={i} className="flex items-start text-sm text-muted-foreground">
                    <Check className="w-4 h-4 text-primary shrink-0 mr-3 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
              
              <div className="mt-8 pt-6 border-t border-border">
                <p className="text-sm text-muted-foreground mb-4">
                  Ready to take the first step?
                </p>
                <Link 
                  href="/contact"
                  className="block w-full bg-primary text-primary-foreground px-4 py-3 rounded-xl text-center text-sm font-medium hover:bg-primary/90 transition-colors"
                >
                  Get in Touch
                </Link>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}
