import Link from 'next/link';
import { ArrowRight, Award, Heart, Users } from 'lucide-react';

const team = [
  {
    name: 'Dr. Kc Lohana',
    role: 'Founder & Lead Dermatologist',
    bio: 'MBBS, DDVL — 12+ years of dermatology expertise. Trained at Aga Khan University Hospital.',
    emoji: '👩‍⚕️',
  },
  {
    name: 'Dr. Hira Malik',
    role: 'Senior Aesthetician',
    bio: 'Specialist in laser therapy and chemical peels with 8 years of clinical experience.',
    emoji: '💆‍♀️',
  },
  {
    name: 'Dr. Zara Ahmed',
    role: 'Skin Care Consultant',
    bio: 'Expert in acne management and anti-aging protocols. Certified by the British Skin Foundation.',
    emoji: '🔬',
  },
];

const values = [
  { icon: Heart, title: 'Patient-First Care', desc: 'Every treatment is personalized to your unique skin needs and goals.' },
  { icon: Award, title: 'Clinical Excellence', desc: 'We use only evidence-based treatments and FDA-approved products.' },
  { icon: Users, title: 'Trusted Community', desc: 'Over 5,000 clients trust us as their long-term skin care partner.' },
];

export default function AboutPage() {
  return (
    <>
      {/* Header */}
      <section
        className="pt-36 pb-20 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #e8f9fb 0%, #c8f0f5 100%)' }}
      >
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-brand text-sm font-semibold tracking-widest uppercase mb-3">Our Story</p>
            <h1 className="section-title">Dedicated to Your Skin's Health</h1>
            <p className="text-slate-600 leading-relaxed text-lg mb-6">
              Founded in 2012, Lohana Skin Care Clinic was born from a simple belief: everyone deserves
              healthy, radiant skin — backed by real science and delivered with genuine care.
            </p>
            <p className="text-slate-500 leading-relaxed mb-8">
              What started as a small consultation room has grown into Karachi's most trusted skin care
              destination, with a team of certified dermatologists and thousands of happy clients.
            </p>
            <Link href="/book" className="btn-primary">
              Meet Our Team <ArrowRight size={16} />
            </Link>
          </div>
          <div
            className="rounded-3xl p-10 flex items-center justify-center"
            style={{ background: 'linear-gradient(145deg, var(--brand-light), var(--brand-dark))' }}
          >
            <img src="/logo.png" alt="Lohana" className="w-52 brightness-0 invert" />
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="section-title">Our Core Values</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {values.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="card-hover text-center p-8 rounded-2xl" style={{ background: 'var(--brand-pale)' }}>
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-5"
                  style={{ background: 'var(--brand)' }}>
                  <Icon size={24} className="text-white" />
                </div>
                <h3 className="font-display text-2xl mb-3" style={{ color: '#0d4a52' }}>{title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20" style={{ background: 'linear-gradient(180deg, #f0fafb, #e8f9fb)' }}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="text-brand text-sm font-semibold tracking-widest uppercase mb-3">The Experts</p>
            <h2 className="section-title">Meet Our Team</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {team.map((m) => (
              <div key={m.name} className="card-hover bg-white rounded-2xl p-8 border border-teal-100 text-center">
                <div
                  className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-5 text-4xl"
                  style={{ background: 'var(--brand-pale)' }}
                >
                  {m.emoji}
                </div>
                <h3 className="font-display text-2xl mb-1" style={{ color: '#0d4a52' }}>{m.name}</h3>
                <p className="text-brand text-xs font-semibold uppercase tracking-wider mb-4">{m.role}</p>
                <p className="text-slate-500 text-sm leading-relaxed">{m.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-white text-center">
        <div className="max-w-xl mx-auto px-6">
          <h2 className="section-title">Start Your Skin Journey</h2>
          <p className="text-slate-500 mb-8">Book a consultation and let our experts create a personalized plan for you.</p>
          <Link href="/book" className="btn-primary text-base px-10 py-4">
            Book Appointment <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
