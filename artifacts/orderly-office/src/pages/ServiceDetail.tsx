import { useRoute, Link } from "wouter";
import { motion } from "framer-motion";
import { content } from "@/data/content";
import { ArrowLeft } from "lucide-react";
import NotFound from "./not-found";

export default function ServiceDetail() {
  const [match, params] = useRoute("/services/:id");
  
  if (!match || !params?.id) return <NotFound />;
  
  const service = content.services.find(s => s.id === params.id);
  
  if (!service) return <NotFound />;

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <section className="bg-secondary/30 pt-16 pb-20 px-4 md:px-8">
        <div className="container mx-auto max-w-3xl">
          <Link href="/services" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to all services
          </Link>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-medium mb-6"
          >
            {service.title}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-muted-foreground"
          >
            {service.shortDescription}
          </motion.p>
        </div>
      </section>

      <div className="container mx-auto px-4 md:px-8 mt-16 max-w-3xl">
        <div className="prose prose-lg prose-headings:font-medium text-muted-foreground max-w-none">
          <p className="text-lg leading-relaxed text-foreground">
            {service.description}
          </p>
          <p>
            Like all my services, I bring a calm, patient, and completely non-judgemental approach. 
            You are always in control of what stays and what goes. I act as an objective pair of hands 
            and eyes to help you make decisions without feeling overwhelmed.
          </p>
          <p>
            Sessions are typically booked in 3-hour blocks. This provides enough time to make real progress 
            without becoming entirely exhausting. 
          </p>
          
          <div className="bg-secondary/50 rounded-2xl p-8 border border-border mt-12 not-prose">
            <h3 className="font-serif text-2xl font-medium mb-4 text-foreground">Ready to get started?</h3>
            <p className="text-muted-foreground mb-6">
              Contact me to arrange a brief, no-obligation chat about your requirements.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                href="/contact"
                className="inline-flex justify-center bg-primary text-primary-foreground px-6 py-3 rounded-full text-sm font-medium hover:bg-primary/90 transition-all"
              >
                Enquire Now
              </Link>
              <Link 
                href="/pricing"
                className="inline-flex justify-center bg-transparent border border-border text-foreground px-6 py-3 rounded-full text-sm font-medium hover:bg-secondary transition-all"
              >
                View Pricing
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
