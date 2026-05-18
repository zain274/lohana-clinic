import Link from 'next/link';
import { ArrowRight, Star, Shield, Clock, Award } from 'lucide-react';

const services = [
  {
    icon: '✨',
    title: 'Facial Treatments',
    desc: 'Deep cleansing, hydration, and rejuvenation facials tailored to your skin type.',
  },
  {
    icon: '🌿',
    title: 'Acne Therapy',
    desc: 'Advanced treatments to clear breakouts and restore confidence.',
  },
  {
    icon: '💎',
    title: 'Anti-Aging',
    desc: 'Revitalize and firm your skin with our proven anti-aging protocols.',
  },
  {
    icon: '🔬',
    title: 'Laser Therapy',
    desc: 'Cutting-edge laser treatments for pigmentation, hair removal, and more.',
  },
];

const stats = [
  { value: '5000+', label: 'Happy Clients' },
  { value: '12+', label: 'Years Experience' },
  { value: '30+', label: 'Treatments' },
  { value: '4.9★', label: 'Average Rating' },
];

const testimonials = [
  {
    name: 'Ayesha K.',
    text: 'My skin has never looked better! The team is incredibly professional and caring.',
    rating: 5,
  },
  {
    name: 'Sara M.',
    text: 'Lohana Clinic completely transformed my acne-prone skin. Highly recommend!',
    rating: 5,
  },
  {
    name: 'Nadia R.',
    text: 'Best clinic in Karachi. The anti-aging treatment gave me visible results in weeks.',
    rating: 5,
  },
];

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section
        className="relative min-h-screen flex items-center overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #e8f9fb 0%, #c8f0f5 40%, #f0fafb 100%)' }}
      >
        {/* Decorative circles */}
        <div
          className="absolute right-[-100px] top-[-100px] w-[500px] h-[500px] rounded-full opacity-20"
          style={{ background: 'radial-gradient(circle, var(--brand) 0%, transparent 70%)' }}
        />
        <div
          className="absolute left-[-80px] bottom-[-80px] w-[350px] h-[350px] rounded-full opacity-15"
          style={{ background: 'radial-gradient(circle, var(--brand-light) 0%, transparent 70%)' }}
        />

        <div className="max-w-6xl mx-auto px-6 py-32 grid md:grid-cols-2 gap-16 items-center w-full">
          <div className="animate-fade-up">
            <span
              className="inline-block text-xs font-semibold tracking-widest uppercase px-4 py-2 rounded-full mb-6"
              style={{ background: 'rgba(42,184,200,0.12)', color: 'var(--brand-dark)' }}
            >
              Premium Skin Care in Karachi
            </span>
            <h1
              className="text-5xl md:text-6xl lg:text-7xl font-light leading-[1.08] mb-6"
              style={{ fontFamily: 'var(--font-cormorant)', color: '#0d4a52' }}
            >
              Your Skin
              <br />
              <em>Deserves the</em>
              <br />
              <span style={{ color: 'var(--brand)' }}>Best Care</span>
            </h1>
            <p className="text-slate-600 text-lg leading-relaxed mb-10 max-w-md">
              Expert dermatological treatments personalized for your unique skin. Trusted by thousands of clients across Karachi.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/book" className="btn-primary text-base px-8 py-4">
                Book Appointment <ArrowRight size={18} />
              </Link>
              <Link href="/services" className="btn-outline text-base px-8 py-4">
                Our Services
              </Link>
            </div>
          </div>

          {/* Hero image placeholder with floating card */}
          <div className="relative hidden md:flex justify-center items-center animate-fade-in">
            <div
              className="w-80 h-96 rounded-3xl flex items-center justify-center animate-float"
              style={{ background: 'linear-gradient(145deg, var(--brand-light), var(--brand-dark))' }}
            >
              <img src="/logo.png" alt="Lohana Skin Care" className="w-52 h-auto brightness-0 invert" />
            </div>
            {/* Floating stats card */}
            <div className="absolute -bottom-4 -left-8 bg-white rounded-2xl shadow-xl p-5 flex items-center gap-4">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center"
                style={{ background: 'var(--brand-pale)' }}
              >
                <Star size={22} style={{ color: 'var(--brand)' }} fill="currentColor" />
              </div>
              <div>
                <p className="font-display text-2xl font-semibold" style={{ color: 'var(--brand-dark)' }}>4.9/5</p>
                <p className="text-xs text-slate-500">From 500+ reviews</p>
              </div>
            </div>
            <div className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-xl p-4">
              <p className="text-xs font-semibold" style={{ color: 'var(--brand-dark)' }}>✅ Certified Dermatologists</p>
            </div>
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <section className="bg-teal-800 py-10">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="font-display text-4xl font-light text-white mb-1">{s.value}</p>
              <p className="text-teal-300 text-sm uppercase tracking-wider">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-brand text-sm font-semibold tracking-widest uppercase mb-3">Why Lohana</p>
            <h2 className="section-title">Where Science Meets Beauty</h2>
            <p className="text-slate-500 max-w-xl mx-auto leading-relaxed">
              We combine medical-grade expertise with a warm, welcoming environment for results you can see and feel.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Shield, title: 'Safe & Certified', desc: 'All treatments performed by certified dermatologists using FDA-approved products.' },
              { icon: Clock, title: 'Quick Results', desc: 'See visible improvements after your first session with our proven treatment protocols.' },
              { icon: Award, title: 'Award-Winning Care', desc: 'Recognized as one of Karachi\'s top skin clinics with consistent 5-star reviews.' },
            ].map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="card-hover rounded-2xl p-8 border border-teal-50 text-center"
                style={{ background: 'var(--brand-pale)' }}
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-5"
                  style={{ background: 'var(--brand)', boxShadow: '0 8px 24px rgba(42,184,200,0.3)' }}
                >
                  <Icon size={26} className="text-white" />
                </div>
                <h3 className="font-display text-2xl font-medium mb-3" style={{ color: '#0d4a52' }}>{title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES PREVIEW */}
      <section className="py-24" style={{ background: 'linear-gradient(180deg, #f0fafb, #e8f9fb)' }}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-14">
            <div>
              <p className="text-brand text-sm font-semibold tracking-widest uppercase mb-3">What We Offer</p>
              <h2 className="section-title mb-0">Our Treatments</h2>
            </div>
            <Link href="/services" className="btn-outline mt-6 md:mt-0">
              View All Services <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s) => (
              <div
                key={s.title}
                className="card-hover bg-white rounded-2xl p-7 shadow-sm border border-teal-50"
              >
                <span className="text-4xl block mb-4">{s.icon}</span>
                <h3 className="font-display text-xl font-medium mb-2" style={{ color: '#0d4a52' }}>{s.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-brand text-sm font-semibold tracking-widest uppercase mb-3">Client Love</p>
            <h2 className="section-title">What Our Clients Say</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t) => (
              <div key={t.name} className="card-hover bg-slate-50 rounded-2xl p-8 border border-teal-50">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} size={16} style={{ color: 'var(--brand)' }} fill="currentColor" />
                  ))}
                </div>
                <p className="text-slate-600 text-sm leading-relaxed mb-6 italic">"{t.text}"</p>
                <p className="font-semibold text-sm" style={{ color: 'var(--brand-dark)' }}>{t.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section
        className="py-20 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, var(--brand-dark), var(--brand))' }}
      >
        <div className="max-w-3xl mx-auto px-6 text-center relative z-10">
          <h2 className="font-display text-4xl md:text-5xl font-light text-white mb-5">
            Ready for Radiant Skin?
          </h2>
          <p className="text-teal-100 text-lg mb-10 leading-relaxed">
            Book your consultation today and start your journey to healthy, glowing skin.
          </p>
          <Link
            href="/book"
            className="inline-flex items-center gap-2 bg-white font-semibold px-10 py-4 rounded-full transition-all duration-300 hover:shadow-2xl"
            style={{ color: 'var(--brand-dark)' }}
          >
            Book Your Appointment <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
