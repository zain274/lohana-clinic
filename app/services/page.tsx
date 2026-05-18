import Link from 'next/link';
import { ArrowRight, Clock, CheckCircle } from 'lucide-react';

const services = [
  {
    emoji: '✨',
    title: 'Signature Facial',
    duration: '60 min',
    price: 'PKR 3,500',
    desc: 'Our flagship deep-cleansing facial that removes impurities, refines pores, and leaves your skin glowing.',
    includes: ['Deep cleanse', 'Exfoliation', 'Steam therapy', 'Mask treatment', 'Moisturization'],
    tag: 'Most Popular',
  },
  {
    emoji: '🌿',
    title: 'Acne Therapy',
    duration: '45 min',
    price: 'PKR 4,000',
    desc: 'Targeted acne treatment using medical-grade products to clear breakouts and prevent future flare-ups.',
    includes: ['Skin analysis', 'Extraction', 'Anti-bacterial treatment', 'Healing mask', 'SPF finish'],
    tag: null,
  },
  {
    emoji: '💎',
    title: 'Anti-Aging Treatment',
    duration: '75 min',
    price: 'PKR 6,500',
    desc: 'Advanced rejuvenation protocol that firms, lifts, and restores youthful radiance to mature skin.',
    includes: ['Collagen boost', 'Microcurrent therapy', 'Serum infusion', 'Eye treatment', 'Firming mask'],
    tag: 'Premium',
  },
  {
    emoji: '🔬',
    title: 'Laser Therapy',
    duration: '30–60 min',
    price: 'From PKR 8,000',
    desc: 'State-of-the-art laser treatments for pigmentation, hair removal, skin resurfacing and more.',
    includes: ['Consultation', 'Patch test', 'Laser session', 'Cooling treatment', 'Aftercare kit'],
    tag: null,
  },
  {
    emoji: '🧪',
    title: 'Chemical Peel',
    duration: '40 min',
    price: 'PKR 4,500',
    desc: 'Professional-grade peels that resurface the skin, reduce hyperpigmentation and reveal fresh, smooth skin.',
    includes: ['Skin prep', 'Peel application', 'Neutralization', 'Healing serum', 'Sun protection'],
    tag: null,
  },
  {
    emoji: '💧',
    title: 'Hydrafacial',
    duration: '60 min',
    price: 'PKR 7,000',
    desc: 'Multi-step treatment that cleanses, exfoliates, and infuses skin with intensive serums for instant radiance.',
    includes: ['Vortex cleanse', 'Gentle peel', 'Extraction', 'Antioxidant serum', 'LED therapy'],
    tag: 'New',
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Header */}
      <section
        className="pt-36 pb-20 text-center relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #e8f9fb 0%, #c8f0f5 100%)' }}
      >
        <div className="max-w-2xl mx-auto px-6">
          <p className="text-brand text-sm font-semibold tracking-widest uppercase mb-3">What We Offer</p>
          <h1 className="section-title">Our Treatments</h1>
          <p className="text-slate-500 leading-relaxed text-lg">
            Science-backed treatments for every skin type, performed by certified dermatologists.
          </p>
        </div>
      </section>

      {/* Services grid */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((s) => (
              <div
                key={s.title}
                className="card-hover relative rounded-2xl border border-teal-100 overflow-hidden bg-white"
              >
                {s.tag && (
                  <span
                    className="absolute top-5 right-5 text-xs font-bold px-3 py-1 rounded-full text-white"
                    style={{ background: 'var(--brand)' }}
                  >
                    {s.tag}
                  </span>
                )}
                <div className="p-8">
                  <span className="text-5xl block mb-5">{s.emoji}</span>
                  <h3 className="font-display text-2xl mb-1" style={{ color: '#0d4a52' }}>{s.title}</h3>
                  <div className="flex items-center gap-4 mb-4">
                    <span className="flex items-center gap-1 text-xs text-teal-600">
                      <Clock size={13} /> {s.duration}
                    </span>
                    <span className="text-sm font-semibold" style={{ color: 'var(--brand)' }}>{s.price}</span>
                  </div>
                  <p className="text-slate-500 text-sm leading-relaxed mb-6">{s.desc}</p>
                  <ul className="space-y-2 mb-8">
                    {s.includes.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm text-slate-600">
                        <CheckCircle size={14} style={{ color: 'var(--brand)' }} />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Link href="/book" className="btn-primary w-full justify-center text-sm">
                    Book This Treatment <ArrowRight size={15} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Consultation CTA */}
      <section className="py-16 bg-teal-50">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="section-title">Not Sure Where to Start?</h2>
          <p className="text-slate-500 mb-8 leading-relaxed">
            Book a free skin consultation and our experts will recommend the perfect treatment plan for you.
          </p>
          <Link href="/book" className="btn-primary text-base px-10 py-4">
            Free Consultation <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
