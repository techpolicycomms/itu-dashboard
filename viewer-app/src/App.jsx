import { useState } from "react";
import TransformationDashboard from "./TransformationDashboard.jsx";
import Un80Dashboard from "./Un80Dashboard.jsx";

const VIEWS = [
  { id: "transformation", label: "ITU Transformation M&E" },
  { id: "un80", label: "UN80 WP15 Research" },
];

export default function App() {
  const [view, setView] = useState("transformation");

  return (
    <div>
      <div
        style={{
          display: "flex",
          gap: 8,
          padding: "12px 28px",
          background: "#060a12",
          borderBottom: "1px solid #1A2A3A",
          position: "sticky",
          top: 0,
          zIndex: 50,
        }}
      >
        {VIEWS.map((v) => (
          <button
            key={v.id}
            type="button"
            onClick={() => setView(v.id)}
            style={{
              padding: "8px 16px",
              borderRadius: 8,
              border: "none",
              cursor: "pointer",
              fontSize: 12,
              fontWeight: 600,
              fontFamily: "inherit",
              background: view === v.id ? "#009CD5" : "rgba(255,255,255,0.06)",
              color: view === v.id ? "#fff" : "#8899AA",
            }}
          >
            {v.label}
          </button>
        ))}
      </div>
      {view === "transformation" ? <TransformationDashboard /> : <Un80Dashboard />}
    </div>
  );
}
