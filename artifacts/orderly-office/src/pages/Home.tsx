import { Link } from "wouter";
import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight, Phone, Star } from "lucide-react";
import { content, images } from "@/data/content";

export default function Home() {
  return (
    <div className="flex flex-col w-full">

      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-end bg-[#085041] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={images.hero}
            alt="Amanda Manson organising a home in Manchester"
            className="w-full h-full object-cover object-top opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#042C53]/80 via-[#085041]/60 to-transparent" />
        </div>

        <div className="container mx-auto px-4 md:px-8 relative z-10 pb-16 md:pb-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="max-w-3xl"
          >
            <span className="inline-block bg-white/10 border border-white/20 text-white/90 text-sm font-medium px-4 py-1.5 rounded-full mb-6">
              Manchester & North Cheshire
            </span>
            <h1 className="text-4xl md:text-6xl font-medium tracking-tight mb-6 text-white leading-tight">
              You know exactly what needs sorting.
            </h1>
            <p className="text-lg md:text-xl text-white/75 mb-10 max-w-xl leading-relaxed">
              You just haven't had the time, the energy, know-how, or someone to get it done <em>with</em>. Amanda Manson has helped hundreds of clients across Manchester get calm, clear, and in control — since 2011.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <a
                href={content.discoveryCallUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-[#FF8200] to-[#E91E63] text-white px-8 py-4 rounded-full text-base font-medium hover:opacity-90 transition-all text-center flex items-center justify-center gap-2 group"
              >
                Book a FREE discovery call
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href={content.freeGuidesUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-[#085041] px-8 py-4 rounded-full text-base font-medium hover:bg-[#FFF0F6] transition-all text-center flex items-center justify-center gap-2"
              >
                Download FREE guides
              </a>
            </div>
            <div className="flex flex-wrap gap-x-8 gap-y-3">
              {[
                "5-star Google reviews",
                "APDO member since 2012",
                "DBS checked & fully insured",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2 text-white/70 text-sm">
                  <Star className="w-4 h-4 text-yellow-400 fill-yellow-400 shrink-0" />
                  {item}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Outcomes strip */}
      <div className="bg-gradient-to-r from-[#FF8200] via-[#F65A43] to-[#E91E63] py-4">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-white/90">
            <p className="text-sm font-medium">My clients feel:</p>
            {content.outcomes.map((outcome) => (
              <div key={outcome} className="flex items-center gap-2 text-sm font-medium">
                <CheckCircle2 className="w-4 h-4 text-white/60" />
                {outcome}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quote / intro — full width split */}
      <section className="bg-background overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2 min-h-[600px]">
          {/* Image — bleeds to edge */}
          <motion.div
            initial={{ opacity: 0, scale: 1.03 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative min-h-[400px] md:min-h-full"
          >
            <img
              src={images.amandaSeated}
              alt="Amanda Manson, professional home organiser in Manchester"
              className="absolute inset-0 w-full h-full object-cover object-[center_20%]"
            />
          </motion.div>

          {/* Text panel */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-[#085041] flex items-center px-10 md:px-16 py-16 md:py-20 border-t-4 border-[#E91E63]"
          >
            <div className="max-w-md">
              <p className="text-xs font-medium tracking-widest uppercase text-[#FFB05C] mb-5">About Amanda</p>
              <h2 className="text-3xl md:text-4xl font-medium mb-6 leading-tight text-white">
                I'm <em>not</em> about fluffing cushions.
              </h2>
              <p className="text-white/80 text-lg leading-relaxed mb-4">
                I'm not there simply to tidy up. <strong className="text-white">I'm with you all the way.</strong>
              </p>
              <p className="text-white/65 leading-relaxed mb-10">
                Since 2011 I've worked alongside people who feel overwhelmed by their spaces. My approach is calm, patient, and completely non-judgemental. You are always the decision-maker — I'm the extra pair of hands and the gentle encouragement you need to get it done.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 bg-white text-[#085041] px-7 py-3.5 rounded-full font-medium text-sm hover:bg-[#FFF0F6] transition-colors group"
              >
                Read more about my approach <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-gradient-to-b from-[#FFF7F0] to-[#FFF0F7] border-y border-[#FFD5B8]">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <p className="text-xs font-medium tracking-widest uppercase text-primary mb-3">What I do</p>
              <h2 className="text-3xl md:text-4xl font-medium">At home or in the office</h2>
              <p className="text-muted-foreground mt-2 max-w-lg">
                Whether your spare room has become a dumping ground or your office paperwork is out of control, I'll work alongside you — hands on, judgement free.
              </p>
            </div>
            <Link href="/services" className="hidden md:inline-flex items-center text-sm font-medium text-primary gap-1 shrink-0">
              View all services <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {content.services.map((service, i) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-card p-8 rounded-2xl border border-border border-t-2 border-t-[#FF8200]/35 hover:border-t-[#E91E63] hover:shadow-md transition-all group"
              >
                <h3 className="text-lg font-medium mb-2 group-hover:text-primary transition-colors">{service.title}</h3>
                <p className="text-muted-foreground mb-6 text-sm leading-relaxed">{service.shortDescription}</p>
                <Link
                  href={`/services/${service.id}`}
                  className="text-primary font-medium text-sm inline-flex items-center gap-1 group-hover:gap-2 transition-all"
                >
                  Learn more <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 text-center md:hidden">
            <Link href="/services" className="inline-flex items-center font-medium text-primary gap-2">
              View all services <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Trust + Testimonial */}
      <section className="py-20 md:py-28 bg-background">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-xs font-medium tracking-widest uppercase text-primary mb-4">Why choose Amanda</p>
              <h2 className="text-3xl font-medium mb-8">A trusted pair of hands</h2>
              <ul className="space-y-4 mb-8">
                {content.credentials.slice(0, 5).map((item, i) => (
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
              className="bg-[#085041] text-white p-10 md:p-12 rounded-3xl border-t-4 border-[#FF8200]"
            >
              {/* 10. Typographic quote mark — cleaner than SVG icon */}
              <p className="text-8xl font-serif leading-none text-white/15 mb-2 -mt-4 select-none">"</p>
              <p className="text-xl md:text-2xl font-serif italic mb-8 leading-relaxed text-white/90 -mt-4">
                {content.testimonials[0].text}
              </p>
              <div className="flex items-center gap-3">
                <div className="w-8 h-px bg-white/20" />
                <div>
                  <p className="font-medium text-white/80 text-sm">{content.testimonials[0].author}</p>
                  <p className="text-white/50 text-xs">{content.testimonials[0].role}</p>
                </div>
              </div>
              <div className="mt-8 pt-6 border-t border-white/10">
                <Link href="/testimonials" className="text-sm text-white/60 hover:text-white transition-colors inline-flex items-center gap-1">
                  Read all client stories <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Pricing CTA */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 md:px-8">
          <div className="overflow-hidden bg-[#085041] text-white border-t-4 border-[#E91E63]">
            <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr]">
              <div className="px-6 py-10 md:px-12 md:py-12">
                <p className="text-xs font-medium tracking-widest uppercase text-[#FFB05C] mb-4">Simple pricing</p>
                <h2 className="text-3xl md:text-4xl font-medium leading-tight mb-4">
                  A focused 3-hour session, from £140.
                </h2>
                <p className="text-white/75 max-w-2xl leading-relaxed mb-8">
                  Start with a free 30-minute discovery call so Amanda can understand your space, your goals, and the kind of support that will help most.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {["Hands-on help", "Charity drop-off", "No pressure"].map((item) => (
                    <div key={item} className="flex items-center gap-2 text-sm text-white/80">
                      <CheckCircle2 className="w-4 h-4 text-[#FFB05C] shrink-0" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-gradient-to-br from-white/12 to-[#E91E63]/20 border-t border-white/10 lg:border-l lg:border-t-0 border-white/10 px-6 py-8 md:px-10 md:py-12 flex flex-col justify-center">
                <div className="mb-7">
                  <p className="text-sm text-white/60 mb-2">Organising session</p>
                  <div className="flex items-end gap-2">
                    <span className="text-5xl font-medium tracking-tight">£140</span>
                    <span className="text-white/55 pb-2">up to 3 hours</span>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row lg:flex-col gap-3">
                  <a
                    href={content.discoveryCallUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-gradient-to-r from-[#FF8200] to-[#E91E63] text-white px-6 py-3.5 rounded-full text-sm font-medium hover:opacity-90 transition-all text-center flex items-center justify-center gap-2 whitespace-nowrap group"
                  >
                    Book free discovery call <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                  <Link
                    href="/pricing"
                    className="border border-white/25 text-white px-6 py-3.5 rounded-full text-sm font-medium hover:bg-white/10 transition-all text-center whitespace-nowrap"
                  >
                    View pricing
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* As seen in */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 md:px-8">
          <p className="text-center text-xs font-medium tracking-widest uppercase text-muted-foreground mb-12">As featured in</p>
          <div className="flex flex-wrap justify-center items-center gap-x-10 gap-y-8 md:gap-x-16">
            {content.mediaFeatures.map((media) => (
              <img
                key={media.name}
                src={media.logo}
                alt={media.name}
                className="h-16 md:h-20 max-w-[150px] md:max-w-[190px] object-contain grayscale opacity-60 hover:opacity-80 transition-opacity"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA banner */}
      <section className="py-20 bg-gradient-to-br from-[#FFE9D6] via-[#FFF7F0] to-[#FFE5F0]">
        <div className="container mx-auto px-4 md:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-medium text-[#085041] mb-4">Ready to get started?</h2>
            <p className="text-[#7A3150] max-w-md mx-auto mb-8">
              Your free 30-minute discovery call is the first step. No pressure, no commitment — just a conversation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={content.discoveryCallUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-[#FF8200] to-[#E91E63] text-white px-8 py-4 rounded-full text-base font-medium hover:opacity-90 transition-all flex items-center justify-center gap-2 group"
              >
                Book a FREE call <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href={`tel:${content.phone.replace(/\s/g, "")}`}
                className="border border-[#E91E63]/30 bg-white/40 text-[#085041] px-8 py-4 rounded-full text-base font-medium hover:bg-white/70 transition-all flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4" />
                {content.phone}
              </a>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
