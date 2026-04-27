/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ShoppingBag, Star, Layout, Users, MessageCircle, ArrowRight, Instagram, Mail, MapPin } from 'lucide-react';

// --- Navbar ---
export const Navbar = () => (
  <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
    <div className="max-w-7xl mx-auto px-12 h-20 flex items-center justify-between">
      <div className="text-2xl font-black tracking-tighter text-gray-900">
        RAFI<span className="text-primary">KONVEKSI</span>
      </div>
      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-500">
        <a href="#home" className="text-primary">Home</a>
        <a href="#catalog" className="hover:text-primary transition-colors">Catalog</a>
        <a href="#portfolio" className="hover:text-primary transition-colors">Portfolio</a>
        <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
      </div>
      <button className="px-6 py-2.5 bg-gray-900 text-white text-sm font-semibold rounded-full hover:bg-gray-800 transition-all">
        Get Started
      </button>
    </div>
  </nav>
);

// --- Hero ---
export const Hero = () => (
  <section id="home" className="relative overflow-hidden pt-16 pb-32">
    {/* Abstract Background Shapes */}
    <div className="absolute top-[-100px] right-[-100px] w-[500px] h-[500px] bg-abstract-blur-top -z-10" />
    <div className="absolute bottom-[-150px] left-[-150px] w-[400px] h-[400px] bg-abstract-blur-bottom -z-10" />

    <div className="max-w-7xl mx-auto px-12">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-block px-3 py-1 mb-6 text-[10px] font-bold tracking-[0.2em] text-primary uppercase bg-blue-50 rounded-full w-fit">
            Premium Manufacturing
          </div>
          <h1 className="text-[64px] leading-[0.95] font-bold text-gray-900 mb-8 tracking-tight">
            Presisi dalam<br/>Setiap Jahitan
          </h1>
          <p className="text-lg text-gray-500 leading-relaxed max-w-[440px] mb-10">
            Crafting premium apparel with architectural precision. We transform textile into high-value identity for your brand.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="px-8 py-4 bg-accent text-white font-bold rounded-xl shadow-lg shadow-accent/20 flex items-center gap-2 hover:bg-green-600 transition-all">
              <MessageCircle size={20} />
              WhatsApp Us
            </button>
            <button className="px-8 py-4 border-2 border-blue-100 text-primary font-bold rounded-xl hover:bg-blue-50 transition-all">
              View Collections
            </button>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="rounded-[40px] overflow-hidden bg-white aspect-[4/5] shadow-2xl relative border border-gray-100 flex items-center justify-center p-8">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-transparent pointer-events-none" />
            <img 
              referrerPolicy="no-referrer"
              src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=1000" 
              alt="Premium Product" 
              className="w-full h-full object-cover rounded-2xl shadow-sm mix-blend-multiply opacity-90"
            />
          </div>
          {/* Floating Badge */}
          <div className="absolute top-10 -right-4 bg-white p-4 rounded-2xl shadow-xl border border-gray-50 flex items-center gap-3">
            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-accent">
              <Star size={20} fill="currentColor" />
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold text-gray-400">QC Passed</p>
              <p className="text-xs font-bold text-gray-800">High-End Finishing</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

// --- About ---
export const About = () => (
  <section className="py-24 bg-white border-y border-gray-100">
    <div className="max-w-7xl mx-auto px-12">
      <div className="text-[10px] font-bold tracking-[0.2em] uppercase text-primary mb-12">Tentang Kami</div>
      <div className="grid lg:grid-cols-2 gap-16 items-start">
        <div className="text-8xl md:text-[100px] font-black text-gray-100 leading-none tracking-tighter">
          RAFI<br />KONVEKSI
        </div>
        <div className="space-y-6">
          <h2 className="text-4xl font-bold text-gray-900 leading-snug tracking-tight">
            Expertly crafted custom apparel for visionary brands.
          </h2>
          <p className="text-lg text-gray-500 leading-relaxed">
            Rafi Konveksi adalah spesialis pakaian custom yang fokus pada kualitas jahitan premium dan fashion modern. Kami melayani seragam perusahaan, kaos brand, hingga merchandise komunitas dengan dedikasi penuh pada detail.
          </p>
          <div className="h-px w-20 bg-primary/20" />
          <p className="text-lg text-gray-500 leading-relaxed italic">
            "Kami percaya bahwa setiap jahitan adalah cerminan dari identitas brand Anda."
          </p>
        </div>
      </div>
    </div>
  </section>
);

// --- Catalog ---
const products = [
  { 
    title: "Jaket & Outer", 
    desc: "Premium Material, Workwear Spec",
    img: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=800"
  },
  { 
    title: "Kaos Polo", 
    desc: "Premium Cotton Performance",
    img: "https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?q=80&w=800"
  },
  { 
    title: "Kemeja PDL", 
    desc: "Tactical shirts with reinforced construction.",
    img: "https://images.unsplash.com/photo-1621072156002-e2fcced0b170?q=80&w=800"
  },
  { 
    title: "Hoodie & Sweatshirt", 
    desc: "Heavyweight fleece for maximum comfort.",
    img: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=800"
  },
];

export const Catalog = () => (
  <section id="catalog" className="py-24 bg-secondary">
    <div className="max-w-7xl mx-auto px-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
        <div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4 tracking-tight">Katalog Produk</h2>
          <p className="text-gray-400">Jelajahi spesifikasi pakaian high-end kami.</p>
        </div>
        <button className="text-primary font-bold text-sm tracking-widest uppercase flex items-center gap-2 group">
          Lihat Semua <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((item, idx) => (
          <motion.div 
            key={idx}
            whileHover={{ y: -8 }}
            className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100 flex flex-col"
          >
            <div className="aspect-[4/5] bg-gray-50 overflow-hidden relative p-4">
              <img 
                referrerPolicy="no-referrer"
                src={item.img} 
                alt={item.title} 
                className="w-full h-full object-cover rounded-2xl group-hover:scale-105 transition-transform duration-700" 
              />
            </div>
            <div className="p-8 pt-4">
              <h3 className="text-sm font-bold text-gray-900 mb-1">{item.title}</h3>
              <p className="text-[10px] text-gray-400 uppercase font-bold tracking-widest mb-6">{item.desc}</p>
              <button className="w-full py-3 bg-accent text-white font-bold rounded-lg hover:bg-green-600 transition-colors shadow-sm">
                WhatsApp Admin
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

// --- Portfolio ---
const achieves = [
  { title: "Corporate Uniform", desc: "Seragam eksklusif untuk 50+ perusahaan nasional.", icon: Layout },
  { title: "School Identity", desc: "Identitas sekolah yang modern dan tahan lama.", icon: Users },
  { title: "Community Merch", desc: "Merchandise unik untuk ratusan komunitas.", icon: Star },
];

export const Portfolio = () => (
  <section id="portfolio" className="py-24 bg-white">
    <div className="max-w-7xl mx-auto px-12">
      <div className="text-center mb-20">
        <h2 className="text-4xl font-bold mb-4 text-gray-900 tracking-tight">Rekam Jejak Kami</h2>
        <div className="w-12 h-1 bg-primary mx-auto rounded-full" />
      </div>
      <div className="grid md:grid-cols-3 gap-8">
        {achieves.map((item, idx) => (
          <div key={idx} className="group p-8 rounded-[32px] border border-gray-100 bg-secondary/50 hover:bg-white hover:shadow-xl transition-all">
            <div className="mb-8 text-primary group-hover:scale-110 transition-transform inline-block">
              <item.icon size={32} />
            </div>
            <h3 className="text-xl font-bold mb-3 text-gray-900">{item.title}</h3>
            <p className="text-gray-500 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// --- CTA Banner ---
export const CTA = () => (
  <section className="py-24">
    <div className="max-w-7xl mx-auto px-12">
      <div className="bg-primary rounded-[40px] px-12 py-16 text-white flex flex-col md:flex-row items-center justify-between gap-12 shadow-2xl shadow-primary/20 overflow-hidden relative">
        <div className="relative z-10 space-y-2 max-w-xl">
          <h2 className="text-4xl font-bold tracking-tight">Mari Mulai Kolaborasi Anda.</h2>
          <p className="text-blue-100 text-lg">Jasa konveksi terpercaya untuk instansi, sekolah, dan komunitas.</p>
        </div>
        <div className="relative z-10 flex flex-col items-center md:items-end gap-6">
          <div className="text-right hidden md:block">
            <p className="text-blue-200 text-[10px] uppercase font-bold tracking-widest mb-1">Official Inquiry</p>
            <p className="text-white font-medium">admin@rafikonveksi.com</p>
          </div>
          <button className="bg-accent text-white px-8 py-4 rounded-xl font-bold flex items-center gap-2 hover:bg-green-400 transition-all shadow-lg active:scale-95">
            <MessageCircle size={20} />
            WhatsApp Admin
          </button>
        </div>
        {/* Decor */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 left-0 w-64 h-32 bg-accent/20 -skew-y-12 transform -translate-x-1/2 translate-y-1/2" />
      </div>
    </div>
  </section>
);

// --- Footer ---
export const Footer = () => (
  <footer className="py-12 border-t border-gray-100 bg-white">
    <div className="max-w-7xl mx-auto px-12 flex flex-col md:flex-row items-center justify-between gap-8">
      <div className="font-bold text-xl tracking-tighter text-gray-900">
        RAFI<span className="text-primary">KONVEKSI</span>
      </div>
      <div className="text-gray-400 text-xs">
        © {new Date().getFullYear()} Rafi Konveksi. Made with precision in Indonesia.
      </div>
      <div className="flex items-center gap-6 text-gray-400">
        <a href="#" className="hover:text-primary transition-colors">Instagram</a>
        <a href="#" className="hover:text-primary transition-colors">WhatsApp</a>
        <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
      </div>
    </div>
  </footer>
);
