import { NavLink } from "react-router-dom";

const C = {
  blue:   "#1769b0",
  dark:   "#1258a0",
  deeper: "#0a2540",
  pale:   "#e8f2fc",
  faint:  "#7a93a8",
  muted:  "#b0c4d8",
  bd:     "rgba(23,105,176,0.12)",
};

// ── Icons ─────────────────────────────────────────────────────
const ToothIcon = () => (
  <svg fill="white" viewBox="0 0 64 80" style={{ width: 20, height: 20 }}>
    <path d="M32 4C18 4 8 14 8 26c0 6 2 12 4 18l4 28c1 3 3 4 6 4s5-2 6-5l4-16 4 16c1 3 3 5 6 5s5-1 6-4l4-28c2-6 4-12 4-18C56 14 46 4 32 4z"/>
  </svg>
);
const DashIcon = () => (
  <svg style={{ width: 16, height: 16, flexShrink: 0 }} fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24">
    <rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/>
    <rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>
  </svg>
);
const PatientIcon = () => (
  <svg style={{ width: 16, height: 16, flexShrink: 0 }} fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
    <circle cx="9" cy="7" r="4"/>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>
  </svg>
);
const ScheduleIcon = () => (
  <svg style={{ width: 16, height: 16, flexShrink: 0 }} fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24">
    <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/>
    <line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
    <line x1="8" y1="14" x2="8" y2="14"/><line x1="12" y1="14" x2="12" y2="14"/>
  </svg>
);
const MedRecordIcon = () => (
  <svg style={{ width: 16, height: 16, flexShrink: 0 }} fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24">
    <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/>
    <rect x="9" y="3" width="6" height="4" rx="1"/>
    <line x1="9" y1="12" x2="15" y2="12"/><line x1="9" y1="16" x2="13" y2="16"/>
  </svg>
);
const WarnIcon = ({ color }) => (
  <svg style={{ width: 15, height: 15, flexShrink: 0 }} fill="none" stroke={color} strokeWidth="1.7" viewBox="0 0 24 24">
    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
    <line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>
  </svg>
);
const LockIcon = ({ color }) => (
  <svg style={{ width: 15, height: 15, flexShrink: 0 }} fill="none" stroke={color} strokeWidth="1.7" viewBox="0 0 24 24">
    <rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
  </svg>
);
const BanIcon = ({ color }) => (
  <svg style={{ width: 15, height: 15, flexShrink: 0 }} fill="none" stroke={color} strokeWidth="1.7" viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="10"/>
    <line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/>
  </svg>
);
const PlusIcon = () => (
  <svg style={{ width: 14, height: 14 }} fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
    <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
  </svg>
);

// ── Sub-components ────────────────────────────────────────────
function SectionLabel({ children }) {
  return (
    <p style={{
      fontSize: 10, fontWeight: 600, textTransform: "uppercase",
      letterSpacing: "0.12em", padding: "0 12px", marginBottom: 8, color: C.faint,
    }}>
      {children}
    </p>
  );
}

function NavItem({ to, end, icon, label, badge }) {
  return (
    <NavLink
      to={to}
      end={end}
      style={({ isActive }) => ({
        display: "flex", alignItems: "center", gap: 10,
        padding: "9px 12px", borderRadius: 10,
        fontSize: 13.5, fontWeight: 500,
        marginBottom: 2, textDecoration: "none",
        border: "1px solid transparent",
        transition: "all 0.2s",
        background: isActive ? C.blue : "transparent",
        color: isActive ? "#fff" : C.faint,
      })}
      onMouseEnter={e => {
        const isActive = e.currentTarget.style.background === C.blue
          || e.currentTarget.style.background === "rgb(23, 105, 176)";
        if (!isActive) {
          e.currentTarget.style.background = C.pale;
          e.currentTarget.style.color = C.dark;
          e.currentTarget.style.borderColor = "rgba(23,105,176,0.2)";
        }
      }}
      onMouseLeave={e => {
        const isActive = e.currentTarget.style.background === C.blue
          || e.currentTarget.style.background === "rgb(23, 105, 176)";
        if (!isActive) {
          e.currentTarget.style.background = "transparent";
          e.currentTarget.style.color = C.faint;
          e.currentTarget.style.borderColor = "transparent";
        }
      }}
    >
      {({ isActive }) => (
        <>
          <span style={{ color: isActive ? "#fff" : C.faint }}>{icon}</span>
          <span style={{ flex: 1 }}>{label}</span>
          {badge && (
            <span style={{
              fontSize: 10, fontWeight: 600,
              padding: "2px 8px", borderRadius: 999,
              background: isActive ? "rgba(255,255,255,0.2)" : "rgba(23,105,176,0.12)",
              color: isActive ? "#fff" : C.blue,
            }}>
              {badge}
            </span>
          )}
        </>
      )}
    </NavLink>
  );
}

function StatusItem({ to, icon, label, code, dotColor }) {
  return (
    <NavLink
      to={to}
      style={{ display: "flex", alignItems: "center", gap: 10, padding: "9px 12px",
        borderRadius: 10, fontSize: 13, fontWeight: 500, marginBottom: 2,
        textDecoration: "none", color: C.faint, transition: "all 0.2s" }}
      onMouseEnter={e => { e.currentTarget.style.background = C.pale; e.currentTarget.style.color = C.dark; }}
      onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = C.faint; }}
    >
      {icon}
      <span style={{ flex: 1 }}>{label}</span>
      <span style={{ fontSize: 11, marginRight: 6, color: C.muted }}>{code}</span>
      <span style={{ width: 6, height: 6, borderRadius: "50%", background: dotColor, flexShrink: 0 }} />
    </NavLink>
  );
}

// ── Main Sidebar ──────────────────────────────────────────────
export default function Sidebar() {
  return (
    <aside style={{
      width: 256, height: "100vh", flexShrink: 0,
      display: "flex", flexDirection: "column",
      justifyContent: "space-between",
      padding: "24px 16px",
      position: "sticky", top: 0, zIndex: 40,
      background: "#fff",
      borderRight: `1px solid ${C.bd}`,
    }}
      className="hidden lg:flex"
    >
      <div>
        {/* Brand */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "0 8px", marginBottom: 28 }}>
          <div style={{
            width: 38, height: 38, borderRadius: 11, flexShrink: 0,
            background: C.blue, display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: "0 4px 12px rgba(23,105,176,0.3)",
          }}>
            <ToothIcon />
          </div>
          <div>
            <p style={{
              fontFamily: "'Fraunces', serif", fontSize: 20,
              lineHeight: 1, letterSpacing: "-0.01em",
              margin: 0, color: C.deeper, fontWeight: 300,
            }}>
              Smile<em style={{ fontStyle: "italic", color: C.blue }}>Dental</em>
            </p>
            <p style={{ fontSize: 10, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.1em", marginTop: 3, color: C.faint }}>
              Admin Portal
            </p>
          </div>
        </div>

        {/* Main Menu */}
        <div style={{ marginBottom: 24 }}>
          <SectionLabel>Menu Utama</SectionLabel>
          <NavItem to="/" end icon={<DashIcon />} label="Dashboard" badge="Baru" />
          <NavItem to="/patients" icon={<PatientIcon />} label="Pasien" badge="48" />
          <NavItem to="/schedule" icon={<ScheduleIcon />} label="Jadwal" badge="5" />
          <NavItem to="/medical-records" icon={<MedRecordIcon />} label="Rekam Medis" />
        </div>

        {/* Divider */}
        <div style={{ height: 1, background: C.bd, margin: "0 4px 24px" }} />

        {/* System Status */}
        <div>
          <SectionLabel>Status Sistem</SectionLabel>
          <StatusItem to="/400" icon={<WarnIcon color="#e8a838" />} label="Bad Request"    code="400" dotColor="#e8a838" />
          <StatusItem to="/401" icon={<LockIcon color="#6b8fd4" />} label="Unauthorized"   code="401" dotColor="#6b8fd4" />
          <StatusItem to="/403" icon={<BanIcon  color="#d95f5f" />} label="Forbidden"      code="403" dotColor="#d95f5f" />
        </div>
      </div>

      {/* Bottom */}
      <div>
        {/* CTA Card */}
        <div style={{
          borderRadius: 14, padding: 18, marginBottom: 16,
          position: "relative", overflow: "hidden",
          background: C.deeper,
        }}>
          {/* Decorative blob */}
          <div style={{
            position: "absolute", top: -20, right: -20,
            width: 80, height: 80, borderRadius: "50%",
            background: C.blue, opacity: 0.35,
          }} />
          {/* Tooth watermark */}
          <svg
            viewBox="0 0 64 80" fill="white"
            style={{ position: "absolute", bottom: -10, right: 10, width: 55, opacity: 0.05 }}
          >
            <path d="M32 4C18 4 8 14 8 26c0 6 2 12 4 18l4 28c1 3 3 4 6 4s5-2 6-5l4-16 4 16c1 3 3 5 6 5s5-1 6-4l4-28c2-6 4-12 4-18C56 14 46 4 32 4z"/>
          </svg>

          <p style={{ fontSize: 12.5, lineHeight: 1.6, marginBottom: 14, position: "relative", zIndex: 1, color: "#a8c8e8" }}>
            Tambahkan jadwal konsultasi pasien baru hari ini.
          </p>
          <button
            style={{
              width: "100%", display: "flex", alignItems: "center",
              justifyContent: "center", gap: 6,
              borderRadius: 9, padding: "9px 0",
              fontSize: 12.5, fontWeight: 600, color: "#fff",
              background: C.blue, border: "none", cursor: "pointer",
              transition: "all 0.2s", position: "relative", zIndex: 1,
              fontFamily: "'Geist', sans-serif",
            }}
            onMouseEnter={e => e.currentTarget.style.background = C.dark}
            onMouseLeave={e => e.currentTarget.style.background = C.blue}
          >
            <PlusIcon />
            Tambah Jadwal
          </button>
        </div>

        {/* Footer */}
        <div style={{ padding: "0 4px" }}>
          <p style={{ fontSize: 11.5, fontWeight: 500, color: C.faint }}>SmileDental Admin</p>
          <p style={{ fontSize: 10, marginTop: 3, color: C.muted }}>© 2025 All Rights Reserved</p>
        </div>
      </div>
    </aside>
  );
}