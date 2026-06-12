import { Link } from "wouter";
import { motion } from "framer-motion";
import { content } from "@/data/content";
import { CheckCircle2, ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center bg-secondary/30 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center opacity-10 mix-blend-multiply"></div>
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-3xl"
          >
            <h1 className="text-5xl md:text-7xl font-medium tracking-tight mb-6 text-foreground leading-tight">
              Reclaim Your Space,<br />
              <span className="text-primary italic font-light">Restore Your Calm.</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-xl leading-relaxed">
              Professional home and office organising in South Manchester. 
              A personal trainer for clutter, helping you create spaces that breathe.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                href="/contact"
                className="bg-primary text-primary-foreground px-8 py-4 rounded-full text-base font-medium hover:bg-primary/90 transition-all text-center flex items-center justify-center gap-2 group"
              >
                Book a Session
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link 
                href="/services"
                className="bg-transparent border border-border text-foreground px-8 py-4 rounded-full text-base font-medium hover:bg-secondary transition-all text-center"
              >
                See What I Do
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-24 md:py-32 bg-background">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-medium mb-8"
            >
              Hi, I'm Amanda.
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-12"
            >
              Since 2011, I've been working alongside people just like you who feel overwhelmed by their stuff. 
              My approach is calm, patient, and completely non-judgemental. I never force you to let go of anything truly valued—I'm just here to help you find the space you've been looking for.
            </motion.p>
            <Link 
              href="/about"
              className="inline-flex items-center text-primary font-medium hover:text-primary/80 transition-colors"
            >
              Read more about my approach <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Services Snapshot */}
      <section className="py-24 bg-secondary/50">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex justify-between items-end mb-16">
            <div>
              <h2 className="text-3xl md:text-4xl font-medium mb-4">How I Can Help</h2>
              <p className="text-muted-foreground">Tailored support to bring order to every corner of your life.</p>
            </div>
            <Link href="/services" className="hidden md:flex items-center text-sm font-medium hover:text-primary transition-colors">
              View All Services <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {content.services.slice(0, 3).map((service, index) => (
              <motion.div 
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card p-8 rounded-2xl border border-border hover:shadow-lg transition-all group"
              >
                <h3 className="text-xl font-medium mb-3">{service.title}</h3>
                <p className="text-muted-foreground mb-6 line-clamp-3">{service.description}</p>
                <Link 
                  href={`/services/${service.id}`}
                  className="text-primary font-medium text-sm flex items-center group-hover:gap-2 transition-all"
                >
                  Learn more <ArrowRight className="w-4 h-4 ml-1 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                </Link>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-8 text-center md:hidden">
            <Link href="/services" className="inline-flex items-center font-medium text-primary">
              View All Services <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Trust & Testimonial */}
      <section className="py-24 bg-background border-t border-border">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-medium mb-8">A Trusted Pair of Hands</h2>
              <ul className="space-y-4 mb-8">
                {[
                  "Accredited member of APDO since 2012",
                  "Fully insured (Public Liability & Professional Indemnity)",
                  "Enhanced DBS checked",
                  "Registered with the ICO for confidentiality",
                  "Total discretion (no branding on clothing or car)"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-muted-foreground">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link href="/about" className="text-sm font-medium hover:text-primary transition-colors underline underline-offset-4 decoration-primary/30">
                View all credentials
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-primary text-primary-foreground p-10 md:p-12 rounded-3xl"
            >
              <svg className="w-10 h-10 text-primary-foreground/30 mb-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
              <p className="text-xl md:text-2xl font-serif italic mb-8 leading-relaxed">
                "{content.testimonials[0].text}"
              </p>
              <div className="font-medium">
                — {content.testimonials[0].author}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
