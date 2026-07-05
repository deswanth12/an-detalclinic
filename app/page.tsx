"use client";

import { FormEvent, useMemo, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

const whatsappNumber = "917981312993";
const phoneNumber = "+91 79813 12993";
const clinicAddress =
  "1st Floor, Sriram Nagar, Door No. 21, Karakambadi Rd, Akkarampalle, Tirupati, Andhra Pradesh 517507";
const appointmentMessage = "Hello Gnanapriya Dental Hospital. I would like to book an appointment.";
const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(appointmentMessage)}`;

const services = [
  "Dental Checkups",
  "Teeth Cleaning",
  "Root Canal Treatment",
  "Dental Implants",
  "Teeth Whitening",
  "Braces & Aligners",
  "Cosmetic Dentistry",
  "Pediatric Dentistry",
  "Emergency Dental Care"
];

const trust = ["Experienced Dentists", "Modern Equipment", "Personalized Treatment", "Affordable Care"];

const reasons = [
  "Advanced Equipment",
  "Skilled Dental Team",
  "Hygienic Environment",
  "Personalized Care",
  "Transparent Pricing"
];

const testimonials = [
  {
    name: "Priya R.",
    text: "The doctors explained every step and made my root canal surprisingly comfortable. The clinic feels clean, premium, and very reassuring."
  },
  {
    name: "Sandeep K.",
    text: "Booked through WhatsApp and got a quick response. My teeth whitening appointment was smooth, punctual, and the results were excellent."
  },
  {
    name: "Lakshmi N.",
    text: "My child was nervous, but the team handled everything with patience. A very family-friendly dental hospital in Tirupati."
  }
];

const faqs = [
  {
    question: "Do you offer same-day dental appointments in Tirupati?",
    answer: "Same-day appointments are available based on doctor availability. WhatsApp or call the hospital for the fastest confirmation."
  },
  {
    question: "Which treatments are available at Gnanapriya Dental Hospital?",
    answer: "The hospital supports preventive, cosmetic, pediatric, implant, root canal, aligner, whitening, and emergency dental care."
  },
  {
    question: "Is the clinic suitable for children and senior citizens?",
    answer: "Yes. The care model is designed for families, children, working professionals, seniors, and cosmetic dentistry patients."
  }
];

const gallery = [
  {
    title: "Smile Makeover",
    image:
      "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Modern Operatory",
    image:
      "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Comfort First",
    image:
      "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=900&q=80"
  }
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 }
};

function SectionIntro({
  eyebrow,
  title,
  text,
  inverse = false
}: {
  eyebrow: string;
  title: string;
  text: string;
  inverse?: boolean;
}) {
  return (
    <motion.div
      className="mx-auto mb-12 max-w-3xl text-center"
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.65 }}
    >
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-aqua">{eyebrow}</p>
      <h2 className={`font-display text-4xl font-semibold md:text-5xl ${inverse ? "text-white" : "text-ink"}`}>{title}</h2>
      <p className={`mt-5 text-lg leading-8 ${inverse ? "text-white/72" : "text-slate-600"}`}>{text}</p>
    </motion.div>
  );
}

export default function Home() {
  const [formStatus, setFormStatus] = useState("");
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const schema = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@type": "Dentist",
      name: "Gnanapriya Dental Hospital",
      image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=80",
      address: {
        "@type": "PostalAddress",
        streetAddress: "1st Floor, Sriram Nagar, Door No. 21, Karakambadi Rd, Akkarampalle",
        addressLocality: "Tirupati",
        addressRegion: "Andhra Pradesh",
        postalCode: "517507",
        addressCountry: "IN"
      },
      areaServed: "Tirupati, Andhra Pradesh",
      telephone: phoneNumber,
      priceRange: "$$",
      medicalSpecialty: ["Dentistry", "Cosmetic Dentistry", "Pediatric Dentistry"],
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
          opens: "09:30",
          closes: "14:00"
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
          opens: "16:00",
          closes: "21:00"
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: "Sunday",
          opens: "09:30",
          closes: "14:00"
        }
      ],
      sameAs: [whatsappUrl]
    }),
    []
  );

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message = [
      "Hello Gnanapriya Dental Hospital. I would like to book an appointment.",
      `Name: ${data.get("name")}`,
      `Mobile: ${data.get("mobile")}`,
      `Treatment: ${data.get("treatment")}`,
      `Preferred Date: ${data.get("date")}`,
      `Message: ${data.get("message")}`
    ].join("\n");
    setFormStatus("Opening WhatsApp with your appointment details.");
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  }

  return (
    <main className="overflow-hidden">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <nav className="glass-nav fixed inset-x-0 top-0 z-50 border-b border-slate-200/70">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
          <a href="#home" className="group flex items-center gap-3" aria-label="Gnanapriya Dental Hospital home">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-ocean text-lg font-bold text-white shadow-soft">
              GD
            </span>
            <span>
              <span className="block font-display text-xl font-semibold leading-5 text-ink">Gnanapriya</span>
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-aqua">Dental Hospital</span>
            </span>
          </a>
          <div className="hidden items-center gap-7 text-sm font-semibold text-slate-700 lg:flex">
            <a className="transition hover:text-ocean" href="#services">
              Services
            </a>
            <a className="transition hover:text-ocean" href="#about">
              About
            </a>
            <a className="transition hover:text-ocean" href="#gallery">
              Gallery
            </a>
            <a className="transition hover:text-ocean" href="#contact">
              Contact
            </a>
          </div>
          <div className="hidden items-center gap-3 sm:flex">
            <a href={`tel:${phoneNumber.replace(/\s/g, "")}`} className="text-sm font-bold text-ocean">
              {phoneNumber}
            </a>
            <a
              href="#appointment"
              className="rounded-full bg-ink px-5 py-3 text-sm font-bold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-ocean"
            >
              Book Appointment
            </a>
          </div>
        </div>
      </nav>

      <section id="home" className="relative min-h-screen pt-20">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=1800&q=82"
            alt="Modern dental clinic treatment room"
            fill
            priority
            sizes="100vw"
            className="object-cover"
            quality={82}
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-hero-sheen" />
        </div>
        <div className="relative mx-auto grid min-h-[calc(100vh-80px)] max-w-7xl items-center px-5 py-16 lg:grid-cols-[1.04fr_0.96fr] lg:px-8">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.75 }}>
            <p className="mb-5 inline-flex rounded-full border border-aqua/25 bg-white/80 px-4 py-2 text-sm font-bold text-ocean shadow-soft">
              Premium dental care in Tirupati, Andhra Pradesh
            </p>
            <h1 className="max-w-3xl font-display text-5xl font-semibold leading-tight text-ink md:text-7xl">
              Advanced Dental Care for Healthy, Confident Smiles
            </h1>
            <p className="mt-6 max-w-2xl text-xl leading-9 text-slate-700">
              Expert dental treatments with modern technology and compassionate care in Tirupati.
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <a
                href="#appointment"
                className="rounded-full bg-ocean px-7 py-4 text-center text-base font-bold text-white shadow-premium transition hover:-translate-y-1 hover:bg-ink"
              >
                Book Appointment
              </a>
              <a
                href={whatsappUrl}
                className="rounded-full border border-aqua/35 bg-white/90 px-7 py-4 text-center text-base font-bold text-ocean shadow-soft transition hover:-translate-y-1 hover:border-aqua hover:bg-mist"
              >
                Chat on WhatsApp
              </a>
            </div>
          </motion.div>
          <motion.div
            className="mt-12 hidden justify-end lg:flex"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.18, duration: 0.7 }}
          >
            <div className="luxury-border rounded-[2rem] bg-white/84 p-5 shadow-premium backdrop-blur">
              <div className="grid gap-4">
                {trust.map((item, index) => (
                  <div key={item} className="flex items-center gap-4 rounded-2xl bg-pearl px-5 py-4">
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-white font-bold text-aqua shadow-soft">
                      {index + 1}
                    </span>
                    <span className="font-bold text-ink">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="bg-ink py-8 text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-5 md:grid-cols-4 lg:px-8">
          {trust.map((item) => (
            <div key={item} className="rounded-2xl border border-white/10 bg-white/5 p-5 text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.15em] text-aqua">Trusted</p>
              <p className="mt-2 font-display text-xl font-semibold">{item}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="services" className="section-pad bg-white">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionIntro
            eyebrow="Complete dental solutions"
            title="Services Designed for Every Smile"
            text="From preventive care to advanced smile transformations, every treatment is planned around comfort, clarity, and long-term oral health."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <motion.article
                key={service}
                className="luxury-border group rounded-2xl bg-white p-7 shadow-soft transition hover:-translate-y-2 hover:shadow-premium"
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: index * 0.035 }}
              >
                <span className="mb-7 grid h-12 w-12 place-items-center rounded-full bg-mist text-lg font-bold text-ocean">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="text-2xl font-bold text-ink">{service}</h3>
                <p className="mt-4 leading-7 text-slate-600">
                  Premium diagnosis, careful planning, and refined treatment protocols for dependable outcomes.
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="section-pad bg-pearl">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2 lg:px-8">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ duration: 0.65 }}>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-aqua">About hospital</p>
            <h2 className="font-display text-4xl font-semibold text-ink md:text-5xl">
              Patient-first dentistry in a calm, modern clinical setting.
            </h2>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              Gnanapriya Dental Hospital brings together compassionate consultation, digital-forward treatment planning, and a comfortable experience for families, professionals, children, senior citizens, and cosmetic dentistry patients in Tirupati.
            </p>
            <p className="mt-5 text-lg leading-8 text-slate-600">
              Every visit is built around clear communication, hygienic protocols, transparent recommendations, and treatment choices that respect your time, comfort, and budget.
            </p>
          </motion.div>
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <Image
              src="https://images.unsplash.com/photo-1588776813677-77aaf5595b83?auto=format&fit=crop&w=1100&q=80"
              alt="Dentist consulting patient in a modern dental clinic"
              width={880}
              height={1100}
              className="aspect-[4/5] rounded-[2rem] object-cover shadow-premium"
              loading="lazy"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
            <div className="absolute -bottom-7 left-6 right-6 rounded-2xl bg-white p-6 shadow-premium">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-gold">Comfort promise</p>
              <p className="mt-2 text-xl font-bold text-ink">Gentle care, precise dentistry, confident smiles.</p>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionIntro
            eyebrow="Why choose us"
            title="A More Reassuring Dental Visit"
            text="Every detail is tuned for trust: modern equipment, a skilled clinical team, and treatment plans explained in plain language."
          />
          <div className="grid gap-5 md:grid-cols-5">
            {reasons.map((reason) => (
              <div key={reason} className="rounded-2xl bg-pearl p-6 text-center shadow-soft">
                <span className="mx-auto mb-5 block h-1 w-12 rounded-full bg-aqua" />
                <h3 className="text-lg font-bold text-ink">{reason}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="gallery" className="section-pad bg-ink text-white">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionIntro
            eyebrow="Smile gallery"
            title="Beautiful Results, Refined Spaces"
            text="A premium visual experience highlighting smile transformations, clinic comfort, and modern dental technology."
            inverse
          />
          <div className="grid gap-5 md:grid-cols-3">
            {gallery.map((item) => (
              <motion.figure
                key={item.title}
                className="group overflow-hidden rounded-[1.5rem] bg-white/5"
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 260, damping: 24 }}
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  width={900}
                  height={640}
                  className="h-80 w-full object-cover transition duration-700 group-hover:scale-105"
                  loading="lazy"
                  sizes="(min-width: 768px) 33vw, 100vw"
                />
                <figcaption className="p-6">
                  <p className="font-display text-2xl font-semibold">{item.title}</p>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-pearl">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionIntro
            eyebrow="Patient testimonials"
            title="Five-Star Care Patients Remember"
            text="Premium dental care earns trust when patients feel heard, respected, and comfortable through the entire journey."
          />
          <div className="overflow-hidden rounded-[2rem]">
            <motion.div
              className="flex"
              animate={{ x: `-${activeTestimonial * 100}%` }}
              transition={{ type: "spring", stiffness: 170, damping: 26 }}
            >
              {testimonials.map((testimonial) => (
                <article key={testimonial.name} className="min-w-full px-1">
                  <div className="mx-auto max-w-3xl rounded-[2rem] bg-white p-8 text-center shadow-premium md:p-12">
                    <div className="mb-5 text-sm font-bold uppercase tracking-[0.22em] text-gold" aria-label="5 star rating">
                      5.0 patient rating
                    </div>
                    <p className="font-display text-2xl leading-10 text-ink md:text-3xl">&ldquo;{testimonial.text}&rdquo;</p>
                    <p className="mt-8 font-bold text-ocean">{testimonial.name}</p>
                  </div>
                </article>
              ))}
            </motion.div>
            <div className="mt-7 flex items-center justify-center gap-3">
              {testimonials.map((testimonial, index) => (
                <button
                  key={testimonial.name}
                  type="button"
                  onClick={() => setActiveTestimonial(index)}
                  aria-label={`Show testimonial from ${testimonial.name}`}
                  className={`h-3 rounded-full transition-all ${
                    activeTestimonial === index ? "w-10 bg-ocean" : "w-3 bg-slate-300 hover:bg-aqua"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="appointment" className="section-pad bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-aqua">Book appointment</p>
            <h2 className="font-display text-4xl font-semibold text-ink md:text-5xl">Start with a quick appointment request.</h2>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              Share your details and treatment need. The request opens in WhatsApp for faster confirmation from the hospital team.
            </p>
          </div>
          <form onSubmit={handleSubmit} className="rounded-[2rem] bg-pearl p-6 shadow-premium md:p-8">
            <div className="grid gap-5 md:grid-cols-2">
              <input required name="name" placeholder="Name" className="rounded-2xl border border-slate-200 bg-white px-5 py-4 outline-none transition focus:border-aqua" />
              <input required name="mobile" placeholder="Mobile Number" className="rounded-2xl border border-slate-200 bg-white px-5 py-4 outline-none transition focus:border-aqua" />
              <select required name="treatment" className="rounded-2xl border border-slate-200 bg-white px-5 py-4 outline-none transition focus:border-aqua">
                <option value="">Treatment Required</option>
                {services.map((service) => (
                  <option key={service}>{service}</option>
                ))}
              </select>
              <input required name="date" type="date" className="rounded-2xl border border-slate-200 bg-white px-5 py-4 outline-none transition focus:border-aqua" />
              <textarea name="message" placeholder="Message" rows={5} className="md:col-span-2 rounded-2xl border border-slate-200 bg-white px-5 py-4 outline-none transition focus:border-aqua" />
            </div>
            <button className="mt-6 w-full rounded-full bg-ocean px-7 py-4 text-base font-bold text-white shadow-soft transition hover:-translate-y-1 hover:bg-ink">
              Send Appointment Request
            </button>
            {formStatus ? <p className="mt-4 text-sm font-semibold text-ocean">{formStatus}</p> : null}
          </form>
        </div>
      </section>

      <section className="section-pad bg-pearl">
        <div className="mx-auto max-w-4xl px-5 lg:px-8">
          <SectionIntro
            eyebrow="FAQ"
            title="Helpful Answers Before You Visit"
            text="Quick clarity for patients searching for a dentist in Tirupati, root canal treatment, dental implants, or teeth whitening near them."
          />
          <div className="space-y-4">
            {faqs.map((faq) => (
              <details key={faq.question} className="group rounded-2xl bg-white p-6 shadow-soft">
                <summary className="cursor-pointer list-none text-lg font-bold text-ink">{faq.question}</summary>
                <p className="mt-4 leading-7 text-slate-600">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="section-pad bg-white">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionIntro
            eyebrow="Contact"
            title="Visit Gnanapriya Dental Hospital"
            text="Convenient dental care in Tirupati with easy phone and WhatsApp appointment booking."
          />
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <div className="rounded-[2rem] bg-ink p-8 text-white shadow-premium">
              <div className="space-y-7">
                <div>
                  <p className="text-sm font-bold uppercase tracking-[0.18em] text-aqua">Phone</p>
                  <a href={`tel:${phoneNumber.replace(/\s/g, "")}`} className="mt-2 block text-2xl font-bold">
                    {phoneNumber}
                  </a>
                </div>
                <div>
                  <p className="text-sm font-bold uppercase tracking-[0.18em] text-aqua">WhatsApp</p>
                  <a href={whatsappUrl} className="mt-2 block text-2xl font-bold">
                    {phoneNumber}
                  </a>
                </div>
                <div>
                  <p className="text-sm font-bold uppercase tracking-[0.18em] text-aqua">Address</p>
                  <p className="mt-2 text-xl font-semibold leading-8">{clinicAddress}</p>
                </div>
                <div>
                  <p className="text-sm font-bold uppercase tracking-[0.18em] text-aqua">Working Hours</p>
                  <p className="mt-2 text-xl font-semibold">Mon-Sat: 9:30 AM - 2:00 PM, 4:00 PM - 9:00 PM</p>
                  <p className="text-white/70">Sunday: 9:30 AM - 2:00 PM</p>
                </div>
              </div>
            </div>
            <div className="overflow-hidden rounded-[2rem] shadow-premium">
              <iframe
                title="Gnanapriya Dental Hospital location map"
                src="https://www.google.com/maps?q=1st%20Floor%2C%20Sriram%20Nagar%2C%20Door%20No.%2021%2C%20Karakambadi%20Rd%2C%20Akkarampalle%2C%20Tirupati%2C%20Andhra%20Pradesh%20517507&output=embed"
                width="100%"
                height="520"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block border-0"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-ink px-5 py-10 text-center text-sm text-white/70">
        <p>Gnanapriya Dental Hospital, Tirupati. Best Dental Hospital in Tirupati for family, cosmetic, implant, and emergency dental care.</p>
        <p className="mt-2">{clinicAddress}</p>
      </footer>

      <a
        href={whatsappUrl}
        className="fixed bottom-24 right-5 z-50 grid h-16 w-16 place-items-center rounded-full bg-[#25D366] text-sm font-black text-white shadow-premium transition hover:-translate-y-1 md:bottom-6"
        aria-label="Chat with Gnanapriya Dental Hospital on WhatsApp"
      >
        WA
      </a>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white p-3 shadow-premium md:hidden">
        <a href={whatsappUrl} className="block rounded-full bg-ocean px-5 py-4 text-center font-bold text-white">
          Chat on WhatsApp
        </a>
      </div>
    </main>
  );
}
