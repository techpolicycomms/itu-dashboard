import { useEffect, useMemo, useState } from "react";
import {
  Bar,
  BarChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const KPI = ({ label, value, sub, color = "#009CD5" }) => (
  <div
    style={{
      background: "rgba(255,255,255,0.04)",
      borderRadius: 12,
      padding: "16px 18px",
      borderLeft: `4px solid ${color}`,
      minWidth: 130,
    }}
  >
    <div
      style={{
        fontSize: 10,
        color: "#8899AA",
        textTransform: "uppercase",
        letterSpacing: "0.08em",
        marginBottom: 5,
      }}
    >
      {label}
    </div>
    <div style={{ fontSize: 28, fontWeight: 700, color, lineHeight: 1 }}>
      {value}
    </div>
    {sub && (
      <div style={{ fontSize: 11, color: "#667788", marginTop: 4 }}>{sub}</div>
    )}
  </div>
);

const formatUsd = (amount) => {
  if (amount == null) return "$2.0B+";
  if (amount >= 1e9) return `$${(amount / 1e9).toFixed(1)}B+`;
  if (amount >= 1e6) return `$${(amount / 1e6).toFixed(0)}M+`;
  return `$${amount.toLocaleString()}`;
};

const MATURITY_LABEL = {
  advanced_concept: "Advanced concept",
  concept: "Concept",
};

const tooltipStyle = {
  background: "#1A2332",
  border: "none",
  borderRadius: 8,
  color: "#E0E8F0",
  fontSize: 12,
};

export default function Un80Dashboard() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("/un80-data.json")
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then(setData)
      .catch((err) => setError(err.message));
  }, []);

  const ictBaseline = useMemo(() => {
    if (!data?.baseline?.categories) return [];
    return data.baseline.categories.map((cat) => ({
      name: cat.label?.split(" ").slice(0, 2).join(" ") ?? cat.id,
      fullLabel: cat.label,
      priority: cat.action_61_priority ? 1 : 0,
    }));
  }, [data]);

  const tapBars = useMemo(() => {
    if (!data?.tap?.portfolio) return [];
    return data.tap.portfolio.map((item) => ({
      name: item.name?.slice(0, 22) ?? "Use case",
      fullName: item.name,
      maturityScore: item.maturity === "advanced_concept" ? 3 : 2,
      maturityLabel: MATURITY_LABEL[item.maturity] ?? item.maturity,
    }));
  }, [data]);

  const entityCoverage = useMemo(() => {
    const pct =
      data?.entities?.meta?.expenditure_coverage_pct ??
      data?.baseline?.meta?.expenditure_coverage_pct ??
      97;
    return [
      { name: "Covered", value: pct },
      { name: "Gap", value: 100 - pct },
    ];
  }, [data]);

  if (error) {
    return (
      <div style={{ padding: 40, color: "#E74C3C" }}>
        Failed to load UN80 data: {error}. Run <code>npm run build:un80</code>.
      </div>
    );
  }

  if (!data) {
    return <div style={{ padding: 40, color: "#8899AA" }}>Loading UN80 WP15 data…</div>;
  }

  const totals = data.baseline?.totals ?? {};
  const meta = data.baseline?.meta ?? {};
  const entityCount =
    data.entities?.meta?.count ?? meta.entities_participating ?? 28;
  const annualSpend = formatUsd(totals.annual_ict_spend_usd_min);

  return (
    <div
      style={{
        fontFamily: "'DM Sans','Segoe UI',system-ui,sans-serif",
        background: "#0B1120",
        color: "#E0E8F0",
        minHeight: "100vh",
        padding: "24px 28px",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 6 }}>
        <div
          style={{
            width: 40,
            height: 40,
            background: "linear-gradient(135deg,#009CD5,#0070A0)",
            borderRadius: 10,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 16,
            fontWeight: 800,
            color: "#fff",
          }}
        >
          U
        </div>
        <div>
          <h1 style={{ margin: 0, fontSize: 22, fontWeight: 700, color: "#F0F4F8" }}>
            UN80 WP15 Research
          </h1>
          <p style={{ margin: 0, fontSize: 12, color: "#667788" }}>
            ICT consolidation (Action 61) & TAP (Action 62) —{" "}
            <strong style={{ color: "#F39C12" }}>DRAFT</strong> secondary data
          </p>
        </div>
      </div>

      <p style={{ fontSize: 12, color: "#8899AA", margin: "12px 0 20px" }}>
        Upstream:{" "}
        <a href={data.upstream} style={{ color: "#009CD5" }}>
          UN80 WP15 Research Hub
        </a>
        {" · "}
        <a
          href="https://github.com/techpolicycomms/un80-wp15-research"
          style={{ color: "#009CD5" }}
        >
          GitHub source
        </a>
        {" · "}
        Generated {new Date(data.generated_at).toLocaleString()}
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
          gap: 10,
          marginBottom: 24,
        }}
      >
        <KPI label="Annual ICT spend" value={annualSpend} />
        <KPI label="Entities" value={entityCount} color="#27AE60" />
        <KPI
          label="Spend coverage"
          value={`${meta.expenditure_coverage_pct ?? 97}%`}
          color="#9B59B6"
        />
        <KPI label="TAP portfolio" value={data.portfolio_count ?? 0} color="#F39C12" />
        <KPI label="Overlap signals" value={data.overlap_signal_count ?? 0} color="#E74C3C" />
        <KPI
          label="Social signals"
          value={data.social_signal_count ?? 0}
          sub={`${data.monitor?.agencies_registered ?? 0} agencies monitored`}
        />
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: 14,
          marginBottom: 20,
        }}
      >
        <div style={{ background: "rgba(255,255,255,0.03)", borderRadius: 14, padding: 18 }}>
          <h3 style={{ margin: "0 0 10px", fontSize: 13, fontWeight: 600, color: "#B0BEC5" }}>
            ICT spend baseline — Action 61 categories
          </h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={ictBaseline}>
              <XAxis
                dataKey="name"
                tick={{ fill: "#8899AA", fontSize: 10 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis hide domain={[0, 1]} />
              <Tooltip
                contentStyle={tooltipStyle}
                formatter={(_, __, entry) => [
                  entry.payload.fullLabel,
                  entry.payload.priority ? "Action 61 priority" : "Other",
                ]}
              />
              <Bar dataKey="priority" radius={[6, 6, 0, 0]}>
                {ictBaseline.map((entry, i) => (
                  <Cell key={i} fill={entry.priority ? "#009CD5" : "#667788"} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div style={{ background: "rgba(255,255,255,0.03)", borderRadius: 14, padding: 18 }}>
          <h3 style={{ margin: "0 0 10px", fontSize: 13, fontWeight: 600, color: "#B0BEC5" }}>
            TAP portfolio — maturity
          </h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={tapBars}>
              <XAxis
                dataKey="name"
                tick={{ fill: "#8899AA", fontSize: 10 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: "#667788", fontSize: 10 }}
                axisLine={false}
                tickLine={false}
                domain={[0, 4]}
              />
              <Tooltip
                contentStyle={tooltipStyle}
                formatter={(_, __, entry) => [entry.payload.maturityLabel, "Maturity"]}
                labelFormatter={(_, payload) => payload?.[0]?.payload?.fullName ?? ""}
              />
              <Bar dataKey="maturityScore" fill="#27AE60" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div style={{ background: "rgba(255,255,255,0.03)", borderRadius: 14, padding: 18 }}>
          <h3 style={{ margin: "0 0 10px", fontSize: 13, fontWeight: 600, color: "#B0BEC5" }}>
            Entity coverage — expenditure reporting
          </h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={entityCoverage}
                dataKey="value"
                cx="50%"
                cy="50%"
                outerRadius={70}
                innerRadius={40}
                label={({ name, value }) => `${name} ${value}%`}
              >
                <Cell fill="#27AE60" />
                <Cell fill="#1A2A3A" />
              </Pie>
              <Tooltip contentStyle={tooltipStyle} formatter={(v) => [`${v}%`, "Share"]} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {data.overlap?.signals?.length > 0 && (
        <div style={{ background: "rgba(255,255,255,0.03)", borderRadius: 14, padding: 18 }}>
          <h3 style={{ margin: "0 0 12px", fontSize: 13, fontWeight: 600, color: "#B0BEC5" }}>
            Overlap signals
          </h3>
          {data.overlap.signals.map((signal) => (
            <div
              key={signal.id ?? signal.topic}
              style={{
                padding: "10px 0",
                borderBottom: "1px solid #1A2A3A",
                fontSize: 12,
                color: "#B0BEC5",
              }}
            >
              <strong style={{ color: "#009CD5" }}>
                {signal.topic?.replace(/_/g, " ") ?? signal.id}
              </strong>
              {signal.summary && (
                <div style={{ marginTop: 4, color: "#8899AA" }}>{signal.summary}</div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
