import { Link } from "wouter";
import { motion } from "framer-motion";
import { content } from "@/data/content";
import { ArrowRight } from "lucide-react";

export default function Services() {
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
            Services
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-muted-foreground max-w-2xl mx-auto"
          >
            Whether it's a single chaotic cupboard or a complete house move, 
            I provide hands-on help tailored to your needs.
          </motion.p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="container mx-auto px-4 md:px-8 mt-16 max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {content.services.map((service, index) => (
            <motion.div 
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group flex flex-col bg-card border border-border rounded-3xl p-8 md:p-10 hover:shadow-xl hover:border-primary/20 transition-all duration-300"
            >
              <h2 className="text-2xl font-medium mb-4 text-foreground group-hover:text-primary transition-colors">
                {service.title}
              </h2>
              <p className="text-muted-foreground mb-8 flex-grow leading-relaxed">
                {service.description}
              </p>
              <Link 
                href={`/services/${service.id}`}
                className="inline-flex items-center text-sm font-medium text-foreground group-hover:text-primary transition-colors"
              >
                Learn more 
                <ArrowRight className="ml-2 w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 text-center bg-secondary/50 rounded-3xl p-10 md:p-16 border border-border/50">
          <h2 className="text-2xl md:text-3xl font-medium mb-4">Not sure what you need?</h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            Every client is different, and I can tailor my approach to suit your specific situation. 
            Let's have a brief, no-obligation chat to see how I can help.
          </p>
          <Link 
            href="/contact"
            className="inline-flex bg-primary text-primary-foreground px-8 py-4 rounded-full text-base font-medium hover:bg-primary/90 transition-all"
          >
            Contact Amanda
          </Link>
        </div>
      </section>
    </div>
  );
}
