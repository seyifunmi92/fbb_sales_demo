import { useState, useEffect, useRef, useCallback } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { Search, Bell, LogOut, Home, Users, Shield, Map, Inbox, CheckCircle, DollarSign, FileText, Settings, ChevronDown, ChevronRight, Plus, Upload, Filter, Download, Eye, X, Clock, AlertTriangle, TrendingUp, TrendingDown, Award, Activity, UserPlus, MapPin, Lock, Mail, RefreshCw, Check, XCircle, ArrowRight, Sparkles, Target, Globe, ChevronLeft, MoreVertical } from "lucide-react";

const GSTYLE = document.createElement("style");
GSTYLE.textContent = `
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;0,9..40,800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
body{font-family:'DM Sans',sans-serif;-webkit-font-smoothing:antialiased}
@keyframes fadeUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
@keyframes scaleIn{from{opacity:0;transform:scale(.95)}to{opacity:1;transform:scale(1)}}
@keyframes slideDown{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:translateY(0)}}
@keyframes pulse{0%,100%{opacity:1}50%{opacity:.5}}
@keyframes glow{0%,100%{box-shadow:0 0 16px rgba(255,203,5,.2)}50%{box-shadow:0 0 32px rgba(255,203,5,.4)}}
@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
@keyframes spin{from{transform:rotate(0)}to{transform:rotate(360deg)}}
@keyframes slideR{from{opacity:0;transform:translateX(16px)}to{opacity:1;transform:translateX(0)}}
.anim{animation:fadeUp .5s cubic-bezier(.16,1,.3,1) forwards;opacity:0}
.a1{animation-delay:.05s}.a2{animation-delay:.1s}.a3{animation-delay:.15s}.a4{animation-delay:.2s}.a5{animation-delay:.25s}
::-webkit-scrollbar{width:5px}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:#E2E8F0;border-radius:10px}
`;
if (!document.getElementById("mtn-g")) { GSTYLE.id = "mtn-g"; document.head.appendChild(GSTYLE); }

const C = { y: "#FFCB05", n: "#002E6D", nl: "#0A3D7C", b: "#0072CE", bl: "#E8F4FD", g: "#00A651", gl: "#E6F9EF", r: "#E4002B", rl: "#FDE8EC", a: "#F7941D", al: "#FEF3E2", yl: "#FFF3CC", yg: "rgba(255,203,5,.12)", bg: "#F6F8FB", bga: "#F0F4F8", s: "#FFFFFF", bd: "#E4EAF1", bdl: "#EEF2F7", t1: "#0F172A", t2: "#475569", t3: "#94A3B8", tm: "#CBD5E1" };
const sh = { s: "0 1px 3px rgba(0,0,0,.06)", m: "0 4px 10px rgba(0,0,0,.05)", l: "0 12px 28px rgba(0,0,0,.07)", x: "0 20px 48px rgba(0,0,0,.09)" };

const AG = [
  { id: "FS-LAG-0001", nm: "Olufemi Adeboye", em: "o.adeboye@mtn.com", ph: "0803 123 4567", rg: "Lagos", cl: "Lekki", st: "Active", dt: "Nov 1, 2025", sl: 24, av: "OA", vol: 345 },
  { id: "FS-LAG-0002", nm: "Chidinma Okafor", em: "c.okafor@mtn.com", ph: "0803 765 4321", rg: "Lagos", cl: "Ajah", st: "Active", dt: "Dec 15, 2025", sl: 19, av: "CO", vol: 289 },
  { id: "FS-ABJ-0003", nm: "Ibrahim Musa", em: "i.musa@mtn.com", ph: "0809 123 4567", rg: "Abuja", cl: "Garki", st: "Active", dt: "Jan 10, 2026", sl: 31, av: "IM", vol: 412 },
  { id: "FS-LAG-0004", nm: "Blessing Eze", em: "b.eze@mtn.com", ph: "0806 123 4567", rg: "Lagos", cl: "Victoria Island", st: "Pending Invite", dt: "Mar 20, 2026", sl: 0, av: "BE", vol: 0 },
  { id: "FS-PHC-0005", nm: "Emeka Nwosu", em: "e.nwosu@mtn.com", ph: "0807 123 4567", rg: "Port Harcourt", cl: "Trans Amadi", st: "Inactive", dt: "Jun 1, 2025", sl: 12, av: "EN", vol: 156 },
  { id: "FS-LAG-0006", nm: "Aisha Bello", em: "a.bello@mtn.com", ph: "0808 123 4567", rg: "Lagos", cl: "Ikoyi", st: "Active", dt: "Sep 15, 2025", sl: 38, av: "AB", vol: 523 },
  { id: "FS-ABJ-0007", nm: "Tunde Ogunlade", em: "t.ogunlade@mtn.com", ph: "0804 123 4567", rg: "Abuja", cl: "Wuse", st: "Active", dt: "Feb 1, 2026", sl: 17, av: "TO", vol: 267 },
  { id: "FS-IBD-0008", nm: "Folake Adeyemi", em: "f.adeyemi@mtn.com", ph: "0805 123 4567", rg: "Ibadan", cl: "Bodija", st: "Active", dt: "Oct 20, 2025", sl: 14, av: "FA", vol: 198 },
];
const LD = [
  { id: 1, q: "#001", nm: "Adaeze Nnamdi", loc: "1 Marina Close, Lekki Phase 1", ph: "0809 248 6899", val: 185000, st: "Unassigned", band: "HOT", sc: 87 },
  { id: 2, q: "#002", nm: "Yusuf Abubakar", loc: "7 Admiralty Way, Lekki", ph: "0802 331 4521", val: 200000, st: "Unassigned", band: "HOT", sc: 92 },
  { id: 3, q: "#003", nm: "Grace Obi", loc: "14 Ozumba Mbadiwe, VI", ph: "0811 442 9012", val: 150000, st: "Unassigned", band: "WARM", sc: 68 },
  { id: 4, q: "#004", nm: "Michael Adekunle", loc: "3 Banana Island Road", ph: "0703 556 7834", val: 320000, st: "Assigned", ag: "Aisha Bello", band: "HOT", sc: 95 },
  { id: 5, q: "#005", nm: "Ngozi Eze", loc: "22 Bourdillon Road, Ikoyi", ph: "0809 112 3389", val: 175000, st: "Assigned", ag: "Olufemi Adeboye", band: "WARM", sc: 72 },
];
const AP = [
  { id: "MTN-APR-00001", cust: "John Doe", agent: "Olufemi Adeboye", dt: "Mar 28, 2026", addr: "1 Marina Close, Amuwo", amt: 180000, st: "Pending", just: "The customer is a long-term subscriber requesting a credit limit increase due to consistent on-time payments. High-value retention opportunity." },
  { id: "MTN-APR-00002", cust: "Amina Hassan", agent: "Ibrahim Musa", dt: "Mar 27, 2026", addr: "14 Gana St, Maitama, Abuja", amt: 520000, st: "Pending", just: "Enterprise customer requesting FibreX Business 200Mbps for their new office complex. High-value deal." },
  { id: "MTN-APR-00003", cust: "Chinedu Obi", agent: "Aisha Bello", dt: "Mar 26, 2026", addr: "7 Bourdillon Rd, Ikoyi", amt: 150000, st: "Approved", just: "Residential customer upgrading from 50Mbps to 100Mbps." },
];
const PO = [
  { id: 1, ag: "Olufemi Adeboye", aid: "FS-LAG-0001", prod: "FibreX Home 100", rg: "Lagos", cl: "Lekki", amt: 12000, bon: 0, dis: null },
  { id: 2, ag: "Chidinma Okafor", aid: "FS-LAG-0002", prod: "FibreX Home 50", rg: "Lagos", cl: "Ajah", amt: 12000, bon: 0, dis: "Disputed" },
  { id: 3, ag: "Ibrahim Musa", aid: "FS-ABJ-0003", prod: "FibreX Biz 200", rg: "Abuja", cl: "Garki", amt: 18000, bon: 3000, dis: null },
  { id: 4, ag: "Aisha Bello", aid: "FS-LAG-0006", prod: "FibreX Home 100", rg: "Lagos", cl: "Ikoyi", amt: 15000, bon: 5000, dis: null },
];
const TR = [
  { id: 1, nm: "Lagos Region", lv: "Region", ag: 31, ch: [{ id: 11, nm: "Atlantic Cluster", lv: "Cluster", ag: 12, ch: [{ id: 111, nm: "Ajah Road", lv: "Microzone", ag: 4, ch: [] }, { id: 112, nm: "Falomo", lv: "Microzone", ag: 3, ch: [] }, { id: 113, nm: "Akin Adesola", lv: "Microzone", ag: 5, ch: [] }] }, { id: 12, nm: "Lekki Cluster", lv: "Cluster", ag: 8, ch: [] }, { id: 13, nm: "VI Cluster", lv: "Cluster", ag: 6, ch: [] }, { id: 14, nm: "Ikoyi Cluster", lv: "Cluster", ag: 5, ch: [] }] },
  { id: 2, nm: "Abuja Region", lv: "Region", ag: 12, ch: [{ id: 21, nm: "Garki Cluster", lv: "Cluster", ag: 7, ch: [] }, { id: 22, nm: "Wuse Cluster", lv: "Cluster", ag: 5, ch: [] }] },
  { id: 3, nm: "Port Harcourt Region", lv: "Region", ag: 6, ch: [] },
];
const FN = [{ stg: "Leads", cnt: 248, pct: 100 }, { stg: "Contacted", cnt: 186, pct: 75 }, { stg: "Qualified", cnt: 124, pct: 50 }, { stg: "Orders", cnt: 89, pct: 36 }, { stg: "Installed", cnt: 62, pct: 25 }, { stg: "Activated", cnt: 50, pct: 20 }];
const PF = [{ nm: "Aisha B.", s: 523, o: 38 }, { nm: "Ibrahim M.", s: 412, o: 31 }, { nm: "Olufemi A.", s: 345, o: 24 }, { nm: "Chidinma O.", s: 289, o: 19 }, { nm: "Tunde O.", s: 267, o: 17 }, { nm: "Folake A.", s: 198, o: 14 }];
const ACT = [{ ic: "💰", tx: "New Sale — Olufemi closed ₦200K deal in Lekki", tm: "2 mins ago" }, { ic: "👤", tx: "Team Expansion — Blessing Eze added to Lagos", tm: "25 mins ago" }, { ic: "⏳", tx: "Approval Required — ₦520K Enterprise order", tm: "1 hour ago" }, { ic: "⚠️", tx: "Lead SLA Breach — 3 leads >2 hours", tm: "2 hours ago" }];
const AU = [{ t: "09:43:12", a: "ORDER_CREATED", ac: "Olufemi Adeboye", ch: "MOBILE_APP", r: "ORD-2026-0891", re: "SUCCESS" }, { t: "09:41:08", a: "LEAD_ASSIGNED", ac: "Jane Doe (Mgr)", ch: "SALES_PORTAL", r: "LEAD-4421", re: "SUCCESS" }, { t: "09:38:55", a: "AGENT_ONBOARDED", ac: "Super Admin", ch: "SALES_PORTAL", r: "FS-LAG-0004", re: "SUCCESS" }, { t: "09:35:22", a: "PAYOUT_APPROVED", ac: "Finance Approver", ch: "SALES_PORTAL", r: "BATCH-2026-03", re: "SUCCESS" }, { t: "09:30:10", a: "TERRITORY_CREATED", ac: "Super Admin", ch: "SALES_PORTAL", r: "TER-AJAH-001", re: "SUCCESS" }];

const Badge = ({ text, v = "default" }) => {
  const m = { active: { bg: C.gl, c: C.g }, pending: { bg: C.al, c: "#92400E" }, inactive: { bg: C.rl, c: C.r }, hot: { bg: "#FEE2E2", c: "#DC2626" }, warm: { bg: "#FEF9C3", c: "#A16207" }, pipeline: { bg: C.bl, c: C.b }, disputed: { bg: C.rl, c: C.r }, approved: { bg: C.gl, c: C.g }, success: { bg: C.gl, c: C.g }, default: { bg: C.bga, c: C.t2 } };
  const s = m[v] || m.default;
  return <span style={{ display: "inline-flex", padding: "3px 10px", borderRadius: 20, fontSize: 11, fontWeight: 700, background: s.bg, color: s.c, letterSpacing: .3, textTransform: "uppercase", fontFamily: "'Plus Jakarta Sans'" }}>{text}</span>;
};
const Av = ({ i, sz = 34, bg, ring }) => <div style={{ width: sz, height: sz, borderRadius: "50%", background: bg || C.n, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: sz * .36, fontWeight: 700, fontFamily: "'Plus Jakarta Sans'", flexShrink: 0, border: ring ? `2px solid ${ring}` : "none", boxShadow: ring ? `0 0 0 3px ${ring}30` : "none" }}>{i}</div>;
const KPI = ({ label, value, sub, change, up, icon: Ic, d = 0, color }) => <div className={`anim a${d + 1}`} style={{ background: C.s, border: `1px solid ${C.bd}`, borderRadius: 14, boxShadow: sh.s, padding: "22px 24px", flex: 1, minWidth: 180, transition: "all .25s cubic-bezier(.16,1,.3,1)", cursor: "default" }} onMouseOver={e => { e.currentTarget.style.boxShadow = sh.m; e.currentTarget.style.transform = "translateY(-2px)" }} onMouseOut={e => { e.currentTarget.style.boxShadow = sh.s; e.currentTarget.style.transform = "translateY(0)" }}>
  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}><div style={{ width: 42, height: 42, borderRadius: 12, background: color ? `${color}12` : C.yg, display: "flex", alignItems: "center", justifyContent: "center" }}><Ic size={20} color={color || C.n} strokeWidth={2} /></div>{change && <div style={{ display: "flex", alignItems: "center", gap: 3, padding: "3px 8px", borderRadius: 20, background: up ? C.gl : C.rl }}><span>{up ? <TrendingUp size={12} color={C.g} /> : <TrendingDown size={12} color={C.r} />}</span><span style={{ fontSize: 11, fontWeight: 700, color: up ? C.g : C.r, fontFamily: "'Plus Jakarta Sans'" }}>{change}</span></div>}</div>
  <div style={{ fontSize: 11, fontWeight: 600, color: C.t3, textTransform: "uppercase", letterSpacing: .8, fontFamily: "'Plus Jakarta Sans'", marginBottom: 4 }}>{label}</div>
  <div style={{ fontSize: 26, fontWeight: 800, color: C.t1, fontFamily: "'Plus Jakarta Sans'", letterSpacing: -0.5 }}>{value}</div>
  {sub && <div style={{ fontSize: 11, color: C.tm, marginTop: 4 }}>{sub}</div>}
</div>;
const Btn = ({ children, v = "primary", onClick, icon: Ic, sz = "md", disabled, full }) => {
  const primary = v === "primary", danger = v === "danger", success = v === "success";
  const bg = primary ? C.y : danger ? C.r : success ? C.g : C.s;
  const clr = primary ? C.n : danger || success ? "#fff" : C.t1;
  const bd = primary || danger || success ? "none" : `1px solid ${C.bd}`;
  const pd = sz === "sm" ? "7px 14px" : "9px 18px";
  return <button onClick={onClick} disabled={disabled} style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: pd, borderRadius: 8, fontSize: sz === "sm" ? 12 : 13, fontWeight: 700, background: bg, color: clr, border: bd, cursor: disabled ? "not-allowed" : "pointer", fontFamily: "'Plus Jakarta Sans'", transition: "all .2s", opacity: disabled ? .5 : 1, width: full ? "100%" : undefined, justifyContent: full ? "center" : undefined }} onMouseOver={e => { if (!disabled) { e.currentTarget.style.transform = "translateY(-1px)"; e.currentTarget.style.boxShadow = primary ? "0 4px 14px rgba(255,203,5,.3)" : sh.s } }} onMouseOut={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none" }}>{Ic && <Ic size={sz === "sm" ? 14 : 16} />}{children}</button>;
};
const Modal = ({ open, onClose, title, children, w = 540 }) => {
  if (!open) return null;
  return <div style={{ position: "fixed", inset: 0, background: "rgba(15,23,42,.5)", backdropFilter: "blur(8px)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000, animation: "fadeIn .2s ease" }} onClick={onClose}>
    <div style={{ background: C.s, borderRadius: 20, boxShadow: sh.x, width: w, maxHeight: "88vh", overflow: "auto", animation: "scaleIn .3s cubic-bezier(.16,1,.3,1)" }} onClick={e => e.stopPropagation()}>
      <div style={{ padding: "20px 28px", borderBottom: `1px solid ${C.bd}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}><h3 style={{ fontSize: 17, fontWeight: 700, color: C.n, fontFamily: "'Plus Jakarta Sans'", margin: 0 }}>{title}</h3><button onClick={onClose} style={{ background: C.bga, border: "none", cursor: "pointer", padding: 6, borderRadius: 8, display: "flex" }}><X size={16} color={C.t2} /></button></div>
      <div style={{ padding: "24px 28px" }}>{children}</div>
    </div>
  </div>;
};
const Inp = ({ label, ph, type = "text", req }) => <div style={{ marginBottom: 16 }}>{label && <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: C.t2, marginBottom: 6, fontFamily: "'Plus Jakarta Sans'" }}>{label}{req && <span style={{ color: C.r }}> *</span>}</label>}<input type={type} placeholder={ph} style={{ width: "100%", padding: "10px 14px", borderRadius: 8, border: `1.5px solid ${C.bd}`, fontSize: 14, fontFamily: "'DM Sans'", color: C.t1, outline: "none", boxSizing: "border-box", transition: "all .2s", background: C.s }} onFocus={e => { e.target.style.borderColor = C.b; e.target.style.boxShadow = `0 0 0 3px ${C.b}15` }} onBlur={e => { e.target.style.borderColor = C.bd; e.target.style.boxShadow = "none" }} /></div>;
const Sel = ({ label, opts, req }) => <div style={{ marginBottom: 16 }}>{label && <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: C.t2, marginBottom: 6, fontFamily: "'Plus Jakarta Sans'" }}>{label}{req && <span style={{ color: C.r }}> *</span>}</label>}<select style={{ width: "100%", padding: "10px 14px", borderRadius: 8, border: `1.5px solid ${C.bd}`, fontSize: 14, fontFamily: "'DM Sans'", color: C.t1, outline: "none", background: C.s, boxSizing: "border-box", cursor: "pointer" }}><option value="">Select...</option>{opts.map(o => <option key={o}>{o}</option>)}</select></div>;
const TH = ({ children }) => <th style={{ padding: "12px 16px", textAlign: "left", fontSize: 11, fontWeight: 700, color: C.t3, textTransform: "uppercase", letterSpacing: .6, fontFamily: "'Plus Jakarta Sans'", whiteSpace: "nowrap" }}>{children}</th>;
const TD = ({ children, bold, mono, color }) => <td style={{ padding: "14px 16px", fontSize: mono ? 12 : 13, color: color || (bold ? C.t1 : C.t2), fontWeight: bold ? 600 : 400, fontFamily: mono ? "'JetBrains Mono',monospace" : "'DM Sans'" }}>{children}</td>;

const Login = ({ onLogin }) => {
  const [step, setStep] = useState("cred");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const refs = useRef([]);
  const doOtp = (i, v) => { if (v.length > 1) return; const n = [...otp]; n[i] = v; setOtp(n); if (v && i < 5) refs.current[i + 1]?.focus(); };
  const doKey = (i, e) => { if (e.key === "Backspace" && !otp[i] && i > 0) refs.current[i - 1]?.focus(); };
  const inpStyle = { width: "100%", padding: "13px 14px 13px 42px", borderRadius: 12, border: "1.5px solid rgba(255,255,255,.12)", background: "rgba(255,255,255,.06)", color: "#fff", fontSize: 14, fontFamily: "'DM Sans'", outline: "none", boxSizing: "border-box", transition: "all .25s" };
  const inpFocus = e => { e.target.style.borderColor = C.y; e.target.style.boxShadow = "0 0 0 4px rgba(255,203,5,.1)" };
  const inpBlur = e => { e.target.style.borderColor = "rgba(255,255,255,.12)"; e.target.style.boxShadow = "none" };
  const bigBtn = { width: "100%", padding: "14px", borderRadius: 12, background: C.y, color: C.n, fontSize: 15, fontWeight: 700, border: "none", cursor: "pointer", fontFamily: "'Plus Jakarta Sans'", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, transition: "all .2s" };
  const bigHover = e => { e.currentTarget.style.transform = "translateY(-1px)"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(255,203,5,.3)" };
  const bigOut = e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none" };

  return <div style={{ minHeight: "100vh", display: "flex", background: "linear-gradient(145deg,#001A3F 0%,#002E6D 40%,#003580 100%)" }}>
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", padding: "48px 64px", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: -100, left: -100, width: 300, height: 300, borderRadius: "50%", background: "rgba(255,203,5,.03)", animation: "float 8s ease-in-out infinite" }} />
      <div style={{ position: "absolute", bottom: -60, right: -60, width: 200, height: 200, borderRadius: "50%", background: "rgba(0,114,206,.05)", animation: "float 6s ease-in-out infinite 1s" }} />
      <div style={{ maxWidth: 400, width: "100%", zIndex: 1, animation: "fadeUp .6s cubic-bezier(.16,1,.3,1)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 56 }}>
          <div style={{ width: 48, height: 48, borderRadius: 14, background: C.y, display: "flex", alignItems: "center", justifyContent: "center", animation: "glow 3s ease-in-out infinite" }}><span style={{ fontSize: 22, fontWeight: 900, color: C.n, fontFamily: "'Plus Jakarta Sans'" }}>M</span></div>
          <div><span style={{ fontSize: 22, fontWeight: 800, color: "#fff", fontFamily: "'Plus Jakarta Sans'" }}>Y'ello</span><div style={{ fontSize: 10, color: C.tm, fontWeight: 500, letterSpacing: 2, textTransform: "uppercase", fontFamily: "'Plus Jakarta Sans'" }}>Sales Portal</div></div>
        </div>
        {step === "cred" ? <div style={{ animation: "fadeUp .5s ease" }}>
          <h1 style={{ fontSize: 30, fontWeight: 800, color: "#fff", margin: "0 0 6px 0", fontFamily: "'Plus Jakarta Sans'" }}>Welcome back</h1>
          <p style={{ fontSize: 14, color: "rgba(255,255,255,.5)", margin: "0 0 36px 0", lineHeight: 1.6 }}>Log in to your sales manager portal.</p>
          <div style={{ marginBottom: 20 }}><label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "rgba(255,255,255,.6)", marginBottom: 8, fontFamily: "'Plus Jakarta Sans'" }}>Email Address</label><div style={{ position: "relative" }}><Mail size={16} color="rgba(255,255,255,.3)" style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)" }} /><input type="email" placeholder="e.okonkwo@mtn.com" style={inpStyle} onFocus={inpFocus} onBlur={inpBlur} /></div></div>
          <div style={{ marginBottom: 14 }}><label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "rgba(255,255,255,.6)", marginBottom: 8, fontFamily: "'Plus Jakarta Sans'" }}>Password</label><div style={{ position: "relative" }}><Lock size={16} color="rgba(255,255,255,.3)" style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)" }} /><input type="password" placeholder="••••••••••" style={inpStyle} onFocus={inpFocus} onBlur={inpBlur} /></div></div>
          <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 32 }}><button style={{ background: "none", border: "none", color: C.y, fontSize: 13, cursor: "pointer", fontWeight: 600, fontFamily: "'DM Sans'" }}>Forgot password?</button></div>
          <button onClick={() => setStep("otp")} style={bigBtn} onMouseOver={bigHover} onMouseOut={bigOut}>Continue <ArrowRight size={18} /></button>
        </div> : <div style={{ animation: "slideR .4s cubic-bezier(.16,1,.3,1)" }}>
          <button onClick={() => setStep("cred")} style={{ background: "rgba(255,255,255,.08)", border: "none", color: "rgba(255,255,255,.6)", padding: "6px 12px", borderRadius: 8, fontSize: 12, cursor: "pointer", marginBottom: 24, display: "flex", alignItems: "center", gap: 4, fontFamily: "'DM Sans'" }}><ChevronLeft size={14} /> Back</button>
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 12 }}><div style={{ width: 48, height: 48, borderRadius: "50%", background: "rgba(255,203,5,.12)", display: "flex", alignItems: "center", justifyContent: "center" }}><Shield size={24} color={C.y} /></div><h1 style={{ fontSize: 24, fontWeight: 800, color: "#fff", margin: 0, fontFamily: "'Plus Jakarta Sans'" }}>Verify your identity</h1></div>
          <p style={{ fontSize: 14, color: "rgba(255,255,255,.5)", margin: "0 0 32px 0", lineHeight: 1.7 }}>We sent a 6-digit code to <span style={{ color: C.y, fontWeight: 700 }}>****4421</span> via SMS.</p>
          <div style={{ display: "flex", gap: 10, marginBottom: 32, justifyContent: "center" }}>{[0, 1, 2, 3, 4, 5].map(i => <input key={i} ref={el => refs.current[i] = el} maxLength={1} value={otp[i]} onChange={e => doOtp(i, e.target.value)} onKeyDown={e => doKey(i, e)} style={{ width: 50, height: 58, textAlign: "center", borderRadius: 12, border: `2px solid ${otp[i] ? C.y : "rgba(255,255,255,.15)"}`, background: "rgba(255,255,255,.06)", color: "#fff", fontSize: 24, fontWeight: 700, fontFamily: "'JetBrains Mono'", outline: "none", transition: "all .25s" }} onFocus={e => { e.target.style.borderColor = C.y; e.target.style.boxShadow = "0 0 0 4px rgba(255,203,5,.15)" }} onBlur={e => { if (!otp[i]) { e.target.style.borderColor = "rgba(255,255,255,.15)" } e.target.style.boxShadow = "none" }} />)}</div>
          <button onClick={onLogin} style={bigBtn} onMouseOver={bigHover} onMouseOut={bigOut}><Lock size={16} /> Verify & Sign In</button>
          <div style={{ textAlign: "center", marginTop: 24 }}><span style={{ fontSize: 13, color: "rgba(255,255,255,.4)" }}>Didn't receive? </span><button style={{ background: "none", border: "none", color: C.y, fontSize: 13, cursor: "pointer", fontWeight: 700, fontFamily: "'DM Sans'" }}>Resend Code</button></div>
        </div>}
      </div>
    </div>
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", padding: 64, background: "linear-gradient(180deg,rgba(255,203,5,.03) 0%,rgba(0,114,206,.04) 100%)" }}>
      <div style={{ maxWidth: 380, textAlign: "center", animation: "fadeIn 1s ease .3s forwards", opacity: 0 }}>
        <div style={{ width: 180, height: 180, margin: "0 auto 44px", position: "relative" }}>
          <div style={{ position: "absolute", inset: 0, borderRadius: "50%", border: "2px solid rgba(255,203,5,.08)", animation: "spin 30s linear infinite" }} />
          <div style={{ position: "absolute", inset: 15, borderRadius: "50%", border: "1px dashed rgba(255,203,5,.12)" }} />
          <div style={{ position: "absolute", inset: 35, borderRadius: "50%", background: "rgba(255,203,5,.06)", display: "flex", alignItems: "center", justifyContent: "center" }}><Users size={48} color={C.y} strokeWidth={1.2} /></div>
          {[0, 90, 180, 270].map((deg, i) => <div key={i} style={{ position: "absolute", top: "50%", left: "50%", width: 8, height: 8, borderRadius: "50%", background: i % 2 ? C.b : C.y, transform: `rotate(${deg}deg) translateX(85px)`, opacity: .6 }} />)}
        </div>
        <h2 style={{ fontSize: 26, fontWeight: 800, color: "#fff", margin: "0 0 14px 0", fontFamily: "'Plus Jakarta Sans'", lineHeight: 1.3 }}>Build & Manage Your<br />Field Sales Team</h2>
        <p style={{ fontSize: 14, color: "rgba(255,255,255,.45)", lineHeight: 1.8 }}>Add agents, define territories, optimize coverage, track incentives — all from one workspace.</p>
        <div style={{ display: "flex", gap: 20, justifyContent: "center", marginTop: 36 }}>{[["140+", "Active Agents"], ["₦24M", "Monthly Sales"], ["24.8%", "Conversion"]].map(([v, l], i) => <div key={i} style={{ textAlign: "center" }}><div style={{ fontSize: 20, fontWeight: 800, color: C.y, fontFamily: "'Plus Jakarta Sans'" }}>{v}</div><div style={{ fontSize: 10, color: "rgba(255,255,255,.4)", marginTop: 2, textTransform: "uppercase", letterSpacing: .5 }}>{l}</div></div>)}</div>
      </div>
    </div>
  </div>;
};

const Dash = () => {
  const pie = [{ n: "Online", v: 108 }, { n: "Offline", v: 32 }];
  const cls = [C.g, C.bd];
  const fnCols = [C.tm, C.b, C.a, C.n, C.g, C.y];
  return <div>
    <div className="anim" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 28 }}>
      <div><h1 style={{ fontSize: 26, fontWeight: 800, color: C.n, fontFamily: "'Plus Jakarta Sans'", margin: 0, letterSpacing: -0.3 }}>Dashboard Overview</h1><p style={{ fontSize: 13, color: C.t3, marginTop: 4, fontWeight: 500 }}>Welcome back, Jane. Here's your team's performance today.</p></div>
      <div style={{ display: "flex", gap: 8 }}><Btn v="secondary" icon={Filter} sz="sm">Today</Btn><Btn v="secondary" sz="sm">All Regions</Btn><Btn icon={FileText} sz="sm">Generate Report</Btn></div>
    </div>
    <div style={{ display: "flex", gap: 14, marginBottom: 20 }}><KPI label="Total Sales" value="₦24,000,000" change="+4.6%" up icon={DollarSign} d={0} /><KPI label="Conversion Rate" value="24.8%" change="+2.4%" up icon={Target} d={1} color={C.b} /><KPI label="Active Agents" value="140" sub="of 158 total" icon={Users} d={2} color={C.g} /><KPI label="Avg Sales Value" value="₦24,000" change="-1.2%" icon={Activity} d={3} color={C.a} /></div>
    <div style={{ display: "flex", gap: 14, marginBottom: 20 }}>
      <div className="anim a3" style={{ flex: 2, background: C.s, border: `1px solid ${C.bd}`, borderRadius: 14, boxShadow: sh.s, padding: 24 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 22 }}><h3 style={{ fontSize: 14, fontWeight: 700, color: C.n, fontFamily: "'Plus Jakarta Sans'", margin: 0 }}>Sales Funnel Performance</h3><div style={{ display: "flex", alignItems: "center", gap: 6 }}><Sparkles size={14} color={C.a} /><span style={{ fontSize: 11, color: C.t3, fontWeight: 500 }}>Live data</span></div></div>
        <div style={{ display: "flex", gap: 3, alignItems: "flex-end", height: 80 }}>{FN.map((s, i) => <div key={i} style={{ flex: 1, textAlign: "center" }}><div style={{ height: `${s.pct * .7 + 20}%`, minHeight: 24, background: fnCols[i], borderRadius: i === 0 ? "8px 0 0 8px" : i === FN.length - 1 ? "0 8px 8px 0" : 0, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", transition: "all .3s cubic-bezier(.16,1,.3,1)" }} onMouseOver={e => e.currentTarget.style.filter = "brightness(1.15)"} onMouseOut={e => e.currentTarget.style.filter = "brightness(1)"}><span style={{ fontSize: 15, fontWeight: 800, color: fnCols[i] === C.y ? C.n : "#fff", fontFamily: "'Plus Jakarta Sans'" }}>{s.cnt}</span></div><div style={{ fontSize: 9, color: C.t3, marginTop: 8, fontWeight: 600, textTransform: "uppercase", letterSpacing: .3, fontFamily: "'Plus Jakarta Sans'" }}>{s.stg}</div>{i < FN.length - 1 && <div style={{ fontSize: 9, color: C.r, fontWeight: 700, marginTop: 2, fontFamily: "'JetBrains Mono'" }}>↓{Math.round((1 - FN[i + 1].cnt / s.cnt) * 100)}%</div>}</div>)}</div>
      </div>
      <div className="anim a4" style={{ flex: 1, background: C.s, border: `1px solid ${C.bd}`, borderRadius: 14, boxShadow: sh.s, padding: 24, display: "flex", flexDirection: "column" }}>
        <h3 style={{ fontSize: 14, fontWeight: 700, color: C.n, fontFamily: "'Plus Jakarta Sans'", margin: "0 0 8px 0" }}>Team Availability</h3>
        <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}><ResponsiveContainer width="100%" height={140}><PieChart><Pie data={pie} cx="50%" cy="50%" innerRadius={40} outerRadius={58} dataKey="v" strokeWidth={0}>{pie.map((_, i) => <Cell key={i} fill={cls[i]} />)}</Pie></PieChart></ResponsiveContainer></div>
        <div style={{ display: "flex", justifyContent: "center", gap: 24, marginTop: 4 }}>{[{ l: "Online", v: 108, c: C.g }, { l: "Offline", v: 32, c: C.bd }].map((d, i) => <div key={i} style={{ display: "flex", alignItems: "center", gap: 8 }}><div style={{ width: 10, height: 10, borderRadius: "50%", background: d.c }} /><span style={{ fontSize: 12, color: C.t2, fontWeight: 500 }}>{d.l}: <strong>{d.v}</strong></span></div>)}</div>
      </div>
    </div>
    <div style={{ display: "flex", gap: 14 }}>
      <div className="anim a4" style={{ flex: 2, background: C.s, border: `1px solid ${C.bd}`, borderRadius: 14, boxShadow: sh.s, padding: 24 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}><h3 style={{ fontSize: 14, fontWeight: 700, color: C.n, fontFamily: "'Plus Jakarta Sans'", margin: 0 }}>Team Performance</h3>
          <div style={{ display: "flex", gap: 4, background: C.bga, padding: 3, borderRadius: 8 }}><button style={{ padding: "5px 14px", borderRadius: 6, border: "none", background: C.n, color: "#fff", fontSize: 11, fontWeight: 700, cursor: "pointer", fontFamily: "'Plus Jakarta Sans'" }}>Sales</button><button style={{ padding: "5px 14px", borderRadius: 6, border: "none", background: "transparent", color: C.t3, fontSize: 11, fontWeight: 600, cursor: "pointer", fontFamily: "'Plus Jakarta Sans'" }}>Orders</button></div></div>
        <ResponsiveContainer width="100%" height={200}><BarChart data={PF} barSize={28}><XAxis dataKey="nm" tick={{ fontSize: 11, fill: C.t3, fontFamily: "DM Sans" }} axisLine={false} tickLine={false} /><YAxis tick={{ fontSize: 10, fill: C.tm, fontFamily: "JetBrains Mono" }} axisLine={false} tickLine={false} tickFormatter={v => `₦${v}k`} /><Tooltip contentStyle={{ borderRadius: 10, border: `1px solid ${C.bd}`, boxShadow: sh.m, fontFamily: "DM Sans", fontSize: 12 }} formatter={v => [`₦${v}k`, "Sales"]} /><Bar dataKey="s" fill={C.y} radius={[6, 6, 2, 2]} /></BarChart></ResponsiveContainer>
      </div>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 14 }}>
        <div className="anim a5" style={{ background: C.s, border: `1px solid ${C.bd}`, borderRadius: 14, boxShadow: sh.s, padding: 20, flex: 1 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}><h3 style={{ fontSize: 14, fontWeight: 700, color: C.n, fontFamily: "'Plus Jakarta Sans'", margin: 0 }}>Leaderboard</h3><button style={{ background: "none", border: "none", color: C.b, fontSize: 12, cursor: "pointer", fontWeight: 600, fontFamily: "'DM Sans'", display: "flex", alignItems: "center", gap: 4 }}>View all <ChevronRight size={14} /></button></div>
          {PF.slice(0, 5).map((a, i) => { const medals = ["#FFD700", "#C0C0C0", "#CD7F32"]; const bgs = [C.n, C.b, C.g, C.a, C.t3]; return <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "7px 0", borderBottom: i < 4 ? `1px solid ${C.bdl}` : "none" }}><div style={{ width: 22, height: 22, borderRadius: "50%", background: i < 3 ? `${medals[i]}20` : C.bga, display: "flex", alignItems: "center", justifyContent: "center" }}><span style={{ fontSize: 10, fontWeight: 800, color: i < 3 ? medals[i] : C.tm, fontFamily: "'Plus Jakarta Sans'" }}>{i + 1}</span></div><Av i={a.nm[0] + (a.nm.split(" ")[1]?.[0] || "")} sz={26} bg={bgs[i]} /><span style={{ flex: 1, fontSize: 12, fontWeight: 600, color: C.t1 }}>{a.nm}</span><span style={{ fontSize: 12, fontWeight: 700, color: C.n, fontFamily: "'Plus Jakarta Sans'" }}>₦{a.s}k</span></div> })}</div>
        <div className="anim a5" style={{ background: C.s, border: `1px solid ${C.bd}`, borderRadius: 14, boxShadow: sh.s, padding: 20, flex: 1 }}>
          <h3 style={{ fontSize: 14, fontWeight: 700, color: C.n, fontFamily: "'Plus Jakarta Sans'", margin: "0 0 12px 0" }}>Recent Activity</h3>
          {ACT.map((a, i) => <div key={i} style={{ display: "flex", gap: 10, padding: "7px 0", borderBottom: i < 3 ? `1px solid ${C.bdl}` : "none" }}><span style={{ fontSize: 14 }}>{a.ic}</span><div style={{ flex: 1 }}><div style={{ fontSize: 11, color: C.t1, lineHeight: 1.5 }}>{a.tx}</div><div style={{ fontSize: 10, color: C.tm, marginTop: 2, fontWeight: 500 }}>{a.tm}</div></div></div>)}
        </div>
      </div>
    </div>
  </div>;
};

const Teams = () => {
  const [tab, setTab] = useState("All");
  const [mo, setMo] = useState(false);
  const [mode, setMode] = useState("single");
  const tabs = ["All", "Active", "Inactive", "Pending Invites"];
  const fl = tab === "All" ? AG : AG.filter(a => tab === "Active" ? a.st === "Active" : tab === "Inactive" ? a.st === "Inactive" : a.st === "Pending Invite");
  const sv = s => s === "Active" ? "active" : s === "Inactive" ? "inactive" : "pending";
  return <div>
    <div className="anim" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}><h1 style={{ fontSize: 26, fontWeight: 800, color: C.n, fontFamily: "'Plus Jakarta Sans'", margin: 0 }}>Team Overview</h1><Btn icon={UserPlus} onClick={() => setMo(true)}>Onboard New Agent</Btn></div>
    <div style={{ display: "flex", gap: 14, marginBottom: 20 }}><KPI label="Total Active" value="80" icon={Users} d={0} /><KPI label="Total Inactive" value="20" icon={Users} d={1} color={C.r} /><KPI label="Pending Invites" value="2" icon={Mail} d={2} color={C.a} /><KPI label="MoMo Volume" value="₦2.4M" icon={DollarSign} d={3} /></div>
    <div className="anim a4" style={{ background: C.s, border: `1px solid ${C.bd}`, borderRadius: 14, boxShadow: sh.s, overflow: "hidden" }}>
      <div style={{ display: "flex", borderBottom: `1px solid ${C.bd}`, padding: "0 24px", gap: 4 }}>{tabs.map(t => <button key={t} onClick={() => setTab(t)} style={{ padding: "14px 16px", border: "none", background: "none", fontSize: 13, fontWeight: tab === t ? 700 : 500, color: tab === t ? C.n : C.t3, borderBottom: tab === t ? `3px solid ${C.y}` : "3px solid transparent", cursor: "pointer", fontFamily: "'DM Sans'", transition: "all .2s" }}>{t}</button>)}</div>
      <table style={{ width: "100%", borderCollapse: "collapse" }}><thead><tr style={{ background: C.bg }}>{["Effective Date", "Agent Name", "Email", "MSISDN", "Region / Cluster", "Status", ""].map(h => <TH key={h}>{h}</TH>)}</tr></thead>
        <tbody>{fl.map((a, i) => <tr key={a.id} style={{ borderBottom: `1px solid ${C.bdl}`, background: i % 2 ? C.bg : C.s, transition: "all .15s cubic-bezier(.16,1,.3,1)", cursor: "pointer" }} onMouseOver={e => e.currentTarget.style.background = C.bga} onMouseOut={e => e.currentTarget.style.background = i % 2 ? C.bg : C.s}>
          <TD>{a.dt}</TD><td style={{ padding: "14px 16px" }}><div style={{ display: "flex", alignItems: "center", gap: 10 }}><Av i={a.av} sz={32} bg={C.n} /><div><div style={{ fontSize: 13, fontWeight: 600, color: C.t1 }}>{a.nm}</div><div style={{ fontSize: 11, color: C.tm, fontFamily: "'JetBrains Mono'" }}>{a.id}</div></div></div></td>
          <TD>{a.em}</TD><TD mono>{a.ph}</TD><td style={{ padding: "14px 16px" }}><span style={{ fontSize: 13, color: C.t2 }}>{a.rg}</span><span style={{ fontSize: 11, color: C.tm, display: "block" }}>{a.cl}</span></td>
          <td style={{ padding: "14px 16px" }}><Badge text={a.st} v={sv(a.st)} /></td><td style={{ padding: "14px 16px" }}><button style={{ background: C.bga, border: "none", cursor: "pointer", padding: 6, borderRadius: 6, display: "flex", transition: "all .15s" }}><MoreVertical size={14} color={C.t3} /></button></td>
        </tr>)}</tbody></table>
      <div style={{ padding: "14px 24px", borderTop: `1px solid ${C.bd}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}><span style={{ fontSize: 12, color: C.tm, fontWeight: 500 }}>Showing 1–{fl.length} of {fl.length}</span><div style={{ display: "flex", gap: 4 }}>{[1, 2, 3, 4, 5].map(p => <button key={p} style={{ padding: "5px 10px", borderRadius: 6, border: p === 1 ? "none" : `1px solid ${C.bd}`, background: p === 1 ? C.n : C.s, color: p === 1 ? "#fff" : C.t2, fontSize: 12, cursor: "pointer", fontWeight: 600, fontFamily: "'Plus Jakarta Sans'", transition: "all .15s" }}>{p}</button>)}</div></div>
    </div>
    <Modal open={mo} onClose={() => setMo(false)} title="Onboard New Agent" w={560}>
      <div style={{ display: "flex", gap: 4, marginBottom: 24, padding: 4, background: C.bga, borderRadius: 10 }}>{["single", "bulk"].map(m => <button key={m} onClick={() => setMode(m)} style={{ flex: 1, padding: "10px 16px", borderRadius: 8, border: "none", background: mode === m ? C.n : "transparent", color: mode === m ? "#fff" : C.t3, fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "'Plus Jakarta Sans'", transition: "all .2s" }}>{m === "single" ? "Single Onboarding" : "Bulk Onboarding"}</button>)}</div>
      {mode === "single" ? <>
        <p style={{ fontSize: 13, fontWeight: 700, color: C.n, margin: "0 0 12px", fontFamily: "'Plus Jakarta Sans'" }}>Personal Details</p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 12px" }}><Inp label="First Name" ph="e.g. John" req /><Inp label="Last Name" ph="e.g. Doe" req /></div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 12px" }}><Inp label="Phone Number" ph="0803 XXX XXXX" req /><Inp label="Email" ph="john@mtn.com" type="email" req /></div>
        <p style={{ fontSize: 13, fontWeight: 700, color: C.n, margin: "20px 0 12px", fontFamily: "'Plus Jakarta Sans'" }}>Payment Details</p>
        <Inp label="MoMo Account Number" ph="08XXXXXXXXX" req />
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 20, fontSize: 12, color: C.t2 }}><input type="checkbox" defaultChecked style={{ accentColor: C.y }} /> All commissions will be paid into this account</div>
        <p style={{ fontSize: 13, fontWeight: 700, color: C.n, margin: "0 0 12px", fontFamily: "'Plus Jakarta Sans'" }}>Territory Assignment</p>
        <Sel label="Region" opts={["Lagos", "Abuja", "Port Harcourt", "Ibadan"]} req />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 12px" }}><Sel label="Cluster" opts={["Lekki", "Ajah", "Victoria Island", "Ikoyi"]} req /><Sel label="Microzone" opts={["Ajah Road", "Falomo", "Akin Adesola"]} req /></div>
        <Inp label="Effective Date" type="date" req />
        <div style={{ display: "flex", gap: 12, justifyContent: "flex-end", marginTop: 20, paddingTop: 16, borderTop: `1px solid ${C.bd}` }}><Btn v="secondary" onClick={() => setMo(false)}>Cancel</Btn><Btn icon={Mail} onClick={() => setMo(false)}>Send Invite</Btn></div>
      </> : <div style={{ textAlign: "center", padding: "20px 0" }}>
        <div style={{ width: 72, height: 72, margin: "0 auto 16px", borderRadius: 16, background: C.yg, display: "flex", alignItems: "center", justifyContent: "center" }}><Upload size={28} color={C.n} /></div>
        <h3 style={{ fontSize: 16, fontWeight: 700, color: C.n, margin: "0 0 6px", fontFamily: "'Plus Jakarta Sans'" }}>Upload CSV File</h3>
        <p style={{ fontSize: 13, color: C.t3, margin: "0 0 16px" }}>Max 500 rows · 5MB limit</p>
        <Btn v="secondary" icon={Download} sz="sm">Download Template</Btn>
        <div style={{ margin: "16px 0", padding: 36, border: `2px dashed ${C.bd}`, borderRadius: 12, cursor: "pointer", background: C.bg, transition: "all .2s" }} onMouseOver={e => e.currentTarget.style.borderColor = C.y} onMouseOut={e => e.currentTarget.style.borderColor = C.bd}><Upload size={20} color={C.tm} style={{ marginBottom: 8 }} /><p style={{ fontSize: 13, color: C.tm, margin: 0 }}>Click to upload or drag and drop</p></div>
        <div style={{ display: "flex", gap: 12, justifyContent: "flex-end", marginTop: 16 }}><Btn v="secondary" onClick={() => setMo(false)}>Cancel</Btn><Btn>Process Upload</Btn></div>
      </div>}
    </Modal>
  </div>;
};

const Leads = () => {
  const [tab, setTab] = useState("unassigned");
  const data = tab === "unassigned" ? LD.filter(l => l.st === "Unassigned") : LD.filter(l => l.st === "Assigned");
  return <div>
    <div className="anim" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}><h1 style={{ fontSize: 26, fontWeight: 800, color: C.n, fontFamily: "'Plus Jakarta Sans'", margin: 0 }}>Lead Queue</h1><Btn v="secondary" sz="sm">last 7 days</Btn></div>
    <div style={{ display: "flex", gap: 14, marginBottom: 20 }}><KPI label="Unassigned Leads" value={String(LD.filter(l => l.st === "Unassigned").length)} sub="of 40 total" icon={Inbox} d={0} color={C.a} /><KPI label="Busy Agents" value="140" icon={Users} d={1} /><KPI label="Available Agents" value="10" icon={Users} d={2} color={C.g} /></div>
    <div className="anim a3" style={{ background: C.s, border: `1px solid ${C.bd}`, borderRadius: 14, boxShadow: sh.s, overflow: "hidden" }}>
      <div style={{ display: "flex", borderBottom: `1px solid ${C.bd}`, padding: "0 24px" }}>{[["unassigned", "Unassigned Leads"], ["assigned", "Assigned Leads"]].map(([k, v]) => <button key={k} onClick={() => setTab(k)} style={{ padding: "14px 16px", border: "none", background: "none", fontSize: 13, fontWeight: tab === k ? 700 : 500, color: tab === k ? C.n : C.t3, borderBottom: tab === k ? `3px solid ${C.y}` : "3px solid transparent", cursor: "pointer", fontFamily: "'DM Sans'", transition: "all .2s" }}>{v}</button>)}</div>
      <table style={{ width: "100%", borderCollapse: "collapse" }}><thead><tr style={{ background: C.bg }}>{["Queue", "Customer", "Location", "Phone", "Value", "Score", "Action"].map(h => <TH key={h}>{h}</TH>)}</tr></thead>
        <tbody>{data.map((l, i) => <tr key={l.id} style={{ borderBottom: `1px solid ${C.bdl}`, background: i % 2 ? C.bg : C.s, transition: "all .15s", animation: `slideDown .3s ease ${i * .04}s forwards`, opacity: 0 }} onMouseOver={e => e.currentTarget.style.background = C.bga} onMouseOut={e => e.currentTarget.style.background = i % 2 ? C.bg : C.s}>
          <TD bold>{l.q}</TD><TD bold>{l.nm}</TD><TD>{l.loc}</TD><TD mono>{l.ph}</TD><td style={{ padding: "14px 16px", fontSize: 13, fontWeight: 700, color: C.n, fontFamily: "'Plus Jakarta Sans'" }}>₦{l.val.toLocaleString()}</td>
          <td style={{ padding: "14px 16px" }}><Badge text={`${l.band} · ${l.sc}`} v={l.band.toLowerCase()} /></td>
          <td style={{ padding: "14px 16px" }}><Btn v={tab === "unassigned" ? "primary" : "secondary"} sz="sm">{tab === "unassigned" ? "Assign Agent" : "Re-assign"}</Btn></td>
        </tr>)}</tbody></table>
      <div style={{ padding: "14px 24px", borderTop: `1px solid ${C.bd}`, fontSize: 12, color: C.tm }}>1–{data.length} of {data.length}</div>
    </div>
  </div>;
};

const Approvals = () => {
  const [det, setDet] = useState(null);
  return <div>
    <h1 className="anim" style={{ fontSize: 26, fontWeight: 800, color: C.n, fontFamily: "'Plus Jakarta Sans'", margin: "0 0 24px" }}>Approval Queue</h1>
    <div className="anim a2" style={{ background: C.s, border: `1px solid ${C.bd}`, borderRadius: 14, boxShadow: sh.s, overflow: "hidden" }}>
      <table style={{ width: "100%", borderCollapse: "collapse" }}><thead><tr style={{ background: C.bg }}>{["Request ID", "Customer", "Agent", "Date", "Amount", "Status", ""].map(h => <TH key={h}>{h}</TH>)}</tr></thead>
        <tbody>{AP.map((a, i) => <tr key={a.id} style={{ borderBottom: `1px solid ${C.bdl}`, background: i % 2 ? C.bg : C.s, transition: "all .15s" }} onMouseOver={e => e.currentTarget.style.background = C.bga} onMouseOut={e => e.currentTarget.style.background = i % 2 ? C.bg : C.s}>
          <td style={{ padding: "14px 16px", fontSize: 12, fontWeight: 700, color: C.n, fontFamily: "'JetBrains Mono'" }}>{a.id}</td>
          <TD bold>{a.cust}</TD><TD>{a.agent}</TD><TD>{a.dt}</TD>
          <td style={{ padding: "14px 16px", fontSize: 13, fontWeight: 700, color: C.n, fontFamily: "'Plus Jakarta Sans'" }}>₦{a.amt.toLocaleString()}</td>
          <td style={{ padding: "14px 16px" }}><Badge text={a.st} v={a.st === "Pending" ? "pending" : "approved"} /></td>
          <td style={{ padding: "14px 16px" }}>{a.st === "Pending" && <Btn v="secondary" sz="sm" icon={Eye} onClick={() => setDet(a)}>Review</Btn>}</td>
        </tr>)}</tbody></table>
    </div>
    <Modal open={!!det} onClose={() => setDet(null)} title="Approval Details" w={540}>{det && <>
      <div style={{ fontSize: 12, color: C.tm, marginBottom: 16, fontFamily: "'JetBrains Mono'" }}>Reviewing <strong style={{ color: C.n }}>{det.id}</strong></div>
      <div style={{ background: C.bg, borderRadius: 12, padding: 18, marginBottom: 18 }}>
        <p style={{ fontSize: 11, fontWeight: 700, color: C.t3, margin: "0 0 12px", textTransform: "uppercase", letterSpacing: .6, fontFamily: "'Plus Jakarta Sans'" }}>Request Information</p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>{[["Customer", det.cust], ["Agent", det.agent], ["Date", det.dt], ["Address", det.addr]].map(([l, v]) => <div key={l}><div style={{ fontSize: 10, color: C.tm, fontWeight: 600, textTransform: "uppercase", letterSpacing: .5, fontFamily: "'Plus Jakarta Sans'" }}>{l}</div><div style={{ fontSize: 13, fontWeight: 600, color: C.t1, marginTop: 2 }}>{v}</div></div>)}</div>
      </div>
      <div style={{ marginBottom: 18 }}><p style={{ fontSize: 11, fontWeight: 700, color: C.t3, margin: "0 0 8px", textTransform: "uppercase", letterSpacing: .6, fontFamily: "'Plus Jakarta Sans'" }}>Agent Justification</p>
        <div style={{ background: C.yl, padding: 16, borderRadius: 10, fontSize: 13, color: C.t2, lineHeight: 1.7, borderLeft: `4px solid ${C.y}`, fontStyle: "italic" }}>&quot;{det.just}&quot;</div>
      </div>
      <div style={{ marginBottom: 20 }}><p style={{ fontSize: 11, fontWeight: 700, color: C.t3, margin: "0 0 8px", textTransform: "uppercase", letterSpacing: .6, fontFamily: "'Plus Jakarta Sans'" }}>Rejection Reason <span style={{ color: C.r, fontWeight: 400, textTransform: "none", letterSpacing: 0 }}>(required if rejecting)</span></p>
        <textarea placeholder="Provide details if declining..." style={{ width: "100%", padding: 12, borderRadius: 8, border: `1.5px solid ${C.bd}`, fontSize: 13, resize: "vertical", minHeight: 64, boxSizing: "border-box", outline: "none", fontFamily: "'DM Sans'", transition: "all .2s" }} onFocus={e => { e.target.style.borderColor = C.b; e.target.style.boxShadow = `0 0 0 3px ${C.b}15` }} onBlur={e => { e.target.style.borderColor = C.bd; e.target.style.boxShadow = "none" }} /></div>
      <div style={{ display: "flex", gap: 12, justifyContent: "flex-end", paddingTop: 16, borderTop: `1px solid ${C.bd}` }}><Btn v="danger" icon={XCircle} onClick={() => setDet(null)}>Reject</Btn><Btn v="success" icon={Check} onClick={() => setDet(null)}>Approve</Btn></div>
    </>}</Modal>
  </div>;
};

const Territory = () => {
  const [exp, setExp] = useState({ 1: true, 11: true });
  const toggle = id => setExp(p => ({ ...p, [id]: !p[id] }));
  const cols = { Region: C.n, Cluster: C.b, Microzone: C.g };
  const tree = (n, d = 0) => <div key={n.id}><div onClick={() => n.ch?.length > 0 && toggle(n.id)} style={{ display: "flex", alignItems: "center", gap: 8, padding: "9px 12px", paddingLeft: 12 + d * 22, cursor: n.ch?.length > 0 ? "pointer" : "default", borderRadius: 8, background: exp[n.id] ? `${cols[n.lv]}08` : "transparent", marginBottom: 2, transition: "all .15s" }}>
    {n.ch?.length > 0 ? (exp[n.id] ? <ChevronDown size={13} color={C.tm} /> : <ChevronRight size={13} color={C.tm} />) : <div style={{ width: 13 }} />}
    <div style={{ width: 6, height: 6, borderRadius: "50%", background: cols[n.lv], flexShrink: 0 }} />
    <span style={{ flex: 1, fontSize: 13, fontWeight: n.lv === "Region" ? 700 : 500, color: C.t1 }}>{n.nm}</span>
    {n.ag != null && <span style={{ fontSize: 10, color: C.tm, background: C.bga, padding: "2px 8px", borderRadius: 10, fontWeight: 600, fontFamily: "'Plus Jakarta Sans'" }}>{n.ag}</span>}
  </div>
    {exp[n.id] && n.ch?.map(c => tree(c, d + 1))}</div>;
  return <div>
    <div className="anim" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}><h1 style={{ fontSize: 26, fontWeight: 800, color: C.n, fontFamily: "'Plus Jakarta Sans'", margin: 0 }}>Territory Management</h1><Btn icon={Plus}>Add New Territory</Btn></div>
    <div style={{ display: "flex", gap: 14 }}>
      <div className="anim a2" style={{ width: 320, background: C.s, border: `1px solid ${C.bd}`, borderRadius: 14, boxShadow: sh.s, padding: 16, maxHeight: 520, overflow: "auto" }}>{TR.map(t => tree(t))}</div>
      <div className="anim a3" style={{ flex: 1, background: C.s, border: `1px solid ${C.bd}`, borderRadius: 14, boxShadow: sh.s, display: "flex", alignItems: "center", justifyContent: "center", minHeight: 420, backgroundImage: `radial-gradient(circle at 30% 40%, ${C.yg} 0%, transparent 50%), radial-gradient(circle at 70% 60%, ${C.b}08 0%, transparent 50%)` }}>
        <div style={{ textAlign: "center", color: C.tm }}><div style={{ width: 80, height: 80, borderRadius: "50%", background: C.yg, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}><Globe size={32} color={C.n} strokeWidth={1.2} /></div>
          <p style={{ fontSize: 15, fontWeight: 600, color: C.t2, fontFamily: "'Plus Jakarta Sans'" }}>Map Visualization</p><p style={{ fontSize: 12, marginTop: 4 }}>Select a territory to view on the interactive map</p></div>
      </div>
    </div>
  </div>;
};

const Incentives = () => {
  const sc = [{ nm: "Q1 2026 Base Commission", tp: "Tiered", s: "Jan 1, 2026", e: "Mar 31, 2026", st: "Expired" }, { nm: "Q2 2026 Base Commission", tp: "Tiered", s: "Apr 1, 2026", e: "Jun 30, 2026", st: "Active" }, { nm: "FibreX Launch Promo Bonus", tp: "Fixed", s: "Mar 1, 2026", e: "Apr 30, 2026", st: "Active" }];
  return <div>
    <div className="anim" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}><h1 style={{ fontSize: 26, fontWeight: 800, color: C.n, fontFamily: "'Plus Jakarta Sans'", margin: 0 }}>Incentive Management</h1><Btn icon={Plus}>Add New Scheme</Btn></div>
    <div className="anim a2" style={{ background: C.s, border: `1px solid ${C.bd}`, borderRadius: 14, boxShadow: sh.s, overflow: "hidden" }}>
      <table style={{ width: "100%", borderCollapse: "collapse" }}><thead><tr style={{ background: C.bg }}>{["Scheme Name", "Type", "Start", "End", "Status", ""].map(h => <TH key={h}>{h}</TH>)}</tr></thead>
        <tbody>{sc.map((s, i) => <tr key={i} style={{ borderBottom: `1px solid ${C.bdl}`, background: i % 2 ? C.bg : C.s, transition: "all .15s" }} onMouseOver={e => e.currentTarget.style.background = C.bga} onMouseOut={e => e.currentTarget.style.background = i % 2 ? C.bg : C.s}>
          <TD bold>{s.nm}</TD><TD>{s.tp}</TD><TD>{s.s}</TD><TD>{s.e}</TD><td style={{ padding: "14px 16px" }}><Badge text={s.st} v={s.st === "Active" ? "active" : "default"} /></td><td style={{ padding: "14px 16px" }}><Btn v="secondary" sz="sm" icon={Eye}>View</Btn></td>
        </tr>)}</tbody></table>
    </div>
  </div>;
};

const Payouts = () => <div>
  <div className="anim" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}><h1 style={{ fontSize: 26, fontWeight: 800, color: C.n, fontFamily: "'Plus Jakarta Sans'", margin: 0 }}>Payout Approvals</h1><Btn icon={RefreshCw}>Generate New Batch</Btn></div>
  <div style={{ display: "flex", gap: 14, marginBottom: 20 }}><KPI label="Total Agents" value="10" icon={Users} d={0} /><KPI label="Total Payout" value="₦240,000" icon={DollarSign} d={1} /><KPI label="Disputes" value="1" icon={AlertTriangle} d={2} color={C.r} /></div>
  <div className="anim a3" style={{ background: C.s, border: `1px solid ${C.bd}`, borderRadius: 14, boxShadow: sh.s, overflow: "hidden" }}>
    <table style={{ width: "100%", borderCollapse: "collapse" }}><thead><tr style={{ background: C.bg }}>{["", "Agent", "Product", "Region", "Amount", "Bonus", "Dispute", ""].map(h => <TH key={h}>{h}</TH>)}</tr></thead>
      <tbody>{PO.map((p, i) => <tr key={p.id} style={{ borderBottom: `1px solid ${C.bdl}`, background: i % 2 ? C.bg : C.s, transition: "all .15s" }} onMouseOver={e => e.currentTarget.style.background = C.bga} onMouseOut={e => e.currentTarget.style.background = i % 2 ? C.bg : C.s}>
        <td style={{ padding: "14px 16px" }}><input type="checkbox" style={{ accentColor: C.y }} /></td>
        <td style={{ padding: "14px 16px" }}><div style={{ fontSize: 13, fontWeight: 600, color: C.t1 }}>{p.ag}</div><div style={{ fontSize: 11, color: C.tm, fontFamily: "'JetBrains Mono'" }}>{p.aid}</div></td>
        <TD>{p.prod}</TD><td style={{ padding: "14px 16px" }}><span style={{ fontSize: 13, color: C.t2 }}>{p.rg}</span><span style={{ fontSize: 11, color: C.tm, display: "block" }}>{p.cl}</span></td>
        <td style={{ padding: "14px 16px", fontSize: 13, fontWeight: 700, color: C.n, fontFamily: "'Plus Jakarta Sans'" }}>₦{p.amt.toLocaleString()}</td>
        <TD>{p.bon ? `₦${p.bon.toLocaleString()}` : "—"}</TD>
        <td style={{ padding: "14px 16px" }}>{p.dis ? <Badge text="Disputed" v="disputed" /> : <span style={{ fontSize: 12, color: C.tm }}>—</span>}</td>
        <td style={{ padding: "14px 16px" }}><Btn v="secondary" sz="sm">Details</Btn></td>
      </tr>)}</tbody></table>
    <div style={{ padding: "16px 24px", borderTop: `1px solid ${C.bd}`, display: "flex", justifyContent: "flex-end", gap: 10 }}><Btn v="danger" sz="sm" icon={XCircle}>Reject Selected</Btn><Btn v="success" sz="sm" icon={Check}>Approve Selected</Btn></div>
  </div>
</div>;

const Audit = () => <div>
  <div className="anim" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}><h1 style={{ fontSize: 26, fontWeight: 800, color: C.n, fontFamily: "'Plus Jakarta Sans'", margin: 0 }}>Audit Trail</h1><Btn icon={FileText}>Generate Report</Btn></div>
  <div className="anim a2" style={{ background: C.s, border: `1px solid ${C.bd}`, borderRadius: 14, boxShadow: sh.s, overflow: "hidden" }}>
    <table style={{ width: "100%", borderCollapse: "collapse" }}><thead><tr style={{ background: C.bg }}>{["Timestamp", "Action", "Actor", "Channel", "Resource", "Result"].map(h => <TH key={h}>{h}</TH>)}</tr></thead>
      <tbody>{AU.map((a, i) => <tr key={i} style={{ borderBottom: `1px solid ${C.bdl}`, background: i % 2 ? C.bg : C.s, transition: "all .15s" }} onMouseOver={e => e.currentTarget.style.background = C.bga} onMouseOut={e => e.currentTarget.style.background = i % 2 ? C.bg : C.s}>
        <td style={{ padding: "14px 16px", fontSize: 12, color: C.tm, fontFamily: "'JetBrains Mono'" }}>{a.t}</td>
        <td style={{ padding: "14px 16px" }}><span style={{ fontSize: 11, fontWeight: 600, color: C.n, background: `${C.n}0A`, padding: "4px 10px", borderRadius: 6, fontFamily: "'JetBrains Mono'", letterSpacing: .3 }}>{a.a}</span></td>
        <TD>{a.ac}</TD><TD>{a.ch}</TD><td style={{ padding: "14px 16px", fontSize: 12, color: C.b, fontFamily: "'JetBrains Mono'", fontWeight: 500 }}>{a.r}</td>
        <td style={{ padding: "14px 16px" }}><Badge text={a.re} v="success" /></td>
      </tr>)}</tbody></table>
  </div>
</div>;

const Config = () => <div>
  <h1 className="anim" style={{ fontSize: 26, fontWeight: 800, color: C.n, fontFamily: "'Plus Jakarta Sans'", margin: "0 0 24px" }}>System Configuration</h1>
  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>{[{ t: "Selling Hours", d: "Configure start/end times and business days", ic: Clock, c: C.b }, { t: "Lead Routing Rules", d: "Algorithm, max workload, priority queue config", ic: Inbox, c: C.a }, { t: "SLA Thresholds", d: "Lead acceptance timers and escalation triggers", ic: AlertTriangle, c: C.r }, { t: "Notification Templates", d: "Email, SMS, and push notification content", ic: Bell, c: C.g }, { t: "Incentive Period", d: "Days after activation before incentive finalization", ic: DollarSign, c: C.n }, { t: "Session & Security", d: "Timeout, MFA enforcement, password policies", ic: Lock, c: C.t2 }].map((s, i) =>
    <div key={i} className={`anim a${Math.min(i + 1, 5)}`} style={{ background: C.s, border: `1px solid ${C.bd}`, borderRadius: 14, boxShadow: sh.s, padding: 24, display: "flex", gap: 18, alignItems: "flex-start", cursor: "pointer", transition: "all .25s cubic-bezier(.16,1,.3,1)" }} onMouseOver={e => { e.currentTarget.style.boxShadow = sh.m; e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.borderColor = C.y }} onMouseOut={e => { e.currentTarget.style.boxShadow = sh.s; e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.borderColor = C.bd }}>
      <div style={{ width: 46, height: 46, borderRadius: 12, background: `${s.c}12`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><s.ic size={22} color={s.c} strokeWidth={1.8} /></div>
      <div style={{ flex: 1 }}><h3 style={{ margin: "0 0 4px", fontSize: 14, fontWeight: 700, color: C.t1, fontFamily: "'Plus Jakarta Sans'" }}>{s.t}</h3><p style={{ margin: 0, fontSize: 12, color: C.t3, lineHeight: 1.5 }}>{s.d}</p></div>
      <ChevronRight size={16} color={C.tm} />
    </div>)}
  </div>
</div>;

const NAV = [{ k: "dashboard", l: "Dashboard", ic: Home }, { k: "teams", l: "Teams", ic: Users }, { k: "approvals", l: "Approvals", ic: CheckCircle, bg: 2 }, { k: "users", l: "Users", ic: Shield }, { k: "territory", l: "Territory", ic: Map }, { k: "incentives", l: "Incentives", ic: Award }, { k: "payouts", l: "Payout Approvals", ic: DollarSign }, { k: "leads", l: "Leads", ic: Inbox }, { k: "audit", l: "Audit Trail", ic: FileText }, { k: "settings", l: "Configuration", ic: Settings }];
const PG = { dashboard: Dash, teams: Teams, approvals: Approvals, users: Teams, territory: Territory, incentives: Incentives, payouts: Payouts, leads: Leads, audit: Audit, settings: Config };

export default function App() {
  const [auth, setAuth] = useState(false);
  const [pg, setPg] = useState("dashboard");
  const [hv, setHv] = useState(null);
  const [key, setKey] = useState(0);
  const nav = useCallback(k => { setPg(k); setKey(p => p + 1); }, []);
  if (!auth) return <Login onLogin={() => setAuth(true)} />;
  const Page = PG[pg] || Dash;
  return <div style={{ display: "flex", height: "100vh", fontFamily: "'DM Sans',sans-serif", background: C.bg }}>
    <div style={{ width: 264, background: C.s, borderRight: `1px solid ${C.bd}`, display: "flex", flexDirection: "column", flexShrink: 0 }}>
      <div style={{ padding: "22px 24px", borderBottom: `1px solid ${C.bdl}` }}><div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ width: 38, height: 38, borderRadius: 10, background: C.y, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 2px 8px rgba(255,203,5,.3)" }}><span style={{ fontSize: 17, fontWeight: 900, color: C.n, fontFamily: "'Plus Jakarta Sans'" }}>M</span></div>
        <div><div style={{ fontSize: 15, fontWeight: 800, color: C.n, fontFamily: "'Plus Jakarta Sans'", letterSpacing: -0.2 }}>FibreNet Sales</div><div style={{ fontSize: 10, color: C.tm, fontWeight: 600, letterSpacing: 1.5, textTransform: "uppercase", fontFamily: "'Plus Jakarta Sans'" }}>Admin Portal</div></div>
      </div></div>
      <nav style={{ flex: 1, padding: "14px 14px", overflow: "auto" }}>
        <div style={{ fontSize: 10, fontWeight: 700, color: C.tm, textTransform: "uppercase", letterSpacing: 1.2, padding: "8px 14px 6px", fontFamily: "'Plus Jakarta Sans'" }}>Menu</div>
        {NAV.map(n => { const act = pg === n.k; return <button key={n.k} onClick={() => nav(n.k)} onMouseEnter={() => setHv(n.k)} onMouseLeave={() => setHv(null)} style={{ width: "100%", display: "flex", alignItems: "center", gap: 10, padding: "10px 14px", borderRadius: 10, border: "none", cursor: "pointer", marginBottom: 2, transition: "all .2s cubic-bezier(.16,1,.3,1)", background: act ? C.yg : hv === n.k ? C.bga : "transparent", color: act ? C.n : hv === n.k ? C.t1 : C.t2, fontFamily: "'DM Sans'", position: "relative", overflow: "hidden" }}>
          {act && <div style={{ position: "absolute", left: 0, top: "50%", transform: "translateY(-50%)", width: 4, height: 24, background: C.y, borderRadius: "0 4px 4px 0" }} />}
          <n.ic size={18} color={act ? C.n : C.t3} strokeWidth={act ? 2.2 : 1.6} />
          <span style={{ fontSize: 13, fontWeight: act ? 700 : 500, flex: 1, textAlign: "left" }}>{n.l}</span>
          {n.bg && <span style={{ minWidth: 20, height: 20, borderRadius: "50%", background: C.r, color: "#fff", fontSize: 10, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Plus Jakarta Sans'" }}>{n.bg}</span>}
        </button>; })}
      </nav>
      <div style={{ padding: "16px 20px", borderTop: `1px solid ${C.bdl}` }}><div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <Av i="JD" sz={36} bg={C.n} ring={C.y} />
        <div style={{ flex: 1 }}><div style={{ fontSize: 13, fontWeight: 700, color: C.t1, fontFamily: "'Plus Jakarta Sans'" }}>Jane Doe</div><div style={{ fontSize: 11, color: C.tm, fontWeight: 500 }}>Sales Manager</div></div>
        <button onClick={() => setAuth(false)} style={{ background: C.bga, border: "none", cursor: "pointer", padding: 7, borderRadius: 8, display: "flex", transition: "all .2s" }} onMouseOver={e => e.currentTarget.style.background = C.rl} onMouseOut={e => e.currentTarget.style.background = C.bga}><LogOut size={15} color={C.t3} /></button>
      </div></div>
    </div>
    <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
      <div style={{ height: 62, background: C.s, borderBottom: `1px solid ${C.bd}`, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 28px", flexShrink: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, flex: 1, maxWidth: 420, background: C.bg, padding: "8px 14px", borderRadius: 10 }}><Search size={16} color={C.tm} /><input placeholder="Search agents, leads, orders..." style={{ border: "none", outline: "none", fontSize: 13, color: C.t2, flex: 1, background: "transparent", fontFamily: "'DM Sans'" }} /></div>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}><div style={{ fontSize: 11, color: C.a, padding: "5px 12px", background: C.al, borderRadius: 8, fontWeight: 700, fontFamily: "'Plus Jakarta Sans'", display: "flex", alignItems: "center", gap: 4 }}><AlertTriangle size={12} /> 3 pending approvals</div>
          <div style={{ position: "relative", cursor: "pointer", padding: 6, borderRadius: 8, background: C.bg, transition: "all .15s" }}><Bell size={18} color={C.t2} /><div style={{ position: "absolute", top: 2, right: 2, width: 8, height: 8, borderRadius: "50%", background: C.r, border: `2px solid ${C.s}`, animation: "pulse 2s infinite" }} /></div>
          <div style={{ width: 1, height: 24, background: C.bd }} />
          <div style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }}><Av i="JD" sz={32} bg={C.n} /><ChevronDown size={14} color={C.tm} /></div>
        </div>
      </div>
      <div style={{ flex: 1, overflow: "auto", padding: 28 }} key={key}><Page /></div>
    </div>
  </div>;
}
