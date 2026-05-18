import Link from 'next/link';
import { ArrowRight, Clock } from 'lucide-react';

const posts = [
  {
    slug: 'summer-skincare-tips',
    title: '10 Essential Summer Skin Care Tips',
    excerpt: 'Protect your skin from harsh UV rays, heat, and humidity this summer with these dermatologist-approved tips.',
    category: 'Skin Tips',
    date: 'May 10, 2025',
    readTime: '4 min read',
    emoji: '☀️',
  },
  {
    slug: 'acne-myths',
    title: '5 Common Acne Myths — Busted',
    excerpt: 'From chocolate causing pimples to toothpaste as a spot treatment — we debunk the most persistent acne myths.',
    category: 'Acne',
    date: 'April 22, 2025',
    readTime: '5 min read',
    emoji: '🔍',
  },
  {
    slug: 'anti-aging-guide',
    title: 'Your Complete Anti-Aging Skin Care Guide',
    excerpt: "Start your anti-aging routine at any age. Here's everything you need to know about retinols, peptides, and more.",
    category: 'Anti-Aging',
    date: 'April 5, 2025',
    readTime: '7 min read',
    emoji: '💎',
  },
  {
    slug: 'hydration-importance',
    title: 'Why Skin Hydration Is Non-Negotiable',
    excerpt: 'Dry skin is more than cosmetic. Learn how proper hydration improves your skin barrier and prevents long-term damage.',
    category: 'Skin Health',
    date: 'March 18, 2025',
    readTime: '3 min read',
    emoji: '💧',
  },
  {
    slug: 'chemical-peels-explained',
    title: 'Chemical Peels: What to Expect',
    excerpt: 'Nervous about your first chemical peel? This guide covers everything from types of peels to aftercare and results.',
    category: 'Treatments',
    date: 'March 2, 2025',
    readTime: '6 min read',
    emoji: '🧪',
  },
  {
    slug: 'spf-everyday',
    title: 'Why You Should Wear SPF Every Single Day',
    excerpt: "Even on cloudy days indoors — UV radiation reaches your skin. Here's the science behind daily sun protection.",
    category: 'Skin Tips',
    date: 'February 14, 2025',
    readTime: '4 min read',
    emoji: '🛡️',
  },
];

const categories = ['All', 'Skin Tips', 'Acne', 'Anti-Aging', 'Skin Health', 'Treatments'];

export default function BlogPage() {
  return (
    <>
      {/* Header */}
      <section
        className="pt-36 pb-20 text-center"
        style={{ background: 'linear-gradient(135deg, #e8f9fb 0%, #c8f0f5 100%)' }}
      >
        <div className="max-w-xl mx-auto px-6">
          <p className="text-brand text-sm font-semibold tracking-widest uppercase mb-3">Expert Insights</p>
          <h1 className="section-title">Skin Care Blog</h1>
          <p className="text-slate-500 leading-relaxed">Tips, guides, and expert advice from our dermatologists.</p>
        </div>
      </section>

      {/* Category filter (static display) */}
      <section className="py-8 bg-white border-b border-teal-50">
        <div className="max-w-6xl mx-auto px-6 flex gap-3 flex-wrap justify-center">
          {categories.map((c) => (
            <span
              key={c}
              className="px-5 py-2 rounded-full text-sm font-medium cursor-pointer transition-all duration-200"
              style={c === 'All'
                ? { background: 'var(--brand)', color: 'white' }
                : { background: 'var(--brand-pale)', color: 'var(--brand-dark)' }
              }
            >
              {c}
            </span>
          ))}
        </div>
      </section>

      {/* Posts grid */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((p) => (
              <article key={p.slug} className="card-hover rounded-2xl border border-teal-100 overflow-hidden bg-white">
                {/* Thumbnail */}
                <div
                  className="h-44 flex items-center justify-center text-6xl"
                  style={{ background: 'var(--brand-pale)' }}
                >
                  {p.emoji}
                </div>
                <div className="p-7">
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className="text-xs font-semibold px-3 py-1 rounded-full"
                      style={{ background: 'rgba(42,184,200,0.12)', color: 'var(--brand-dark)' }}
                    >
                      {p.category}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-slate-400">
                      <Clock size={12} /> {p.readTime}
                    </span>
                  </div>
                  <h2 className="font-display text-xl mb-2 leading-tight" style={{ color: '#0d4a52' }}>
                    {p.title}
                  </h2>
                  <p className="text-slate-500 text-sm leading-relaxed mb-5">{p.excerpt}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-400">{p.date}</span>
                    <Link
                      href={`/blog/${p.slug}`}
                      className="text-sm font-medium flex items-center gap-1 transition-colors"
                      style={{ color: 'var(--brand)' }}
                    >
                      Read More <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16" style={{ background: 'linear-gradient(135deg, var(--brand-dark), var(--brand))' }}>
        <div className="max-w-2xl mx-auto px-6 text-center">
          <h2 className="font-display text-3xl text-white mb-3">Get Skin Tips in Your Inbox</h2>
          <p className="text-teal-100 mb-8 text-sm">Weekly skin care advice from our dermatologists — no spam, ever.</p>
          <div className="flex gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-5 py-3 rounded-full text-sm outline-none border-0"
            />
            <button className="bg-white text-brand-dark font-semibold px-6 py-3 rounded-full text-sm whitespace-nowrap transition-all hover:shadow-lg"
              style={{ color: 'var(--brand-dark)' }}>
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
