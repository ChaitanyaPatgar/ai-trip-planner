import React, { useState, useEffect } from "react";
export default function PlanView({ plan, onBack }) {
  return (
    <div>
      <button onClick={onBack}>Back</button>
      <h2>Your Trip Plan</h2>
      <pre style={{ whiteSpace: "pre-wrap", background: "#f7f7f7", padding: 12 }}>
        {typeof plan === "string" ? plan : JSON.stringify(plan, null, 2)}
      </pre>
    </div>
  );
}
