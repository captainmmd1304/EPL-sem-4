import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingBag, Store, TrendingUp, ShieldCheck, Heart, Sparkles, ArrowRight, CheckCircle2 } from 'lucide-react';

const FadeIn = ({ children, delay = 0 }: { children: React.ReactNode, delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.6, delay }}
  >
    {children}
  </motion.div>
);

const LandingPage = () => {
  return (
    <div className="bg-ivory-100 min-h-screen font-sans text-charcoal-900 overflow-hidden">
      
      {/* Hero Section */}
      <section className="relative pt-24 pb-24 lg:pt-36 lg:pb-32 overflow-hidden mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="absolute top-0 right-0 -mr-40 -mt-20 w-[600px] h-[600px] bg-rose-200/30 rounded-full blur-3xl opacity-50 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 -ml-40 blur-3xl opacity-40 pointer-events-none w-[500px] h-[500px] bg-gold-200/20 rounded-full"></div>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <span className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-rose-100/80 border border-rose-200 text-plum-900 text-sm font-bold tracking-wider uppercase mb-8 shadow-sm">
              <Sparkles className="w-4 h-4 text-rose-500" /> India's Premier Boutique Marketplace
            </span>
            <h1 className="text-5xl lg:text-7xl font-heading font-bold text-plum-900 leading-[1.1] mb-8 tracking-tight">
              Curated fashion, <br />
              <span className="text-charcoal-900 font-light italic">crafted with soul.</span>
            </h1>
            <p className="text-lg md:text-xl text-charcoal-800/90 mb-10 leading-relaxed max-w-xl font-medium">
              Discover unique ethnic wear and handcrafted fashion from independent Indian boutiques. Or bring your home-based fashion business online and sell to millions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/marketplace" className="btn-primary group">
                <ShoppingBag className="w-5 h-5 mr-2 group-hover:-translate-y-0.5 transition-transform" />
                Shop Boutiques
              </Link>
              <Link to="/seller/onboarding" className="btn-secondary group">
                <Store className="w-5 h-5 mr-2 text-plum-700" />
                Open Your Store
              </Link>
            </div>
            <div className="mt-10 flex items-center gap-4 text-sm text-charcoal-800 font-medium">
              <div className="flex -space-x-3">
                <img className="w-10 h-10 rounded-full border-2 border-ivory-100 object-cover" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80" alt="Customer" />
                <img className="w-10 h-10 rounded-full border-2 border-ivory-100 object-cover" src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&q=80" alt="Customer" />
                <img className="w-10 h-10 rounded-full border-2 border-ivory-100 object-cover" src="https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=100&q=80" alt="Customer" />
              </div>
              <p>Trusted by <span className="text-plum-900 font-bold">10,000+</span> shoppers & sellers</p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative lg:h-[600px] flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-lg aspect-[4/5] rounded-[2rem] rounded-tr-[6rem] overflow-hidden shadow-2xl ring-1 ring-plum-100">
              <img 
                src="https://images.unsplash.com/photo-1617300755919-4809a83852ca?auto=format&fit=crop&w=800&q=80" 
                alt="Elegant Indian Ethnic Wear" 
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/80 via-charcoal-900/20 to-transparent"></div>
              <div className="absolute bottom-8 left-8 right-8 text-white">
                <p className="font-heading font-medium text-xl mb-1 flex items-center gap-2">
                  <Heart className="w-5 h-5 text-rose-300 fill-rose-300" />
                  Staff Pick
                </p>
                <p className="text-sm text-ivory-100">Handwoven Silk Sari by <span className="font-semibold underline decoration-gold-400 underline-offset-4">Aanya Boutique</span></p>
              </div>
            </div>
            
            {/* Floating Badge */}
            <div className="absolute top-12 -left-6 bg-white p-4 rounded-xl shadow-lg border border-plum-50 flex items-center gap-4 animate-bounce" style={{ animationDuration: '3s' }}>
              <div className="bg-green-100 p-2 rounded-full">
                <CheckCircle2 className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">Just Sold</p>
                <p className="text-sm font-bold text-charcoal-900">Banarasi Lehenga</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why BoutiqueKart Section */}
      <section className="bg-charcoal-900 text-ivory-100 py-32 relative overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-500/20 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <FadeIn>
            <div className="text-center max-w-3xl mx-auto mb-20">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6 text-white tracking-tight">
                Redefining the boutique experience.
              </h2>
              <p className="text-gray-400 text-lg md:text-xl font-light">
                We bridge the gap between talented regional designers and fashion-conscious shoppers across India. Not just another marketplace—a community.
              </p>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            <FadeIn delay={0.1}>
              <div className="bg-charcoal-800/40 p-10 rounded-3xl border border-charcoal-700 hover:border-gold-500/30 transition-all duration-500 hover:-translate-y-1 hover:bg-charcoal-800/80 group">
                <ShieldCheck className="w-14 h-14 text-gold-500 mb-8 group-hover:scale-110 transition-transform duration-500" />
                <h3 className="text-2xl font-heading font-bold text-white mb-4">Verified Authenticity</h3>
                <p className="text-gray-400 leading-relaxed font-light">
                  Every boutique is hand-vetted. We ensure you get genuine, high-quality handcrafted fashion, not factory mass productions.
                </p>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="bg-charcoal-800/40 p-10 rounded-3xl border border-charcoal-700 hover:border-gold-500/30 transition-all duration-500 hover:-translate-y-1 hover:bg-charcoal-800/80 group">
                <Sparkles className="w-14 h-14 text-gold-500 mb-8 group-hover:scale-110 transition-transform duration-500" />
                <h3 className="text-2xl font-heading font-bold text-white mb-4">Curated Aesthetics</h3>
                <p className="text-gray-400 leading-relaxed font-light">
                  Our platform focuses on elegance. No cluttered UI, just beautiful products presented in an editorial, premium layout.
                </p>
              </div>
            </FadeIn>
            <FadeIn delay={0.3}>
              <div className="bg-charcoal-800/40 p-10 rounded-3xl border border-charcoal-700 hover:border-gold-500/30 transition-all duration-500 hover:-translate-y-1 hover:bg-charcoal-800/80 group">
                <TrendingUp className="w-14 h-14 text-gold-500 mb-8 group-hover:scale-110 transition-transform duration-500" />
                <h3 className="text-2xl font-heading font-bold text-white mb-4">Empowering Sellers</h3>
                <p className="text-gray-400 leading-relaxed font-light">
                  We provide home-based businesses with enterprise-grade tools: logistics, payments, and AI-driven growth insights.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* For Sellers Split Section */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <FadeIn>
            <div className="relative">
              <div className="absolute inset-0 bg-rose-200 rounded-3xl transform -rotate-3 scale-105"></div>
              <img 
                src="https://images.unsplash.com/photo-1595777457583-95e059f581ce?auto=format&fit=crop&w=800&q=80" 
                alt="Boutique Owner" 
                className="relative rounded-3xl shadow-xl w-full object-cover aspect-[4/3]"
              />
            </div>
          </FadeIn>
          <FadeIn delay={0.2}>
            <div>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-plum-900 mb-6">
                Turn your Instagram page into a scalable business.
              </h2>
              <p className="text-lg text-charcoal-800 mb-8">
                Stop managing orders in DMs. BoutiqueKart gives you a professional storefront, integrated Razorpay payments, automated shipping via Delhivery, and smart insights to grow your revenue.
              </p>
              
              <ul className="space-y-4 mb-10">
                {[
                  "Zero technical knowledge required",
                  "Automated catalog management",
                  "Next-day settlement to your bank",
                  "AI insights on trending colors & sizes"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-plum-700 shrink-0" />
                    <span className="text-charcoal-900 font-medium">{item}</span>
                  </li>
                ))}
              </ul>

              <Link to="/seller/onboarding" className="inline-flex items-center text-plum-700 font-bold hover:text-plum-900 transition-colors group text-lg">
                Start selling today <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Testimonial / Social Proof */}
      <section className="bg-rose-50 py-24 border-y border-rose-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn>
            <h2 className="text-3xl font-heading font-bold text-plum-900 mb-12">Loved by creators across India</h2>
          </FadeIn>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <FadeIn delay={0.1}>
              <div className="bg-white p-8 rounded-2xl shadow-sm text-left relative">
                <div className="absolute -top-4 -left-4 text-gold-400">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor"><path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/></svg>
                </div>
                <p className="text-charcoal-800 text-lg mb-6 relative z-10 italic">
                  "Moving from WhatsApp orders to BoutiqueKart changed everything. My revenue tripled in two months because customers finally trusted my brand's checkout process."
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-plum-100 rounded-full flex items-center justify-center text-plum-900 font-bold text-xl">S</div>
                  <div>
                    <h4 className="font-bold text-plum-900">Surabhi Creations</h4>
                    <p className="text-sm text-charcoal-800">Jaipur, Rajasthan</p>
                  </div>
                </div>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="bg-white p-8 rounded-2xl shadow-sm text-left relative">
                <div className="absolute -top-4 -left-4 text-gold-400">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor"><path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/></svg>
                </div>
                <p className="text-charcoal-800 text-lg mb-6 relative z-10 italic">
                  "As a shopper, I love discovering these hidden gems. The quality is phenomenal, and I know I'm supporting a small women-led business directly."
                </p>
                <div className="flex items-center gap-4">
                  <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=100&q=80" alt="Shopper" className="w-12 h-12 rounded-full object-cover" />
                  <div>
                    <h4 className="font-bold text-plum-900">Ananya Sharma</h4>
                    <p className="text-sm text-charcoal-800">Verified Buyer</p>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-24 text-center px-4 max-w-4xl mx-auto">
        <FadeIn>
          <h2 className="text-4xl lg:text-5xl font-heading font-bold text-plum-900 mb-6">Ready to discover elegance?</h2>
          <p className="text-xl text-charcoal-800 mb-10">Join thousands of shoppers finding their unique style daily.</p>
          <Link to="/marketplace" className="btn-primary text-lg px-8 py-4 w-full sm:w-auto">
            Explore Marketplace Now
          </Link>
        </FadeIn>
      </section>

    </div>
  );
};

export default LandingPage;
