import React, { useState, useEffect } from "react";
import axios from "axios";

export default function PlannerForm({ onPlanReady }) {
  const [form, setForm] = useState({
    destination: "",
    startDate: "",
    endDate: "",
    interests: "",
    travelers: "",
    budget: ""
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(""); setLoading(true);
    try {
      // call backend API
      const res = await axios.post("http://localhost:4000/api/plan", form, { timeout: 30000 });
      // backend should return { plan: ... } or similar
      onPlanReady(res.data.plan ?? res.data);
    } catch (err) {
      setError(err?.response?.data?.error || err.message || "Request failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: 700 }}>
      <div>
        <label>Destination</label><br />
        <input name="destination" value={form.destination} onChange={handleChange} required />
      </div>

      <div>
        <label>Start Date</label><br />
        <input type="date" name="startDate" value={form.startDate} onChange={handleChange} />
      </div>

      <div>
        <label>End Date</label><br />
        <input type="date" name="endDate" value={form.endDate} onChange={handleChange} />
      </div>

      <div>
        <label>Interests</label><br />
        <input name="interests" value={form.interests} onChange={handleChange} placeholder="museums, food" />
      </div>

      <div>
        <label>Travelers</label><br />
        <input name="travelers" value={form.travelers} onChange={handleChange} placeholder="2 adults" />
      </div>

      <div>
        <label>Budget</label><br />
        <input name="budget" value={form.budget} onChange={handleChange} placeholder="moderate" />
      </div>

      <div style={{ marginTop: 12 }}>
        <button type="submit" className="btn">Generate Plan </button>
      </div>

      {error && <div style={{ color: "red", marginTop: 8 }}>{error}</div>}
    </form>
  );
}
