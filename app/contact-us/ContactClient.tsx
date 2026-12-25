"use client";
import React, { useState, ChangeEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from "@/app/components/Footer";
import { trackLead } from "@/app/lib/analytics";
import { SITE } from "@/app/lib/site";
import { imgProps, type ImageKey } from "@/app/lib/images";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [formStatus, setFormStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus("loading");

    try {
      const res = await fetch("https://formspree.io/f/xpqnnbgn", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setFormStatus("success");
        trackLead("contact_form");
        setFormData({ name: '', email: '', phone: '', message: '' });
      } else {
        setFormStatus("error");
      }
    } catch {
      setFormStatus("error");
    }
  };

  return (
    <main className="min-h-screen bg-white selection:bg-[#FFA524] selection:text-white">
      <Navbar />

      {/* --- 1. HERO SECTION --- */}
      <section className="relative min-h-[50vh] pt-[72px] pb-24 sm:pt-[110px] flex items-center bg-[#004381] overflow-hidden">
        <img 
          {...imgProps("mountain-lake", { width: 1600, sizes: "100vw", priority: true })} 
          className="absolute inset-0 w-full h-full object-cover opacity-40 grayscale-[30%]"
         
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#004381] to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 w-full pt-6">
          <h1 className="text-5xl sm:text-6xl font-black text-white mb-4 uppercase tracking-tighter">
            Contact <span className="text-[#FFA524]">Us</span>
            <span className="block mt-3 text-lg md:text-2xl font-bold normal-case tracking-normal text-white/90">Dream India Travel – Himachal travel agency in Mandi</span>
          </h1>
          <nav className="flex items-center gap-4 text-[10px] font-bold tracking-widest text-white/60 uppercase">
            <a href="/" className="hover:text-[#FFA524] transition-colors underline underline-offset-2">Home</a>
            <span className="text-white/20">/</span>
            <span className="text-white">Contact</span>
          </nav>
        </div>
      </section>

      {/* --- 2. INFO CARDS --- */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 -mt-16 relative z-30">
        <div className="flex flex-wrap justify-center gap-8">
          {[
            { 
  icon: "📞", 
  label: "Enquiry Line", 
  info: <>{SITE.phones.map((p) => (
                <span key={p.e164} className="block"><a href={`tel:${p.e164}`} className="hover:text-[#FFA524] transition-colors whitespace-nowrap">{p.display}</a>{" "}</span>
              ))}
              <a href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent("Hello! I'm interested in booking a tour with Dream India Travel.")}`} target="_blank" rel="noopener noreferrer" className="md:hidden mt-2 inline-block bg-green-700 text-white text-sm font-bold px-4 py-2 rounded-lg">Chat on WhatsApp</a></>, 
  color: "border-[#FFA524]" 
},
            { 
              icon: "📍", 
              label: "Our Office", 
              info: <span className="block text-base font-bold leading-snug">{SITE.address.oneLine}</span>, 
              color: "border-[#004381]" 
            },
            { 
              icon: "✉️", 
              label: "Official Email", 
              info: <a href="mailto:info@dreamindiatravel.com" className="hover:text-[#00AEEF] transition-colors text-[15px] sm:text-lg break-words">info@dreamindiatravel.com</a>, 
              color: "border-[#00AEEF]" 
            },
          ].map((card, i) => (
            <div key={i} className={`bg-white shadow-2xl p-6 sm:p-8 rounded-[2rem] flex items-center space-x-4 sm:space-x-6 border-b-8 ${card.color} hover:-translate-y-2 transition-all duration-300 w-full md:w-[45%] lg:w-[40%]`}>
              <div className="text-4xl bg-slate-50 w-14 h-14 sm:w-16 sm:h-16 shrink-0 flex items-center justify-center rounded-2xl">{card.icon}</div>
              <div className="min-w-0">
                <h3 className="font-black text-slate-400 text-[10px] uppercase tracking-[0.2em] mb-1">{card.label}</h3>
                <div className="text-slate-900 font-black text-lg tracking-tight">{card.info}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- 3. FORM SECTION --- */}
      <section className="py-32 max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
        <div className="space-y-8">
          <div>
            <h2 className="text-5xl font-black text-[#004381] uppercase tracking-tighter leading-none mb-4">
              Get In <span className="text-[#FFA524]">Touch</span>
            </h2>
            <p className="text-slate-500 font-medium italic border-l-4 border-[#FFA524] pl-6">
              Our experts are ready to craft your personalized Himalayan itinerary.
            </p>
          </div>

          {/* ── Success State ── */}
          {formStatus === "success" ? (
            <div className="py-16 flex flex-col items-start gap-6">
              <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center">
                <CheckCircle2 className="text-green-500" size={40} />
              </div>
              <h3 className="text-3xl font-black text-[#004381] uppercase tracking-tight">Message Sent!</h3>
              <p className="text-slate-500 font-medium">Thank you for reaching out! Our team will respond shortly.</p>
              <button
                onClick={() => setFormStatus("idle")}
                className="text-sm font-black uppercase tracking-widest text-[#FFA524] hover:underline"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-10">
              <div className="border-b-2 border-slate-100 focus-within:border-[#FFA524] transition-colors pb-2">
                <label className="block text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2">Full Name</label>
                <input 
                  type="text" 
                  name="name" 
                  required 
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full bg-transparent text-xl font-bold outline-none" 
                  placeholder="Your Name" 
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="border-b-2 border-slate-100 focus-within:border-[#00AEEF] transition-colors pb-2">
                  <label className="block text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2">Email Address</label>
                  <input 
                    type="email" 
                    name="email" 
                    required 
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full bg-transparent text-xl font-bold outline-none" 
                    placeholder="mail@example.com" 
                  />
                </div>
                <div className="border-b-2 border-slate-100 focus-within:border-[#FFA524] transition-colors pb-2">
                  <label className="block text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2">Phone Number</label>
                  <input 
                    type="tel" 
                    name="phone" 
                    required 
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full bg-transparent text-xl font-bold outline-none" 
                    placeholder="+91 00000 00000" 
                  />
                </div>
              </div>

              <div className="space-y-4">
                <label className="block text-[9px] font-black text-slate-400 uppercase tracking-widest">Message Details</label>
                <textarea 
                  name="message" 
                  required 
                  rows={5} 
                  value={formData.message}
                  onChange={handleInputChange}
                  className="w-full bg-slate-50 p-6 rounded-[1.5rem] outline-none focus:ring-2 focus:ring-[#FFA524] transition-all resize-none font-bold" 
                  placeholder="Tell us about your dream destination..." 
                />
              </div>

              {formStatus === "error" && (
                <p className="text-red-500 text-sm font-bold">
                  Something went wrong. Please try again.
                </p>
              )}

              <button
                type="submit"
                disabled={formStatus === "loading"}
                className="bg-[#FFA524] text-white px-12 py-5 rounded-2xl font-black text-xs tracking-[0.3em] uppercase hover:bg-[#004381] transition-all shadow-xl shadow-[#FFA524]/20 active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {formStatus === "loading" ? "SENDING..." : "SEND MESSAGE"}
              </button>
            </form>
          )}
        </div>

        <div className="hidden lg:block">
          <div className="relative group">
            <div className="absolute inset-0 bg-[#FFA524] rounded-[3rem] rotate-3 group-hover:rotate-6 transition-transform duration-500" />
            <img 
              {...imgProps("shimla-ridge", { width: 1600, sizes: "100vw" })} 
              className="relative rounded-[3rem] shadow-2xl grayscale group-hover:grayscale-0 transition-all duration-700 h-[650px] w-full object-cover"
             
            />
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default ContactPage;