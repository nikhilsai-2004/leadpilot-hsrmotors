import { useState } from "react";

const COLORS = {
  bg: "#0F0F13",
  surface: "#16161D",
  card: "#1C1C26",
  border: "#2A2A38",
  accent: "#FF4D00",
  accentSoft: "#FF4D0022",
  accentHover: "#FF6B2B",
  gold: "#F5A623",
  green: "#00C48C",
  blue: "#3B82F6",
  red: "#EF4444",
  textPrimary: "#F0F0F5",
  textSecondary: "#8B8BA7",
  textMuted: "#55556A",
};

const LEADS = [
  { id: 1, name: "Arjun Mehta", phone: "+91 98765 43210", email: "arjun.m@gmail.com", source: "Facebook", status: "New", model: "Honda City", budget: "₹12L", date: "2024-01-15", assigned: "Priya S.", score: 87, tags: ["Hot Lead", "Urgent"] },
  { id: 2, name: "Sunita Rao", phone: "+91 87654 32109", email: "sunita.rao@yahoo.com", source: "Google", status: "Contacted", model: "Hyundai Creta", budget: "₹16L", date: "2024-01-14", assigned: "Rahul K.", score: 72, tags: ["Follow-up"] },
  { id: 3, name: "Deepak Verma", phone: "+91 76543 21098", email: "d.verma@outlook.com", source: "Website", status: "Qualified", model: "Toyota Innova", budget: "₹22L", date: "2024-01-14", assigned: "Priya S.", score: 91, tags: ["Hot Lead", "Test Drive"] },
  { id: 4, name: "Kavitha Nair", phone: "+91 65432 10987", email: "kavitha.n@gmail.com", source: "Walk-in", status: "Not Interested", model: "Maruti Swift", budget: "₹7L", date: "2024-01-13", assigned: "Amit D.", score: 23, tags: [] },
  { id: 5, name: "Rohit Sharma", phone: "+91 54321 09876", email: "rohit.s@gmail.com", source: "Twitter", status: "New", model: "Kia Seltos", budget: "₹18L", date: "2024-01-13", assigned: "Rahul K.", score: 65, tags: [] },
  { id: 6, name: "Meera Pillai", phone: "+91 43210 98765", email: "meera.p@hotmail.com", source: "Facebook", status: "Contacted", model: "MG Hector", budget: "₹20L", date: "2024-01-12", assigned: "Amit D.", score: 78, tags: ["Follow-up", "Finance"] },
  { id: 7, name: "Vikram Singh", phone: "+91 32109 87654", email: "vikram.s@gmail.com", source: "Google", status: "Closed Won", model: "Honda City", budget: "₹13L", date: "2024-01-11", assigned: "Priya S.", score: 96, tags: ["Converted"] },
  { id: 8, name: "Ananya Krishnan", phone: "+91 21098 76543", email: "ananya.k@gmail.com", source: "Website", status: "New", model: "Tata Nexon", budget: "₹14L", date: "2024-01-11", assigned: "Unassigned", score: 55, tags: [] },
];

const STATUS_COLORS = {
  "New": { bg: "#3B82F622", text: "#3B82F6", border: "#3B82F655" },
  "Contacted": { bg: "#F5A62322", text: "#F5A623", border: "#F5A62355" },
  "Qualified": { bg: "#00C48C22", text: "#00C48C", border: "#00C48C55" },
  "Not Interested": { bg: "#EF444422", text: "#EF4444", border: "#EF444455" },
  "Closed Won": { bg: "#8B5CF622", text: "#8B5CF6", border: "#8B5CF655" },
};

const SOURCE_ICONS = {
  "Facebook": "📘", "Google": "🔍", "Website": "🌐", "Twitter": "🐦", "Walk-in": "🚶", "Offline": "📍",
};

const STATUS_LIST = ["New", "Contacted", "Qualified", "Not Interested", "Closed Won"];

function ScoreBadge({ score }) {
  const color = score >= 80 ? COLORS.green : score >= 55 ? COLORS.gold : COLORS.red;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
      <div style={{ width: 36, height: 36, borderRadius: "50%", border: `2px solid ${color}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, color }}>
        {score}
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  const c = STATUS_COLORS[status] || { bg: "#33333355", text: "#888", border: "#55555555" };
  return (
    <span style={{ background: c.bg, color: c.text, border: `1px solid ${c.border}`, padding: "3px 10px", borderRadius: 20, fontSize: 11, fontWeight: 600, letterSpacing: 0.3 }}>
      {status}
    </span>
  );
}

function Tag({ label }) {
  return (
    <span style={{ background: COLORS.accentSoft, color: COLORS.accent, border: `1px solid ${COLORS.accent}44`, padding: "2px 8px", borderRadius: 4, fontSize: 10, fontWeight: 600 }}>
      {label}
    </span>
  );
}

function Sidebar({ active, setActive }) {
  const items = [
    { id: "listing", icon: "◈", label: "Lead Listing" },
    { id: "details", icon: "◉", label: "Lead Details" },
    { id: "manage", icon: "◐", label: "Lead Management" },
    { id: "dashboard", icon: "▦", label: "Dashboard" },
  ];
  return (
    <div style={{ width: 220, background: COLORS.surface, borderRight: `1px solid ${COLORS.border}`, display: "flex", flexDirection: "column", flexShrink: 0 }}>
      {/* Logo */}
      <div style={{ padding: "24px 20px", borderBottom: `1px solid ${COLORS.border}` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 32, height: 32, background: COLORS.accent, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, fontWeight: 900, color: "#fff", fontFamily: "serif" }}>L</div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 800, color: COLORS.textPrimary, letterSpacing: 1 }}>LEADPILOT</div>
            <div style={{ fontSize: 9, color: COLORS.textMuted, letterSpacing: 2 }}>HSR MOTORS</div>
          </div>
        </div>
      </div>

      <div style={{ padding: "16px 12px", flex: 1 }}>
        <div style={{ fontSize: 9, color: COLORS.textMuted, letterSpacing: 2, marginBottom: 8, paddingLeft: 8 }}>NAVIGATION</div>
        {items.map(item => (
          <button key={item.id} onClick={() => setActive(item.id)} style={{
            width: "100%", display: "flex", alignItems: "center", gap: 10, padding: "10px 12px",
            borderRadius: 8, border: "none", cursor: "pointer", marginBottom: 2,
            background: active === item.id ? COLORS.accentSoft : "transparent",
            color: active === item.id ? COLORS.accent : COLORS.textSecondary,
            textAlign: "left", fontSize: 13, fontWeight: active === item.id ? 700 : 500,
            transition: "all 0.15s",
            borderLeft: active === item.id ? `3px solid ${COLORS.accent}` : "3px solid transparent",
          }}>
            <span style={{ fontSize: 16 }}>{item.icon}</span>
            {item.label}
          </button>
        ))}
      </div>

      <div style={{ padding: "16px 20px", borderTop: `1px solid ${COLORS.border}` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 32, height: 32, borderRadius: "50%", background: "linear-gradient(135deg, #FF4D00, #F5A623)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, color: "#fff" }}>PS</div>
          <div>
            <div style={{ fontSize: 12, fontWeight: 600, color: COLORS.textPrimary }}>Priya S.</div>
            <div style={{ fontSize: 10, color: COLORS.textMuted }}>Sales Agent</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function LeadListingScreen({ onSelectLead }) {
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [filterSource, setFilterSource] = useState("All");

  const filtered = LEADS.filter(l => {
    const matchSearch = l.name.toLowerCase().includes(search.toLowerCase()) || l.phone.includes(search) || l.model.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === "All" || l.status === filterStatus;
    const matchSource = filterSource === "All" || l.source === filterSource;
    return matchSearch && matchStatus && matchSource;
  });

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
      {/* Header */}
      <div style={{ padding: "20px 28px", borderBottom: `1px solid ${COLORS.border}`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 22, fontWeight: 800, color: COLORS.textPrimary, letterSpacing: -0.5 }}>Lead Listing</h1>
          <p style={{ margin: 0, fontSize: 12, color: COLORS.textMuted, marginTop: 2 }}>{filtered.length} leads · Updated just now</p>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button style={{ padding: "8px 16px", background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 8, color: COLORS.textSecondary, fontSize: 12, cursor: "pointer" }}>
            ⬇ Export CSV
          </button>
          <button style={{ padding: "8px 18px", background: COLORS.accent, border: "none", borderRadius: 8, color: "#fff", fontSize: 12, fontWeight: 700, cursor: "pointer" }}>
            + Add Lead
          </button>
        </div>
      </div>

      {/* Filters */}
      <div style={{ padding: "14px 28px", borderBottom: `1px solid ${COLORS.border}`, display: "flex", gap: 12, alignItems: "center" }}>
        <div style={{ position: "relative", flex: 1, maxWidth: 320 }}>
          <span style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: COLORS.textMuted, fontSize: 14 }}>🔍</span>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search leads, phone, model..." style={{
            width: "100%", padding: "8px 12px 8px 32px", background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 8, color: COLORS.textPrimary, fontSize: 12, outline: "none", boxSizing: "border-box"
          }} />
        </div>
        <div style={{ display: "flex", gap: 6 }}>
          {["All", ...STATUS_LIST].map(s => (
            <button key={s} onClick={() => setFilterStatus(s)} style={{
              padding: "6px 12px", borderRadius: 6, border: `1px solid ${filterStatus === s ? COLORS.accent : COLORS.border}`,
              background: filterStatus === s ? COLORS.accentSoft : "transparent",
              color: filterStatus === s ? COLORS.accent : COLORS.textSecondary, fontSize: 11, cursor: "pointer", fontWeight: filterStatus === s ? 700 : 400
            }}>{s}</button>
          ))}
        </div>
        <select value={filterSource} onChange={e => setFilterSource(e.target.value)} style={{ padding: "7px 12px", background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 8, color: COLORS.textSecondary, fontSize: 12, outline: "none" }}>
          <option>All</option>
          {["Facebook","Google","Website","Twitter","Walk-in"].map(s => <option key={s}>{s}</option>)}
        </select>
      </div>

      {/* Table */}
      <div style={{ flex: 1, overflow: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: COLORS.card }}>
              {["Lead", "Contact", "Source", "Model / Budget", "Status", "Assigned", "Score", "Tags", "Date", ""].map(h => (
                <th key={h} style={{ padding: "10px 16px", textAlign: "left", fontSize: 10, fontWeight: 700, color: COLORS.textMuted, letterSpacing: 1, borderBottom: `1px solid ${COLORS.border}`, whiteSpace: "nowrap" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((lead, i) => (
              <tr key={lead.id} style={{ borderBottom: `1px solid ${COLORS.border}22`, cursor: "pointer", transition: "background 0.1s" }}
                onMouseEnter={e => e.currentTarget.style.background = COLORS.card}
                onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                onClick={() => onSelectLead(lead)}>
                <td style={{ padding: "12px 16px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ width: 34, height: 34, borderRadius: "50%", background: `hsl(${lead.id * 47}, 60%, 35%)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, color: "#fff", flexShrink: 0 }}>
                      {lead.name.split(" ").map(n => n[0]).join("")}
                    </div>
                    <span style={{ fontSize: 13, fontWeight: 600, color: COLORS.textPrimary }}>{lead.name}</span>
                  </div>
                </td>
                <td style={{ padding: "12px 16px" }}>
                  <div style={{ fontSize: 11, color: COLORS.textSecondary }}>{lead.phone}</div>
                  <div style={{ fontSize: 10, color: COLORS.textMuted }}>{lead.email}</div>
                </td>
                <td style={{ padding: "12px 16px" }}>
                  <span style={{ fontSize: 12, color: COLORS.textSecondary }}>{SOURCE_ICONS[lead.source]} {lead.source}</span>
                </td>
                <td style={{ padding: "12px 16px" }}>
                  <div style={{ fontSize: 12, color: COLORS.textPrimary, fontWeight: 500 }}>{lead.model}</div>
                  <div style={{ fontSize: 11, color: COLORS.gold }}>{lead.budget}</div>
                </td>
                <td style={{ padding: "12px 16px" }}><StatusBadge status={lead.status} /></td>
                <td style={{ padding: "12px 16px" }}>
                  <span style={{ fontSize: 12, color: lead.assigned === "Unassigned" ? COLORS.textMuted : COLORS.textSecondary }}>{lead.assigned}</span>
                </td>
                <td style={{ padding: "12px 16px" }}><ScoreBadge score={lead.score} /></td>
                <td style={{ padding: "12px 16px" }}>
                  <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
                    {lead.tags.map(t => <Tag key={t} label={t} />)}
                  </div>
                </td>
                <td style={{ padding: "12px 16px", fontSize: 11, color: COLORS.textMuted, whiteSpace: "nowrap" }}>
                  {new Date(lead.date).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
                </td>
                <td style={{ padding: "12px 16px" }}>
                  <button onClick={e => { e.stopPropagation(); onSelectLead(lead); }} style={{ padding: "5px 12px", background: COLORS.accentSoft, border: `1px solid ${COLORS.accent}44`, borderRadius: 6, color: COLORS.accent, fontSize: 11, cursor: "pointer", fontWeight: 600 }}>
                    View →
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function LeadDetailsScreen({ lead, onBack }) {
  const [status, setStatus] = useState(lead.status);
  const [note, setNote] = useState("");
  const [notes, setNotes] = useState([
    { author: "Priya S.", time: "10:30 AM", text: "Called customer, expressed interest in test drive. Prefers weekend slot." },
    { author: "Rahul K.", time: "Yesterday", text: "Sent brochure via WhatsApp for Honda City and Hyundai Creta." },
  ]);

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
      <div style={{ padding: "20px 28px", borderBottom: `1px solid ${COLORS.border}`, display: "flex", alignItems: "center", gap: 16 }}>
        <button onClick={onBack} style={{ padding: "6px 12px", background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 8, color: COLORS.textSecondary, fontSize: 12, cursor: "pointer" }}>← Back</button>
        <div>
          <h1 style={{ margin: 0, fontSize: 22, fontWeight: 800, color: COLORS.textPrimary }}>Lead Details</h1>
          <p style={{ margin: 0, fontSize: 12, color: COLORS.textMuted }}>Full profile & activity for {lead.name}</p>
        </div>
      </div>

      <div style={{ flex: 1, overflow: "auto", padding: 28, display: "grid", gridTemplateColumns: "1fr 340px", gap: 20 }}>
        {/* Left column */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {/* Profile card */}
          <div style={{ background: COLORS.card, borderRadius: 12, padding: 24, border: `1px solid ${COLORS.border}` }}>
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
              <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
                <div style={{ width: 56, height: 56, borderRadius: "50%", background: `hsl(${lead.id * 47}, 60%, 35%)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, fontWeight: 700, color: "#fff" }}>
                  {lead.name.split(" ").map(n => n[0]).join("")}
                </div>
                <div>
                  <div style={{ fontSize: 20, fontWeight: 800, color: COLORS.textPrimary }}>{lead.name}</div>
                  <div style={{ fontSize: 12, color: COLORS.textSecondary, marginTop: 2 }}>{lead.phone} · {lead.email}</div>
                  <div style={{ marginTop: 8, display: "flex", gap: 8 }}>
                    <StatusBadge status={status} />
                    {lead.tags.map(t => <Tag key={t} label={t} />)}
                  </div>
                </div>
              </div>
              <ScoreBadge score={lead.score} />
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginTop: 20, paddingTop: 20, borderTop: `1px solid ${COLORS.border}` }}>
              {[
                { label: "Source", value: `${SOURCE_ICONS[lead.source]} ${lead.source}` },
                { label: "Interested Model", value: lead.model },
                { label: "Budget", value: lead.budget },
                { label: "Assigned To", value: lead.assigned },
              ].map(f => (
                <div key={f.label}>
                  <div style={{ fontSize: 10, color: COLORS.textMuted, letterSpacing: 1, marginBottom: 4 }}>{f.label.toUpperCase()}</div>
                  <div style={{ fontSize: 13, color: COLORS.textPrimary, fontWeight: 600 }}>{f.value}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div style={{ background: COLORS.card, borderRadius: 12, padding: 20, border: `1px solid ${COLORS.border}` }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.textPrimary, marginBottom: 14 }}>Quick Actions</div>
            <div style={{ display: "flex", gap: 10 }}>
              {[
                { icon: "📞", label: "Log Call", color: COLORS.green },
                { icon: "📅", label: "Schedule Test Drive", color: COLORS.blue },
                { icon: "💬", label: "Send WhatsApp", color: COLORS.green },
                { icon: "📧", label: "Send Email", color: COLORS.gold },
                { icon: "📋", label: "Create Follow-up", color: COLORS.accent },
              ].map(a => (
                <button key={a.label} style={{ flex: 1, padding: "10px 8px", background: `${a.color}15`, border: `1px solid ${a.color}33`, borderRadius: 8, color: a.color, fontSize: 11, fontWeight: 600, cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                  <span style={{ fontSize: 18 }}>{a.icon}</span>
                  <span>{a.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Activity Notes */}
          <div style={{ background: COLORS.card, borderRadius: 12, padding: 20, border: `1px solid ${COLORS.border}` }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.textPrimary, marginBottom: 14 }}>Activity & Notes</div>
            <div style={{ display: "flex", gap: 10, marginBottom: 16 }}>
              <input value={note} onChange={e => setNote(e.target.value)} placeholder="Add a note or log an activity..." style={{ flex: 1, padding: "10px 14px", background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: 8, color: COLORS.textPrimary, fontSize: 12, outline: "none" }} />
              <button onClick={() => { if (note.trim()) { setNotes([{ author: "Priya S.", time: "Just now", text: note }, ...notes]); setNote(""); }}} style={{ padding: "10px 16px", background: COLORS.accent, border: "none", borderRadius: 8, color: "#fff", fontSize: 12, fontWeight: 700, cursor: "pointer" }}>Add</button>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {notes.map((n, i) => (
                <div key={i} style={{ padding: 14, background: COLORS.bg, borderRadius: 8, border: `1px solid ${COLORS.border}` }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                    <span style={{ fontSize: 12, fontWeight: 700, color: COLORS.accent }}>{n.author}</span>
                    <span style={{ fontSize: 10, color: COLORS.textMuted }}>{n.time}</span>
                  </div>
                  <p style={{ margin: 0, fontSize: 12, color: COLORS.textSecondary, lineHeight: 1.5 }}>{n.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right column */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {/* Update Status */}
          <div style={{ background: COLORS.card, borderRadius: 12, padding: 20, border: `1px solid ${COLORS.border}` }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.textPrimary, marginBottom: 14 }}>Update Status</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {STATUS_LIST.map(s => (
                <button key={s} onClick={() => setStatus(s)} style={{
                  padding: "10px 14px", borderRadius: 8, border: `1px solid ${status === s ? STATUS_COLORS[s]?.border : COLORS.border}`,
                  background: status === s ? STATUS_COLORS[s]?.bg : "transparent",
                  color: status === s ? STATUS_COLORS[s]?.text : COLORS.textSecondary,
                  textAlign: "left", fontSize: 12, cursor: "pointer", fontWeight: status === s ? 700 : 400,
                  display: "flex", alignItems: "center", gap: 8
                }}>
                  <span>{status === s ? "●" : "○"}</span> {s}
                </button>
              ))}
            </div>
          </div>

          {/* AI Insights */}
          <div style={{ background: `linear-gradient(135deg, ${COLORS.accentSoft}, ${COLORS.card})`, borderRadius: 12, padding: 20, border: `1px solid ${COLORS.accent}33` }}>
            <div style={{ fontSize: 11, color: COLORS.accent, letterSpacing: 1, fontWeight: 700, marginBottom: 8 }}>⚡ AI INSIGHTS</div>
            <div style={{ fontSize: 13, color: COLORS.textPrimary, fontWeight: 600, marginBottom: 8 }}>High Conversion Probability</div>
            <p style={{ margin: 0, fontSize: 12, color: COLORS.textSecondary, lineHeight: 1.6 }}>
              This lead has a <strong style={{ color: COLORS.green }}>87% conversion score</strong>. Similar profiles converted within 3–5 days of first contact. Recommend scheduling a test drive immediately.
            </p>
            <div style={{ marginTop: 12, padding: 10, background: "#FF4D0011", borderRadius: 6, fontSize: 11, color: COLORS.gold }}>
              💡 Best call time: 11 AM–1 PM based on similar leads
            </div>
          </div>

          {/* Lead Timeline */}
          <div style={{ background: COLORS.card, borderRadius: 12, padding: 20, border: `1px solid ${COLORS.border}` }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.textPrimary, marginBottom: 14 }}>Lead Timeline</div>
            {[
              { date: "Jan 15", label: "Lead Created", sub: "Via Facebook Ad", color: COLORS.blue },
              { date: "Jan 15", label: "Auto-assigned to Priya S.", sub: "Round-robin allocation", color: COLORS.gold },
              { date: "Jan 15", label: "First Call Made", sub: "Duration: 4m 32s", color: COLORS.green },
              { date: "Jan 15", label: "Brochure Sent", sub: "WhatsApp · Honda City", color: COLORS.accent },
            ].map((t, i) => (
              <div key={i} style={{ display: "flex", gap: 12, marginBottom: 12 }}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                  <div style={{ width: 10, height: 10, borderRadius: "50%", background: t.color, flexShrink: 0, marginTop: 2 }} />
                  {i < 3 && <div style={{ width: 1, flex: 1, background: COLORS.border, marginTop: 4 }} />}
                </div>
                <div style={{ paddingBottom: 12 }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: COLORS.textPrimary }}>{t.label}</div>
                  <div style={{ fontSize: 11, color: COLORS.textMuted }}>{t.sub} · {t.date}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function LeadManagementScreen() {
  const [leads, setLeads] = useState(LEADS);
  const [dragging, setDragging] = useState(null);

  const columns = STATUS_LIST;

  const handleDrop = (status) => {
    if (dragging !== null) {
      setLeads(leads.map(l => l.id === dragging ? { ...l, status } : l));
      setDragging(null);
    }
  };

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
      <div style={{ padding: "20px 28px", borderBottom: `1px solid ${COLORS.border}`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 22, fontWeight: 800, color: COLORS.textPrimary }}>Lead Management</h1>
          <p style={{ margin: 0, fontSize: 12, color: COLORS.textMuted }}>Drag & drop leads to update their status</p>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button style={{ padding: "8px 14px", background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 8, color: COLORS.textSecondary, fontSize: 12, cursor: "pointer" }}>⚙ Auto-assign</button>
          <button style={{ padding: "8px 16px", background: COLORS.accent, border: "none", borderRadius: 8, color: "#fff", fontSize: 12, fontWeight: 700, cursor: "pointer" }}>+ Add Lead</button>
        </div>
      </div>

      <div style={{ flex: 1, overflow: "auto", padding: "20px 28px", display: "flex", gap: 14 }}>
        {columns.map(col => {
          const colLeads = leads.filter(l => l.status === col);
          const c = STATUS_COLORS[col];
          return (
            <div key={col} style={{ width: 220, flexShrink: 0, display: "flex", flexDirection: "column", gap: 10 }}
              onDragOver={e => e.preventDefault()}
              onDrop={() => handleDrop(col)}>
              {/* Column header */}
              <div style={{ padding: "10px 14px", background: c.bg, border: `1px solid ${c.border}`, borderRadius: 8, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: 12, fontWeight: 700, color: c.text }}>{col}</span>
                <span style={{ background: c.border, color: c.text, borderRadius: 20, padding: "1px 8px", fontSize: 11, fontWeight: 700 }}>{colLeads.length}</span>
              </div>

              {/* Cards */}
              {colLeads.map(lead => (
                <div key={lead.id} draggable onDragStart={() => setDragging(lead.id)}
                  style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 10, padding: 14, cursor: "grab", transition: "all 0.15s", userSelect: "none" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.textPrimary }}>{lead.name}</div>
                      <div style={{ fontSize: 10, color: COLORS.textMuted, marginTop: 2 }}>{SOURCE_ICONS[lead.source]} {lead.source}</div>
                    </div>
                    <ScoreBadge score={lead.score} />
                  </div>
                  <div style={{ fontSize: 11, color: COLORS.textSecondary, marginBottom: 6 }}>🚗 {lead.model}</div>
                  <div style={{ fontSize: 11, color: COLORS.gold, marginBottom: 10 }}>💰 {lead.budget}</div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ fontSize: 10, color: COLORS.textMuted }}>{lead.assigned}</div>
                    <div style={{ display: "flex", gap: 4 }}>
                      {lead.tags.slice(0, 1).map(t => <Tag key={t} label={t} />)}
                    </div>
                  </div>
                </div>
              ))}

              {colLeads.length === 0 && (
                <div style={{ border: `2px dashed ${COLORS.border}`, borderRadius: 10, padding: 20, textAlign: "center", color: COLORS.textMuted, fontSize: 11 }}>
                  Drop leads here
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function DashboardScreen() {
  const stats = [
    { label: "Total Leads", value: "248", change: "+12%", color: COLORS.blue, icon: "👥" },
    { label: "Qualified Leads", value: "84", change: "+5%", color: COLORS.green, icon: "✅" },
    { label: "Avg. Lead Score", value: "72", change: "+3pts", color: COLORS.gold, icon: "⭐" },
    { label: "Conversions", value: "31", change: "+8%", color: COLORS.accent, icon: "🏆" },
  ];

  const sourceData = [
    { name: "Google", leads: 87, pct: 35, color: COLORS.blue },
    { name: "Facebook", leads: 74, pct: 30, color: "#1877F2" },
    { name: "Website", leads: 49, pct: 20, color: COLORS.green },
    { name: "Twitter", leads: 25, pct: 10, color: "#1DA1F2" },
    { name: "Walk-in", leads: 13, pct: 5, color: COLORS.gold },
  ];

  const agentData = [
    { name: "Priya S.", leads: 96, converted: 14, score: 91 },
    { name: "Rahul K.", leads: 84, converted: 10, score: 78 },
    { name: "Amit D.", leads: 68, converted: 7, score: 65 },
  ];

  const weeklyData = [42, 58, 34, 71, 55, 66, 48];
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const maxVal = Math.max(...weeklyData);

  const statusBreakdown = [
    { status: "New", count: 78, pct: 31 },
    { status: "Contacted", count: 62, pct: 25 },
    { status: "Qualified", count: 45, pct: 18 },
    { status: "Not Interested", count: 52, pct: 21 },
    { status: "Closed Won", count: 11, pct: 5 },
  ];

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
      <div style={{ padding: "20px 28px", borderBottom: `1px solid ${COLORS.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 22, fontWeight: 800, color: COLORS.textPrimary }}>Dashboard</h1>
          <p style={{ margin: 0, fontSize: 12, color: COLORS.textMuted }}>January 2024 · Real-time overview</p>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          {["This Week", "This Month", "Custom"].map((t, i) => (
            <button key={t} style={{ padding: "6px 14px", background: i === 1 ? COLORS.accent : COLORS.card, border: `1px solid ${i === 1 ? COLORS.accent : COLORS.border}`, borderRadius: 8, color: i === 1 ? "#fff" : COLORS.textSecondary, fontSize: 12, cursor: "pointer", fontWeight: i === 1 ? 700 : 400 }}>{t}</button>
          ))}
        </div>
      </div>

      <div style={{ flex: 1, overflow: "auto", padding: 24 }}>
        {/* Stat cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 20 }}>
          {stats.map(s => (
            <div key={s.label} style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: 20, borderTop: `3px solid ${s.color}` }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div>
                  <div style={{ fontSize: 11, color: COLORS.textMuted, letterSpacing: 1, marginBottom: 8 }}>{s.label.toUpperCase()}</div>
                  <div style={{ fontSize: 32, fontWeight: 900, color: COLORS.textPrimary, letterSpacing: -1 }}>{s.value}</div>
                </div>
                <span style={{ fontSize: 28 }}>{s.icon}</span>
              </div>
              <div style={{ marginTop: 10, fontSize: 11, color: COLORS.green, fontWeight: 600 }}>▲ {s.change} vs last month</div>
            </div>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
          {/* Weekly chart */}
          <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: 20 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.textPrimary, marginBottom: 4 }}>Weekly Lead Flow</div>
            <div style={{ fontSize: 11, color: COLORS.textMuted, marginBottom: 20 }}>Leads received per day this week</div>
            <div style={{ display: "flex", gap: 8, alignItems: "flex-end", height: 100 }}>
              {weeklyData.map((v, i) => (
                <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                  <div style={{ fontSize: 10, color: COLORS.textMuted }}>{v}</div>
                  <div style={{ width: "100%", height: `${(v / maxVal) * 80}px`, background: `linear-gradient(to top, ${COLORS.accent}, ${COLORS.accentHover})`, borderRadius: "4px 4px 0 0", minHeight: 4 }} />
                  <div style={{ fontSize: 10, color: COLORS.textMuted }}>{days[i]}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Source breakdown */}
          <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: 20 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.textPrimary, marginBottom: 4 }}>Lead Sources</div>
            <div style={{ fontSize: 11, color: COLORS.textMuted, marginBottom: 20 }}>Distribution by acquisition channel</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {sourceData.map(s => (
                <div key={s.name}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                    <span style={{ fontSize: 12, color: COLORS.textSecondary }}>{SOURCE_ICONS[s.name]} {s.name}</span>
                    <span style={{ fontSize: 12, color: COLORS.textPrimary, fontWeight: 600 }}>{s.leads} <span style={{ color: COLORS.textMuted, fontWeight: 400 }}>({s.pct}%)</span></span>
                  </div>
                  <div style={{ height: 6, background: COLORS.bg, borderRadius: 3, overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${s.pct}%`, background: s.color, borderRadius: 3 }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          {/* Status breakdown */}
          <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: 20 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.textPrimary, marginBottom: 4 }}>Lead Status Breakdown</div>
            <div style={{ fontSize: 11, color: COLORS.textMuted, marginBottom: 20 }}>Current pipeline distribution</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {statusBreakdown.map(s => {
                const c = STATUS_COLORS[s.status];
                return (
                  <div key={s.status} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <div style={{ width: 10, height: 10, borderRadius: "50%", background: c.text, flexShrink: 0 }} />
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
                        <span style={{ fontSize: 12, color: COLORS.textSecondary }}>{s.status}</span>
                        <span style={{ fontSize: 12, color: COLORS.textPrimary, fontWeight: 600 }}>{s.count}</span>
                      </div>
                      <div style={{ height: 4, background: COLORS.bg, borderRadius: 2, overflow: "hidden" }}>
                        <div style={{ height: "100%", width: `${s.pct}%`, background: c.text, borderRadius: 2 }} />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Agent leaderboard */}
          <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: 20 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.textPrimary, marginBottom: 4 }}>Agent Leaderboard</div>
            <div style={{ fontSize: 11, color: COLORS.textMuted, marginBottom: 20 }}>Sales team performance this month</div>
            {agentData.map((a, i) => (
              <div key={a.name} style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 0", borderBottom: i < agentData.length - 1 ? `1px solid ${COLORS.border}` : "none" }}>
                <div style={{ width: 28, height: 28, borderRadius: "50%", background: i === 0 ? COLORS.gold : i === 1 ? COLORS.textSecondary : COLORS.textMuted, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, color: "#fff", flexShrink: 0 }}>
                  {i + 1}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.textPrimary }}>{a.name}</div>
                  <div style={{ fontSize: 11, color: COLORS.textMuted }}>{a.leads} leads · {a.converted} converted</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: 16, fontWeight: 800, color: a.score >= 85 ? COLORS.green : COLORS.gold }}>{a.score}</div>
                  <div style={{ fontSize: 9, color: COLORS.textMuted }}>SCORE</div>
                </div>
              </div>
            ))}

            {/* AI Alert */}
            <div style={{ marginTop: 16, padding: "10px 14px", background: COLORS.accentSoft, border: `1px solid ${COLORS.accent}33`, borderRadius: 8 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: COLORS.accent, marginBottom: 4 }}>⚡ AI Alert</div>
              <div style={{ fontSize: 11, color: COLORS.textSecondary }}>12 leads haven't been contacted in over 48 hours. Auto-reassign?</div>
              <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                <button style={{ padding: "4px 10px", background: COLORS.accent, border: "none", borderRadius: 5, color: "#fff", fontSize: 10, fontWeight: 700, cursor: "pointer" }}>Auto-Reassign</button>
                <button style={{ padding: "4px 10px", background: "transparent", border: `1px solid ${COLORS.border}`, borderRadius: 5, color: COLORS.textMuted, fontSize: 10, cursor: "pointer" }}>Dismiss</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [activeScreen, setActiveScreen] = useState("listing");
  const [selectedLead, setSelectedLead] = useState(null);

  const handleSelectLead = (lead) => {
    setSelectedLead(lead);
    setActiveScreen("details");
  };

  return (
    <div style={{ display: "flex", height: "100vh", background: COLORS.bg, fontFamily: "'DM Sans', 'Segoe UI', sans-serif", color: COLORS.textPrimary, overflow: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800;900&display=swap');
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: ${COLORS.border}; border-radius: 3px; }
        input::placeholder { color: ${COLORS.textMuted}; }
        select option { background: ${COLORS.card}; }
      `}</style>

      <Sidebar active={activeScreen} setActive={setActiveScreen} />

      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        {activeScreen === "listing" && <LeadListingScreen onSelectLead={handleSelectLead} />}
        {activeScreen === "details" && selectedLead && <LeadDetailsScreen lead={selectedLead} onBack={() => setActiveScreen("listing")} />}
        {activeScreen === "details" && !selectedLead && (
          <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 16 }}>
            <div style={{ fontSize: 48 }}>👆</div>
            <div style={{ fontSize: 16, color: COLORS.textMuted }}>Select a lead from the Lead Listing screen to view details</div>
            <button onClick={() => setActiveScreen("listing")} style={{ padding: "10px 20px", background: COLORS.accent, border: "none", borderRadius: 8, color: "#fff", fontSize: 13, fontWeight: 700, cursor: "pointer" }}>Go to Lead Listing</button>
          </div>
        )}
        {activeScreen === "manage" && <LeadManagementScreen />}
        {activeScreen === "dashboard" && <DashboardScreen />}
      </div>
    </div>
  );
}
