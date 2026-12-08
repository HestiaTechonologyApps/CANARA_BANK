

## FILE: src\ADMIN-PORTAL\Pages\Approval\MonthlyContributionView.tsx
```tsx
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import ContributionMasterService from "../../Services/Contributions/ContributionMaster.services";
import UserService from "../../Services/Settings/User.services";
import type { ContributionMaster, ApproveResponse } from "../../Types/Contributions/ContributionMaster.types";

const fmt = (n: number | string) => {
  const num = typeof n === "string" ? parseFloat(n) : n;
  return `₹\u202F${(num || 0).toLocaleString("en-IN", { minimumFractionDigits: 0 })}`;
};
const fmtDate = (v: string | null | undefined) =>
  v && v !== ""
    ? new Date(v).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })
    : "—";
const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const toMonthName = (month: string): string => {
  if (!month) return "—";
  const num = parseInt(month, 10);
  if (!isNaN(num) && num >= 1 && num <= 12) return MONTH_NAMES[num - 1];
  const abbr = month.trim().toUpperCase().slice(0, 3);
  return MONTH_NAMES.find((m) => m.toUpperCase().startsWith(abbr)) || month;
};
const toFullYear = (year: string): string => {
  if (!year) return "—";
  const num = parseInt(year, 10);
  return !isNaN(num) && num < 100 ? String(2000 + num) : year;
};

const STYLE_TAG = `
  @import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap');
  @keyframes fadeUp { from{opacity:0;transform:translateY(14px)} to{opacity:1;transform:translateY(0)} }
  @keyframes fadeIn { from{opacity:0} to{opacity:1} }
  @keyframes slideUp { from{opacity:0;transform:translateY(40px)} to{opacity:1;transform:translateY(0)} }
  @keyframes spin { to{transform:rotate(360deg)} }
  @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:.5} }
  .apv-back:hover { background:rgba(27,55,99,.08)!important; }
  .apv-approve-btn:hover:not(:disabled) { background:#0f5a8e!important;transform:translateY(-2px)!important;box-shadow:0 6px 20px rgba(27,55,99,.35)!important; }
  .apv-confirm-yes:hover { background:#0f5a8e!important;transform:translateY(-1px)!important; }
  .apv-confirm-no:hover  { background:#334155!important;transform:translateY(-1px)!important; }
  .apv-stat:hover { border-color:#1B3763!important;transform:translateY(-1px)!important; }
  .apv-field-row:hover { background:#f8fafc!important; }
`;

const StatBrick: React.FC<{
  label: string;
  value: string | number;
  accent?: string;
  icon: string;
  delay?: number;
}> = ({ label, value, accent = "#1B3763", icon, delay = 0 }) => (
  <div
    className="apv-stat"
    style={{
      background: "#fff",
      border: "1.5px solid #e8edf5",
      borderRadius: 14,
      padding: "16px 18px",
      display: "flex",
      alignItems: "center",
      gap: 14,
      flex: "1 1 0",
      minWidth: 0,
      transition: "all 0.2s ease",
      animation: `fadeUp 0.4s ease ${delay}s both`,
    }}
  >
    <div style={{ width: 42, height: 42, borderRadius: 12, background: `${accent}14`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>
      {icon}
    </div>
    <div style={{ minWidth: 0 }}>
      <p style={{ margin: 0, fontSize: 10, fontWeight: 700, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.08em" }}>{label}</p>
      <p style={{ margin: "3px 0 0", fontSize: 16, fontWeight: 800, color: accent, letterSpacing: "-0.3px", fontFamily: "'JetBrains Mono',monospace" }}>{value}</p>
    </div>
  </div>
);

const InfoField: React.FC<{ label: string; value: React.ReactNode; mono?: boolean }> = ({ label, value, mono }) => (
  <div>
    <p style={{ margin: 0, fontSize: 10, fontWeight: 700, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.08em" }}>{label}</p>
    <p style={{ margin: "4px 0 0", fontSize: 14, fontWeight: 600, color: "#1e293b", fontFamily: mono ? "'JetBrains Mono',monospace" : "inherit" }}>
      {value}
    </p>
  </div>
);

const SectionCard: React.FC<{
  title: string;
  icon: string;
  accent?: string;
  children: React.ReactNode;
  delay?: number;
}> = ({ title, icon, accent = "#1B3763", children, delay = 0 }) => (
  <div
    style={{
      background: "#fff",
      border: "1.5px solid #e8edf5",
      borderRadius: 16,
      overflow: "hidden",
      animation: `fadeUp 0.4s ease ${delay}s both`,
    }}
  >
    <div style={{ padding: "14px 20px", background: "#f8fafc", borderBottom: "1.5px solid #f1f5f9", display: "flex", alignItems: "center", gap: 10 }}>
      <div style={{ width: 30, height: 30, borderRadius: 8, background: `${accent}14`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15 }}>
        {icon}
      </div>
      <span style={{ fontSize: 13, fontWeight: 800, color: "#0f172a", letterSpacing: "-0.1px" }}>{title}</span>
    </div>
    <div style={{ padding: "16px 20px", display: "flex", flexDirection: "column", gap: 14 }}>
      {children}
    </div>
  </div>
);

const ConfirmModal: React.FC<{
  data: ContributionMaster;
  onClose: () => void;
  onConfirm: () => void;
  approving: boolean;
}> = ({ data, onClose, onConfirm, approving }) => (
  <div
    style={{ position: "fixed", inset: 0, zIndex: 1200, background: "rgba(15,23,42,0.55)", display: "flex", alignItems: "center", justifyContent: "center", animation: "fadeIn 0.2s ease", backdropFilter: "blur(4px)", padding: "16px" }}
    onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
  >
    <div
      style={{ background: "#fff", borderRadius: 20, width: "100%", maxWidth: 420, animation: "slideUp 0.25s ease", boxShadow: "0 25px 60px rgba(0,0,0,0.22)", fontFamily: "'Sora',sans-serif", overflow: "hidden" }}
      onClick={(e) => e.stopPropagation()}
    >
      <div style={{ background: "linear-gradient(135deg,#1B3763 0%,#0f5a8e 100%)", padding: "22px 26px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 42, height: 42, borderRadius: 12, background: "rgba(255,255,255,0.18)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>✅</div>
          <div>
            <h2 style={{ margin: 0, fontSize: 16, fontWeight: 800, color: "#fff" }}>Confirm Approval</h2>
            <p style={{ margin: 0, fontSize: 11, color: "rgba(255,255,255,0.6)" }}>This action cannot be undone</p>
          </div>
        </div>
        <button onClick={onClose} style={{ width: 32, height: 32, borderRadius: 8, background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.25)", color: "#fff", fontSize: 16, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700 }}>✕</button>
      </div>
      <div style={{ padding: "22px 26px" }}>
        <p style={{ margin: "0 0 16px", fontSize: 14, color: "#475569", lineHeight: 1.65 }}>
          You are about to approve contribution{" "}
          <strong style={{ color: "#0f172a" }}>#{data.contributionMasterId}</strong> for{" "}
          <strong style={{ color: "#0f172a" }}>{toMonthName(data.month)} {toFullYear(data.year)}</strong>.
          This will post all entries to accounts.
        </p>
        <div style={{ background: "#eff6ff", border: "1px solid #bfdbfe", borderRadius: 10, padding: "12px 14px" }}>
          <p style={{ margin: "0 0 4px", fontSize: 10, fontWeight: 700, color: "#1d4ed8", textTransform: "uppercase", letterSpacing: "0.06em" }}>ℹ️ What happens next</p>
          <p style={{ margin: 0, fontSize: 12, color: "#1d4ed8", lineHeight: 1.5 }}>
            All {data.totalentry} entries totalling{" "}
            <strong>{fmt(Number(data.totalamount))}</strong> will be posted and marked as approved.
          </p>
        </div>
      </div>
      <div style={{ padding: "12px 26px 22px", display: "flex", gap: 10, borderTop: "1.5px solid #f1f5f9" }}>
        <button
          className="apv-confirm-no"
          onClick={onClose}
          disabled={approving}
          style={{ flex: 1, padding: "11px 0", borderRadius: 10, border: "1.5px solid #e2e8f0", background: "#f8fafc", color: "#475569", fontSize: 13, fontWeight: 700, cursor: "pointer", transition: "all 0.15s", fontFamily: "'Sora',sans-serif" }}
        >
          Cancel
        </button>
        <button
          className="apv-confirm-yes"
          onClick={onConfirm}
          disabled={approving}
          style={{ flex: 1, padding: "11px 0", borderRadius: 10, border: "none", background: "#1B3763", color: "#fff", fontSize: 13, fontWeight: 700, cursor: approving ? "not-allowed" : "pointer", transition: "all 0.15s", fontFamily: "'Sora',sans-serif", opacity: approving ? 0.7 : 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}
        >
          {approving && <div style={{ width: 13, height: 13, border: "2px solid rgba(255,255,255,0.4)", borderTop: "2px solid #fff", borderRadius: "50%", animation: "spin 0.7s linear infinite" }} />}
          {approving ? "Approving…" : "✅ Yes, Approve"}
        </button>
      </div>
    </div>
  </div>
);

const ContributionMasterApprovalView: React.FC = () => {
  const { masterId } = useParams<{ masterId: string }>();
  const navigate = useNavigate();

  const [data, setData] = useState<ContributionMaster | null>(null);
  const [loading, setLoading] = useState(true);
  const [approving, setApproving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ApproveResponse | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [approvedByName, setApprovedByName] = useState<string>("—");

  const id = masterId ? parseInt(masterId, 10) : null;

  useEffect(() => {
    if (!id) { setError("Invalid master ID."); setLoading(false); return; }
    ContributionMasterService.getById(id)
      .then(setData)
      .catch(() => setError("Failed to load contribution details."))
      .finally(() => setLoading(false));
  }, [id]);

  useEffect(() => {
    if (!data?.approvedBy) { setApprovedByName("—"); return; }

    const parsed = parseInt(data.approvedBy, 10);

    if (isNaN(parsed)) {
      setApprovedByName(data.approvedBy);
      return;
    }

    UserService.getUserById(parsed)
      .then((res) => {
        const user = res?.value;
        setApprovedByName(user?.userName || `User #${parsed}`);
      })
      .catch(() => setApprovedByName(`User #${parsed}`));
  }, [data?.approvedBy]);

  const handleApprove = async () => {
    if (!id) return;
    setShowModal(false);
    setApproving(true);
    setError(null);
    try {
      const res = await ContributionMasterService.approve({
        masterId: id,
        approve: true,
        currentUserId: undefined,
      });
      setResult(res);
      const updated = await ContributionMasterService.getById(id);
      setData(updated);
    } catch {
      setError("Approval failed. Please try again.");
    } finally {
      setApproving(false);
    }
  };

  if (loading) return (
    <div style={{ minHeight: "100vh", background: "#f1f5f9", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Sora',sans-serif" }}>
      <div style={{ textAlign: "center" }}>
        <div style={{ width: 40, height: 40, border: "3px solid #e2e8f0", borderTop: "3px solid #1B3763", borderRadius: "50%", animation: "spin 0.8s linear infinite", margin: "0 auto 14px" }} />
        <p style={{ color: "#94a3b8", fontSize: 14, fontWeight: 500 }}>Loading contribution…</p>
        <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
      </div>
    </div>
  );

  if (error && !data) return (
    <div style={{ minHeight: "100vh", background: "#f1f5f9", display: "flex", alignItems: "center", justifyContent: "center", padding: 24, fontFamily: "'Sora',sans-serif" }}>
      <div style={{ background: "#fee2e2", border: "1.5px solid #fca5a5", borderRadius: 14, padding: "20px 24px", color: "#991b1b", fontSize: 14, fontWeight: 600, maxWidth: 400, textAlign: "center" }}>
        ❌ {error}
      </div>
    </div>
  );

  if (!data) return null;

  const approved = data.isApproved;
  const totalAmount = parseFloat(data.totalamount) || 0;
  const totalEntry = parseInt(data.totalentry, 10) || 0;
  const newMembers = parseInt(data.newMemberCount, 10) || 0;
  const fileSizeKB = data.fileSize ? (data.fileSize / 1024).toFixed(1) : "0";

  return (
    <>
      <style>{STYLE_TAG}</style>
      <div style={{ fontFamily: "'Sora','Segoe UI',sans-serif", background: "#f1f5f9", minHeight: "100vh", padding: "24px 20px", boxSizing: "border-box" }}>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24, flexWrap: "wrap", gap: 12, animation: "fadeUp 0.35s ease both" }}>
          <button
            className="apv-back"
            onClick={() => navigate(-1)}
            style={{ display: "flex", alignItems: "center", gap: 8, background: "#fff", border: "1.5px solid #e2e8f0", borderRadius: 10, padding: "8px 16px", cursor: "pointer", color: "#475569", fontSize: 13, fontWeight: 600, transition: "all 0.15s", fontFamily: "'Sora',sans-serif" }}
          >
            <span style={{ fontSize: 16 }}>←</span> Back to List
          </button>
          <div style={{ display: "flex", alignItems: "center", gap: 8, color: "#94a3b8", fontSize: 13 }}>
            <span>Contributions</span>
            <span style={{ color: "#cbd5e1" }}>/</span>
            <span>Approval</span>
            <span style={{ color: "#cbd5e1" }}>/</span>
            <span style={{ color: "#1B3763", fontWeight: 700 }}>#{data.contributionMasterId}</span>
          </div>
        </div>

        <div style={{ background: "linear-gradient(135deg,#1B3763 0%,#0f5a8e 60%,#0d7377 100%)", borderRadius: 18, padding: "28px 32px", marginBottom: 20, display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: 20, animation: "fadeUp 0.4s ease 0.05s both" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: approved ? "#22c55e" : "#f59e0b", boxShadow: `0 0 8px ${approved ? "#22c55e" : "#f59e0b"}` }} />
              <span style={{ fontSize: 11, fontWeight: 700, color: "rgba(255,255,255,0.65)", letterSpacing: "0.12em", textTransform: "uppercase" }}>
                {approved ? "Approved" : "Pending Approval"}
              </span>
            </div>
            <h1 style={{ margin: 0, fontSize: 26, fontWeight: 800, color: "#fff", letterSpacing: "-0.5px" }}>
              Contribution Approval
            </h1>
            <p style={{ margin: "5px 0 0", fontSize: 13, color: "rgba(255,255,255,0.6)" }}>
              ID #{data.contributionMasterId} · {toMonthName(data.month)} {toFullYear(data.year)} · Circle {data.circle}
            </p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 14 }}>

            <div style={{ background: "rgba(255,255,255,0.1)", borderRadius: 14, padding: "14px 22px", border: "1px solid rgba(255,255,255,0.15)", backdropFilter: "blur(8px)", textAlign: "right" }}>
              <p style={{ margin: 0, fontSize: 11, fontWeight: 600, color: "rgba(255,255,255,0.6)", textTransform: "uppercase", letterSpacing: "0.08em" }}>Total Amount</p>
              <p style={{ margin: "4px 0 0", fontSize: 28, fontWeight: 800, color: "#fff", fontFamily: "'JetBrains Mono',monospace", letterSpacing: "-0.5px" }}>{fmt(totalAmount)}</p>
            </div>

            {/* Approve / Already approved */}
            {approved ? (
              <div style={{ display: "flex", alignItems: "center", gap: 8, background: "rgba(34,197,94,0.2)", border: "1.5px solid rgba(34,197,94,0.4)", borderRadius: 10, padding: "10px 20px" }}>
                <span style={{ fontSize: 18 }}>✅</span>
                <span style={{ color: "#bbf7d0", fontWeight: 700, fontSize: 14 }}>Already Approved</span>
              </div>
            ) : (
              <button
                className="apv-approve-btn"
                onClick={() => setShowModal(true)}
                disabled={approving}
                style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 28px", borderRadius: 10, border: "none", background: "rgba(255,255,255,0.95)", color: "#1B3763", fontSize: 14, fontWeight: 800, cursor: approving ? "not-allowed" : "pointer", transition: "all 0.2s", fontFamily: "'Sora',sans-serif", boxShadow: "0 4px 16px rgba(0,0,0,0.2)", minWidth: 160, justifyContent: "center" }}
              >
                {approving ? (
                  <><div style={{ width: 14, height: 14, border: "2px solid rgba(27,55,99,0.3)", borderTop: "2px solid #1B3763", borderRadius: "50%", animation: "spin 0.7s linear infinite" }} /> Approving…</>
                ) : (
                  <><span style={{ fontSize: 16 }}>✅</span> Approve</>
                )}
              </button>
            )}
          </div>
        </div>

        {result && (
          <div style={{ background: "#f0fdf4", border: "1.5px solid #86efac", borderRadius: 12, padding: "14px 20px", marginBottom: 16, display: "flex", alignItems: "center", gap: 12, animation: "fadeUp 0.3s ease both" }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: "#dcfce7", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>✅</div>
            <div>
              <p style={{ margin: 0, fontWeight: 700, color: "#166534", fontSize: 14 }}>{result.message}</p>
              <p style={{ margin: "2px 0 0", color: "#15803d", fontSize: 12 }}>{result.approvedCount} record(s) approved and posted to accounts.</p>
            </div>
          </div>
        )}
        {error && (
          <div style={{ background: "#fee2e2", border: "1.5px solid #fca5a5", borderRadius: 12, padding: "12px 18px", marginBottom: 16, display: "flex", alignItems: "center", gap: 10, color: "#991b1b", fontSize: 13, fontWeight: 600 }}>
            ❌ {error}
          </div>
        )}

        <div style={{ display: "flex", gap: 12, marginBottom: 18, flexWrap: "wrap" }}>
          <StatBrick label="Total Amount" value={fmt(totalAmount)} icon="₹" accent="#1B3763" delay={0.1} />
          <StatBrick label="Total Entries" value={totalEntry} icon="📋" accent="#0f5a8e" delay={0.15} />
          <StatBrick label="New Members" value={newMembers} icon="👥" accent="#0d7377" delay={0.2} />
          <StatBrick label="File Size" value={`${fileSizeKB} KB`} icon="💾" accent="#6366f1" delay={0.25} />
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16, marginBottom: 16 }}>

          {/* File information */}
          <SectionCard title="File information" icon="📄" accent="#1B3763" delay={0.15}>
            <InfoField label="File name" value={
              <span style={{ fontSize: 13, wordBreak: "break-all" }}>{data.fileName}</span>
            } />
            <InfoField label="File type" value={data.fileType} />
            <InfoField label="Extension" value={data.fileExtension.toUpperCase()} mono />
            <InfoField label="File size" value={`${fileSizeKB} KB`} mono />
          </SectionCard>

          {/* Period & circle */}
          <SectionCard title="Period & circle" icon="📅" accent="#0f5a8e" delay={0.2}>
            <InfoField label="Month" value={toMonthName(data.month)} />
            <InfoField label="Year" value={toFullYear(data.year)} mono />
            <InfoField label="Circle" value={data.circle} mono />
            <InfoField label="Status" value={
              <span style={{
                background: data.contributionStatus === "Processed" ? "#dcfdf7" : "#fef3c7",
                color: data.contributionStatus === "Processed" ? "#0d7377" : "#92400e",
                padding: "3px 10px", borderRadius: 99, fontSize: 12, fontWeight: 700,
              }}>
                {data.contributionStatus}
              </span>
            } />
          </SectionCard>

          {/* Approval details */}
          <SectionCard title="Approval details" icon="🔏" accent={approved ? "#15803d" : "#b45309"} delay={0.25}>
            <InfoField label="Approval status" value={
              <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{ width: 8, height: 8, borderRadius: "50%", background: approved ? "#22c55e" : "#f59e0b", display: "inline-block" }} />
                <span style={{ color: approved ? "#15803d" : "#b45309", fontWeight: 700 }}>
                  {approved ? "Approved" : "Pending Approval"}
                </span>
              </span>
            } />
            <InfoField label="Approved by" value={approvedByName} />
            <InfoField label="Approved date" value={fmtDate(data.approvedDate)} mono={!!data.approvedDate} />
            <InfoField label="Is approved" value={
              <span style={{
                background: approved ? "#dcfce7" : "#fee2e2",
                color: approved ? "#15803d" : "#dc2626",
                padding: "3px 10px", borderRadius: 99, fontSize: 12, fontWeight: 700,
              }}>
                {approved ? "✓ Yes" : "✗ No"}
              </span>
            } />
          </SectionCard>
        </div>

        <div style={{ background: "#fff", border: "1.5px solid #e8edf5", borderRadius: 16, overflow: "hidden", animation: "fadeUp 0.4s ease 0.3s both", marginBottom: 16 }}>
          <div style={{ padding: "12px 20px", background: "#f8fafc", borderBottom: "1.5px solid #f1f5f9", display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 30, height: 30, borderRadius: 8, background: "#e8edf5", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15 }}>📂</div>
            <span style={{ fontSize: 13, fontWeight: 800, color: "#0f172a" }}>File location</span>
          </div>
          <div style={{ padding: "16px 20px" }}>
            <p style={{ margin: 0, fontSize: 12, color: "#475569", fontFamily: "'JetBrains Mono',monospace", background: "#f8fafc", border: "1.5px solid #e8edf5", borderRadius: 8, padding: "10px 14px", wordBreak: "break-all", lineHeight: 1.7 }}>
              {data.fileLocation || "—"}
            </p>
          </div>
        </div>

        <div style={{ background: "#fff", border: "1.5px solid #e8edf5", borderRadius: 16, overflow: "hidden", animation: "fadeUp 0.4s ease 0.35s both" }}>
          <div style={{ padding: "12px 20px", background: "#f8fafc", borderBottom: "1.5px solid #f1f5f9", display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 30, height: 30, borderRadius: 8, background: "#e8edf5", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15 }}>📊</div>
            <span style={{ fontSize: 13, fontWeight: 800, color: "#0f172a" }}>Contribution summary</span>
          </div>
          <div style={{ padding: "16px 20px", display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(160px,1fr))", gap: "16px 28px" }}>
            <InfoField label="Total Amount" value={<span style={{ color: "#0d7377", fontFamily: "'JetBrains Mono',monospace" }}>{fmt(totalAmount)}</span>} />
            <InfoField label="Total Entries" value={String(totalEntry)} mono />
            <InfoField label="New Members" value={String(newMembers)} mono />
            <InfoField label="File Type" value={data.fileType} />
            <InfoField label="Month" value={toMonthName(data.month)} />
            <InfoField label="Year" value={toFullYear(data.year)} mono />
            <InfoField label="Circle" value={data.circle} mono />
            <InfoField label="Status" value={
              <span style={{ background: data.contributionStatus === "Processed" ? "#dcfdf7" : "#fef3c7", color: data.contributionStatus === "Processed" ? "#0d7377" : "#92400e", padding: "3px 10px", borderRadius: 99, fontSize: 12, fontWeight: 700 }}>
                {data.contributionStatus}
              </span>
            } />
          </div>
        </div>

      </div>

      {showModal && (
        <ConfirmModal
          data={data}
          onClose={() => setShowModal(false)}
          onConfirm={handleApprove}
          approving={approving}
        />
      )}
    </>
  );
};

export default ContributionMasterApprovalView;
```

## FILE: src\ADMIN-PORTAL\Services\Contributions\ContributionMaster.services.ts
```tsx
import { API_ENDPOINTS } from "../../../CONSTANTS/API_ENDPOINTS";
import HttpService from "../../../Services/Http.services";
import type { CustomResponse } from "../../../Types/ApiTypes";
import type { ApproveParams, ApproveResponse, ContributionMaster, ParkedItemsParams, ParkedItemsResponse } from "../../Types/Contributions/ContributionMaster.types";

export default class ContributionMasterService {
  static async getAll(): Promise<ContributionMaster[]> {
    const response = await HttpService.callApi<CustomResponse<ContributionMaster[]>>(
      API_ENDPOINTS.CONTRIBUTION_MASTER.GET_ALL,
      "GET"
    );

    const result = response?.value ?? response;
    return Array.isArray(result) ? result : [];
  }

  static async getById(masterId: number): Promise<ContributionMaster> {
    const response = await HttpService.callApi<CustomResponse<ContributionMaster>>(
      API_ENDPOINTS.CONTRIBUTION_MASTER.GET_MASTER_ID(masterId),
      "GET"
    );

    return response?.value ?? response;
  }

  static async delete(masterId: number): Promise<void> {
    await HttpService.callApi<CustomResponse<void>>(
      API_ENDPOINTS.CONTRIBUTION_MASTER.DELETE(masterId),
      "DELETE"
    );
  }

  static async forward(masterId: number): Promise<ContributionMaster> {
    const response = await HttpService.callApi<CustomResponse<ContributionMaster>>(
      API_ENDPOINTS.CONTRIBUTION_MASTER.FORWARD(masterId),
      "POST"
    );

    if (response && response.isSucess === false) {
      throw new Error(response.customMessage || response.error || "Failed to forward contribution.");
    }

    return response?.value ?? response;
  }

  static async getParked({
    masterId,
    pageNumber = 1,
    pageSize = 10,
  }: ParkedItemsParams): Promise<ParkedItemsResponse> {
    const url = `${API_ENDPOINTS.CONTRIBUTION_MASTER.GET_PARKED(masterId)}?pageNumber=${pageNumber}&pageSize=${pageSize}`;

    const response = await HttpService.callApi<CustomResponse<ParkedItemsResponse>>(
      url,
      "GET"
    );

    return response?.value ?? response;
  }

  static async approve({
    masterId,
    approve = true,
    currentUserId,
  }: ApproveParams): Promise<ApproveResponse> {
    const params = new URLSearchParams();
    params.append("approve", String(approve));
    if (currentUserId !== undefined) {
      params.append("currentUserId", String(currentUserId));
    }

    const url = `${API_ENDPOINTS.CONTRIBUTION_MASTER.APPROVE(masterId)}?${params.toString()}`;

    const response = await HttpService.callApi<CustomResponse<ApproveResponse>>(
      url,
      "POST"
    );

    return response?.value ?? response;
  }
}
```

## FILE: src\ADMIN-PORTAL\Types\Contributions\ContributionMaster.types.ts
```tsx
export interface ContributionMaster {
  contributionMasterId: number;
  fileName:             string;
  fileLocation:         string;
  fileType:             string;
  fileExtension:        string;
  fileSize:             number;
  month:                string;
  monthName:            string;
  year:                 string;
  circle:               string;
  totalamount:          string;
  totalentry:           string;
  newMemberCount:       string;
  contributionStatus:   string;
  isApproved:           boolean;
  approvedBy:           string;
  approvedDate:         string;
  contributionDetails:  null;
  yearOf:               number;
}

export interface ParkedDetailItem {
  contributionDetailId: number;
  contributionMasterId: number;
  fullString:           string;
  circle:               number;
  month:                string;
  year:                 string;
  dpCode:               string;
  staffNo:              string;
  name:                 string;
  designation:          string;
  amount:               number;
  total:                string;
  parkReason:           string;
}
 
export interface ParkedItemsResponse {
  masterId:    number;
  totalCount:  number;
  totalPages:  number;
  pageNumber:  number;
  pageSize:    number;
  items:       ParkedDetailItem[];
}
 
export interface ParkedItemsParams {
  masterId:    number;
  pageNumber?: number;
  pageSize?:   number;
}

export interface ApproveParams {
  masterId:      number;   
  approve?:      boolean;  
  currentUserId?: number;  
}

export interface ApproveResponse {
  message:       string;
  approvedCount: number;
}
```

## FILE: src\CONSTANTS\API_ENDPOINTS.ts
```tsx
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://api.cbeugjfws.co.in/api';

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: `${API_BASE_URL}/Auth/login`,
    LOGOUT: `${API_BASE_URL}/Auth/logout`,
    CHANGE_PASSWORD: `${API_BASE_URL}/Auth/change-password`,
    FORGOT_PASSWORD: `${API_BASE_URL}/Auth/forgot-password`,
    REGISTER:`${API_BASE_URL}/Auth/register`
  },
USER_REGISTRATION: {
    GET_PENDING: `${API_BASE_URL}/UserRegistration/pending`,
    GET_ALL: `${API_BASE_URL}/UserRegistration/all`,
    GET_BY_ID: (id: number) => `${API_BASE_URL}/UserRegistration/${id}`,
    APPROVE: (id: number, approve: boolean, currentUserId: number, rejectReason?: string) =>
      `${API_BASE_URL}/UserRegistration/${id}/approve?approve=${approve}&currentUserId=${currentUserId}${
        rejectReason ? `&rejectReason=${encodeURIComponent(rejectReason)}` : ""
      }`,
  },
  AUDIT_LOG: {
    GET_BY_TABLE_AND_ID: (tableName: string, recordId: number) =>
      `${API_BASE_URL}/AuditLog/${tableName}/${recordId}`
  },
LOOKUP: {
  PAGED: `${API_BASE_URL}/Lookup/paged`
},
  //DASHBOARD
  DASHBOARD:{
   GET_ALL:`${API_BASE_URL}/Dashboard`,
   GET_OVERVIEW:`${API_BASE_URL}/Dashboard/overview`,
   GET_MONTHLY_CONTRIBUTION:`${API_BASE_URL}/Dashboard/monthly-contributions-vs-claims`,
   GET_CLAIM:`${API_BASE_URL}/Dashboard/claim-type-distribution`,
   GET_STATE:`${API_BASE_URL}/Dashboard/state-wise-membership`,
   GET_TOP_PERFORMING:`${API_BASE_URL}/Dashboard/top-performing-states`,
   GET_RECENT_ACTIVITIES:`${API_BASE_URL}/Dashboard/recent-activities`,
   GET_FINANCIAL:`${API_BASE_URL}/Dashboard/monthly-financial-comparison`,
   GET_CONTRIBUTION:`${API_BASE_URL}/Dashboard/contribution-trends`,
  },
  //SETTINGS
  STATE: {
    GET_ALL: `${API_BASE_URL}/State`,
    GET_BY_ID: (id: number) => `${API_BASE_URL}/State/${id}`,
    CREATE: `${API_BASE_URL}/State`,
    UPDATE: (id: number) => `${API_BASE_URL}/State/${id}`,
    DELETE: (id: number) => `${API_BASE_URL}/State/${id}`,
  },
  CIRCLE: {
    GET_ALL: `${API_BASE_URL}/Circle`,
    GET_BY_ID: (id: number) => `${API_BASE_URL}/Circle/${id}`,
    CREATE: `${API_BASE_URL}/Circle`,
    UPDATE: (id: number) => `${API_BASE_URL}/Circle/${id}`,
    DELETE: (id: number) => `${API_BASE_URL}/Circle/${id}`,
  },
  BRANCH: {
    GET_ALL: `${API_BASE_URL}/Branch`,
    GET_PAGED: `${API_BASE_URL}/Branch/paged`,
    GET_BY_ID: (id: number) => `${API_BASE_URL}/Branch/${id}`,
    CREATE: `${API_BASE_URL}/Branch`,
    UPDATE: (id: number) => `${API_BASE_URL}/Branch/${id}`,
    DELETE: (id: number) => `${API_BASE_URL}/Branch/${id}`,
    GET_BY_STATE_ID: (stateId: number) => `${API_BASE_URL}/Branch/circles-by-state/${stateId}`,
  },
  CATEGORY: {
    GET_ALL: `${API_BASE_URL}/Category`,
    GET_BY_ID: (id: number) => `${API_BASE_URL}/Category/${id}`,
    CREATE: `${API_BASE_URL}/Category`,
    UPDATE: (id: number) => `${API_BASE_URL}/Category/${id}`,
    DELETE: (id: number) => `${API_BASE_URL}/Category/${id}`,
  },
  COMPANY: {
    GET_ALL: `${API_BASE_URL}/Company/GetAll/admin-getall-company`,
    GET: `${API_BASE_URL}/Company/GetCompanyLookUp/admin-lookUp-company`,
    GET_BY_ID: (id: number) => `${API_BASE_URL}/Company/GetById/${id}`,
    CREATE: `${API_BASE_URL}/Company/Create`,
    UPDATE: (id: number) => `${API_BASE_URL}/Company/Update/${id}`,
    DELETE: (id: number) => `${API_BASE_URL}/Company/Delete/${id}`,
    UPLOAD_FILE:`${API_BASE_URL}/Company/UploadCompanyLogo/upload-company-logo`,
  },
  DESIGNATION: {
    GET_ALL: `${API_BASE_URL}/Designation`,
    GET_BY_ID: (id: number) => `${API_BASE_URL}/Designation/${id}`,
    CREATE: `${API_BASE_URL}/Designation`,
    UPDATE: (id: number) => `${API_BASE_URL}/Designation/${id}`,
    DELETE: (id: number) => `${API_BASE_URL}/Designation/${id}`,
    GET_PAGINATED: `${API_BASE_URL}/Designation/pagination`,
  },
  MONTH: {
    GET_ALL: `${API_BASE_URL}/Month`,
    GET_BY_ID: (id: number) => `${API_BASE_URL}/Month/${id}`,
    CREATE: `${API_BASE_URL}/Month`,
    UPDATE: (id: number) => `${API_BASE_URL}/Month/${id}`,
    DELETE: (id: number) => `${API_BASE_URL}/Month/${id}`,
  },
  REPORT_ENGINE:{
    GET_ALL:`${API_BASE_URL}/ReportEngine`,
    CREATE:`${API_BASE_URL}/ReportEngine`,
    GET_BY_ID:(id:number) => `${API_BASE_URL}/ReportEngine/${id}`,
    UPDATE:(id:number) => `${API_BASE_URL}/ReportEngine/${id}`,
    DELETE:(id:number) => `${API_BASE_URL}/ReportEngine/${id}`,
  },
  REPORT_TYPE:{
    GET_ALL:`${API_BASE_URL}/ReportType`,
    CREATE:`${API_BASE_URL}/ReportType`,
    GET_BY_ID:(id:number) => `${API_BASE_URL}/ReportType/${id}`,
    UPDATE:(id:number) => `${API_BASE_URL}/ReportType/${id}`,
    DELETE:(id:number) => `${API_BASE_URL}/ReportType/${id}`,
  },
  STATUS: {
    GET_ALL: `${API_BASE_URL}/Status`,
    GET_BY_ID: (id: number) => `${API_BASE_URL}/Status/${id}`,
    CREATE: `${API_BASE_URL}/Status`,
    UPDATE: (id: number) => `${API_BASE_URL}/Status/${id}`,
    DELETE: (id: number) => `${API_BASE_URL}/Status/${id}`,
  },
  USER: {
    GET_ALL: `${API_BASE_URL}/User`,
    GET_PAGED: `${API_BASE_URL}/User/paged`,
    GET_BY_ID: (id: number) => `${API_BASE_URL}/User/${id}`,
    CREATE: `${API_BASE_URL}/User`,
    UPDATE: (id: number) => `${API_BASE_URL}/User/${id}`,
    DELETE: (id: number) => `${API_BASE_URL}/User/${id}`,
    CHANGE_PASSWORD: `${API_BASE_URL}/User/ChangePassWord`,
    UPDATE_PARTIALLY: (id: number) => `${API_BASE_URL}/User/${id}/update-partially`,
    // UPLOAD_PROFILE_PIC: `${API_BASE_URL}/User/upload-profile-pic`,
  },
  USER_TYPE: {
    GET_ALL: `${API_BASE_URL}/UserType`,
    GET_BY_ID: (id: number) => `${API_BASE_URL}/UserType/${id}`,
    CREATE: `${API_BASE_URL}/UserType`,
    UPDATE: (id: number) => `${API_BASE_URL}/UserType/${id}`,
    DELETE: (id: number) => `${API_BASE_URL}/UserType/${id}`,
  },
  YEAR_MASTER: {
    GET_ALL: `${API_BASE_URL}/YearMaster`,
    GET_BY_ID: (id: number) => `${API_BASE_URL}/YearMaster/${id}`,
    CREATE: `${API_BASE_URL}/YearMaster`,
    UPDATE: (id: number) => `${API_BASE_URL}/YearMaster/${id}`,
    DELETE: (id: number) => `${API_BASE_URL}/YearMaster/${id}`,
  },
  //CONTRIBUTIONS
  ACCOUNT_DIRECT_ENTRY: {
    GET_ALL: `${API_BASE_URL}/AccountDirecyEntry`,
    GET_PAGED: `${API_BASE_URL}/AccountDirecyEntry/paged`,
    GET_BY_ID: (id: number) => `${API_BASE_URL}/AccountDirecyEntry/${id}`,
    CREATE: `${API_BASE_URL}/AccountDirecyEntry`,
    UPDATE: (id: number) => `${API_BASE_URL}/AccountDirecyEntry/${id}`,
    DELETE: (id: number) => `${API_BASE_URL}/AccountDirecyEntry/${id}`,
    GET_BY_STAFFID: (id: number) => `${API_BASE_URL}/AccountDirecyEntry/GetByMemberId${id}`,
    UPDATE_BY_APPROVE:(id: number) => `${API_BASE_URL}/AccountDirecyEntry/approve/${id}`,
  },
  DIRECT_PAY: {
    GET_ALL: `${API_BASE_URL}/DirectPayment`,
    GET_BY_ID: (id: number) => `${API_BASE_URL}/DirectPayment/${id}`,
    CREATE: `${API_BASE_URL}/DirectPayment`,
    UPDATE: (id: number) => `${API_BASE_URL}/DirectPayment/${id}`,
    DELETE: (id: number) => `${API_BASE_URL}/DirectPayment/${id}`,
    UPDATE_BY_APPROVE: (id: number) => `${API_BASE_URL}/DirectPayment/approve/${id}`
  },
  MEMBER: {
    GET_ALL: `${API_BASE_URL}/Member`,
    GET_BY_ID: (id: number) => `${API_BASE_URL}/Member/${id}`,
    CREATE: `${API_BASE_URL}/Member`,
    UPDATE: (id: number) => `${API_BASE_URL}/Member/${id}`,
    DELETE: (id: number) => `${API_BASE_URL}/Member/${id}`,
    UPLOAD_PROFILE_PIC: `${API_BASE_URL}/Member/upload-profile-pic`,
    GET_ALL_PAGINETED: `${API_BASE_URL}/Member/paged`,
    GET_STATUS_FILTER:`${API_BASE_URL}/Member/statuses`,
  },
  MONTHLY_CONTRIBUTION:{
    GET_ALL:`${API_BASE_URL}/MonthlyContribution`,
    GET_BY_ID:(id:number)=>`${API_BASE_URL}/MonthlyContribution/${id}`,
    CREATE:`${API_BASE_URL}/MonthlyContribution`,
    UPDATE:(id:number)=>`${API_BASE_URL}/MonthlyContribution/${id}`,
    DELETE:(id:number)=>`${API_BASE_URL}/MonthlyContribution/${id}`,
    UPLOAD_FILE:`${API_BASE_URL}/MonthlyContribution/upload-file`,
  },
  //Monthly Contribution
  MONTHLY_CONTRIBUTION_MASTERS:{
   CREATE:`${API_BASE_URL}/MonthlyContribution/upload-and-save`,
   UPDATE:(id: number)=>`${API_BASE_URL}/MonthlyContribution/${id}/update-contribution`,
   GET_BY_ID:(id:number)=>`${API_BASE_URL}/MonthlyContribution/${id}/details`,
   GET_ALL:`${API_BASE_URL}/MonthlyContribution/ContributionMasters`,
   GET_BY_REPORT:(id: number) => `${API_BASE_URL}/MonthlyContribution/${id}/report`,
   GET_PARKED_COUNT:(id: number) => `${API_BASE_URL}/MonthlyContribution/${id}/parked-count`,
  },
  CONTRIBUTION_MASTER:{
   GET_ALL:`${API_BASE_URL}/ContributionMaster/getall-forwarded-contributions`,
   GET_MASTER_ID: (masterId: number) => `${API_BASE_URL}/ContributionMaster/${masterId}`,
   DELETE:(masterId: number) => `${API_BASE_URL}/ContributionMaster/${masterId}`,
   FORWARD: (masterId: number) => `${API_BASE_URL}/ContributionMaster/${masterId}/forward`,
   GET_PARKED:(masterId:number)=>`${API_BASE_URL}/ContributionMaster/${masterId}/parked`,
   APPROVE: (masterId: number) => `${API_BASE_URL}/ContributionMaster/${masterId}/approve`,
  },
  MEMBER_ACCOUNTS_DETAILS:{
    GET_BY_ID:(id: number)=>`${API_BASE_URL}/MemberAccountsDetails/${id}`,
  },
  CONTRIBUTION_DETAIL: {
   GET_BY_DETAIL_ID: (detailId: number) => `${API_BASE_URL}/ContributionDetail/${detailId}`,
   CREATE_PARK: (detailId: number) => `${API_BASE_URL}/ContributionDetail/${detailId}/park`,
   CREATE_UNPARK: (detailId: number) => `${API_BASE_URL}/ContributionDetail/${detailId}/unpark`,
   CREATE_PARK_BULK: (masterId: number) => `${API_BASE_URL}/ContributionDetail/master/${masterId}/park-bulk`,
  },
  //CLAIMS
  DEATH_CLAIMS: {
    GET_ALL: `${API_BASE_URL}/DeathClaim`,
    GET_PAGED: `${API_BASE_URL}/DeathClaim/paged`,
    GET_BY_ID: (id: number) => `${API_BASE_URL}/DeathClaim/${id}`,
    CREATE: `${API_BASE_URL}/DeathClaim`,
    UPDATE: (id: number) => `${API_BASE_URL}/DeathClaim/${id}`,
    DELETE: (id: number) => `${API_BASE_URL}/DeathClaim/${id}`,
    UPDATE_BY_APPROVE: (id: number) => `${API_BASE_URL}/DeathClaim/approve/${id}`,
  },
REFUND_CONTRIBUTION: {
    GET_ALL: `${API_BASE_URL}/RefundContribution`,
    GET_PAGED: `${API_BASE_URL}/RefundContribution/paged`,
    GET_BY_ID: (id: number) => `${API_BASE_URL}/RefundContribution/${id}`,
    CREATE: `${API_BASE_URL}/RefundContribution`,
    UPDATE: (id: number) => `${API_BASE_URL}/RefundContribution/${id}`,
    DELETE: (id: number) => `${API_BASE_URL}/RefundContribution/${id}`,
    GET_BY_MEMBER_ID:(id: number) => `${API_BASE_URL}/RefundContribution/RefundByMemberId/${id}`,
    UPDATE_BY_APPROVE:(id : number) => `${API_BASE_URL}/RefundContribution/approve/${id}`,
    GET_MEMBER_ELIGIBILITY: (memberId: number, excludeRefundContributionId?: number) =>
      `${API_BASE_URL}/RefundContribution/member-eligibility/${memberId}${
        excludeRefundContributionId ? `?excludeRefundContributionId=${excludeRefundContributionId}` : ""
      }`,
    GET_NUM: (stateId: number) =>`${API_BASE_URL}/RefundContribution/next-refund-no/${stateId}`,
  },
  //CMS
  ATTACHMENT: {
    GET_BY_TABLE_AND_ID: (tableName: string, recordId: number) => `${API_BASE_URL}/Attachment/${tableName}/${recordId}`,
    GET_BY_ID: (attachmentId: number) => `${API_BASE_URL}/Attachment/${attachmentId}`,
    UPLOAD: `${API_BASE_URL}/Attachment/upload`,
    DELETE: (attachmentId: number) => `${API_BASE_URL}/Attachment/${attachmentId}`,
    //GET: `${API_BASE_URL}/Attachment`,
    DOWNLOAD: (attachmentId: number) => `${API_BASE_URL}/Attachment/download/${attachmentId}`,
    UPDATE:(id:number)=>`${API_BASE_URL}/Attachment/${id}`
  },
  CONTACT_MESSAGE: {
   GET_ALL: `${API_BASE_URL}/ContactMessage`,
   GET_BY_ID: (id: number) => `${API_BASE_URL}/ContactMessage/${id}`,
   CREATE: `${API_BASE_URL}/ContactMessage/submit`,
   MARK_AS_READ: (id: number) => `${API_BASE_URL}/ContactMessage/${id}/mark-read`,
   MARK_AS_REPLIED: (id: number) => `${API_BASE_URL}/ContactMessage/${id}/mark-replied`,
  },
  DAILY_NEWS: {
    GET_ALL: `${API_BASE_URL}/DailyNews`,
    GET_BY_ID: (id: number) => `${API_BASE_URL}/DailyNews/${id}`,
    CREATE: `${API_BASE_URL}/DailyNews`,
    UPDATE: (id: number) => `${API_BASE_URL}/DailyNews/${id}`,
    DELETE: (id: number) => `${API_BASE_URL}/DailyNews/${id}`,
  },
  MANAGING_COMMITTEE: {
    GET_ALL: `${API_BASE_URL}/ManagingComitee`,
    GET_BY_ID: (id: number) => `${API_BASE_URL}/ManagingComitee/${id}`,
    CREATE: `${API_BASE_URL}/ManagingComitee`,
    UPDATE: (id: number) => `${API_BASE_URL}/ManagingComitee/${id}`,
    DELETE: (id: number) => `${API_BASE_URL}/ManagingComitee/${id}`,
    UPLOAD_IMAGE:`${API_BASE_URL}/ManagingComitee/upload-image`,
  },
  PUBLIC_PAGE: {
    GET_ALL: `${API_BASE_URL}/PublicPage/public/home`,
    GET_BY_ID: (id: number) => `${API_BASE_URL}/PublicPage/${id}`,
    CREATE: `${API_BASE_URL}/PublicPage`,
    UPDATE: (id: number) => `${API_BASE_URL}/PublicPage/${id}`,
    DELETE: (id: number) => `${API_BASE_URL}/PublicPage/${id}`
  },
  DAY_QUOTE: {
    GET_ALL: `${API_BASE_URL}/DayQuote`,
    GET_BY_ID: (id: number) => `${API_BASE_URL}/DayQuote/${id}`,
    CREATE: `${API_BASE_URL}/DayQuote`,
    UPDATE: (id: number) => `${API_BASE_URL}/DayQuote/${id}`,
    DELETE: (id: number) => `${API_BASE_URL}/DayQuote/${id}`,
  },
  //REPORTS
  REPORTS:{
    GET_ALL:`${API_BASE_URL}/Report`,
    CREATE:`${API_BASE_URL}/Report`,
    GET_BY_ID:(id: number) => `${API_BASE_URL}/Report/${id}`,
    UPDATE:(id: number)=> `${API_BASE_URL}/Report/${id}`,
    DELETE:(id: number)=>`${API_BASE_URL}/Report/${id}`,
  },
  //SUPPORT TICKETS
  SUPPORT_TICKET: {
    GET_ALL: `${API_BASE_URL}/SupportTicket`,
    GET_BY_ID: (id: number) => `${API_BASE_URL}/SupportTicket/${id}`,
    CREATE: `${API_BASE_URL}/SupportTicket`,
    UPDATE: (id: number) => `${API_BASE_URL}/SupportTicket/${id}`,
    DELETE: (id: number) => `${API_BASE_URL}/SupportTicket/${id}`,
    GET_NUMBER:`${API_BASE_URL}/SupportTicket/next-ticket-num`,
  },
  //ADMINISTRATIONS
  EXPENSE_MASTER:{
   GET_ALL:`${API_BASE_URL}/ExpenseMaster`,
   GET_BY_ID:(id:number)=>`${API_BASE_URL}/ExpenseMaster/${id}`,
   CREATE:`${API_BASE_URL}/ExpenseMaster`,
   UPDATE:(id:number)=>`${API_BASE_URL}/ExpenseMaster/${id}`,
   DELETE:(id:number)=>`${API_BASE_URL}/ExpenseMaster/${id}`,
   GET_ALL_PAGINATED:`${API_BASE_URL}/ExpenseMaster/paged`,
   UPDATE_BY_APPROVE: (id: number) => `${API_BASE_URL}/ExpenseMaster/approve/${id}`,
  },
  EXPENSE_TYPE:{
   GET_ALL:`${API_BASE_URL}/ExpenseType`, 
   GET_BY_ID:(id:number)=>`${API_BASE_URL}/ExpenseType/${id}`,
   CREATE:`${API_BASE_URL}/ExpenseType`,
   UPDATE:(id:number)=>`${API_BASE_URL}/ExpenseType/${id}`,
   DELETE:(id:number)=>`${API_BASE_URL}/ExpenseType/${id}`,
  },
  USER_ROLE_RIGHT: {
    GET_ALL: `${API_BASE_URL}/UserRoleRight`,
    GET_BY_ID: (id: number) => `${API_BASE_URL}/UserRoleRight/${id}`,
    CREATE: `${API_BASE_URL}/UserRoleRight`,
    UPDATE: (id: number) => `${API_BASE_URL}/UserRoleRight/${id}`,
    DELETE: (id: number) => `${API_BASE_URL}/UserRoleRight/${id}`,
  },
  //------------------------PUBLIC MODULE----------------------------------------
   CLAIM_SETTLED:{
   GET:`${API_BASE_URL}/ClaimsSettled/claims-settled-stats`,
  },
  PUBLIC: {
    GET_ALL_DAYQUOTE: `${API_BASE_URL}/Public/dayquotes`,
    GET_ALL_DAILYNEWS: `${API_BASE_URL}/Public/dailynews`,
    GET_ALL_MANAGINGCOMMITEE: `${API_BASE_URL}/Public/managingCommitee`,
    GET_ALL_PUBLICPAGE: `${API_BASE_URL}/Public/publicpage`,
    GET_ALL_ATTACHMENTS: `${API_BASE_URL}/Public/attachment`,
    GET_ATTACHMENTS_BY_ID: (id: number)=> `${API_BASE_URL}/Public/download/${id}`,
  },
  
};

export const getFullImageUrl = (imagePath: string | null | undefined): string => {
  console.log('getFullImageUrl called with:', imagePath);
  
  if (!imagePath) {
    console.log('No image path provided');
    return '';
  }

  if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
    console.log('Already a full URL:', imagePath);
    return imagePath;
  }

  if (imagePath.startsWith('blob:')) {
    console.log('Blob URL detected:', imagePath);
    return imagePath;
  }

  if (imagePath.includes('placeholder') || imagePath.includes('/assets/') || imagePath.includes('/Assets/')) {
    console.log('Placeholder or asset URL detected:', imagePath);
    return imagePath;
  }

  const backendUrl = 'http://sreenathganga-001-site16.jtempurl.com';
  console.log('Backend URL:', backendUrl);

  const cleanPath = imagePath.replace(/^\/+/, '');
  const fullUrl = `${backendUrl}/${cleanPath}`;
  
  console.log('Final full URL:', fullUrl);
  return fullUrl;
};

export const getBaseWebsiteUrl = (): string => {
  const baseUrl = API_BASE_URL.replace('/api', '');
  return baseUrl;
};
```

## FILE: src\Services\Http.services.ts
```tsx
export class HttpService {
  static async callApi<T>(
    endpoint: string,
    method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH' = 'GET',
    data?: unknown,
    isPublic: boolean = false,
    isFormData: boolean = false
  ): Promise<T> {
    const token = localStorage.getItem('jwt_token');
    const headers: Record<string, string> = {};

    if (!isFormData) {
      headers['Content-Type'] = 'application/json';
    }

    if (!isPublic && token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(endpoint, {
      method,
      headers,
      body: method !== 'GET' ? (isFormData ? (data as BodyInit) : JSON.stringify(data)) : undefined,
    });

    if (response.status === 401) {
      throw new Error('Unauthorized access. Please log in again.');
    }

    if (!response.ok) {
      const errorMessage = await response.text();
      throw new Error(`Error: ${response.status} - ${errorMessage}`);
    }
    return response.json();
  }

  static async downloadFile(url: string, fileName: string): Promise<void> {
    const token = localStorage.getItem('jwt_token');
    const headers: Record<string, string> = {};

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(url, { headers });
    
    if (!response.ok) throw new Error(`Download error: ${response.status}`);

    const blob = await response.blob();
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = fileName;
    link.click();
    URL.revokeObjectURL(link.href);
  }
}

export default HttpService;
```

## FILE: src\Services\Auth.services.ts
```tsx
import { API_ENDPOINTS } from "../CONSTANTS/API_ENDPOINTS";
import type { CustomResponse } from "../Types/ApiTypes";
import type { ForgotPasswordRequest, LoginRequest, LoginResponse, RegisterRequest } from "../Types/Auth.types";
import { isValidUserRole } from "../Types/Auth.types";
import HttpService from "./Http.services";

class AuthService {
  static async login(credentials: LoginRequest): Promise<CustomResponse<LoginResponse>> {
    try {
      const response = await HttpService.callApi<CustomResponse<LoginResponse>>(
        API_ENDPOINTS.AUTH.LOGIN,
        "POST",
        credentials,
        true 
      );

      if (response.isSucess && response.value) {
        console.log('Login successful, storing data...');

        if (!response.value.user || !isValidUserRole(response.value.user.role)) {
          console.error('Invalid or missing user role');
          return {
            ...response,
            isSucess: false,
            error: 'Invalid user role. Please contact administrator.',
            customMessage: 'User role not recognized'
          };
        }

        if (response.value.token) {
          localStorage.setItem('jwt_token', response.value.token);
          console.log('Token stored:', localStorage.getItem('jwt_token') !== null);
        }

        if (response.value.user) {
          // Never persist a password hash in the browser, even if the API returns one.
          const { passwordHash: _omitPasswordHash, ...safeUser } = response.value.user as typeof response.value.user & { passwordHash?: unknown };
          void _omitPasswordHash;
          const userString = JSON.stringify(safeUser);
          localStorage.setItem('user', userString);
          console.log('User stored:', localStorage.getItem('user') !== null);
          localStorage.setItem('user_role', response.value.user.role);
          console.log('User role stored:', response.value.user.role);

          if (response.value.user.memberId) {
            localStorage.setItem('member_id', response.value.user.memberId.toString());
            console.log('Member ID stored:', response.value.user.memberId);
          }

          if (response.value.user.staffNo) {
            localStorage.setItem('staff_no', response.value.user.staffNo.toString());
            console.log('Staff No stored:', response.value.user.staffNo);
          }
        }

        if (response.value.expiresAt) {
          localStorage.setItem('token_expires_at', response.value.expiresAt);
          console.log('Expiry stored:', localStorage.getItem('token_expires_at') !== null);
        }

        console.log('Storage verification:');
        console.log('- jwt_token exists:', !!localStorage.getItem('jwt_token'));
        console.log('- user exists:', !!localStorage.getItem('user'));
        console.log('- user_role exists:', !!localStorage.getItem('user_role'));
        console.log('- member_id exists:', !!localStorage.getItem('member_id'));
        console.log('- staff_no exists:', !!localStorage.getItem('staff_no'));
        console.log('- token_expires_at exists:', !!localStorage.getItem('token_expires_at'));
      } else {
        console.error('Login failed - response not successful or no value');
      }

      return response;
    } catch (error) {
      console.error('Login error in AuthService:', error);
      throw error;
    }
  }

  static logout(): void {
    console.log('Logging out...');
    console.log('Before logout - jwt_token:', localStorage.getItem('jwt_token') !== null);
    console.log('Before logout - user:', localStorage.getItem('user') !== null);
    localStorage.removeItem('jwt_token');
    localStorage.removeItem('user');
    localStorage.removeItem('user_role');
    localStorage.removeItem('member_id'); 
    localStorage.removeItem('staff_no'); 
    localStorage.removeItem('token_expires_at');
    console.log('After logout - jwt_token:', localStorage.getItem('jwt_token') !== null);
    console.log('After logout - user:', localStorage.getItem('user') !== null);
    console.log('Logout complete');
  }

  static getCurrentUser(): LoginResponse["user"] | null {
    try {
      const userStr = localStorage.getItem('user');

      if (!userStr) {
        console.log('No user found in localStorage');
        return null;
      }

      const user = JSON.parse(userStr);

      if (!isValidUserRole(user?.role)) {
        console.error('Stored user has invalid role, clearing storage');
        this.logout();
        return null;
      }
      return user;
    } catch (error) {
      console.error('Error parsing user from localStorage:', error);
      return null;
    }
  }

  static getUserRole(): string | null {
    try {
      const role = localStorage.getItem('user_role');
      console.log('Getting user role:', role);

      if (!isValidUserRole(role)) {
        console.error('Invalid user role found, clearing storage');
        this.logout();
        return null;
      }

      return role;
    } catch (error) {
      console.error('Error getting user role from localStorage:', error);
      return null;
    }
  }

  static getMemberId(): number | null {
    try {
      const memberIdStr = localStorage.getItem('member_id');
      console.log('Getting member ID:', memberIdStr);

      if (!memberIdStr) {
        const user = this.getCurrentUser();
        if (user?.memberId) {
          console.log('Member ID found in user object:', user.memberId);
          return user.memberId;
        }
        console.log('No member ID found');
        return null;
      }
      const memberId = parseInt(memberIdStr, 10);
      return isNaN(memberId) ? null : memberId;
    } catch (error) {
      console.error('Error getting member ID:', error);
      return null;
    }
  }
  static getStaffNo(): number | null {
    try {
      const staffNoStr = localStorage.getItem('staff_no');
      console.log('Getting staff number:', staffNoStr);

      if (!staffNoStr) {
        const user = this.getCurrentUser();
        if (user?.staffNo) {
          console.log('Staff number found in user object:', user.staffNo);
          return user.staffNo;
        }
        console.log('No staff number found');
        return null;
      }

      const staffNo = parseInt(staffNoStr, 10);
      return isNaN(staffNo) ? null : staffNo;
    } catch (error) {
      console.error('Error getting staff number:', error);
      return null;
    }
  }

  static getToken(): string | null {
    const token = localStorage.getItem('jwt_token');
    console.log('Getting token, exists:', token !== null);
    return token;
  }

  static isAuthenticated(): boolean {
    const token = localStorage.getItem('jwt_token');
    console.log('Checking authentication, token exists:', token !== null);

    if (!token) {
      console.log('Not authenticated - no token');
      return false;
    }

    const role = localStorage.getItem('user_role');
    if (!isValidUserRole(role)) {
      console.log('Not authenticated - invalid or missing role');
      this.logout();
      return false;
    }

    const expiresAt = localStorage.getItem('token_expires_at');
    if (expiresAt) {
      const expiryDate = new Date(expiresAt);
      const now = new Date();
      console.log('Token expiry check:', { expiryDate, now, expired: now >= expiryDate });

      if (now >= expiryDate) {
        console.log('Token expired, logging out');
        this.logout();
        return false;
      }
    }

    console.log('User is authenticated');
    return true;
  }

static getDashboardRoute(): string {
    const role = this.getUserRole();
    console.log('Determining dashboard route for role:', role);

    if (!role) {
      console.warn('No role found, cannot determine dashboard');
      return '/';
    }

    const normalizedRole = role.trim().toLowerCase();

    switch (normalizedRole) {
      case 'officestaff':
      case 'deo':
        console.log('Routing to Staff Portal');
        return '/staff-portal';

      case 'systemadmin':
      case 'administrator':
        console.log('Routing to Admin Dashboard');
        return '/dashboard';

      default:
        console.warn(`Unknown role: ${role}, redirecting to home`);
        return '/';
    }
  }

static isAdmin(): boolean {
    const role = this.getUserRole();
    if (!role) return false;

    const normalizedRole = role.trim().toLowerCase();
    return normalizedRole === 'systemadmin' || normalizedRole === 'administrator';
  }

  static isStaff(): boolean {
    const role = this.getUserRole();
    if (!role) return false;

    const normalizedRole = role.trim().toLowerCase();
    return normalizedRole === 'officestaff' || normalizedRole === 'deo';
  }

  static isSuperAdmin(): boolean {
    const role = this.getUserRole();
    if (!role) return false;

    return role.trim().toLowerCase() === 'systemadmin';
  }

  static async changePassword(currentPassword: string, newPassword: string): Promise<CustomResponse<unknown>> {
    try {
      const payload = { currentPassword, newPassword };
      const response = await HttpService.callApi<CustomResponse<unknown>>(
        API_ENDPOINTS.AUTH.CHANGE_PASSWORD,
        "POST",
        payload
      );
      return response;
    } catch (error) {
      console.error("Change password error:", error);
      throw error;
    }
  }

  static async forgotPassword(data: ForgotPasswordRequest): Promise<CustomResponse<void>> {
    return await HttpService.callApi<CustomResponse<void>>(
      API_ENDPOINTS.AUTH.FORGOT_PASSWORD,
      "POST",
      data,
      true 
    );
  }

static async register(
    data: RegisterRequest
  ): Promise<CustomResponse<null>> {
    return await HttpService.callApi<CustomResponse<null>>(
      API_ENDPOINTS.AUTH.REGISTER,
      "POST",
      data,
      true
    );
  }
}

export default AuthService;
```
