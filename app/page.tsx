

"use client";

import { useState, useEffect, useRef } from "react";
/* ── DESIGN TOKENS ── */
const T = {
  navy: "#1F2A4A",
  navyLight: "#2D3E5F",
  gold: "#C99D00",
  goldLight: "#F5EDD8",
  green: "#10B981",
  greenLight: "#D1FAE5",
  red: "#DC2626",
  redLight: "#FEE2E2",
  purple: "#7C3AED",
  purpleLight: "#EDE9FE",
  amber: "#D97706",
  amberLight: "#FEF3C7",
  bg: "#F8F7F5",
  card: "#FFFFFF",
  border: "#E5E0DA",
  txt: "#1A1A1A",
  muted: "#6B7280",
  sub: "#9CA3AF",
};
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
*{box-sizing:border-box;margin:0;padding:0;-webkit-tap-highlight-color:transparent}
html,body{font-family:'Plus Jakarta Sans',sans-serif;background:${T.bg};color:${T.txt};-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}
::-webkit-scrollbar{width:8px;height:8px}
::-webkit-scrollbar-track{background:${T.bg}}
::-webkit-scrollbar-thumb{background:${T.border};border-radius:4px}
::-webkit-scrollbar-thumb:hover{background:${T.muted}}
@keyframes slideUp{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
@keyframes pop{0%{transform:scale(.95)}60%{transform:scale(1.05)}100%{transform:scale(1)}}
@keyframes shimmer{0%{background-position:-200% 0}100%{background-position:200% 0}}
@keyframes pulse{0%,100%{opacity:1}50%{opacity:.5}}
@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
@keyframes gradientFlow{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}
.s0{animation:slideUp .5s cubic-bezier(.25,.46,.45,.94) both}
.s1{animation:slideUp .5s cubic-bezier(.25,.46,.45,.94) .08s both}
.s2{animation:slideUp .5s cubic-bezier(.25,.46,.45,.94) .16s both}
.s3{animation:slideUp .5s cubic-bezier(.25,.46,.45,.94) .24s both}
.fade{animation:fadeIn .4s ease-out both}
.card{background:${T.card};border-radius:16px;border:1px solid ${T.border};box-shadow:0 1px 3px rgba(0,0,0,.05)}
.card:hover{box-shadow:0 4px 12px rgba(0,0,0,.08)}
.glass{background:rgba(255,255,255,0.8);backdrop-filter:blur(24px);-webkit-backdrop-filter:blur(24px);border:1px solid rgba(255,255,255,0.9);border-radius:16px}
.inp{width:100%;background:#FFFFFF;border:1.5px solid ${T.border};border-radius:12px;padding:14px 16px;font-family:'Plus Jakarta Sans',sans-serif;font-size:15px;color:${T.txt};outline:none;transition:all .25s;-webkit-appearance:none;appearance:none;font-weight:500}
.inp:focus{border-color:${T.navy};background:#fff;box-shadow:0 0 0 3px rgba(31,42,74,.08)}
.inp::placeholder{color:${T.sub};font-weight:400}
textarea.inp{resize:none;min-height:100px;line-height:1.6;font-family:'Plus Jakarta Sans',sans-serif}
.btn{width:100%;background:${T.navy};color:#fff;border:none;border-radius:12px;padding:14px 16px;font-family:'Plus Jakarta Sans',sans-serif;font-weight:700;font-size:15px;cursor:pointer;transition:all .2s cubic-bezier(.25,.46,.45,.94);letter-spacing:.01em;box-shadow:0 2px 8px rgba(31,42,74,.12)}
.btn:hover{background:${T.navyLight};box-shadow:0 4px 16px rgba(31,42,74,.16)}
.btn:active{transform:scale(.97)}
.btn:disabled{opacity:.4;cursor:not-allowed;box-shadow:none}
.btn-out{background:transparent;color:${T.navy};border:2px solid ${T.navy};border-radius:12px;padding:12px 16px;font-family:'Plus Jakarta Sans',sans-serif;font-weight:600;font-size:15px;cursor:pointer;width:100%;transition:all .2s}
.btn-out:hover{background:${T.navy};color:#fff}
.btn-sm{background:${T.bg};color:${T.navy};border:1.5px solid ${T.border};border-radius:10px;padding:8px 14px;font-family:'Plus Jakarta Sans',sans-serif;font-size:13px;font-weight:600;cursor:pointer;transition:all .18s}
.btn-sm:active{transform:scale(.96)}
.btn-sm:hover{background:#f0ebe5;border-color:${T.muted}}
.btn-x{background:none;border:none;color:${T.muted};font-size:20px;cursor:pointer;padding:6px 8px;line-height:1;border-radius:8px;transition:all .15s}
.btn-x:hover{background:${T.bg};color:${T.txt}}
.pill{display:inline-flex;align-items:center;gap:6px;padding:6px 14px;border-radius:99px;font-size:12px;font-weight:700;letter-spacing:.02em;box-shadow:0 1px 3px rgba(0,0,0,.05)}
.tog{display:flex;background:${T.bg};border-radius:12px;padding:5px;gap:4px}
.tog-btn{flex:1;padding:11px 12px;border:none;border-radius:10px;font-family:'Plus Jakarta Sans',sans-serif;font-size:13px;font-weight:600;cursor:pointer;background:transparent;color:${T.muted};transition:all .22s;letter-spacing:.01em}
.tog-btn.on{background:#fff;color:${T.navy};box-shadow:0 2px 8px rgba(0,0,0,.08);font-weight:700}
.ndot{width:8px;height:8px;border-radius:50%;background:${T.red};display:inline-block;margin-left:4px;vertical-align:middle;animation:pulse 1.8s infinite;box-shadow:0 0 0 2px ${T.redLight}}
.ov{position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:300;display:flex;align-items:flex-end;justify-content:center;animation:fadeIn .2s ease}
.sh{background:#fff;border-radius:28px 28px 0 0;padding:10px 24px 48px;width:100%;max-width:540px;max-height:92vh;overflow-y:auto;animation:slideUp .35s cubic-bezier(.34,1.3,.64,1)}
.sh-drag{width:40px;height:4px;background:${T.border};border-radius:99px;margin:12px auto 22px}
.tab-nav{display:flex;overflow-x:auto;gap:0px;padding:0 16px;scrollbar-width:none;border-bottom:1px solid ${T.border}}
.tab-btn{background:none;border:none;cursor:pointer;font-family:'Plus Jakarta Sans',sans-serif;font-size:13px;font-weight:600;white-space:nowrap;padding:14px 18px;border-bottom:2.5px solid transparent;color:${T.muted};transition:all .25s;letter-spacing:.01em}
.tab-btn:hover{color:${T.txt}}
.tab-btn.on{color:${T.navy};border-bottom-color:${T.navy};font-weight:700}
.pbar{height:6px;background:${T.bg};border-radius:99px;overflow:hidden;box-shadow:inset 0 1px 2px rgba(0,0,0,.05)}
.pfill{height:100%;border-radius:99px;transition:width 1.2s cubic-bezier(.34,1,.64,1);background:linear-gradient(90deg,${T.navy},${T.navyLight})}
.nc{border:1.5px solid ${T.border};border-radius:14px;padding:16px;background:#fff;cursor:pointer;transition:all .25s}
.nc:hover{border-color:${T.navy};box-shadow:0 4px 16px rgba(31,42,74,.1)}
.nc:active{transform:scale(.98);box-shadow:0 2px 8px rgba(0,0,0,.1)}
.strip{border-left:3.5px solid;padding:14px 16px;border-radius:0 12px 12px 0;background:#fff;margin-bottom:10px;box-shadow:0 1px 3px rgba(0,0,0,.04);transition:all .2s}
.strip:hover{box-shadow:0 2px 8px rgba(0,0,0,.08)}
.tx-row{display:flex;justify-content:space-between;align-items:center;padding:14px 0;border-bottom:1px solid ${T.border};transition:background .15s}
.tx-row:hover{background:${T.bg}}
.tx-row:last-child{border-bottom:none}
`;
const rp = n => new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(n || 0);
const pc = (a, b) => !b ? 0 : Math.min(100, Math.max(0, Math.round(a / b * 100)));
const day = () => new Date().toISOString().split("T")[0];
const WEEK = Array.from({ length: 7 }, (_, i) => {
  const d = new Date(); d.setDate(d.getDate() - (6 - i));
  return { label: ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"][d.getDay()], date: d.toISOString().split("T")[0] };
});
const CATS = [
  { id: "food", l: "Makanan", ic: "", c: T.gold, bg: T.goldLight },
  { id: "transport", l: "Transport", ic: "", c: T.navy, bg: "#E8EDF5" },
  { id: "housing", l: "Hunian", ic: "", c: T.green, bg: T.greenLight },
  { id: "health", l: "Kesehatan", ic: "", c: T.red, bg: T.redLight },
  { id: "entertainment", l: "Hiburan", ic: "", c: T.purple, bg: T.purpleLight },
  { id: "bills", l: "Tagihan", ic: "", c: T.amber, bg: T.amberLight },
  { id: "other", l: "Lainnya", ic: "", c: T.muted, bg: T.bg },
];

const CM = Object.fromEntries(CATS.map(c => [c.id, c]));
const IIC = { saham: "", reksadana: "", emas: "", deposito: "", crypto: "₿", obligasi: "" };
const QTS = [
  { q: "Orang kaya membeli aset, orang miskin membeli liabilitas.", a: "Robert Kiyosaki" },
  { q: "Jangan menabung sisa belanja, belanjakan sisa tabungan.", a: "Warren Buffett" },
  { q: "Bunga majemuk adalah keajaiban dunia kedelapan.", a: "Albert Einstein" },
  { q: "Investasi terbaik adalah investasi pada dirimu sendiri.", a: "Benjamin Franklin" },
];
const mkE = () => ({ income: 0, tabTetap: 0, tabTetapLog: [], recurringIncome: [], txns: [], savings: [], invests: [], bills: [], notes: [], products: [], rCats: ["Client/Jasa", "Penjualan", "Lainnya"], pin: "", uxMode: "modern" });
const mkD = () => ({
  income: 8000000, tabTetap: 2000000, tabTetapLog: [{ id: 1, amt: 2000000, type: "setor", date: day() }], recurringIncome: [],
  txns: [
    { id: 1, desc: "Makan Siang", amt: 45000, cat: "food", io: "out", date: day() },
    { id: 2, desc: "Grab", amt: 25000, cat: "transport", io: "out", date: day() },
    { id: 3, desc: "Listrik", amt: 350000, cat: "bills", io: "out", date: WEEK[3].date },
    { id: 4, desc: "Gaji", amt: 8000000, cat: "other", io: "in", date: day() },
    { id: 5, desc: "Kopi", amt: 35000, cat: "food", io: "out", date: WEEK[5].date },
  ],
  savings: [
    { id: 1, name: "Dana Darurat", goal: 20000000, done: 12000000, ic: "" },
    { id: 2, name: "Liburan Bali", goal: 15000000, done: 4500000, ic: "" },
    { id: 3, name: "Laptop Baru", goal: 8000000, done: 2000000, ic: "" },
  ],
  invests: [
    { id: 1, name: "BBCA", type: "saham", buy: 8500, now: 9200, qty: 10, unit: "lot" },
    { id: 2, name: "Reksa Dana", type: "reksadana", buy: 5000000, now: 5600000, qty: 1, unit: "unit" },
  ],
  bills: [
    { id: 1, name: "Listrik PLN", amt: 350000, due: 5, paid: false, cat: "bills" },
    { id: 2, name: "BPJS Kesehatan", amt: 150000, due: 15, paid: false, cat: "health" },
    { id: 3, name: "Internet Wifi", amt: 300000, due: 20, paid: true, cat: "bills" },
  ],
  notes: [{ id: 1, title: "Target Tahun Ini", body: "Nabung minimal 20% setiap bulan dan mulai investasi rutin.", tag: " Goal", pinned: true, date: day() }],
  products: [{ id: 1, name: "Kopi Susu", jual: 18000, beli: 7000, stok: 50 }],
  rCats: ["Client/Jasa", "Penjualan", "Lainnya"], pin: "", uxMode: "modern",
});
/* ── PRIMITIVES ── */
function Ring({ v, max = 100, size = 72, color = T.navy, bg = T.bg }) {
  const r = (size - 10) / 2, circ = 2 * Math.PI * r, off = circ - (pc(v, max) / 100) * circ;
  return (
    <svg width={size} height={size} style={{ flexShrink: 0 }}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={bg} strokeWidth="7" />
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth="7"

        strokeDasharray={circ} strokeDashoffset={off} strokeLinecap="round"
        transform={`rotate(-90 ${size / 2} ${size / 2})`} style={{ transition: "stroke-dashoffset 1s cubic-bezier(.34,1,.64,1)" }} />
      <text x="50%" y="50%" textAnchor="middle" dominantBaseline="central" fill={T.txt}
        fontSize={size < 60 ? 10 : 13} fontWeight="700" fontFamily="Plus Jakarta Sans,sans-serif">{pc(v, max)}%</text>
    </svg>
  );
}
function PBar({ v, max, color = T.navy }) {
  return <div className="pbar"><div className="pfill" style={{ width: pc(v, max) + "%", background: color }} /></div>;
}
function MiniBar({ data, color = T.navy, h = 52 }) {
  const mx = Math.max(...data.map(d => d.v), 1);
  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: 5, height: h + 22 }}>
      {data.map((d, i) => (
        <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
          <div style={{
            width: "100%", borderRadius: "6px 6px 0 0",
            background: i === data.length - 1 ? color : color + "40",
            height: Math.max(4, (d.v / mx) * h),
            transition: "height 1s cubic-bezier(.34,1,.64,1)"
          }} />
          <span style={{ fontSize: 10, color: T.muted, fontWeight: 600 }}>{d.l}</span>
        </div>
      ))}
    </div>
  );
}
function AmtInput({ label, inputRef: ext, onBlurSync, placeholder = "0" }) {
  const own = useRef(null), ref = ext || own;
  function fmt(e) {
    const d = e.target.value.replace(/\./g, "").replace(/[^0-9]/g, "");
    const disp = d ? Number(d).toLocaleString("id-ID") : "";
    const pos = e.target.selectionStart, before = e.target.value.length;
    e.target.value = disp;
    try { e.target.setSelectionRange(pos + (disp.length - before), pos + (disp.length - before)); } catch (_) { }
  }
  function bl(e) {
    const n = parseInt(e.target.value.replace(/\./g, "").replace(/[^0-9]/g, ""), 10) || 0;
    e.target.value = n > 0 ? Number(n).toLocaleString("id-ID") : "";
    if (onBlurSync) onBlurSync(n);
  }
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>

      {label && <label style={{ fontSize: 12, fontWeight: 700, color: T.muted, letterSpacing: ".06em", textTransform: "uppercase" }}>{label}</label>}
      <div style={{ position: "relative" }}>
        <span style={{ position: "absolute", left: 15, top: "50%", transform: "translateY(-50%)", fontSize: 14, color: T.muted, pointerEvents: "none", fontWeight: 600 }}>Rp</span>
        <input ref={ref} className="inp" inputMode="numeric" defaultValue="" onChange={fmt} onBlur={bl} placeholder={placeholder} style={{ paddingLeft: 42 }} />
      </div>
    </div>
  );
}
function readN(ref) { if (!ref || !ref.current) return 0; return parseInt(ref.current.value.replace(/\./g, "").replace(/[^0-9]/g, ""), 10) || 0; }
function TF({ label, value, onChange, type = "text", placeholder, multi }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      {label && <label style={{ fontSize: 12, fontWeight: 700, color: T.muted, letterSpacing: ".06em", textTransform: "uppercase" }}>{label}</label>}
      {multi
        ? <textarea className="inp" value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} />
        : <input className="inp" type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} />}
    </div>
  );
}
function SF({ label, value, onChange, opts }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      {label && <label style={{ fontSize: 12, fontWeight: 700, color: T.muted, letterSpacing: ".06em", textTransform: "uppercase" }}>{label}</label>}
      <select className="inp" value={value} onChange={e => onChange(e.target.value)} style={{ cursor: "pointer" }}>
        {opts.map(o => <option key={o.v} value={o.v}>{o.l}</option>)}
      </select>
    </div>
  );
}
function Sheet({ show, onClose, title, children }) {
  if (!show) return null;
  return (
    <div className="ov" onClick={onClose}>
      <div className="sh" onClick={e => e.stopPropagation()} style={{ maxWidth: 540 }}>
        <div className="sh-drag" />
        {title && (
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <span style={{ fontSize: 18, fontWeight: 800, color: T.txt }}>{title}</span>
            <button className="btn-x" onClick={onClose}>×</button>
          </div>
        )}
        {children}
      </div>

    </div>
  );
}
/* ── PAGES ── */
function PageBeranda({ data, setData, userName, accType }) {
  const [qIdx, setQIdx] = useState(0);
  const ttRef = useRef(null);
  useEffect(() => { const t = setInterval(() => setQIdx(i => (i + 1) % QTS.length), 6000); return () => clearInterval(t); }, []);
  const txns = data.txns || [];
  const out = txns.filter(t => t.io === "out").reduce((s, t) => s + t.amt, 0);
  const inAmt = txns.filter(t => t.io === "in").reduce((s, t) => s + t.amt, 0);
  const bal = (data.income + inAmt) - out;
  const saved = (data.savings || []).reduce((s, x) => s + x.done, 0);
  const hs = Math.round(Math.min(100, Math.max(0, (bal / ((data.income + inAmt) || 1)) * 60 + (saved / (((data.income + inAmt) || 1) * 3)) * 40)));
  const dE = Math.max(new Date().getDate(), 1);
  const dM = new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0).getDate();
  const pred = (data.income + inAmt) - (out / dE) * dM;
  const unpaid = (data.bills || []).filter(b => !b.paid);
  const wk = WEEK.map(w => ({ l: w.label, v: txns.filter(t => t.io === "out" && t.date === w.date).reduce((s, t) => s + t.amt, 0) }));
  const hsColor = hs > 60 ? T.green : hs > 35 ? T.gold : T.red;
  return (
    <div style={{ padding: "0 0 100px", maxWidth: 540, margin: "0 auto" }}>
      {/* Hero Card */}
      <div className="s0" style={{
        margin: "20px 16px 16px",
        background: `linear-gradient(135deg, ${T.navy} 0%, ${T.navyLight} 100%)`,
        borderRadius: 16, padding: "28px", position: "relative", overflow: "hidden"
      }}>
        {/* Decorative elements */}
        <div style={{ position: "absolute", top: -50, right: -50, width: 180, height: 180, borderRadius: "50%", background: "rgba(255,255,255,.03)" }} />
        <div style={{ position: "absolute", bottom: -30, left: -30, width: 120, height: 120, borderRadius: "50%", background: "rgba(201,157,0,.08)" }} />
        <p style={{ fontSize: 12, color: "rgba(255,255,255,.6)", fontWeight: 600, letterSpacing: ".06em", textTransform: "uppercase", marginBottom: 6 }}>
          💰 Saldo Utama · {new Date().toLocaleString("id-ID", { month: "long", year: "numeric" })}
        </p>
        <div style={{ fontSize: 36, fontWeight: 800, color: "#fff", marginBottom: 20, letterSpacing: "-.02em" }}>{rp(bal)}</div>
        <div style={{ display: "flex", gap: 0 }}>
          <div style={{ flex: 1, borderRight: "1px solid rgba(255,255,255,.12)", paddingRight: 16 }}>
            <p style={{ fontSize: 11, color: "rgba(255,255,255,.5)", marginBottom: 4, fontWeight: 600, letterSpacing: ".03em" }}>📈 MASUK</p>
            <p style={{ fontSize: 15, fontWeight: 700, color: "#86EFAC" }}>+{rp((data.income || 0) + inAmt)}</p>
          </div>
          <div style={{ flex: 1, borderRight: "1px solid rgba(255,255,255,.12)", padding: "0 16px" }}>
            <p style={{ fontSize: 11, color: "rgba(255,255,255,.5)", marginBottom: 4, fontWeight: 600, letterSpacing: ".03em" }}>📉 KELUAR</p>
            <p style={{ fontSize: 15, fontWeight: 700, color: "#FCA5A5" }}>-{rp(out)}</p>

          </div>
          <div style={{ flex: 1, paddingLeft: 16 }}>
            <p style={{ fontSize: 11, color: "rgba(255,255,255,.5)", marginBottom: 4, fontWeight: 600, letterSpacing: ".03em" }}>🎯 PREDIKSI</p>
            <p style={{ fontSize: 15, fontWeight: 700, color: pred >= 0 ? "#86EFAC" : "#FCA5A5" }}>{rp(pred)}</p>
          </div>
        </div>
      </div>
      {/* Tabungan Tetap & Total */}
      <div className="s1" style={{ display: "flex", gap: 12, margin: "0 16px 16px" }}>
        <div style={{ flex: 1, background: T.greenLight, borderRadius: 14, padding: "16px", border: `1.5px solid ${T.green}25` }}>
          <p style={{ fontSize: 11, color: T.green, fontWeight: 700, textTransform: "uppercase", letterSpacing: ".06em", marginBottom: 6 }}>🏦 Tabungan Tetap</p>
          <div style={{ fontSize: 20, fontWeight: 800, color: T.green, marginBottom: 12 }}>{rp(data.tabTetap || 0)}</div>
          <div style={{ display: "flex", gap: 8 }}>
            <button className="btn-sm" style={{ flex: 1, background: T.green, color: "#fff", border: "none", fontSize: 12, padding: "8px 0", fontWeight: 700 }}
              onClick={() => setData(d => ({ ...d, showTTModal: "setor" }))}>+ Setor</button>
            <button className="btn-sm" style={{ flex: 1, background: T.red + "12", color: T.red, border: `1.5px solid ${T.red}30`, fontSize: 12, padding: "8px 0" }}
              onClick={() => setData(d => ({ ...d, showTTModal: "tarik" }))}>- Tarik</button>
          </div>
        </div>
        <div style={{ flex: 1, background: T.goldLight, borderRadius: 14, padding: "16px", border: `1.5px solid ${T.gold}30` }}>
          <p style={{ fontSize: 11, color: T.gold, fontWeight: 700, textTransform: "uppercase", letterSpacing: ".06em", marginBottom: 6 }}>💎 Total Bersih</p>
          <div style={{ fontSize: 20, fontWeight: 800, color: T.gold, marginBottom: 4 }}>{rp(bal + (data.tabTetap || 0))}</div>
          <p style={{ fontSize: 11, color: "#996400", fontWeight: 500, lineHeight: 1.4 }}>Saldo + tabungan</p>
        </div>
      </div>
      {/* Health + Stats */}
      <div className="s1" style={{ display: "flex", gap: 12, margin: "0 16px 16px" }}>
        <div className="card" style={{ flex: 1, padding: "16px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
          <div style={{ flex: 1 }}>
            <p style={{ fontSize: 11, fontWeight: 700, color: T.muted, textTransform: "uppercase", letterSpacing: ".06em", marginBottom: 6 }}>❤️ Kesehatan</p>
            <div style={{ fontSize: 24, fontWeight: 800, color: hsColor }}>{hs}<span style={{ fontSize: 12, color: T.muted, fontWeight: 600 }}>/100</span></div>
          </div>
          <Ring v={hs} size={56} color={hsColor} bg={T.bg} />
        </div>
        {unpaid.length > 0 && (
          <div className="card" style={{ flex: 1, padding: "16px", borderLeft: `3.5px solid ${T.red}` }}>
            <p style={{ fontSize: 11, fontWeight: 700, color: T.muted, textTransform: "uppercase", letterSpacing: ".06em", marginBottom: 6 }}>📋 Tagihan<span className="ndot" /></p>
            <div style={{ fontSize: 24, fontWeight: 800, color: T.red }}>{unpaid.length}</div>
            <p style={{ fontSize: 11, color: T.muted, fontWeight: 500 }}>belum dibayar</p>
          </div>
        )}
        <div className="card" style={{ flex: 1, padding: "16px" }}>
          <p style={{ fontSize: 11, fontWeight: 700, color: T.muted, textTransform: "uppercase", letterSpacing: ".06em", marginBottom: 6 }}>🎯 Goals</p>
          <div style={{ fontSize: 24, fontWeight: 800, color: T.green }}>{rp(saved).replace("Rp\u00A0", "").split(",")[0]}</div>
          <p style={{ fontSize: 11, color: T.muted, fontWeight: 500 }}>{(data.savings || []).length} tabungan</p>

        </div>
      </div>
      {/* Chart */}
      <div className="card s2" style={{ margin: "0 16px 16px", padding: "18px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <span style={{ fontSize: 15, fontWeight: 700, color: T.txt }}>📊 Pengeluaran 7 Hari</span>
          <span style={{ fontSize: 13, fontWeight: 700, color: T.red }}>{rp(wk.reduce((s, d) => s + d.v, 0))}</span>
        </div>
        <MiniBar data={wk} color={T.navy} />
      </div>
      {/* Insights */}
      {[
        data.income > 0 && out > (data.income + inAmt) * 0.8 && { color: T.red, icon: "⚠️", msg: `Hati-hati! Pengeluaran ${pc(out, data.income + inAmt)}% dari pemasukan bulan ini.` },
        unpaid.length > 0 && { color: T.amber, icon: "📋", msg: `Jangan lupa: ${unpaid.length} tagihan menunggu pembayaran Anda.` },
        pred >= 0 && { color: T.green, icon: "✨", msg: `Bagus! Prediksi saldo akhir bulan: ${rp(pred)}` },
      ].filter(Boolean).map((ins, i) => (
        <div key={i} className="strip" style={{ margin: "0 16px 8px", borderColor: ins.color }}>
          <span style={{ fontSize: 14, marginRight: 6 }}>{ins.icon}</span>
          <span style={{ fontSize: 13, color: T.txt, fontWeight: 500 }}>{ins.msg}</span>
        </div>
      ))}
      {/* Quote */}
      <div className="card s2" style={{ margin: "12px 16px 18px", padding: "18px" }}>
        <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
          <div style={{ width: 40, height: 40, borderRadius: 12, background: T.goldLight, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, flexShrink: 0 }}>💡</div>
          <div style={{ flex: 1 }}>
            <p style={{ fontSize: 13, fontStyle: "italic", color: T.txt, lineHeight: 1.6, marginBottom: 6, fontWeight: 500 }}>"{QTS[qIdx].q}"</p>
            <p style={{ fontSize: 11, color: T.muted, fontWeight: 600 }}>— {QTS[qIdx].a}</p>
          </div>
        </div>
        <div style={{ display: "flex", gap: 6, marginTop: 14, justifyContent: "center" }}>
          {QTS.map((_, i) => <div key={i} onClick={() => setQIdx(i)}
            style={{ height: 3, width: i === qIdx ? 18 : 5, borderRadius: 99, background: i === qIdx ? T.navy : T.border, cursor: "pointer", transition: "all .3s" }} />)}
        </div>
      </div>
      {/* Recent Txns */}
      <div style={{ margin: "0 16px" }}>
        <p style={{ fontSize: 17, fontWeight: 800, color: T.txt, marginBottom: 12 }}>Transaksi Terbaru</p>
        {txns.length === 0 ? (
          <div style={{ textAlign: "center", padding: "32px 0", color: T.muted }}>
            <div style={{ fontSize: 36, marginBottom: 8 }}></div>
            <p style={{ fontSize: 14 }}>Belum ada transaksi</p>
          </div>

        ) : [...txns].reverse().slice(0, 6).map(t => {
          const ct = CM[t.cat] || CM.other;
          return (
            <div key={t.id} className="tx-row">
              <div style={{ display: "flex", gap: 12, alignItems: "center", flex: 1, minWidth: 0 }}>
                <div style={{ width: 42, height: 42, borderRadius: 13, background: ct.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>{ct.ic}</div>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontWeight: 600, fontSize: 14, color: T.txt, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{t.desc}</div>
                  <div style={{ fontSize: 11, color: T.muted, marginTop: 2 }}>{t.date} · {ct.l}</div>
                </div>
              </div>
              <span style={{ fontWeight: 700, color: t.io === "in" ? T.green : T.red, fontSize: 14, flexShrink: 0, marginLeft: 8 }}>
                {t.io === "in" ? "+" : "-"}{rp(t.amt)}
              </span>
            </div>
          );
        })}
      </div>
      {/* Modal */}
      <Sheet show={!!data.showTTModal} onClose={() => setData(d => ({ ...d, showTTModal: null }))}
        title={data.showTTModal === "setor" ? " Setor ke Tabungan" : " Tarik dari Tabungan"}>
        <AmtInput label="Jumlah" inputRef={ttRef} placeholder="0" />
        <button className="btn" style={{ marginTop: 14, background: data.showTTModal === "setor" ? T.green : T.red }}
          onClick={() => {
            const amt = readN(ttRef); if (amt <= 0) return;
            if (data.showTTModal === "tarik" && amt > (data.tabTetap || 0)) return;
            const delta = data.showTTModal === "setor" ? amt : -amt;
            setData(d => ({ ...d, tabTetap: (d.tabTetap || 0) + delta, tabTetapLog: [...(d.tabTetapLog || []), { id: Date.now(), amt, type: d.showTTModal, date: day() }], showTTModal: null }));
            if (ttRef.current) ttRef.current.value = "";
          }}>{data.showTTModal === "setor" ? "Setor Sekarang" : "Tarik Sekarang"}</button>
      </Sheet>
    </div>
  );
}
function PageCatat({ data, setData }) {
  const [tp, setTp] = useState("out");
  const [desc, setDesc] = useState(""), [cat, setCat] = useState("food"), [dt, setDt] = useState(day());
  const aRef = useRef(null);
  function add() {
    const amt = readN(aRef); if (!desc.trim() || amt <= 0) return;
    setData(d => ({ ...d, txns: [...d.txns, { id: Date.now(), desc, amt, cat, io: tp, date: dt }] }));
    setDesc(""); if (aRef.current) aRef.current.value = "";
  }

  const txns = data.txns || [];
  return (
    <div style={{ padding: "16px 16px 100px", maxWidth: 540, margin: "0 auto" }}>
      <h2 className="s0" style={{ fontSize: 28, fontWeight: 800, color: T.txt, marginBottom: 18, letterSpacing: "-.01em" }}>✍️ Catat Transaksi Baru</h2>
      <div className="tog s1" style={{ marginBottom: 16 }}>
        <button className={"tog-btn" + (tp === "out" ? " on" : "")} onClick={() => setTp("out")}> 📉 Pengeluaran</button>
        <button className={"tog-btn" + (tp === "in" ? " on" : "")} onClick={() => setTp("in")}> 📈 Pemasukan</button>
      </div>
      <div className="card s2" style={{ padding: 20, marginBottom: 18 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <TF label="Deskripsi" value={desc} onChange={setDesc} placeholder="Makan siang, grab, gaji..." />
          <AmtInput label="Jumlah" inputRef={aRef} placeholder="50.000" />
          <div>
            <label style={{ fontSize: 11, fontWeight: 700, color: T.muted, letterSpacing: ".07em", textTransform: "uppercase", display: "block", marginBottom: 10 }}>💨 Nominal Cepat</label>
            <div style={{ display: "flex", gap: 7, flexWrap: "wrap" }}>
              {[10000, 20000, 50000, 100000, 200000, 500000].map(a => (
                <button key={a} className="btn-sm" onClick={() => { if (aRef.current) aRef.current.value = Number(a).toLocaleString("id-ID"); }} style={{ fontWeight: 600 }}>
                  {a >= 1000000 ? (a / 1000000) + "jt" : (a / 1000) + "rb"}
                </button>
              ))}
            </div>
          </div>
          <SF label="Kategori" value={cat} onChange={setCat} opts={CATS.map(c => ({ v: c.id, l: c.ic + " " + c.l }))} />
          <TF label="Tanggal" value={dt} onChange={setDt} type="date" />
          <button className="btn" onClick={add} disabled={!desc.trim()}>+ Tambah Transaksi</button>
        </div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
        <span style={{ fontSize: 16, fontWeight: 800, color: T.txt, letterSpacing: "-.01em" }}>📝 Semua Transaksi</span>
        <button className="btn-sm" style={{ color: T.red, borderColor: T.red + "40", fontWeight: 600 }} onClick={() => setData(d => ({ ...d, txns: [] }))}>Hapus Semua</button>
      </div>
      {txns.length === 0 ? (
        <div style={{ textAlign: "center", padding: "40px 0", color: T.muted }}>
          <div style={{ fontSize: 40, marginBottom: 10 }}></div>
          <p style={{ fontSize: 14 }}>Belum ada transaksi</p>
        </div>
      ) : [...txns].reverse().map(t => {
        const ct = CM[t.cat] || CM.other;
        return (
          <div key={t.id} className="tx-row">
            <div style={{ display: "flex", gap: 12, alignItems: "center", flex: 1, minWidth: 0 }}>
              <div style={{ width: 42, height: 42, borderRadius: 13, background: ct.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>{ct.ic}</div>
              <div style={{ minWidth: 0 }}>

                <div style={{ fontWeight: 600, fontSize: 14, color: T.txt, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{t.desc}</div>
                <div style={{ fontSize: 11, color: T.muted, marginTop: 2 }}>{t.date} · {ct.l}</div>
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
              <span style={{ fontWeight: 700, color: t.io === "in" ? T.green : T.red, fontSize: 14 }}>{t.io === "in" ? "+" : "-"}{rp(t.amt)}</span>
              <button className="btn-x" style={{ fontSize: 16 }} onClick={() => setData(d => ({ ...d, txns: d.txns.filter(x => x.id !== t.id) }))}>×</button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
function PageTabungan({ data, setData }) {
  const [name, setName] = useState(""), [icon, setIcon] = useState(""), [topId, setTopId] = useState(null);
  const tRef = useRef(null), cRef = useRef(null), tpRef = useRef(null), ttRef = useRef(null);
  function add() {
    const goal = readN(tRef), done = readN(cRef); if (!name.trim() || goal <= 0) return;
    setData(d => ({ ...d, savings: [...d.savings, { id: Date.now(), name, goal, done, ic: icon }] }));
    setName(""); if (tRef.current) tRef.current.value = ""; if (cRef.current) cRef.current.value = "";
  }
  function topup(id) {
    const a = readN(tpRef); if (a <= 0) return;
    setData(d => ({ ...d, savings: d.savings.map(s => s.id === id ? { ...s, done: Math.min(s.done + a, s.goal) } : s) }));
    setTopId(null); if (tpRef.current) tpRef.current.value = "";
  }
  const savings = data.savings || [];
  const totalGoal = savings.reduce((s, x) => s + x.goal, 0);
  const totalDone = savings.reduce((s, x) => s + x.done, 0);
  return (
    <div style={{ padding: "16px 16px 100px", maxWidth: 540, margin: "0 auto" }}>
      <h2 className="s0" style={{ fontSize: 26, fontWeight: 900, color: T.txt, marginBottom: 16 }}>Tabungan</h2>
      {/* Tabungan Tetap */}
      <div className="s1" style={{ background: `linear-gradient(135deg, ${T.green} 0%, #059669 100%)`, borderRadius: 22, padding: "18px 20px", marginBottom: 12, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -20, right: -20, width: 100, height: 100, borderRadius: "50%", background: "rgba(255,255,255,.1)" }} />
        <p style={{ fontSize: 11, color: "rgba(255,255,255,.65)", textTransform: "uppercase", letterSpacing: ".06em", fontWeight: 700, marginBottom: 4 }}>TABUNGAN TETAP</p>
        <div style={{ fontSize: 28, fontWeight: 900, color: "#fff", marginBottom: 14 }}>{rp(data.tabTetap || 0)}</div>
        <div style={{ display: "flex", gap: 8 }}>
          <AmtInput inputRef={ttRef} placeholder="Jumlah" />
          <button className="btn-sm" style={{ background: "rgba(255,255,255,.2)", color: "#fff", border: "1.5px solid rgba(255,255,255,.35)", flexShrink: 0, padding: "0 14px", borderRadius: 12 }}
            onClick={() => { const amt = readN(ttRef); if (amt <= 0) return; setData(d => ({ ...d, tabTetap: (d.tabTetap || 0) + amt, tabTetapLog: [...(d.tabTetapLog || []), { id: Date.now(), amt, type: "setor", date: day() }] })); if (ttRef.current) ttRef.current.value = ""; }}>Setor</button>

          <button className="btn-sm" style={{ background: "rgba(239,68,68,.25)", color: "#FCA5A5", border: "1.5px solid rgba(239,68,68,.3)", flexShrink: 0, padding: "0 14px", borderRadius: 12 }}
            onClick={() => { const amt = readN(ttRef); if (amt <= 0 || amt > (data.tabTetap || 0)) return; setData(d => ({ ...d, tabTetap: (d.tabTetap || 0) - amt, tabTetapLog: [...(d.tabTetapLog || []), { id: Date.now(), amt, type: "tarik", date: day() }] })); if (ttRef.current) ttRef.current.value = ""; }}>Tarik</button>
        </div>
      </div>
      {/* Summary */}
      {savings.length > 0 && (
        <div className="card s1" style={{ padding: "14px 16px", marginBottom: 12, display: "flex", alignItems: "center", gap: 12 }}>
          <Ring v={totalDone} max={totalGoal || 1} size={60} color={T.green} bg={T.greenLight} />
          <div>
            <p style={{ fontSize: 12, color: T.muted, fontWeight: 600 }}>Total {savings.length} Goal Tabungan</p>
            <div style={{ fontSize: 18, fontWeight: 800, color: T.green }}>{rp(totalDone)}</div>
            <p style={{ fontSize: 12, color: T.muted }}>dari {rp(totalGoal)}</p>
          </div>
        </div>
      )}
      {/* Add Form */}
      <div className="card s2" style={{ padding: 18, marginBottom: 14 }}>
        <p style={{ fontSize: 16, fontWeight: 800, color: T.txt, marginBottom: 14 }}>+ Tambah Goal</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ display: "flex", gap: 10 }}>
            <div style={{ flex: 1 }}><TF label="Nama Goal" value={name} onChange={setName} placeholder="Dana darurat, liburan..." /></div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <label style={{ fontSize: 12, fontWeight: 700, color: T.muted, letterSpacing: ".06em", textTransform: "uppercase" }}>ICON</label>
              <select className="inp" value={icon} onChange={e => setIcon(e.target.value)} style={{ width: 72, textAlign: "center", fontSize: 20, padding: "10px 8px" }}>
                {["", "", "", "", "", "", "", "", "", "", "", ""].map(ic => <option key={ic} value={ic}>{ic}</option>)}
              </select>
            </div>
          </div>
          <AmtInput label="Target" inputRef={tRef} placeholder="10.000.000" />
          <AmtInput label="Sudah Terkumpul" inputRef={cRef} placeholder="0" />
          <button className="btn" onClick={add} disabled={!name.trim()}>+ Tambah Goal</button>
        </div>
      </div>
      {savings.map(s => {
        const pct = pc(s.done, s.goal);
        const color = pct >= 100 ? T.gold : pct >= 60 ? T.green : pct >= 30 ? T.amber : T.navy;
        return (
          <div key={s.id} className="card" style={{ padding: 16, marginBottom: 10 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
              <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                <div style={{ width: 44, height: 44, borderRadius: 13, background: T.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>{s.ic || ""}</div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 15, color: T.txt }}>{s.name}</div>
                  <div style={{ fontSize: 12, color: T.muted, marginTop: 2 }}>{rp(s.done)} / {rp(s.goal)}</div>

                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <Ring v={s.done} max={s.goal || 1} size={48} color={color} bg={T.bg} />
                <button className="btn-x" onClick={() => setData(d => ({ ...d, savings: d.savings.filter(x => x.id !== s.id) }))}>×</button>
              </div>
            </div>
            <PBar v={s.done} max={s.goal || 1} color={color} />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 10 }}>
              <span style={{ fontSize: 12, color: T.muted }}>Sisa {rp(s.goal - s.done)}</span>
              {topId === s.id
                ? <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                  <div style={{ width: 130 }}><AmtInput inputRef={tpRef} placeholder="100.000" /></div>
                  <button className="btn-sm" style={{ background: T.green, color: "#fff", border: "none" }} onClick={() => topup(s.id)}>OK</button>
                  <button className="btn-sm" onClick={() => setTopId(null)}>✕</button>
                </div>
                : <button className="btn-sm" style={{ background: T.navy, color: "#fff", border: "none" }} onClick={() => setTopId(s.id)}>+ Top Up</button>
              }
            </div>
          </div>
        );
      })}
    </div>
  );
}
function PageTagihan({ data, setData }) {
  const [name, setName] = useState(""), [due, setDue] = useState(""), [cat, setCat] = useState("bills");
  const aRef = useRef(null);
  function add() {
    const amt = readN(aRef); if (!name.trim() || amt <= 0) return;
    setData(d => ({ ...d, bills: [...d.bills, { id: Date.now(), name, amt, due: parseInt(due) || 1, paid: false, cat }] }));
    setName(""); setDue(""); if (aRef.current) aRef.current.value = "";
  }
  const bills = data.bills || [];
  const unpaid = bills.filter(b => !b.paid);
  const totalUnpaid = unpaid.reduce((s, b) => s + b.amt, 0);
  return (
    <div style={{ padding: "16px 16px 100px", maxWidth: 540, margin: "0 auto" }}>
      <div className="s0" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <h2 style={{ fontSize: 26, fontWeight: 900, color: T.txt }}>Tagihan {unpaid.length > 0 && <span className="ndot" />}</h2>
        {unpaid.length > 0 && <div style={{ background: T.redLight, borderRadius: 12, padding: "6px 12px" }}>
          <span style={{ fontSize: 13, fontWeight: 700, color: T.red }}>{rp(totalUnpaid)}</span>
        </div>}

      </div>
      {unpaid.length > 0 && (
        <div className="s1" style={{ marginBottom: 14 }}>
          <p style={{ fontSize: 14, fontWeight: 700, color: T.txt, marginBottom: 10 }}> Perlu Dibayar</p>
          {unpaid.map(b => {
            const ct = CM[b.cat] || CM.other;
            return (
              <div key={b.id} style={{ background: T.redLight, borderRadius: 18, padding: "14px 16px", marginBottom: 8, border: `1.5px solid ${T.red}30` }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                    <div style={{ width: 38, height: 38, borderRadius: 11, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>{ct.ic}</div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 14, color: T.txt }}>{b.name}</div>
                      <div style={{ fontSize: 12, color: T.muted }}>Jatuh tempo tgl {b.due}</div>
                    </div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontWeight: 700, color: T.red, fontSize: 15 }}>{rp(b.amt)}</div>
                    <button className="btn-sm" style={{ marginTop: 5, background: T.red, color: "#fff", border: "none", fontSize: 12 }}
                      onClick={() => setData(d => ({ ...d, bills: d.bills.map(x => x.id === b.id ? { ...x, paid: true } : x) }))}>Tandai Bayar</button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
      <div className="card s2" style={{ padding: 18, marginBottom: 16 }}>
        <p style={{ fontSize: 16, fontWeight: 800, color: T.txt, marginBottom: 14 }}>+ Tambah Tagihan</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <TF label="Nama" value={name} onChange={setName} placeholder="Listrik, BPJS..." />
          <AmtInput label="Nominal" inputRef={aRef} placeholder="200.000" />
          <div style={{ display: "flex", gap: 10 }}>
            <div style={{ flex: 1 }}><TF label="Tgl Jatuh Tempo" value={due} onChange={setDue} type="number" placeholder="1-31" /></div>
            <div style={{ flex: 1 }}><SF label="Kategori" value={cat} onChange={setCat} opts={CATS.map(c => ({ v: c.id, l: c.ic + " " + c.l }))} /></div>
          </div>
          <button className="btn" onClick={add} disabled={!name.trim()}>+ Tambah</button>
        </div>
      </div>
      <p style={{ fontSize: 17, fontWeight: 800, color: T.txt, marginBottom: 12 }}>Semua Tagihan</p>
      {bills.length === 0 && <div style={{ textAlign: "center", padding: "40px 0", color: T.muted }}><div style={{ fontSize: 40, marginBottom: 10 }}></div><p>Belum ada tagihan</p></div>}
      {bills.map(b => {
        const ct = CM[b.cat] || CM.other;
        return (

          <div key={b.id} className="tx-row">
            <div style={{ display: "flex", gap: 12, alignItems: "center", flex: 1 }}>
              <div style={{ width: 42, height: 42, borderRadius: 13, background: b.paid ? T.greenLight : ct.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>
                {b.paid ? "" : ct.ic}
              </div>
              <div>
                <div style={{ fontWeight: 600, fontSize: 14, color: b.paid ? T.muted : T.txt, textDecoration: b.paid ? "line-through" : "none" }}>{b.name}</div>
                <div style={{ fontSize: 11, color: T.muted, marginTop: 2 }}>Tgl {b.due} · {rp(b.amt)}</div>
              </div>
            </div>
            <div style={{ display: "flex", gap: 6 }}>
              <button className="btn-sm" onClick={() => setData(d => ({ ...d, bills: d.bills.map(x => x.id === b.id ? { ...x, paid: !x.paid } : x) }))}>
                {b.paid ? "Batal" : "Bayar"}
              </button>
              <button className="btn-x" onClick={() => setData(d => ({ ...d, bills: d.bills.filter(x => x.id !== b.id) }))}>×</button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
function PageInvestasi({ data, setData }) {
  const [name, setName] = useState(""), [type, setType] = useState("saham"), [qty, setQty] = useState(""), [unit, setUnit] = useState("lot");
  const bRef = useRef(null);
  function add() {
    const buy = readN(bRef); if (!name.trim() || buy <= 0) return;
    setData(d => ({ ...d, invests: [...d.invests, { id: Date.now(), name, type, buy, now: buy, qty: parseFloat(qty) || 1, unit }] }));
    setName(""); setQty(""); if (bRef.current) bRef.current.value = "";
  }
  const invests = data.invests || [];
  const pv = invests.reduce((s, i) => s + i.now * i.qty, 0);
  const cost = invests.reduce((s, i) => s + i.buy * i.qty, 0);
  const gain = pv - cost;
  const TCOL = { saham: T.navy, reksadana: T.green, emas: "#C8961E", deposito: T.gold, crypto: T.purple, obligasi: T.muted };
  return (
    <div style={{ padding: "16px 16px 100px", maxWidth: 540, margin: "0 auto" }}>
      <h2 className="s0" style={{ fontSize: 26, fontWeight: 900, color: T.txt, marginBottom: 16 }}>Investasi</h2>
      {pv > 0 && (
        <div className="s1" style={{ background: `linear-gradient(135deg, ${T.navy} 0%, #1E3F6E 100%)`, borderRadius: 24, padding: "20px 22px", marginBottom: 14 }}>
          <p style={{ fontSize: 11, color: "rgba(255,255,255,.5)", textTransform: "uppercase", letterSpacing: ".06em", fontWeight: 700, marginBottom: 4 }}>TOTAL PORTOFOLIO</p>

          <div style={{ fontSize: 28, fontWeight: 900, color: "#fff", marginBottom: 8 }}>{rp(pv)}</div>
          <div style={{ display: "flex", gap: 5, alignItems: "center" }}>
            <span style={{ fontSize: 14, fontWeight: 700, color: gain >= 0 ? "#6EE7B7" : "#FCA5A5" }}>
              {gain >= 0 ? "▲" : "▼"} {rp(Math.abs(gain))} ({gain >= 0 ? "+" : ""}{cost > 0 ? ((gain / cost) * 100).toFixed(1) : 0}%)
            </span>
          </div>
        </div>
      )}
      <div className="card s2" style={{ padding: 18, marginBottom: 14 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ display: "flex", gap: 10 }}>
            <div style={{ flex: 2 }}><TF label="Nama/Ticker" value={name} onChange={setName} placeholder="BBCA, bitcoin..." /></div>
            <div style={{ flex: 1 }}><SF label="Jenis" value={type} onChange={setType} opts={["saham", "reksadana", "emas", "deposito", "crypto", "obligasi"].map(t => ({ v: t, l: IIC[t] + " " + t }))} /></div>
          </div>
          <AmtInput label="Harga Beli" inputRef={bRef} placeholder="0" />
          <div style={{ display: "flex", gap: 10 }}>
            <div style={{ flex: 1 }}><TF label="Jumlah" value={qty} onChange={setQty} type="number" placeholder="1" /></div>
            <div style={{ flex: 1 }}><TF label="Satuan" value={unit} onChange={setUnit} placeholder="lot" /></div>
          </div>
          <button className="btn" onClick={add} disabled={!name.trim()}>+ Tambah Aset</button>
        </div>
      </div>
      {invests.length === 0 && <div style={{ textAlign: "center", padding: "40px 0", color: T.muted }}><div style={{ fontSize: 40, marginBottom: 10 }}></div><p style={{ fontSize: 14 }}>Belum ada aset</p></div>}
      {invests.map(inv => {
        const g = (inv.now - inv.buy) * inv.qty, col = TCOL[inv.type] || T.muted;
        const gPct = inv.buy > 0 ? ((g / (inv.buy * inv.qty)) * 100).toFixed(1) : 0;
        return (
          <div key={inv.id} className="card" style={{ padding: 16, marginBottom: 10 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
              <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                <div style={{ width: 44, height: 44, borderRadius: 13, background: col + "20", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>{IIC[inv.type]}</div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 15, color: T.txt }}>{inv.name}</div>
                  <div style={{ fontSize: 12, color: T.muted }}>{inv.qty} {inv.unit} · Beli {rp(inv.buy)}</div>
                </div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontWeight: 700, fontSize: 15 }}>{rp(inv.now * inv.qty)}</div>
                <div style={{ fontSize: 12, color: g >= 0 ? T.green : T.red, fontWeight: 700 }}>{g >= 0 ? "+" : ""}{gPct}%</div>
                <button className="btn-x" style={{ fontSize: 15, marginTop: 2 }} onClick={() => setData(d => ({ ...d, invests: d.invests.filter(x => x.id !== inv.id) }))}>×</button>
              </div>
            </div>
            <PBar v={Math.max(0, g)} max={inv.buy * inv.qty || 1} color={g >= 0 ? col : T.red} />
            <div style={{ marginTop: 10 }}>

              <AmtInput onBlurSync={v => { if (v > 0) setData(d => ({ ...d, invests: d.invests.map(x => x.id === inv.id ? { ...x, now: v } : x) })); }}
                placeholder={`Update harga (${rp(inv.now)})`} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
function PageAnalitik({ data }) {
  const txns = data.txns || [];
  const out = txns.filter(t => t.io === "out").reduce((s, t) => s + t.amt, 0);
  const inAmt = txns.filter(t => t.io === "in").reduce((s, t) => s + t.amt, 0);
  const dE = Math.max(new Date().getDate(), 1), dM = new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0).getDate();
  const daily = out / dE, pred = (data.income + inAmt) - (daily * dM);
  const wk = WEEK.map(w => ({ l: w.label, v: txns.filter(t => t.io === "out" && t.date === w.date).reduce((s, t) => s + t.amt, 0) }));
  const byCat = Object.fromEntries(CATS.map(c => [c.id, txns.filter(t => t.io === "out" && t.cat === c.id).reduce((s, t) => s + t.amt, 0)]));
  return (
    <div style={{ padding: "16px 16px 100px", maxWidth: 540, margin: "0 auto" }}>
      <h2 className="s0" style={{ fontSize: 26, fontWeight: 900, color: T.txt, marginBottom: 16 }}>Analitik</h2>
      {/* Prediction Card */}
      <div className="s1" style={{ background: pred >= 0 ? `linear-gradient(135deg, ${T.green}, #059669)` : `linear-gradient(135deg, ${T.red}, #DC2626)`, borderRadius: 24, padding: "20px 22px", marginBottom: 14 }}>
        <p style={{ fontSize: 11, color: "rgba(255,255,255,.6)", textTransform: "uppercase", letterSpacing: ".06em", fontWeight: 700, marginBottom: 4 }}>PREDIKSI AKHIR BULAN</p>
        <div style={{ fontSize: 30, fontWeight: 900, color: "#fff", marginBottom: 6 }}>{rp(pred)}</div>
        <p style={{ fontSize: 13, color: "rgba(255,255,255,.8)", fontWeight: 500 }}>
          {pred < 0 ? ` Perlu hemat ${rp(Math.abs(pred))} lagi` : ` Aman — sisa ${rp(pred)} di akhir bulan`}
        </p>
      </div>
      {/* Stats Grid */}
      <div className="s1" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 14 }}>
        {[
          { l: "Total Keluar", v: rp(out), color: T.red, icon: "" },
          { l: "Rata-rata/hari", v: rp(Math.round(daily)), color: T.amber, icon: "" },
          { l: "Sisa Hari", v: `${dM - dE} hari`, color: T.navy, icon: "" },
          { l: "Proyeksi Bulanan", v: rp(Math.round(daily * dM)), color: T.purple, icon: "" },
        ].map((x, i) => (
          <div key={i} className="card" style={{ padding: "14px" }}>
            <span style={{ fontSize: 20 }}>{x.icon}</span>
            <div style={{ fontSize: 17, fontWeight: 800, color: x.color, marginTop: 6 }}>{x.v}</div>
            <p style={{ fontSize: 11, color: T.muted, marginTop: 2, fontWeight: 600 }}>{x.l}</p>
          </div>
        ))}
      </div>

      {/* Chart */}
      <div className="card s2" style={{ padding: "16px 18px", marginBottom: 14 }}>
        <p style={{ fontSize: 15, fontWeight: 800, color: T.txt, marginBottom: 12 }}>Tren 7 Hari</p>
        <MiniBar data={wk} color={T.red} h={60} />
      </div>
      {/* Categories */}
      <div className="card s3" style={{ padding: "16px 18px" }}>
        <p style={{ fontSize: 15, fontWeight: 800, color: T.txt, marginBottom: 14 }}>Per Kategori</p>
        {out === 0 ? <p style={{ fontSize: 13, color: T.muted }}>Belum ada data.</p>
          : CATS.filter(c => byCat[c.id] > 0).sort((a, b) => (byCat[b.id] || 0) - (byCat[a.id] || 0)).map(ct => {
            const sp = byCat[ct.id] || 0, pp = Math.round(sp / out * 100);
            return (
              <div key={ct.id} style={{ marginBottom: 14 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                  <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                    <span style={{ fontSize: 18 }}>{ct.ic}</span>
                    <span style={{ fontSize: 14, fontWeight: 600, color: T.txt }}>{ct.l}</span>
                  </div>
                  <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                    <span style={{ fontSize: 12, color: T.muted }}>{rp(sp)}</span>
                    <span style={{ fontSize: 13, fontWeight: 800, color: ct.c }}>{pp}%</span>
                  </div>
                </div>
                <PBar v={pp} max={100} color={ct.c} />
              </div>
            );
          })}
      </div>
    </div>
  );
}
function PageBisnis({ data, setData }) {
  const [view, setView] = useState("dashboard");
  const [rDesc, setRDesc] = useState(""), [rCat, setRCat] = useState("Client/Jasa"), [rDate, setRDate] = useState(day());
  const [pName, setPName] = useState(""), [pStok, setPStok] = useState(""), [newCat, setNewCat] = useState("");
  const rRef = useRef(null), jRef = useRef(null), bRef = useRef(null);
  const txns = data.txns || [];
  const bizIn = txns.filter(t => t.io === "in" && t.isBiz);
  const totalIn = bizIn.reduce((s, t) => s + t.amt, 0);
  const out = txns.filter(t => t.io === "out").reduce((s, t) => s + t.amt, 0);
  const prods = data.products || [];
  const rCats = data.rCats || ["Client/Jasa", "Penjualan", "Lainnya"];
  const wk = WEEK.map(w => ({ l: w.label, v: txns.filter(t => t.io === "out" && t.date === w.date).reduce((s, t) => s + t.amt, 0) }));

  function addRevenue() {
    const amt = readN(rRef); if (!rDesc.trim() || amt <= 0) return;
    setData(d => ({ ...d, txns: [...d.txns, { id: Date.now(), desc: rDesc, amt, cat: "other", bizCat: rCat, io: "in", date: rDate, isBiz: true }] }));
    setRDesc(""); if (rRef.current) rRef.current.value = "";
  }
  function addProd() {
    const jual = readN(jRef), beli = readN(bRef); if (!pName.trim() || jual <= 0) return;
    setData(d => ({ ...d, products: [...(d.products || []), { id: Date.now(), name: pName, jual, beli, stok: parseInt(pStok) || 0 }] }));
    setPName(""); setPStok(""); if (jRef.current) jRef.current.value = ""; if (bRef.current) bRef.current.value = "";
  }
  return (
    <div style={{ padding: "0 0 100px", maxWidth: 540, margin: "0 auto" }}>
      <div style={{ background: "#fff", borderBottom: `1px solid ${T.border}`, display: "flex", padding: "0 8px" }}>
        {["dashboard", "revenue", "produk"].map(v => (
          <button key={v} className={"tab-btn" + (view === v ? " on" : "")} onClick={() => setView(v)} style={{ textTransform: "capitalize" }}>{v}</button>
        ))}
      </div>
      <div style={{ padding: "16px 16px" }}>
        {view === "dashboard" && <>
          <div style={{ background: `linear-gradient(135deg, ${T.green}, #047857)`, borderRadius: 22, padding: "20px 22px", marginBottom: 12 }}>
            <p style={{ fontSize: 11, color: "rgba(255,255,255,.6)", textTransform: "uppercase", letterSpacing: ".06em", fontWeight: 700, marginBottom: 4 }}>TOTAL REVENUE</p>
            <div style={{ fontSize: 28, fontWeight: 900, color: "#fff", marginBottom: 8 }}>{rp(totalIn)}</div>
            <div style={{ display: "flex", gap: 16 }}>
              <div><p style={{ fontSize: 11, color: "rgba(255,255,255,.5)" }}>Cash Out</p><p style={{ fontSize: 14, fontWeight: 700, color: "#FCA5A5" }}>-{rp(out)}</p></div>
              <div><p style={{ fontSize: 11, color: "rgba(255,255,255,.5)" }}>Net</p><p style={{ fontSize: 14, fontWeight: 700, color: (totalIn - out) >= 0 ? "#6EE7B7" : "#FCA5A5" }}>{rp(totalIn - out)}</p></div>
            </div>
          </div>
          <div className="card" style={{ padding: "14px 16px", marginBottom: 12 }}>
            <p style={{ fontSize: 14, fontWeight: 800, color: T.txt, marginBottom: 10 }}>Cash Flow 7 Hari</p>
            <MiniBar data={wk} color={T.green} />
          </div>
          {prods.length > 0 && <div className="card" style={{ padding: "14px 16px" }}>
            <p style={{ fontSize: 14, fontWeight: 800, color: T.txt, marginBottom: 10 }}>Top Produk</p>
            {prods.slice(0, 3).map(p => <div key={p.id} style={{ display: "flex", justifyContent: "space-between", fontSize: 14, padding: "8px 0", borderBottom: `1px solid ${T.border}` }}>
              <span style={{ fontWeight: 500 }}>{p.name}</span><span style={{ fontWeight: 700, color: T.green }}>+{rp((p.jual - p.beli) * p.stok)}</span>
            </div>)}
          </div>}
        </>}
        {view === "revenue" && <>
          <h2 style={{ fontSize: 22, fontWeight: 900, color: T.txt, marginBottom: 14 }}>Catat Revenue</h2>
          <div className="card" style={{ padding: 16, marginBottom: 14 }}>
            <p style={{ fontSize: 14, fontWeight: 700, color: T.txt, marginBottom: 10 }}>Kategori Revenue</p>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 10 }}>
              {rCats.map((c, i) => <div key={i} style={{ display: "flex", alignItems: "center", gap: 4, background: rCat === c ? "#E8EDF5" : T.bg, border: `1.5px solid ${rCat === c ? T.navy : T.border}`, borderRadius: 10, padding: "6px 10px", cursor: "pointer" }} onClick={() => setRCat(c)}>

                <span style={{ fontSize: 12, color: rCat === c ? T.navy : T.muted, fontWeight: 600 }}>{c}</span>
                <button style={{ background: "none", border: "none", color: T.muted, cursor: "pointer", fontSize: 14, lineHeight: 1 }} onClick={e => { e.stopPropagation(); setData(d => ({ ...d, rCats: d.rCats.filter((_, j) => j !== i) })); }}>×</button>
              </div>)}
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <input className="inp" placeholder="+ Kategori baru" value={newCat} onChange={e => setNewCat(e.target.value)}
                onKeyDown={e => { if (e.key === "Enter" && newCat.trim()) { setData(d => ({ ...d, rCats: [...(d.rCats || []), newCat.trim()] })); setNewCat(""); } }} style={{ flex: 1 }} />
              <button className="btn" style={{ width: "auto", padding: "0 18px" }} onClick={() => { if (newCat.trim()) { setData(d => ({ ...d, rCats: [...(d.rCats || []), newCat.trim()] })); setNewCat(""); } }}>+</button>
            </div>
          </div>
          <div className="card" style={{ padding: 16, marginBottom: 14 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <TF label="Deskripsi" value={rDesc} onChange={setRDesc} placeholder="Invoice, penjualan..." />
              <AmtInput label="Jumlah" inputRef={rRef} placeholder="0" />
              <TF label="Tanggal" value={rDate} onChange={setRDate} type="date" />
              <button className="btn" onClick={addRevenue} disabled={!rDesc.trim()}>+ Catat Revenue</button>
            </div>
          </div>
          {[...bizIn].reverse().slice(0, 15).map(t => (
            <div key={t.id} className="tx-row">
              <div><div style={{ fontSize: 14, fontWeight: 600, color: T.txt }}>{t.desc}</div><div style={{ fontSize: 11, color: T.muted }}>{t.date} · {t.bizCat}</div></div>
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <span style={{ fontWeight: 700, color: T.green }}>{rp(t.amt)}</span>
                <button className="btn-x" onClick={() => setData(d => ({ ...d, txns: d.txns.filter(x => x.id !== t.id) }))}>×</button>
              </div>
            </div>
          ))}
        </>}
        {view === "produk" && <>
          <h2 style={{ fontSize: 22, fontWeight: 900, color: T.txt, marginBottom: 14 }}>Produk & BEP</h2>
          <div className="card" style={{ padding: 16, marginBottom: 14 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <TF label="Nama Produk" value={pName} onChange={setPName} placeholder="Kopi Susu..." />
              <div style={{ display: "flex", gap: 10 }}>
                <div style={{ flex: 1 }}><AmtInput label="Harga Jual" inputRef={jRef} placeholder="0" /></div>
                <div style={{ flex: 1 }}><AmtInput label="Harga Beli" inputRef={bRef} placeholder="0" /></div>
              </div>
              <TF label="Stok" value={pStok} onChange={setPStok} type="number" placeholder="0" />
              <button className="btn" onClick={addProd} disabled={!pName.trim()}>+ Tambah Produk</button>
            </div>
          </div>
          {prods.map(p => {
            const m = p.jual - p.beli, pr = m * p.stok, bepU = m > 0 ? Math.ceil(p.beli * p.stok / m) : 0;
            return (
              <div key={p.id} className="card" style={{ padding: 16, marginBottom: 10, borderLeft: `3px solid ${pr > 0 ? T.green : T.red}` }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>

                  <div>
                    <div style={{ fontWeight: 700, fontSize: 15, color: T.txt }}>{p.name}</div>
                    <div style={{ fontSize: 12, color: T.muted }}>Jual {rp(p.jual)} · Beli {rp(p.beli)}</div>
                  </div>
                  <button className="btn-x" onClick={() => setData(d => ({ ...d, products: d.products.filter(x => x.id !== p.id) }))}>×</button>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 12 }}>
                  {[{ l: "BEP Unit", v: bepU + " unit" }, { l: "BEP Omzet", v: rp(bepU * p.jual) }, { l: "ROI", v: p.beli > 0 ? Math.round(m / p.beli * 100) + "%" : "—" }, { l: "Profit", v: rp(pr) }].map((x, i) => (
                    <div key={i} style={{ background: T.bg, borderRadius: 12, padding: "10px 12px" }}>
                      <div style={{ fontSize: 10, color: T.muted, fontWeight: 700, textTransform: "uppercase", letterSpacing: ".04em" }}>{x.l}</div>
                      <div style={{ fontSize: 14, fontWeight: 800, color: T.txt, marginTop: 3 }}>{x.v}</div>
                    </div>
                  ))}
                </div>
                <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                  <span style={{ fontSize: 12, color: T.muted, fontWeight: 600 }}>Stok {p.stok}</span>
                  {[-10, -1, 1, 10].map(d => <button key={d} className="btn-sm" onClick={() => setData(dd => ({ ...dd, products: dd.products.map(x => x.id === p.id ? { ...x, stok: Math.max(0, x.stok + d) } : x) }))}>{d > 0 ? "+" + d : d}</button>)}
                </div>
              </div>
            );
          })}
        </>}
      </div>
    </div>
  );
}
const CALC_MODES_INDIVIDU = [{ id: "jajan", l: " Uang Jajan" }, { id: "cicilan", l: " Cicilan" }, { id: "tabungan", l: " Nabung" }, { id: "darurat", l: " Dana Darurat" }];
const CALC_MODES_BISNIS = [{ id: "bep", l: " BEP" }, { id: "margin", l: " Margin" }, { id: "roi", l: " ROI" }, { id: "cashflow", l: " Cash Flow" }, { id: "harga_jual", l: " Harga Jual" }];
function PageKalkulator({ data, setData, accType }) {
  const isBisnis = accType === "bisnis";
  const CALC_MODES = isBisnis ? CALC_MODES_BISNIS : CALC_MODES_INDIVIDU;
  const [mode, setMode] = useState(isBisnis ? "bep" : "jajan");
  const [hasil, setHasil] = useState(null), [saved, setSaved] = useState(false);
  // individu states
  const [total, setTotal] = useState(""), [periode, setPeriode] = useState("bulan");
  const [target, setTarget] = useState(""), [durasi, setDurasi] = useState(""), [durasiUnit, setDurasiUnit] = useState("bulan"), [bunga, setBunga] = useState("");
  // bisnis vals via ref (avoid keyboard dismiss on re-render)
  const bizVals = useRef({ bHargaJual:0, bHargaBeli:0, bBiayaTetap:0, bQty:0, bModal:0, bKeuntungan:0, bPemasukan:0, bPengeluaran:0, bMargin:0, bBiayaLain:0 });
  const rp2 = n => new Intl.NumberFormat("id-ID", { maximumFractionDigits: 0 }).format(n || 0);
  const parse = s => parseFloat(String(s).replace(/\./g, "").replace(",", ".")) || 0;
  const RpInput = ({ placeholder, stateKey, label }) => {
    const ref = useRef(null);
    return (

      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        {label && <label style={{ fontSize: 12, fontWeight: 700, color: T.muted, textTransform: "uppercase", letterSpacing: ".06em" }}>{label}</label>}
        <div style={{ position: "relative" }}>
          <span style={{ position: "absolute", left: 15, top: "50%", transform: "translateY(-50%)", fontSize: 14, color: T.muted, fontWeight: 600, pointerEvents: "none" }}>Rp</span>
          <input ref={ref} className="inp" inputMode="numeric" placeholder={placeholder || "0"} style={{ paddingLeft: 42 }}
            onChange={e => { const r = e.target.value.replace(/\./g, "").replace(/[^0-9]/g, ""); const fmt = r ? Number(r).toLocaleString("id-ID") : ""; const pos = e.target.selectionStart, before = e.target.value.length; e.target.value = fmt; try { e.target.setSelectionRange(pos + (fmt.length - before), pos + (fmt.length - before)); } catch(_){} }}
            onBlur={e => { const n = parseInt(e.target.value.replace(/\./g,"").replace(/[^0-9]/g,""),10)||0; e.target.value = n > 0 ? Number(n).toLocaleString("id-ID") : ""; bizVals.current[stateKey] = n; setHasil(null); }} />
        </div>
      </div>
    );
  };
  const PctInput = ({ placeholder, stateKey, label }) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      {label && <label style={{ fontSize: 12, fontWeight: 700, color: T.muted, textTransform: "uppercase", letterSpacing: ".06em" }}>{label}</label>}
      <div style={{ position: "relative" }}>
        <input className="inp" inputMode="decimal" placeholder={placeholder || "0"} style={{ paddingRight: 40 }}
          onBlur={e => { const n = parseFloat(e.target.value)||0; bizVals.current[stateKey] = n; setHasil(null); }} />
        <span style={{ position: "absolute", right: 15, top: "50%", transform: "translateY(-50%)", fontSize: 14, color: T.muted, fontWeight: 600 }}>%</span>
      </div>
    </div>
  );
  const NumInput = ({ placeholder, stateKey, label }) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      {label && <label style={{ fontSize: 12, fontWeight: 700, color: T.muted, textTransform: "uppercase", letterSpacing: ".06em" }}>{label}</label>}
      <input className="inp" inputMode="numeric" placeholder={placeholder || "0"}
        onBlur={e => { bizVals.current[stateKey] = parseInt(e.target.value,10)||0; setHasil(null); }} />
    </div>
  );
  function hitung() {
    setSaved(false);
    if (!isBisnis) {
      const t = parse(total), tg = parse(target), d = parse(durasi), b = parse(bunga);
      if (mode === "jajan") {
        if (!t) return; const ph = periode === "bulan" ? t / 30 : periode === "minggu" ? t / 7 : t;
        setHasil({ j: "Uang Jajan", b: [{ l: "Total", v: "Rp " + rp2(t) }, { l: "Per hari", v: "Rp " + rp2(Math.floor(ph)), h: true }, { l: "Per minggu", v: "Rp " + rp2(Math.floor(ph * 7)) }, { l: "Per bulan", v: "Rp " + rp2(Math.floor(ph * 30)) }], r: "Dengan Rp " + rp2(t) + "/" + periode + ", bisa belanja Rp " + rp2(Math.floor(ph)) + "/hari." });
      } else if (mode === "cicilan") {
        if (!t || !d) return; const bl = durasiUnit === "tahun" ? d * 12 : d, bm = b / 100 / 12, cc = b > 0 ? t * (bm * Math.pow(1 + bm, bl)) / (Math.pow(1 + bm, bl) - 1) : t / bl;
        setHasil({ j: "Simulasi Cicilan", b: [{ l: "Pinjaman", v: "Rp " + rp2(t) }, { l: "Durasi", v: bl + " bulan" }, { l: "Cicilan/bulan", v: "Rp " + rp2(Math.ceil(cc)), h: true }, { l: "Total bayar", v: "Rp " + rp2(Math.ceil(cc * bl)) }], r: "Cicilan Rp " + rp2(Math.ceil(cc)) + "/bulan selama " + bl + " bulan." });
      } else if (mode === "tabungan") {
        if (!tg || !d) return; const bl = durasiUnit === "tahun" ? d * 12 : d;
        const perBulan = Math.ceil(tg / bl), perHari = Math.ceil(tg / (bl * 30));
        setHasil({ j: "Target Nabung", b: [{ l: "Target", v: "Rp " + rp2(tg) }, { l: "Durasi", v: bl + " bulan" }, { l: "Nyisihin/hari", v: "Rp " + rp2(perHari), h: true }, { l: "Nabung/bulan", v: "Rp " + rp2(perBulan), h: true }], r: "Cukup sisihkan Rp " + rp2(perHari) + "/hari atau Rp " + rp2(perBulan) + "/bulan selama " + bl + " bulan." });
      } else {
        if (!t) return;
        setHasil({ j: "Dana Darurat", b: [{ l: "Pengeluaran/bulan", v: "Rp " + rp2(t) }, { l: "Ideal (6 bln)", v: "Rp " + rp2(t * 6), h: true }, { l: "Nabung/bln", v: "Rp " + rp2(Math.ceil(t * 6 / 12)) }], r: "Dana darurat ideal Rp " + rp2(t * 6) });
      }

      return;
    }
    // BISNIS modes
    const { bHargaJual:hj, bHargaBeli:hb, bBiayaTetap:bt, bQty:qty, bModal:modal, bKeuntungan:keunt, bPemasukan:pem, bPengeluaran:peng, bMargin:marginPct, bBiayaLain:biayaLain } = bizVals.current;
    if (mode === "bep") {
      if (!hj || !hb || !bt) return;
      const margin = hj - hb;
      if (margin <= 0) { setHasil({ j: "BEP", b: [{ l: "Error", v: "Harga jual harus > harga beli" }], r: "Periksa kembali harga jual dan beli." }); return; }
      const bepUnit = Math.ceil(bt / margin);
      const bepOmzet = bepUnit * hj;
      setHasil({ j: "Break Even Point", b: [
        { l: "Biaya Tetap/bln", v: "Rp " + rp2(bt) },
        { l: "Margin per unit", v: "Rp " + rp2(margin) },
        { l: "BEP (unit/bln)", v: bepUnit + " unit", h: true },
        { l: "BEP (omzet/bln)", v: "Rp " + rp2(bepOmzet), h: true },
        { l: "BEP (unit/hari)", v: Math.ceil(bepUnit / 30) + " unit/hari" },
      ], r: `Kamu perlu jual minimal ${bepUnit} unit/bulan atau Rp ${rp2(bepOmzet)} omzet untuk balik modal.` });
    } else if (mode === "margin") {
      if (!hj || !hb) return;
      const profit = hj - hb - biayaLain;
      const gm = ((hj - hb) / hj * 100).toFixed(1);
      const nm = (profit / hj * 100).toFixed(1);
      const markup = ((hj - hb) / hb * 100).toFixed(1);
      setHasil({ j: "Analisis Margin", b: [
        { l: "Harga Jual", v: "Rp " + rp2(hj) },
        { l: "HPP (Harga Beli)", v: "Rp " + rp2(hb) },
        { l: "Biaya Lain", v: "Rp " + rp2(biayaLain) },
        { l: "Gross Margin", v: gm + "%", h: true },
        { l: "Net Margin", v: nm + "%", h: true },
        { l: "Markup", v: markup + "%" },
        { l: "Profit/unit", v: "Rp " + rp2(profit) },
      ], r: `Gross margin ${gm}%, net margin ${nm}% per unit. ${parseFloat(nm) < 10 ? "Margin tipis, pertimbangkan efisiensi biaya." : "Margin cukup sehat."}` });
    } else if (mode === "roi") {
      if (!modal || !keunt) return;
      const roiPct = ((keunt / modal) * 100).toFixed(1);
      const balikModal = keunt > 0 ? Math.ceil(modal / keunt) : 0;
      setHasil({ j: "Return on Investment", b: [
        { l: "Modal", v: "Rp " + rp2(modal) },
        { l: "Keuntungan", v: "Rp " + rp2(keunt) },
        { l: "ROI", v: roiPct + "%", h: true },
        { l: "Balik Modal", v: balikModal + " periode", h: true },
        { l: "Total kembali", v: "Rp " + rp2(modal + keunt) },
      ], r: `ROI ${roiPct}% — modal balik dalam ${balikModal} periode. ${parseFloat(roiPct) < 0 ? "Merugi, evaluasi strategi." : parseFloat(roiPct) > 20 ? "ROI sangat baik!" : "ROI cukup wajar."}` });
    } else if (mode === "cashflow") {
      if (!pem || !peng) return;
      const cf = pem - peng;

      const cfRatio = ((cf / pem) * 100).toFixed(1);
      setHasil({ j: "Analisis Cash Flow", b: [
        { l: "Total Pemasukan", v: "Rp " + rp2(pem) },
        { l: "Total Pengeluaran", v: "Rp " + rp2(peng) },
        { l: "Net Cash Flow", v: "Rp " + rp2(cf), h: true },
        { l: "Rasio Kas", v: cfRatio + "%", h: true },
        { l: "Status", v: cf >= 0 ? "Positif " : "Negatif " },
      ], r: cf >= 0 ? `Cash flow positif Rp ${rp2(cf)}. Bisnis sehat secara arus kas.` : `Cash flow negatif Rp ${rp2(Math.abs(cf))}. Perlu segera evaluasi pengeluaran.` });
    } else if (mode === "harga_jual") {
      if (!hb || !marginPct) return;
      const target_margin = marginPct / 100;
      const hargaJual = Math.ceil(hb / (1 - target_margin));
      const hargaMarkup = Math.ceil(hb * (1 + marginPct / 100));
      const profitUnit = hargaJual - hb;
      setHasil({ j: "Rekomendasi Harga Jual", b: [
        { l: "HPP / Harga Beli", v: "Rp " + rp2(hb) },
        { l: "Target Margin", v: marginPct + "%" },
        { l: "Harga Jual (margin)", v: "Rp " + rp2(hargaJual), h: true },
        { l: "Harga Jual (markup)", v: "Rp " + rp2(hargaMarkup) },
        { l: "Profit per unit", v: "Rp " + rp2(profitUnit) },
        qty > 0 && { l: "Profit " + qty + " unit", v: "Rp " + rp2(profitUnit * qty) },
      ].filter(Boolean), r: `Jual di Rp ${rp2(hargaJual)} untuk margin ${marginPct}%. Profit Rp ${rp2(profitUnit)} per unit.` });
    }
  }
  function simpan() {
    if (!hasil) return;
    const note = { id: Date.now(), title: hasil.j + " — " + new Date().toLocaleDateString("id-ID"), body: hasil.b.map(b => b.l + ": " + b.v).join("\n") + "\n\n" + hasil.r, tag: " Keuangan", pinned: false, date: day() };
    setData(d => ({ ...d, notes: [...d.notes, note] })); setSaved(true);
  }
  return (
    <div style={{ padding: "16px 16px 100px", maxWidth: 540, margin: "0 auto" }}>
      <h2 className="s0" style={{ fontSize: 26, fontWeight: 900, color: T.txt, marginBottom: 4 }}>Kalkulator {isBisnis ? "Bisnis" : ""}</h2>
      <p style={{ fontSize: 13, color: T.muted, marginBottom: 16 }}>{isBisnis ? "Kalkulasi keuangan usahamu" : "Hitung dan simpan ke Catatan"}</p>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 16 }}>
        {CALC_MODES.map(m => (
          <button key={m.id} onClick={() => { setMode(m.id); setHasil(null); setSaved(false); }}
            style={{ padding: "9px 14px", borderRadius: 12, border: `1.5px solid ${mode === m.id ? T.navy : T.border}`, background: mode === m.id ? "#E8EDF5" : "#fff", color: mode === m.id ? T.navy : T.muted, fontSize: 13, fontWeight: mode === m.id ? 700 : 500, cursor: "pointer", fontFamily: "Plus Jakarta Sans,sans-serif" }}>
            {m.l}
          </button>
        ))}
      </div>
      <div className="card" style={{ padding: 18, marginBottom: 14 }}>
        {/* ── INDIVIDU ── */}

        {!isBisnis && <>
          {(mode === "jajan" || mode === "darurat") && <>
            <p style={{ fontWeight: 700, fontSize: 15, color: T.txt, marginBottom: 12 }}>{mode === "jajan" ? "Berapa uang jajanmu?" : "Pengeluaran per bulan?"}</p>
            <div style={{ position: "relative", marginBottom: mode === "jajan" ? 12 : 0 }}>
              <span style={{ position: "absolute", left: 15, top: "50%", transform: "translateY(-50%)", fontSize: 14, color: T.muted, pointerEvents: "none", fontWeight: 600 }}>Rp</span>
              <input className="inp" inputMode="numeric" placeholder="0" style={{ paddingLeft: 42 }} value={total}
                onChange={e => { const r = e.target.value.replace(/\./g, "").replace(/[^0-9]/g, ""); e.target.value = r ? Number(r).toLocaleString("id-ID") : ""; setTotal(r); setHasil(null); }} />
            </div>
            {mode === "jajan" && <div style={{ display: "flex", gap: 8 }}>
              {["hari", "minggu", "bulan"].map(p => <button key={p} onClick={() => { setPeriode(p); setHasil(null); }}
                style={{ flex: 1, padding: 10, borderRadius: 12, border: `1.5px solid ${periode === p ? T.navy : T.border}`, background: periode === p ? "#E8EDF5" : "#fff", color: periode === p ? T.navy : T.muted, fontSize: 13, fontWeight: periode === p ? 700 : 500, cursor: "pointer", fontFamily: "Plus Jakarta Sans,sans-serif" }}>
                {p.charAt(0).toUpperCase() + p.slice(1)}
              </button>)}
            </div>}
          </>}
          {mode === "cicilan" && <>
            <p style={{ fontWeight: 700, fontSize: 15, color: T.txt, marginBottom: 12 }}>Simulasi Cicilan</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ position: "relative" }}>
                <span style={{ position: "absolute", left: 15, top: "50%", transform: "translateY(-50%)", fontSize: 14, color: T.muted, pointerEvents: "none", fontWeight: 600 }}>Rp</span>
                <input className="inp" inputMode="numeric" placeholder="Jumlah pinjaman" style={{ paddingLeft: 42 }} value={total}
                  onChange={e => { const r = e.target.value.replace(/\./g, "").replace(/[^0-9]/g, ""); e.target.value = r ? Number(r).toLocaleString("id-ID") : ""; setTotal(r); setHasil(null); }} />
              </div>
              <div style={{ display: "flex", gap: 10 }}>
                <input className="inp" inputMode="numeric" placeholder="Durasi" value={durasi} onChange={e => setDurasi(e.target.value.replace(/[^0-9]/g, ""))} style={{ flex: 1 }} />
                <select className="inp" value={durasiUnit} onChange={e => setDurasiUnit(e.target.value)} style={{ flex: 1 }}><option value="bulan">Bulan</option><option value="tahun">Tahun</option></select>
              </div>
              <input className="inp" inputMode="decimal" placeholder="Bunga % per tahun (0 jika tidak ada)" value={bunga} onChange={e => setBunga(e.target.value.replace(/[^0-9.]/g, ""))} />
            </div>
          </>}
          {mode === "tabungan" && <>
            <p style={{ fontWeight: 700, fontSize: 15, color: T.txt, marginBottom: 12 }}>Target Tabungan</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ position: "relative" }}>
                <span style={{ position: "absolute", left: 15, top: "50%", transform: "translateY(-50%)", fontSize: 14, color: T.muted, pointerEvents: "none", fontWeight: 600 }}>Rp</span>
                <input className="inp" inputMode="numeric" placeholder="Target nominal" style={{ paddingLeft: 42 }} value={target}
                  onChange={e => { const r = e.target.value.replace(/\./g, "").replace(/[^0-9]/g, ""); e.target.value = r ? Number(r).toLocaleString("id-ID") : ""; setTarget(r); setHasil(null); }} />
              </div>
              <div style={{ display: "flex", gap: 10 }}>
                <input className="inp" inputMode="numeric" placeholder="Dalam berapa..." value={durasi} onChange={e => setDurasi(e.target.value.replace(/[^0-9]/g, ""))} style={{ flex: 1 }} />
                <select className="inp" value={durasiUnit} onChange={e => setDurasiUnit(e.target.value)} style={{ flex: 1 }}><option value="bulan">Bulan</option><option value="tahun">Tahun</option></select>
              </div>
            </div>
          </>}
        </>}
        {/* ── BISNIS ── */}

        {isBisnis && <>
          {mode === "bep" && <>
            <p style={{ fontWeight: 700, fontSize: 15, color: T.txt, marginBottom: 4 }}>Break Even Point</p>
            <p style={{ fontSize: 12, color: T.muted, marginBottom: 14 }}>Berapa unit minimal yang harus terjual agar balik modal?</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <RpInput label="Harga Jual per Unit" placeholder="50.000" stateKey="bHargaJual" />
              <RpInput label="HPP / Harga Beli per Unit" placeholder="20.000" stateKey="bHargaBeli" />
              <RpInput label="Total Biaya Tetap per Bulan" placeholder="Sewa, gaji, listrik..." stateKey="bBiayaTetap" />
            </div>
          </>}
          {mode === "margin" && <>
            <p style={{ fontWeight: 700, fontSize: 15, color: T.txt, marginBottom: 4 }}>Analisis Margin Keuntungan</p>
            <p style={{ fontSize: 12, color: T.muted, marginBottom: 14 }}>Hitung gross margin, net margin, dan markup produkmu.</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <RpInput label="Harga Jual" placeholder="50.000" stateKey="bHargaJual" />
              <RpInput label="HPP / Harga Beli" placeholder="20.000" stateKey="bHargaBeli" />
              <RpInput label="Biaya Lain per Unit (opsional)" placeholder="Kemasan, ongkir..." stateKey="bBiayaLain" />
            </div>
          </>}
          {mode === "roi" && <>
            <p style={{ fontWeight: 700, fontSize: 15, color: T.txt, marginBottom: 4 }}>Return on Investment</p>
            <p style={{ fontSize: 12, color: T.muted, marginBottom: 14 }}>Seberapa menguntungkan investasi atau modal yang kamu keluarkan?</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <RpInput label="Total Modal / Investasi" placeholder="10.000.000" stateKey="bModal" />
              <RpInput label="Keuntungan yang Diperoleh" placeholder="2.500.000" stateKey="bKeuntungan" />
            </div>
          </>}
          {mode === "cashflow" && <>
            <p style={{ fontWeight: 700, fontSize: 15, color: T.txt, marginBottom: 4 }}>Analisis Cash Flow</p>
            <p style={{ fontSize: 12, color: T.muted, marginBottom: 14 }}>Cek kesehatan arus kas bisnis periode ini.</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <RpInput label="Total Pemasukan" placeholder="20.000.000" stateKey="bPemasukan" />
              <RpInput label="Total Pengeluaran" placeholder="15.000.000" stateKey="bPengeluaran" />
            </div>
          </>}
          {mode === "harga_jual" && <>
            <p style={{ fontWeight: 700, fontSize: 15, color: T.txt, marginBottom: 4 }}>Rekomendasi Harga Jual</p>
            <p style={{ fontSize: 12, color: T.muted, marginBottom: 14 }}>Tentukan harga jual berdasarkan HPP dan target margin.</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <RpInput label="HPP / Harga Beli per Unit" placeholder="20.000" stateKey="bHargaBeli" />
              <PctInput label="Target Margin (%)" placeholder="30" stateKey="bMargin" />
              <NumInput label="Estimasi Jumlah Jual (opsional)" placeholder="100 unit" stateKey="bQty" />
            </div>
          </>}
        </>}
        <button className="btn" style={{ marginTop: 14 }} onClick={hitung}> Hitung Sekarang</button>

      </div>
      {hasil && (
        <div className="card s1" style={{ padding: 18, marginBottom: 14, borderLeft: `3px solid ${T.navy}` }}>
          <p style={{ fontWeight: 800, fontSize: 16, color: T.txt, marginBottom: 14 }}>{hasil.j}</p>
          {hasil.b.map((b, i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: i < hasil.b.length - 1 ? `1px solid ${T.border}` : "" }}>
              <span style={{ fontSize: 13, color: T.muted }}>{b.l}</span>
              <span style={{ fontSize: b.h ? 16 : 14, fontWeight: b.h ? 800 : 600, color: b.h ? T.navy : T.txt }}>{b.v}</span>
            </div>
          ))}
          <div style={{ marginTop: 14, padding: "12px 14px", background: "#E8EDF5", borderRadius: 12 }}>
            <p style={{ fontSize: 13, color: T.navy, lineHeight: 1.65, fontWeight: 500 }}>{hasil.r}</p>
          </div>
          {!isBisnis && <button className="btn" style={{ marginTop: 12, background: saved ? T.muted : T.green }} onClick={simpan} disabled={saved}>
            {saved ? " Tersimpan di Catatan" : " Simpan ke Catatan"}
          </button>}
        </div>
      )}
    </div>
  );
}
const NOTE_TAGS_INDIVIDU = [" Catatan", " Goal", " Penting", " Ide", " Keuangan"];
const NOTE_TAGS_BISNIS   = [" Laporan", " Agenda", " Klien", " Strategi", " Evaluasi"];
const TAG_COLORS = {
  " Catatan": { bg: "#E8EDF5", c: T.navy }, " Goal": { bg: T.greenLight, c: T.green },
  " Penting": { bg: T.redLight, c: T.red }, " Ide": { bg: T.goldLight, c: "#B07800" },
  " Keuangan": { bg: T.purpleLight, c: T.purple },
  " Laporan": { bg: "#E8EDF5", c: T.navy }, " Agenda": { bg: T.goldLight, c: "#B07800" },
  " Klien": { bg: T.greenLight, c: T.green }, " Strategi": { bg: T.purpleLight, c: T.purple },
  " Evaluasi": { bg: T.redLight, c: T.red },
};
function PageCatatan({ data, setData, accType }) {
  const NOTE_TAGS = accType === "bisnis" ? NOTE_TAGS_BISNIS : NOTE_TAGS_INDIVIDU;
  const [title, setTitle] = useState(""), [body, setBody] = useState(""), [tag, setTag] = useState(NOTE_TAGS[0]);
  const [editId, setEditId] = useState(null), [search, setSearch] = useState("");
  function save() {
    if (!title.trim()) return;
    if (editId) { setData(d => ({ ...d, notes: d.notes.map(n => n.id === editId ? { ...n, title, body, tag, date: day() } : n) })); setEditId(null); }
    else { setData(d => ({ ...d, notes: [...d.notes, { id: Date.now(), title, body, tag, pinned: false, date: day() }] })); }
    setTitle(""); setBody(""); setTag(NOTE_TAGS[0]);
  }
  const notes = data.notes || [];

  const q = search.toLowerCase();
  const filtered = [...notes].sort((a, b) => b.pinned - a.pinned).filter(n => !q || n.title.toLowerCase().includes(q) || n.body.toLowerCase().includes(q));
  return (
    <div style={{ padding: "16px 16px 100px", maxWidth: 540, margin: "0 auto" }}>
      <h2 className="s0" style={{ fontSize: 26, fontWeight: 900, color: T.txt, marginBottom: 14 }}>Catatan</h2>
      <div className="s1" style={{ marginBottom: 12 }}>
        <TF value={search} onChange={setSearch} placeholder=" Cari catatan..." />
      </div>
      <div className="card s2" style={{ padding: 18, marginBottom: 14 }}>
        <p style={{ fontSize: 16, fontWeight: 800, color: T.txt, marginBottom: 14 }}>{editId ? " Edit Catatan" : "+ Catatan Baru"}</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <TF label="Judul" value={title} onChange={setTitle} placeholder="Judul catatan..." />
          <TF label="Isi" value={body} onChange={setBody} placeholder="Tulis apa saja..." multi />
          <div>
            <label style={{ fontSize: 12, fontWeight: 700, color: T.muted, letterSpacing: ".06em", textTransform: "uppercase", display: "block", marginBottom: 8 }}>TAG</label>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              {NOTE_TAGS.map(t => {
                const tc = TAG_COLORS[t] || { bg: T.bg, c: T.muted };
                return <button key={t} onClick={() => setTag(t)} style={{ padding: "6px 12px", borderRadius: 99, border: `1.5px solid ${tag === t ? tc.c : T.border}`, background: tag === t ? tc.bg : "#fff", color: tag === t ? tc.c : T.muted, fontSize: 12, fontWeight: tag === t ? 700 : 500, cursor: "pointer", fontFamily: "Plus Jakarta Sans,sans-serif" }}>{t}</button>;
              })}
            </div>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <button className="btn" onClick={save} disabled={!title.trim()} style={{ flex: 2 }}>{editId ? "Simpan" : "+ Tambah"}</button>
            {editId && <button className="btn-out" onClick={() => { setEditId(null); setTitle(""); setBody(""); }} style={{ flex: 1 }}>Batal</button>}
          </div>
        </div>
      </div>
      {filtered.length === 0 && <div style={{ textAlign: "center", padding: "40px 0", color: T.muted }}><div style={{ fontSize: 40, marginBottom: 10 }}></div><p style={{ fontSize: 14 }}>{search ? "Tidak ditemukan" : "Belum ada catatan"}</p></div>}
      {filtered.map(n => {
        const tc = TAG_COLORS[n.tag] || { bg: T.bg, c: T.muted };
        return (
          <div key={n.id} className="nc" style={{ marginBottom: 10, borderLeft: n.pinned ? `3px solid ${T.gold}` : `1.5px solid ${T.border}` }}
            onClick={() => { setTitle(n.title); setBody(n.body); setTag(n.tag); setEditId(n.id); }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 5 }}>
                  {n.pinned && <span style={{ fontSize: 12 }}></span>}
                  <span style={{ fontWeight: 700, fontSize: 15, color: T.txt, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{n.title}</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <span style={{ padding: "3px 10px", borderRadius: 99, fontSize: 11, fontWeight: 700, background: tc.bg, color: tc.c }}>{n.tag}</span>

                  <span style={{ fontSize: 11, color: T.muted }}>{n.date}</span>
                </div>
              </div>
              <div style={{ display: "flex", gap: 4, flexShrink: 0, marginLeft: 8 }} onClick={e => e.stopPropagation()}>
                <button className="btn-sm" style={{ padding: "5px 9px", fontSize: 12 }} onClick={() => setData(d => ({ ...d, notes: d.notes.map(x => x.id === n.id ? { ...x, pinned: !x.pinned } : x) }))}>
                  {n.pinned ? "Unpin" : ""}
                </button>
                <button className="btn-x" onClick={() => setData(d => ({ ...d, notes: d.notes.filter(x => x.id !== n.id) }))}>×</button>
              </div>
            </div>
            {n.body && <p style={{ fontSize: 13, color: T.muted, lineHeight: 1.6, overflow: "hidden", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" }}>{n.body}</p>}
          </div>
        );
      })}
    </div>
  );
}
function PagePengaturan({ data, setData, userName, authEmail, accType, logout }) {
  const [np, setNp] = useState(""), [cp, setCp] = useState(""), [pm, setPm] = useState("");
  function savePin() {
    if (np.length !== 4) { setPm("PIN harus 4 digit."); return; }
    if (np !== cp) { setPm("PIN tidak cocok."); return; }
    setData(d => ({ ...d, pin: np })); setNp(""); setCp(""); setPm(" PIN tersimpan");
  }
  const stats = [
    { l: "Transaksi", v: (data.txns || []).length, icon: "" },
    { l: "Tagihan", v: (data.bills || []).length, icon: "" },
    { l: "Goal Tabungan", v: (data.savings || []).length, icon: "" },
    { l: "Catatan", v: (data.notes || []).length, icon: "" },
  ];
  return (
    <div style={{ padding: "16px 16px 100px", maxWidth: 540, margin: "0 auto" }}>
      <h2 className="s0" style={{ fontSize: 26, fontWeight: 900, color: T.txt, marginBottom: 16 }}>Pengaturan</h2>
      {/* Profile */}
      <div className="s1" style={{ background: `linear-gradient(135deg, ${T.navy}, ${T.navyLight})`, borderRadius: 22, padding: "20px 22px", marginBottom: 14 }}>
        <div style={{ display: "flex", gap: 14, alignItems: "center", marginBottom: 16 }}>
          <div style={{ width: 56, height: 56, borderRadius: 18, background: "rgba(255,255,255,.15)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, fontWeight: 800, color: "#fff" }}>
            {(userName || "?").charAt(0).toUpperCase()}
          </div>
          <div>
            <div style={{ fontWeight: 800, fontSize: 18, color: "#fff" }}>{userName}</div>
            <div style={{ fontSize: 13, color: "rgba(255,255,255,.6)", marginTop: 2 }}>{authEmail}</div>

            <div style={{ marginTop: 5 }}><span style={{ background: "rgba(255,255,255,.15)", color: "rgba(255,255,255,.9)", borderRadius: 99, padding: "3px 10px", fontSize: 11, fontWeight: 700 }}>            {accType === "bisnis" ? " Bisnis" : " Individu"}</span></div>
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
          {stats.map((s, i) => (
            <div key={i} style={{ background: "rgba(255,255,255,.1)", borderRadius: 12, padding: "10px 8px", textAlign: "center" }}>
              <div style={{ fontSize: 18 }}>{s.icon}</div>
              <div style={{ fontSize: 16, fontWeight: 800, color: "#fff", marginTop: 3 }}>{s.v}</div>
              <div style={{ fontSize: 10, color: "rgba(255,255,255,.5)", fontWeight: 600 }}>{s.l}</div>
            </div>
          ))}
        </div>
      </div>
      {/* Income */}
      <div className="card s2" style={{ padding: 18, marginBottom: 12 }}>
        <p style={{ fontSize: 16, fontWeight: 800, color: T.txt, marginBottom: 14 }}> Pemasukan Bulanan</p>
        <AmtInput onBlurSync={v => setData(d => ({ ...d, income: v }))} placeholder="8.000.000" />
        {data.income > 0 && <p style={{ fontSize: 12, color: T.muted, marginTop: 8 }}>Saat ini: <strong style={{ color: T.navy }}>{rp(data.income)}</strong></p>}
      </div>
      {/* Theme */}
      <div className="card s2" style={{ padding: 18, marginBottom: 12 }}>
        <p style={{ fontSize: 16, fontWeight: 800, color: T.txt, marginBottom: 14 }}> Tampilan</p>
        {[{ v: "modern", ic: "", l: "Modern", s: "Tampilan standar" }, { v: "parent", ic: "", l: "Orang Tua", s: "Font lebih besar" }].map(m => (
          <div key={m.v} onClick={() => setData(d => ({ ...d, uxMode: m.v }))}
            style={{ display: "flex", gap: 12, alignItems: "center", padding: 14, borderRadius: 14, marginBottom: 8, background: data.uxMode === m.v ? "#E8EDF5" : T.bg, border: `1.5px solid ${data.uxMode === m.v ? T.navy : T.border}`, cursor: "pointer" }}>
            <span style={{ fontSize: 24 }}>{m.ic}</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, fontSize: 15, color: T.txt }}>{m.l}</div>
              <div style={{ fontSize: 12, color: T.muted }}>{m.s}</div>
            </div>
            {data.uxMode === m.v && <div style={{ width: 10, height: 10, borderRadius: "50%", background: T.navy }} />}
          </div>
        ))}
      </div>
      {/* PIN */}
      <div className="card s3" style={{ padding: 18, marginBottom: 12 }}>
        <p style={{ fontSize: 16, fontWeight: 800, color: T.txt, marginBottom: 4 }}> Keamanan PIN</p>
        <p style={{ fontSize: 13, color: T.muted, marginBottom: 14 }}>{data.pin ? "PIN aktif — akun terlindungi" : "Belum ada PIN"}</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <TF label="PIN Baru (4 digit)" value={np} onChange={v => { if (v.length <= 4 && /^\d*$/.test(v)) setNp(v); }} type="password" placeholder="••••" />
          <TF label="Konfirmasi PIN" value={cp} onChange={v => { if (v.length <= 4 && /^\d*$/.test(v)) setCp(v); }} type="password" placeholder="••••" />
          {pm && <p style={{ fontSize: 13, color: pm.includes("") ? T.green : T.red, fontWeight: 600 }}>{pm}</p>}
          <button className="btn" onClick={savePin} disabled={np.length !== 4}>Simpan PIN</button>
          {data.pin && <button className="btn-out" style={{ color: T.red, borderColor: T.red }} onClick={() => { setData(d => ({ ...d, pin: "" })); setPm("PIN dihapus."); }}>Hapus PIN</button>}

        </div>
      </div>
      {/* Data */}
      <div className="card" style={{ padding: 18, marginBottom: 12 }}>
        <p style={{ fontSize: 16, fontWeight: 800, color: T.txt, marginBottom: 14 }}> Data</p>
        <button className="btn-out" style={{ color: T.red, borderColor: T.red }} onClick={() => setData(mkE())}>Reset Semua Data</button>
      </div>
      <button className="btn-out" onClick={logout} style={{ marginBottom: 24 }}>Keluar dari Akun</button>
    </div>
  );
}
/* ═══ APP SHELL ═══ */
export default function App() {
  const [screen, setScreen] = useState("landing");
  const [accType, setAccType] = useState(null), [userName, setUserName] = useState(""), [authEmail, setAuthEmail] = useState("");
  const [tab, setTab] = useState("Beranda");
  const [data, setData] = useState(mkE());
  const [rName, setRName] = useState(""), [rEmail, setREmail] = useState(""), [rPass, setRPass] = useState(""), [rType, setRType] = useState("individu"), [rErr, setRErr] = useState("");
  const [lEmail, setLEmail] = useState(""), [lPass, setLPass] = useState(""), [lErr, setLErr] = useState("");
  const [riItems, setRiItems] = useState([{ id: 1, desc: "Gaji", amt: 0, freq: "monthly" }, { id: 2, desc: "Uang Jajan", amt: 0, freq: "weekly" }]);
  useEffect(() => {
    if (!authEmail) return;
    try { localStorage.setItem("ec_d_" + authEmail, JSON.stringify({ ...data, userName, accType })); } catch (_) { }
  }, [data, userName, accType, authEmail]);
  function register() {
    if (!rName.trim()) { setRErr("Nama wajib diisi."); return; }
    if (!rEmail.trim()) { setRErr("Email wajib diisi."); return; }
    if (rPass.length < 6) { setRErr("Password minimal 6 karakter."); return; }
    try { if (localStorage.getItem("ec_a_" + rEmail)) { setRErr("Email sudah terdaftar."); return; } } catch (_) { }
    try { localStorage.setItem("ec_a_" + rEmail, JSON.stringify({ name: rName, pass: rPass, type: rType })); } catch (_) { }
    setUserName(rName); setAccType(rType); setAuthEmail(rEmail); setData(mkE()); setTab("Beranda");
    if (rType !== "bisnis") setScreen("setup"); else setScreen("app");
  }
  function login(demo) {
    if (demo) { setUserName("Demo User"); setAccType("bisnis"); setAuthEmail("demo@demo.com"); setData(mkD()); setTab("Beranda"); setScreen("app"); return; }
    if (!lEmail.trim()) { setLErr("Email wajib."); return; }
    let acc = null;
    try { acc = JSON.parse(localStorage.getItem("ec_a_" + lEmail)); } catch (_) { }
    if (!acc) { setLErr("Akun tidak ditemukan."); return; }
    if (acc.pass !== lPass) { setLErr("Password salah."); return; }
    setUserName(acc.name); setAccType(acc.type); setAuthEmail(lEmail);

    let saved = null; try { saved = JSON.parse(localStorage.getItem("ec_d_" + lEmail)); } catch (_) { }
    setData({ ...mkE(), ...(saved || {}) });
    setTab("Beranda");
    const isNew = !saved || (saved.txns || []).length === 0;
    if (acc.type !== "bisnis" && isNew) setScreen("setup"); else setScreen("app");
  }
  function logout() { setScreen("landing"); setAuthEmail(""); setUserName(""); setAccType(null); setData(mkE()); }
  const TABS = accType === "bisnis"
    ? ["Beranda", "Catat", "Tagihan", "Bisnis", "Kalkulator", "Atur"]
    : ["Beranda", "Catat", "Tabung", "Tagihan", "Investasi", "Kalkulator", "Catatan", "Atur"];
  /* ── LANDING ── */
  if (screen === "landing") return (
    <><style>{CSS}</style>
    <div style={{ background: T.bg, minHeight: "100vh" }}>
      <div style={{ background: "#fff", borderBottom: `1px solid ${T.border}`, padding: "14px 20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: 20, fontWeight: 900, color: T.navy, letterSpacing: "-.02em" }}>e-count</span>
        <div style={{ display: "flex", gap: 8 }}>
          <button className="btn-out" style={{ width: "auto", padding: "9px 18px", fontSize: 13 }} onClick={() => setScreen("login")}>Masuk</button>
          <button className="btn" style={{ width: "auto", padding: "9px 18px", fontSize: 13 }} onClick={() => setScreen("register")}>Daftar</button>
        </div>
      </div>
      <div style={{ maxWidth: 440, margin: "0 auto", padding: "48px 20px 60px", textAlign: "center" }}>
        <div style={{ width: 80, height: 80, borderRadius: 24, background: T.navy, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 24px", fontSize: 36 }}></div>
        <h1 style={{ fontSize: 34, fontWeight: 900, color: T.txt, lineHeight: 1.15, marginBottom: 12, letterSpacing: "-.02em" }}>Kendali Penuh<br /><span style={{ color: T.navy }}>Keuanganmu</span></h1>
        <p style={{ fontSize: 15, color: T.muted, lineHeight: 1.75, marginBottom: 36 }}>Catat transaksi, kelola tabungan & investasi, pantau bisnis — semua dalam satu aplikasi.</p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 36 }}>
          {[        { ic: "", t: "Analitik Cerdas" }, { ic: "", t: "Multi Tabungan" }, { ic: "", t: "Pantau Investasi" }, { ic: "", t: "Mode Bisnis" }].map((f, i) => (
            <div key={i} style={{ background: "#fff", borderRadius: 16, padding: "16px 14px", border: `1px solid ${T.border}`, textAlign: "left" }}>
              <span style={{ fontSize: 24 }}>{f.ic}</span>
              <p style={{ fontSize: 13, fontWeight: 700, color: T.txt, marginTop: 8 }}>{f.t}</p>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button className="btn" style={{ flex: 2 }} onClick={() => setScreen("register")}>Mulai Gratis</button>
          <button className="btn-out" style={{ flex: 1 }} onClick={() => login(true)}>Demo</button>
        </div>
      </div>
    </div></>
  );

  /* ── REGISTER ── */
  if (screen === "register") return (
    <><style>{CSS}</style>
    <div style={{ background: T.bg, minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <div style={{ background: "#fff", borderBottom: `1px solid ${T.border}`, padding: "14px 20px", display: "flex", alignItems: "center", gap: 12 }}>
        <button onClick={() => setScreen("landing")} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 24, color: T.muted }}>‹</button>
        <span style={{ fontSize: 18, fontWeight: 900, color: T.navy }}>Buat Akun</span>
      </div>
      <div style={{ flex: 1, overflowY: "auto", padding: "20px 20px 40px" }}>
        <p style={{ fontSize: 13, fontWeight: 700, color: T.muted, textTransform: "uppercase", letterSpacing: ".06em", marginBottom: 12 }}>Pilih Jenis Akun</p>
        <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
          {[{ k: "individu", ic: "", t: "Individu", s: "Keuangan pribadi" }, { k: "bisnis", ic: "", t: "Bisnis", s: "Keuangan usaha" }].map(m => (
            <div key={m.k} onClick={() => setRType(m.k)} style={{ flex: 1, border: `2px solid ${rType === m.k ? T.navy : T.border}`, borderRadius: 18, padding: "18px 14px", cursor: "pointer", textAlign: "center", background: rType === m.k ? "#E8EDF5" : "#fff", transition: "all .2s" }}>
              <div style={{ fontSize: 32, marginBottom: 8 }}>{m.ic}</div>
              <div style={{ fontWeight: 800, fontSize: 15, color: rType === m.k ? T.navy : T.txt }}>{m.t}</div>
              <div style={{ fontSize: 12, color: T.muted, marginTop: 4 }}>{m.s}</div>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 18 }}>
          <TF label="Nama Lengkap" value={rName} onChange={setRName} placeholder="Nama kamu" />
          <TF label="Email" value={rEmail} onChange={setREmail} type="email" placeholder="email@contoh.com" />
          <TF label="Password" value={rPass} onChange={setRPass} type="password" placeholder="Min 6 karakter" />
        </div>
        {rErr && <p style={{ fontSize: 13, color: T.red, marginBottom: 14, textAlign: "center", fontWeight: 600 }}>{rErr}</p>}
        <button className="btn" onClick={register} style={{ marginBottom: 14 }}>Buat Akun</button>
        <p style={{ textAlign: "center", fontSize: 14, color: T.muted }}>Sudah punya akun? <span style={{ color: T.navy, cursor: "pointer", fontWeight: 700 }} onClick={() => setScreen("login")}>Masuk</span></p>
      </div>
    </div></>
  );
  /* ── LOGIN ── */
  if (screen === "login") return (
    <><style>{CSS}</style>
    <div style={{ background: T.bg, minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <div style={{ background: "#fff", borderBottom: `1px solid ${T.border}`, padding: "14px 20px", display: "flex", alignItems: "center", gap: 12 }}>
        <button onClick={() => setScreen("landing")} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 24, color: T.muted }}>‹</button>
        <span style={{ fontSize: 18, fontWeight: 900, color: T.navy }}>Masuk</span>
      </div>
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "20px" }}>
        <div style={{ width: "100%", maxWidth: 380 }}>
          <div style={{ textAlign: "center", marginBottom: 28 }}>
            <div style={{ width: 64, height: 64, borderRadius: 20, background: T.navy, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 14px", fontSize: 28 }}></div>
            <h2 style={{ fontSize: 22, fontWeight: 900, color: T.txt, marginBottom: 4 }}>Selamat datang</h2>
            <p style={{ fontSize: 14, color: T.muted }}>Masuk ke akun e-count kamu</p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 16 }}>

            <TF label="Email" value={lEmail} onChange={setLEmail} type="email" placeholder="email@contoh.com" />
            <TF label="Password" value={lPass} onChange={setLPass} type="password" placeholder="Password kamu" />
          </div>
          {lErr && <p style={{ fontSize: 13, color: T.red, marginBottom: 14, textAlign: "center", fontWeight: 600 }}>{lErr}</p>}
          <button className="btn" onClick={() => login(false)} style={{ marginBottom: 12 }}>Masuk</button>
          <div style={{ textAlign: "center", padding: "10px 0", borderTop: `1px solid ${T.border}`, marginBottom: 12 }}>
            <p style={{ fontSize: 13, color: T.muted, marginBottom: 8 }}>Coba tanpa daftar</p>
            <button className="btn-out" onClick={() => login(true)}> Coba Demo</button>
          </div>
          <p style={{ textAlign: "center", fontSize: 14, color: T.muted }}>Belum punya akun? <span style={{ color: T.navy, cursor: "pointer", fontWeight: 700 }} onClick={() => setScreen("register")}>Daftar</span></p>
        </div>
      </div>
    </div></>
  );
  /* ── SETUP ── */
  if (screen === "setup") return (
    <><style>{CSS}</style>
    <div style={{ background: T.bg, minHeight: "100vh" }}>
      <div style={{ background: "#fff", borderBottom: `1px solid ${T.border}`, padding: "14px 20px" }}>
        <span style={{ fontSize: 18, fontWeight: 900, color: T.navy }}>e-count</span>
      </div>
      <div style={{ maxWidth: 480, margin: "0 auto", padding: "28px 20px 50px" }}>
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <div style={{ fontSize: 40, marginBottom: 12 }}></div>
          <h2 style={{ fontSize: 24, fontWeight: 900, color: T.txt, marginBottom: 8 }}>Pemasukan Rutin</h2>
          <p style={{ fontSize: 14, color: T.muted, lineHeight: 1.7 }}>Masukkan sumber pemasukan rutinmu</p>
        </div>
        {riItems.map((item, i) => (
          <div key={item.id} className="card" style={{ padding: 16, marginBottom: 12 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
              <span style={{ fontWeight: 700, fontSize: 14, color: T.txt }}>Pemasukan {i + 1}</span>
              {riItems.length > 1 && <button className="btn-x" onClick={() => setRiItems(p => p.filter(x => x.id !== item.id))}>×</button>}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <input className="inp" value={item.desc} placeholder="Nama (Gaji, Freelance...)" onChange={e => setRiItems(p => p.map(x => x.id === item.id ? { ...x, desc: e.target.value } : x))} />
              <div style={{ position: "relative" }}>
                <span style={{ position: "absolute", left: 15, top: "50%", transform: "translateY(-50%)", fontSize: 14, color: T.muted, pointerEvents: "none", fontWeight: 600 }}>Rp</span>
                <input className="inp" inputMode="numeric" placeholder="Jumlah" style={{ paddingLeft: 42 }}
                  onChange={e => { const r = e.target.value.replace(/\./g, "").replace(/[^0-9]/g, ""); const n = parseInt(r, 10) || 0; const fmt = r ? Number(r).toLocaleString("id-ID") : ""; const pos = e.target.selectionStart, before = e.target.value.length; e.target.value = fmt; try { e.target.setSelectionRange(pos + (fmt.length - before), pos + (fmt.length - before)); } catch (_) { } setRiItems(p => p.map(x => x.id === item.id ? { ...x, amt: n } : x)); }} />
              </div>
              <select className="inp" value={item.freq} onChange={e => setRiItems(p => p.map(x => x.id === item.id ? { ...x, freq: e.target.value } : x))}>
                <option value="monthly">Bulanan</option>
                <option value="weekly">Mingguan</option>
              </select>
            </div>
          </div>

        ))}
        <button className="btn-out" style={{ marginBottom: 10 }} onClick={() => setRiItems(p => [...p, { id: Date.now(), desc: "", amt: 0, freq: "monthly" }])}>+ Tambah Lagi</button>
        <button className="btn" onClick={() => {
          const valid = riItems.filter(r => r.desc.trim() && r.amt > 0);
          const auto = valid.map(r => ({ id: Date.now() + Math.random(), desc: r.desc, amt: r.amt, cat: "other", io: "in", date: day() }));
          setData(d => ({ ...d, recurringIncome: valid, txns: [...d.txns, ...auto] })); setScreen("app");
        }}>Mulai Sekarang </button>
        <button style={{ background: "none", border: "none", cursor: "pointer", fontSize: 14, color: T.muted, marginTop: 12, display: "block", width: "100%", fontFamily: "Plus Jakarta Sans,sans-serif" }} onClick={() => setScreen("app")}>Lewati</button>
      </div>
    </div></>
  );
  /* ── APP ── */
  const unpaidCount = (data.bills || []).filter(b => !b.paid).length;
  const props = { data, setData, userName, accType, authEmail, logout };
  const TAB_ICONS = { Beranda: "", Catat: "", Tabung: "", Tagihan: "", Investasi: "", Bisnis: "", Analitik: "", Kalkulator: "", Catatan: "", Atur: "" };
  function renderPage() {
    if (tab === "Beranda") return <PageBeranda {...props} />;
    if (tab === "Catat") return <PageCatat {...props} />;
    if (tab === "Tabung") return <PageTabungan {...props} />;
    if (tab === "Tagihan") return <PageTagihan {...props} />;
    if (tab === "Investasi") return <PageInvestasi {...props} />;
    if (tab === "Bisnis") return <PageBisnis {...props} />;
    if (tab === "Analitik") return <PageAnalitik {...props} />;
    if (tab === "Kalkulator") return <PageKalkulator {...props} accType={accType} />;
    if (tab === "Catatan") return <PageCatatan {...props} accType={accType} />;
    if (tab === "Atur") return <PagePengaturan {...props} />;
    return null;
  }
  // Bottom nav (5 main tabs) + scrollable top for extra
  const MAIN_TABS = accType === "bisnis"
    ? ["Beranda", "Catat", "Bisnis", "Kalkulator", "Atur"]
    : ["Beranda", "Catat", "Tabung", "Tagihan", "Atur"];
  return (
    <><style>{CSS}</style>
    <div style={{ background: T.bg, minHeight: "100vh", paddingBottom: 70 }}>
      {/* Top bar — logo + scrollable extra tabs */}
      <div style={{ background: "#fff", borderBottom: `1px solid ${T.border}`, position: "sticky", top: 0, zIndex: 100, boxShadow: "0 1px 8px rgba(0,0,0,.06)" }}>
        <div style={{ maxWidth: 540, margin: "0 auto", display: "flex", alignItems: "center", padding: "0 6px" }}>
          <span style={{ fontSize: 16, fontWeight: 900, color: T.navy, flexShrink: 0, padding: "0 10px", letterSpacing: "-.01em" }}>e-count</span>
          {/* Extra tabs not in bottom nav */}
          <div className="tab-nav">
            {TABS.filter(t => !MAIN_TABS.includes(t)).map(t => (

              <button key={t} className={"tab-btn" + (tab === t ? " on" : "")} onClick={() => setTab(t)}>
                {TAB_ICONS[t]} {t}{t === "Tagihan" && unpaidCount > 0 && <span className="ndot" />}
              </button>
            ))}
          </div>
        </div>
      </div>
      {renderPage()}
      {/* Bottom Nav */}
      <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 100, background: "rgba(255,255,255,.95)", backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)", borderTop: `1px solid ${T.border}`, boxShadow: "0 -4px 20px rgba(0,0,0,.08)" }}>
        <div style={{ maxWidth: 540, margin: "0 auto", display: "flex", padding: "6px 6px 8px" }}>
          {MAIN_TABS.map(t => {
            const active = tab === t;
            return (
              <button key={t} onClick={() => setTab(t)} style={{ flex: 1, background: "none", border: "none", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 3, padding: "6px 4px", borderRadius: 12, transition: "all .2s", fontFamily: "Plus Jakarta Sans,sans-serif" }}>
                <div style={{ width: 40, height: 36, borderRadius: 12, background: active ? T.navy : "transparent", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, transition: "all .2s" }}>
                  <span style={{ filter: active ? "brightness(10)" : "none" }}>{TAB_ICONS[t]}</span>
                </div>
                <span style={{ fontSize: 10, fontWeight: 700, color: active ? T.navy : T.muted, letterSpacing: ".02em" }}>{t}</span>
                {t === "Tagihan" && unpaidCount > 0 && <span className="ndot" style={{ position: "absolute", marginTop: -28, marginLeft: 16 }} />}
              </button>
            );
          })}
        </div>
      </div>
    </div></>
  );
}
