"use client";
import { useState, useEffect } from "react";

const categories = ["All", "SSC", "UPSC", "Police", "Banking", "Teaching", "Technical", "Railway"];

function getDaysLeft(dateStr) {
  if (!dateStr) return 999;
  const today = new Date();
  const last = new Date(dateStr);
  return Math.ceil((last - today) / (1000 * 60 * 60 * 24));
}

export default function Vacancies() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [aiQuery, setAiQuery] = useState("");
  const [aiResult, setAiResult] = useState("");
  const [aiLoading, setAiLoading] = useState(false);

  useEffect(() => {
    fetch("/api/vacancies")
      .then(r => r.json())
      .then(data => {
        setJobs(data.jobs || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const filtered = jobs.filter(v => {
    const matchCat = activeCategory === "All" || v.category === activeCategory;
    const matchSearch = search === "" ||
      v.title?.toLowerCase().includes(search.toLowerCase()) ||
      v.dept?.toLowerCase().includes(search.toLowerCase()) ||
      v.qualification?.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  async function askAI() {
    if (!aiQuery.trim()) return;
    setAiLoading(true);
    setAiResult("");
    try {
      const res = await fetch("/api/vacancy-ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: aiQuery })
      });
      const data = await res.json();
      setAiResult(data.result);
    } catch {
      setAiResult("Dobara try karo!");
    }
    setAiLoading(false);
  }

  return (
    <main className="min-h-screen bg-[#0A0F1E] text-white">
      <nav className="flex items-center justify-between px-6 py-4 border-b border-orange-500/30 bg-[#0A0F1E]/90 sticky top-0 z-50">
        <a href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center font-black">P</div>
          <span className="font-bold">Pariksha<span className="text-orange-500">AI</span></span>
        </a>
        <span className="text-orange-400 font-bold text-sm">
          {loading ? "Loading..." : `${filtered.length} Vacancies Live`}
        </span>
      </nav>

      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="mb-8">
          <h1 className="text-3xl font-black mb-2">
            Live <span className="text-orange-500">Govt Vacancies</span>
          </h1>
          <p className="text-blue-300 text-sm">Official sources se real-time updates</p>
        </div>

        <div className="bg-orange-500/10 border border-orange-500/30 rounded-2xl p-5 mb-8">
          <p className="text-orange-400 font-black text-sm mb-2">AI Vacancy Finder</p>
          <div className="flex gap-2">
            <input
              type="text"
              value={aiQuery}
              onChange={e => setAiQuery(e.target.value)}
              onKeyDown={e => e.key === "Enter" && askAI()}
              placeholder="B.Tech CS ke liye vacancy batao..."
              className="flex-1 bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-sm outline-none focus:border-orange-500 placeholder:text-white/30"
            />
            <button
              onClick={askAI}
              disabled={aiLoading}
              className="bg-orange-500 px-5 py-3 rounded-xl font-bold text-sm disabled:opacity-50"
            >
              {aiLoading ? "..." : "Puchho"}
            </button>
          </div>
          {aiResult && (
            <div className="mt-4 bg-white/5 rounded-xl p-4 text-sm text-blue-100 whitespace-pre-wrap">
              {aiResult}
            </div>
          )}
        </div>

        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search vacancy..."
          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm outline-none focus:border-orange-500 placeholder:text-white/30 mb-4"
        />

        <div className="flex gap-2 flex-wrap mb-6">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition ${
                activeCategory === cat
                  ? "bg-orange-500 text-white"
                  : "bg-white/5 text-blue-300 border border-white/10"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {loading && (
          <div className="text-center py-20">
            <p className="text-blue-400">Vacancies load ho rahi hain...</p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map(v => {
            const daysLeft = getDaysLeft(v.lastDate);
            return (
              <div key={v.id} className="bg-white/3 border border-white/8 rounded-2xl p-5 hover:border-orange-500/50 transition">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-black text-base">{v.title}</h3>
                    <p className="text-blue-400 text-xs mt-0.5">{v.dept}</p>
                  </div>
                  <span className={`text-xs font-bold px-2 py-1 rounded-lg ml-2 ${
                    daysLeft <= 0 ? "bg-red-500/20 text-red-400" :
                    daysLeft <= 7 ? "bg-red-500/20 text-red-400" :
                    daysLeft <= 30 ? "bg-yellow-500/20 text-yellow-400" :
                    "bg-green-500/20 text-green-400"
                  }`}>
                    {daysLeft <= 0 ? "Closed" : `${daysLeft} days left`}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 mb-4 text-xs">
                  <div className="bg-white/5 rounded-lg p-2">
                    <span className="text-blue-400">Posts</span>
                    <div className="font-bold text-white mt-0.5">
                      {v.posts === 999999 ? "Unlimited" : Number(v.posts).toLocaleString()}
                    </div>
                  </div>
                  <div className="bg-white/5 rounded-lg p-2">
                    <span className="text-blue-400">Qualification</span>
                    <div className="font-bold text-white mt-0.5">{v.qualification}</div>
                  </div>
                  <div className="bg-white/5 rounded-lg p-2">
                    <span className="text-blue-400">Salary</span>
                    <div className="font-bold text-orange-400 mt-0.5">{v.salary}</div>
                  </div>
                  <div className="bg-white/5 rounded-lg p-2">
                    <span className="text-blue-400">Location</span>
                    <div className="font-bold text-white mt-0.5">{v.location}</div>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-xs text-blue-500">{v.source}</span>
                  <a
                    href={v.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-orange-500 hover:bg-orange-400 px-4 py-2 rounded-xl font-bold text-xs transition"
                  >
                    Apply Now
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {!loading && filtered.length === 0 && (
          <div className="text-center py-20 text-blue-400">
            <p className="font-bold">Koi vacancy nahi mili!</p>
          </div>
        )}
      </div>
    </main>
  );
}