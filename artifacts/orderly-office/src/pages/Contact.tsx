import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { content } from "@/data/content";
import { Phone, Mail, MapPin, ArrowRight, Clock } from "lucide-react";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email is required"),
  phone: z.string().optional(),
  message: z.string().min(10, "Please provide a brief message"),
});

type FormValues = z.infer<typeof formSchema>;

export default function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: "", email: "", phone: "", message: "" },
  });

  function onSubmit(data: FormValues) {
    console.log("Form data:", data);
    setIsSubmitted(true);
  }

  return (
    <div className="min-h-screen bg-background">

      {/* Header with contact details */}
      <section className="bg-[#085041] pt-16 pb-24 px-4 md:px-8">
        <div className="container mx-auto max-w-5xl">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-xs font-medium tracking-widest uppercase text-[#9FE1CB] mb-5"
          >
            Get in touch
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-medium text-white mb-6 leading-tight"
          >
            Let's have a chat
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-white/70 max-w-xl leading-relaxed mb-12"
          >
            Send a message, call, or book a free discovery call — whichever feels easiest.
          </motion.p>

          {/* Quick contact row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-4"
          >
            <a
              href={`tel:${content.phone.replace(/\s/g, "")}`}
              className="flex items-center gap-4 bg-white/10 hover:bg-white/15 border border-white/20 rounded-2xl px-5 py-4 transition-colors group"
            >
              <div className="bg-white/20 rounded-xl p-2.5 shrink-0">
                <Phone className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-xs text-white/50 mb-0.5">Call</p>
                <p className="text-white text-sm font-medium">{content.phone}</p>
              </div>
            </a>
            <a
              href={`mailto:${content.email}`}
              className="flex items-center gap-4 bg-white/10 hover:bg-white/15 border border-white/20 rounded-2xl px-5 py-4 transition-colors group"
            >
              <div className="bg-white/20 rounded-xl p-2.5 shrink-0">
                <Mail className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-xs text-white/50 mb-0.5">Email</p>
                <p className="text-white text-sm font-medium break-all">{content.email}</p>
              </div>
            </a>
            <div className="flex items-center gap-4 bg-white/10 border border-white/20 rounded-2xl px-5 py-4">
              <div className="bg-white/20 rounded-xl p-2.5 shrink-0">
                <Clock className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-xs text-white/50 mb-0.5">Response time</p>
                <p className="text-white text-sm font-medium">Within 48 hours</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Form + info */}
      <section className="container mx-auto px-4 md:px-8 -mt-6 pb-24 max-w-5xl">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">

          {/* Form */}
          <div className="lg:col-span-3 bg-card border border-border rounded-3xl p-8 md:p-10 shadow-sm">
            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-6">
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-2xl font-medium mb-4">Message sent</h3>
                <p className="text-muted-foreground">
                  Thank you for reaching out. Amanda will be in touch within 48 hours.
                </p>
                <button
                  onClick={() => { setIsSubmitted(false); form.reset(); }}
                  className="mt-8 text-primary font-medium hover:underline"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <>
                <h2 className="text-xl font-medium mb-6">Send a message</h2>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Name</FormLabel>
                          <FormControl>
                            <Input placeholder="Your name" className="bg-background" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email</FormLabel>
                            <FormControl>
                              <Input placeholder="you@example.com" type="email" className="bg-background" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Phone (optional)</FormLabel>
                            <FormControl>
                              <Input placeholder="Your phone number" type="tel" className="bg-background" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>How can I help?</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Briefly describe what you need help with..."
                              className="min-h-[140px] bg-background resize-y"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <button
                      type="submit"
                      className="w-full bg-primary text-primary-foreground py-4 rounded-xl font-medium hover:bg-primary/90 transition-colors flex items-center justify-center gap-2 group"
                    >
                      Send message <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </form>
                </Form>
              </>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-2 space-y-5">

            {/* Book a call prompt */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-[#085041] rounded-3xl p-8 text-white"
            >
              <p className="text-xs font-medium tracking-widest uppercase text-[#9FE1CB] mb-3">Prefer to talk?</p>
              <h3 className="text-xl font-medium mb-3">Book a free discovery call</h3>
              <p className="text-white/70 text-sm leading-relaxed mb-6">
                A relaxed 30-minute chat by phone, FaceTime, or WhatsApp video. No pressure, no commitment.
              </p>
              <a
                href={content.discoveryCallUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full bg-white text-[#085041] py-3 rounded-xl text-center text-sm font-medium hover:bg-white/90 transition-colors"
              >
                Book free discovery call
              </a>
            </motion.div>

            {/* Location */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-secondary/50 rounded-3xl border border-border p-8"
            >
              <div className="flex items-start gap-4">
                <div className="bg-primary/10 rounded-xl p-2.5 shrink-0">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-medium mb-2">Location & coverage</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {content.location}
                  </p>
                  <p className="text-muted-foreground text-sm leading-relaxed mt-2">
                    {content.coverageArea}
                  </p>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>
    </div>
  );
}
