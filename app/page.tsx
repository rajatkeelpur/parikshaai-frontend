"use client";
import { useState } from "react";

export default function Home() {
  const [activeTag, setActiveTag] = useState("Sab Exams");

  const exams = ["Sab Exams","SSC","UPSC","Police","Banking","Teaching","Defence","Railways"];
  
  const features = [
    { icon: "🎯", title: "Live Vacancy Tracker", desc: "Degree daalo — sari relevant vacancies ek jagah. B.Tech ko NIC/ISRO bhi dikhata hai.", badge: "1200+ Live" },
    { icon: "📰", title: "Daily Current Affairs", desc: "The Hindu ka exam-filtered digest. Har news ke saath exam angle — 5 min mein done.", badge: "Live Today" },
    { icon: "📖", title: "Editorial Decoder", desc: "Mushkil editorials simple Hinglish mein. Background + exam angle + answer practice.", badge: "GS Ready" },
    { icon: "🧠", title: "Desi Concept Explainer", desc: "GDP explained via chai dukaan. Polity via village panchayat. Graphics ke saath.", badge: "New!" },
    { icon: "📸", title: "Notes Scanner", desc: "Handwritten notes ka photo khicho — AI MCQs banata hai, PYQ match karta hai.", badge: "OCR Powered" },
    { icon: "🏆", title: "Rank Predictor AI", desc: "Score daalo — estimated rank, selection probability aur improvement roadmap.", badge: "India First" },
    { icon: "⚡", title: "Tukka Tricks Engine", desc: "Last 10 questions nahi pata? Elimination se 4-6 marks pakke.", badge: "+6 Marks" },
    { icon: "📝", title: "Auto Form Fill", desc: "Ek baar profile banao — sab forms auto bhar jaate hain. Photo fix, sign capture.", badge: "Save 3hrs" },
    { icon: "🤝", title: "Accountability Partner", desc: "Subah 7 baje plan, raat 9 baje check-in. Streak tracker — dost jaisa.", badge: "WA + TG" },
  ];

  const stats = [
    { num: "2.4L+", label: "Active Students" },
    { num: "89%", label: "Selection Rate" },
    { num: "1,200+", label: "Live Vacancies" },
    { num: "20+", label: "AI Features" },
  ];

  const tags = ["SSC CGL","UPSC","UP Police","CTET","Banking PO","Army","DSSSB","NIC Officer","ISRO"];

  return (
    <main className="min-h-screen bg-[#0A0F1E] text-white font-sans">

      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 flex items-center justify-between px-6 md:px-12 py-4 bg-[#0A0F1E]/90 backdrop-blur border-b border-orange-500/30">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-orange-500 rounded-lg flex items-center justify-center font-black text-lg">P</div>
          <span className="text-lg font-bold tracking-tight">Pariksha<span className="text-orange-500">AI</span></span>
        </div>
        <div className="hidden md:flex gap-6 text-sm font-semibold text-blue-200">
          {["Vacancies","Mock Tests","Current Affairs","Study Notes"].map(item => (
            <a key={item} href="#" className="hover:text-orange-400 transition">{item}</a>
          ))}
        </div>
        <button className="bg-orange-500 hover:bg-orange-400 px-4 py-2 rounded-lg font-bold text-sm transition">
          Free Shuru Karo
        </button>
      </nav>

      {/* HERO */}
      <section className="relative px-6 md:px-12 py-20 max-w-6xl mx-auto overflow-hidden">
        {/* Background glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 bg-orange-500/20 border border-orange-500/40 text-orange-400 px-4 py-2 rounded-full text-xs font-bold mb-6 uppercase tracking-wider">
            <span className="w-2 h-2 bg-orange-500 rounded-full animate-pulse" />
            India Ka Pehla AI Sarkari Exam Platform
          </div>

          <h1 className="text-4xl md:text-6xl font-black leading-tight mb-4">
            Sarkari Naukri Ka Sapna?
            <br />
            <span className="text-orange-500">AI Karegi Poori Taiyari.</span>
          </h1>

          <p className="text-blue-300 text-lg mb-8 max-w-2xl leading-relaxed">
            Live vacancies, AI mock tests, current affairs, rank predictor, auto form fill — 
            sab kuch ek jagah. Hinglish mein. Desi examples ke saath.
          </p>

          {/* Search */}
          <div className="flex max-w-xl mb-8 rounded-xl overflow-hidden border-2 border-orange-500 shadow-lg shadow-orange-500/20">
            <input
              type="text"
              placeholder="Degree ya exam likho... SSC CGL, B.Tech CS..."
              className="flex-1 px-5 py-4 bg-white text-gray-800 text-sm outline-none"
            />
            <button className="bg-orange-500 hover:bg-orange-400 px-6 font-bold text-sm transition whitespace-nowrap">
              AI Se Dhundho
            </button>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-12">
            {tags.map(tag => (
              <span
                key={tag}
                onClick={() => setActiveTag(tag)}
                className={`px-3 py-1 rounded-lg text-sm font-semibold cursor-pointer border transition
                  ${activeTag === tag 
                    ? "bg-orange-500 border-orange-500 text-white" 
                    : "bg-white/5 border-white/10 text-blue-200 hover:bg-orange-500/20 hover:border-orange-500"
                  }`}
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Stats */}
          <div className="flex gap-10 flex-wrap">
            {stats.map(s => (
              <div key={s.label}>
                <div className="text-3xl font-black text-yellow-400">{s.num}</div>
                <div className="text-sm text-blue-400 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXAM STRIP */}
      <div className="bg-orange-500 px-6 py-3 flex items-center gap-3 overflow-x-auto scrollbar-hide">
        <span className="font-bold text-sm whitespace-nowrap">Quick Filter:</span>
        {exams.map(exam => (
          <span
            key={exam}
            onClick={() => setActiveTag(exam)}
            className={`px-4 py-1 rounded-lg text-sm font-bold cursor-pointer transition whitespace-nowrap
              ${activeTag === exam ? "bg-white text-orange-500" : "bg-white/20 hover:bg-white hover:text-orange-500"}`}
          >
            {exam}
          </span>
        ))}
      </div>

      {/* FEATURES */}
      <section className="px-6 md:px-12 py-20 max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <span className="bg-orange-500/20 text-orange-400 px-4 py-1 rounded-full text-xs font-black uppercase tracking-wider">
            20 Powerful AI Features
          </span>
          <h2 className="text-3xl md:text-4xl font-black mt-4 mb-3">
            Jo Kisi Aur Platform Pe{" "}
            <span className="text-orange-500">Nahi Milega</span>
          </h2>
          <p className="text-blue-400 text-base">
            Khan Academy + Duolingo + Magoosh + Anki — sab ek jagah, India ke liye
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {features.map(f => (
            <div
              key={f.title}
              className="group bg-white/3 border border-white/8 rounded-2xl p-6 hover:border-orange-500/60 hover:bg-orange-500/5 transition-all duration-300 cursor-pointer"
            >
              <div className="text-3xl mb-4">{f.icon}</div>
              <h3 className="font-black text-base mb-2 group-hover:text-orange-400 transition">{f.title}</h3>
              <p className="text-blue-300 text-sm leading-relaxed mb-4">{f.desc}</p>
              <span className="bg-orange-500/15 text-orange-400 text-xs font-bold px-3 py-1 rounded-full border border-orange-500/20">
                {f.badge}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="px-6 md:px-12 py-16 bg-white/2 border-y border-white/5">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-black text-center mb-10">
            Unhi Ki Zubani <span className="text-orange-500">Suno</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { name: "Rahul Yadav", role: "SSC CGL Selected ✓", text: "Rank Predictor ne meri life badal di. Ab pata hai ki exactly kahan mehnat karni hai!", avatar: "R" },
              { name: "Priya Sharma", role: "UPSC Aspirant", text: "The Hindu 2 ghante lagti thi padhne mein — Speed Reading AI ne 15 min kar diya!", avatar: "P" },
              { name: "Aman Verma", role: "NIC Officer Selected ✓", text: "Mujhe pata hi nahi tha NIC mein apply kar sakta hoon B.Tech se. ParikshaAI ne bataya!", avatar: "A" },
            ].map(t => (
              <div key={t.name} className="bg-white/5 border border-white/10 rounded-2xl p-6">
                <div className="text-yellow-400 text-sm mb-3">★★★★★</div>
                <p className="text-blue-200 text-sm leading-relaxed mb-5 italic">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-orange-500 flex items-center justify-center font-black text-sm">
                    {t.avatar}
                  </div>
                  <div>
                    <div className="font-bold text-sm">{t.name}</div>
                    <div className="text-xs text-blue-400">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-orange-600 to-orange-500 px-6 py-20 text-center">
        <h2 className="text-3xl md:text-4xl font-black mb-3">
          Aaj Se Shuru Karo — Bilkul Free
        </h2>
        <p className="text-orange-100 text-lg mb-8">
          1 lakh+ students pehle se padh rahe hain. Tu kab aa raha hai?
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <button className="bg-white text-orange-600 font-black px-8 py-4 rounded-xl hover:scale-105 transition shadow-xl">
            Free Account Banao
          </button>
          <button className="border-2 border-white text-white font-bold px-8 py-4 rounded-xl hover:bg-white/10 transition">
            WhatsApp Bot Try Karo
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#060A14] px-6 py-10 text-center border-t border-orange-500/20">
        <div className="text-xl font-black mb-2">
          Pariksha<span className="text-orange-500">AI</span>
        </div>
        <p className="text-blue-500 text-sm">India Ka Pehla World-Class Sarkari Exam AI Platform</p>
        <p className="text-blue-700 text-xs mt-4">© 2025 ParikshaAI — Made with ❤️ for India</p>
      </footer>

    </main>
  );
}