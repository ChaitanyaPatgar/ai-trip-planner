// frontend/vite-project/src/App.jsx
import React from "react";
import { useState } from "react";
  const Spark = ({ className = "" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2v4M12 18v4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M2 12h4M18 12h4M4.9 19.1l2.8-2.8M16.3 7.7l2.8-2.8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
export default function App(){
  const [destination, setDestination] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [interests, setInterests] = useState("");
  const [travelers, setTravelers] = useState("");
  const [budget, setBudget] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  async function generatePlan() {
    setLoading(true);
    setResult("");
    try {
      const res = await fetch("http://localhost:5000/plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          location: destination,
          startDate,
          endDate,
          interests,
          travelers,
          budget
        })
      });
      const data = await res.json();
      setResult(data.plan || "No plan returned.");
    } catch (e) {
      setResult("⚠️ Could not reach backend. Start server or check URL.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#EAF2FF] via-[#F6EAFF] to-[#FFF4E6] flex items-start justify-center py-12 px-4">
      <div className="w-full max-w-6xl">
        {/* Header */}
        <header className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-800">AI Trip Planner</h1>
            <p className="text-sm text-slate-500 mt-1">Generate a neat itinerary in seconds</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="hidden md:inline-flex items-center gap-2 px-4 py-2 bg-white/90 text-slate-700 rounded-lg shadow-sm border">
              <Spark className="w-4 h-4 text-sky-500" /> Sign in
            </button>
          </div>
        </header>

        {/* Card */}
        <div className="bg-white/60 backdrop-blur-md border border-slate-200 rounded-3xl shadow-2xl overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6 md:p-8">
            {/* Left: form */}
            <div className="md:col-span-1">
              <div className="bg-white rounded-2xl p-6 shadow-inner border border-slate-100 h-full flex flex-col justify-between">
                <div>
                  <h2 className="text-lg font-semibold text-slate-700 mb-4">Plan details</h2>

                  <label className="block text-xs text-slate-500 mb-1">Destination</label>
                  <input
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    placeholder="e.g. Paris, Goa, Tokyo"
                    className="w-full rounded-xl p-3 mb-3 border border-slate-200 focus:ring-2 focus:ring-sky-200 outline-none"
                  />

                  <div className="grid grid-cols-2 gap-3 mb-3">
                    <div>
                      <label className="text-xs text-slate-500 mb-1 block">Start</label>
                      <input
                        type="date"
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                        className="w-full rounded-lg p-2 border border-slate-200 focus:ring-2 focus:ring-sky-200"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-slate-500 mb-1 block">End</label>
                      <input
                        type="date"
                        value={endDate}
                        onChange={(e) => setEndDate(e.target.value)}
                        className="w-full rounded-lg p-2 border border-slate-200 focus:ring-2 focus:ring-sky-200"
                      />
                    </div>
                  </div>

                  <label className="block text-xs text-slate-500 mb-1">Interests</label>
                  <input
                    value={interests}
                    onChange={(e) => setInterests(e.target.value)}
                    placeholder="museums, food, beaches..."
                    className="w-full rounded-xl p-3 border border-slate-200 focus:ring-2 focus:ring-sky-200 mb-3"
                  />

                  <div className="flex gap-3 mb-3">
                    <div className="flex-1">
                      <label className="block text-xs text-slate-500 mb-1">Travelers</label>
                      <input
                        value={travelers}
                        onChange={(e) => setTravelers(e.target.value)}
                        placeholder="e.g. 2 adults"
                        className="w-full rounded-xl p-3 border border-slate-200 focus:ring-2 focus:ring-sky-200"
                      />
                    </div>
                    <div className="w-36">
                      <label className="block text-xs text-slate-500 mb-1">Budget</label>
                      <input
                        value={budget}
                        onChange={(e) => setBudget(e.target.value)}
                        placeholder="moderate"
                        className="w-full rounded-xl p-3 border border-slate-200 focus:ring-2 focus:ring-sky-200"
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-4">
                  <div className="flex gap-3">
                    <button
                      onClick={generatePlan}
                      disabled={loading}
                      className="flex-1 inline-flex justify-center items-center gap-2 bg-sky-600 text-white px-4 py-3 rounded-xl font-semibold shadow hover:bg-sky-700 disabled:opacity-60"
                    >
                      {loading ? "Generating..." : "Generate Plan"}
                    </button>
                    <button
                      onClick={() => {
                        setDestination(""); setStartDate(""); setEndDate(""); setInterests(""); setTravelers(""); setBudget(""); setResult("");
                      }}
                      className="px-4 py-3 rounded-xl border bg-white"
                    >
                      Reset
                    </button>
                  </div>
                  <p className="text-xs text-slate-400 mt-3">Tip: Try "Bali" with interests "beach, food" for a great sample.</p>
                </div>
              </div>
            </div>

            {/* Middle: decorative large card */}
            <div className="md:col-span-1 flex items-center justify-center">
              <div className="w-full max-w-sm p-6">
                <div className="bg-gradient-to-tr from-white to-slate-50 border rounded-2xl p-6 flex items-center justify-center shadow-inner">
                  <svg className="w-56 h-56 md:w-64 md:h-64" viewBox="0 0 120 120" fill="none">
                    <rect x="6" y="6" width="108" height="108" rx="14" fill="white" stroke="#E6EEF9" strokeWidth="6"/>
                    <rect x="28" y="38" width="64" height="10" rx="5" fill="#DDEBF8"/>
                    <rect x="28" y="60" width="45" height="10" rx="5" fill="#DDEBF8"/>
                  </svg>
                </div>
              </div>
            </div>

            {/* Right: results */}
            <div className="md:col-span-1 flex flex-col">
              <div className="mb-3">
                <h3 className="text-lg font-semibold text-slate-700">Your Itinerary</h3>
                <p className="text-sm text-slate-500">AI generated plan will appear here</p>
              </div>

              <div className="flex-1 bg-white rounded-xl p-4 border border-slate-100 overflow-auto shadow-sm">
                {result ? (
                  <pre className="whitespace-pre-wrap text-slate-700 text-sm">{result}</pre>
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-slate-400">
                    <svg className="w-32 h-32 mb-4 text-slate-200" viewBox="0 0 120 120" fill="none">
                      <rect x="6" y="6" width="108" height="108" rx="14" fill="#F8FAFB" stroke="#F1F5F9" strokeWidth="6"/>
                      <rect x="28" y="38" width="64" height="10" rx="5" fill="#EEF2FF"/>
                      <rect x="28" y="60" width="45" height="10" rx="5" fill="#EEF2FF"/>
                    </svg>
                    <div className="text-center px-6">No plan yet — fill the form and click <span className="font-medium text-slate-600">Generate Plan</span>.</div>
                  </div>
                )}
              </div>
              <div className="mt-4 text-xs text-slate-400 text-right">
                Made with ❤️ • CHAITANYA 
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

