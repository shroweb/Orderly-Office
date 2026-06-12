import { useRoute, Link } from "wouter";
import { motion } from "framer-motion";
import { content } from "@/data/content";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import NotFound from "./not-found";

export default function ServiceDetail() {
  const [match, params] = useRoute("/services/:id");

  if (!match || !params?.id) return <NotFound />;

  const service = content.services.find((s) => s.id === params.id);

  if (!service) return <NotFound />;

  return (
    <div className="min-h-screen bg-background pb-24">

      {/* Header */}
      <section className="bg-[#085041] pt-16 pb-20 px-4 md:px-8">
        <div className="container mx-auto max-w-3xl">
          <Link href="/services" className="inline-flex items-center text-sm text-white/60 hover:text-white mb-8 transition-colors gap-2">
            <ArrowLeft className="w-4 h-4" /> Back to all services
          </Link>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-medium mb-4 text-white"
          >
            {service.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-white/70"
          >
            {service.shortDescription}
          </motion.p>
        </div>
      </section>

      <div className="container mx-auto px-4 md:px-8 mt-16 max-w-3xl">

        <div className="prose prose-lg prose-headings:font-medium text-muted-foreground max-w-none mb-10">
          <p className="text-lg leading-relaxed text-foreground">{service.description}</p>
          <p>
            Like all my services, I bring a calm, patient, and completely non-judgemental approach.
            You are always in control of what stays and what goes. I act as an objective pair of hands
            and eyes to help you make decisions without feeling overwhelmed.
          </p>
          <p>
            Sessions are booked in 3-hour blocks — enough time to make real progress without becoming exhausting.
          </p>
        </div>

        {service.benefits && (
          <div className="bg-secondary/40 rounded-2xl p-8 border border-border mb-10">
            <h2 className="text-xl font-medium mb-5 text-foreground">What's included</h2>
            <ul className="space-y-3">
              {service.benefits.map((benefit, i) => (
                <li key={i} className="flex items-start gap-3 text-muted-foreground">
                  <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  {benefit}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="bg-[#085041] rounded-3xl p-8 md:p-10 text-white">
          <h2 className="text-2xl font-medium mb-3">Ready to get started?</h2>
          <p className="text-white/70 mb-6 max-w-sm">
            Book a free 30-minute discovery call — no obligation, just a relaxed chat about what you need.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href={content.discoveryCallUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex justify-center items-center gap-2 bg-white text-[#085041] px-6 py-3 rounded-full text-sm font-medium hover:bg-white/90 transition-all group"
            >
              Book free discovery call <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <Link
              href="/pricing"
              className="inline-flex justify-center items-center bg-transparent border border-white/30 text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-white/10 transition-all"
            >
              View pricing
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
