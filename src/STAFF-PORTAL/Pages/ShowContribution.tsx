import React, { useEffect, useMemo, useRef, useState } from "react";
import { Card, Table, Button, Spinner } from "react-bootstrap";
import "../Style/ShowContribution.css";
import { FaPrint } from "react-icons/fa6";
import type { MemberAccountDetail } from "../../ADMIN-PORTAL/Types/Contributions/MemberAccountsDetails.types";
import MemberAccountsDetailsService from "../../ADMIN-PORTAL/Services/Contributions/MemberAccountsDetails.services";
import type { RefundContribution } from "../../ADMIN-PORTAL/Types/Claims/Refund.types";
import RefundContributionService from "../../ADMIN-PORTAL/Services/Claims/Refund.services";
import MemberService from "../../ADMIN-PORTAL/Services/Contributions/Member.services";
import type { Member } from "../../ADMIN-PORTAL/Types/Contributions/Member.types";
import AuthService from "../../Services/Auth.services";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

const formatDate = (value?: string | null) => {
  if (!value) return "—";
  const d = new Date(value);
  if (isNaN(d.getTime())) return value;
  return d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
};

const PRINT_CSS = `
  @page { size: landscape; margin: 10mm; }
  body { font-family: Arial, sans-serif; padding: 20px; color: #000; }
  table { width: 100%; border-collapse: collapse; font-size: 11px; }
  th, td { border: 1px solid #000; padding: 5px 4px; text-align: center; white-space: nowrap; }
  th { background: #f2f2f2; }
  .fw-bold { font-weight: bold; }
  .fw-medium { font-weight: 500; }
  .sc-header { font-weight: bold; margin-bottom: 12px; text-align: center; font-size: 16px; }
  .sc-total-row td { background: #f2f2f2; font-weight: bold; }
  .sc-print { display: none !important; }
  * { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
`;

const printCard = (el: HTMLElement | null, title: string) => {
  if (!el) return;
  const iframe = document.createElement("iframe");
  iframe.style.cssText = "position:fixed;right:0;bottom:0;width:0;height:0;border:0;";
  document.body.appendChild(iframe);
  const win = iframe.contentWindow;
  const doc = win?.document;
  if (!win || !doc) { iframe.remove(); return; }
  doc.open();
  doc.write(`<!DOCTYPE html><html><head><title>${title}</title><style>${PRINT_CSS}</style></head><body>${el.innerHTML}</body></html>`);
  doc.close();
  win.onafterprint = () => iframe.remove();
  setTimeout(() => { win.focus(); win.print(); }, 250);
};

const refundStatus = (r: RefundContribution) =>
  !r.approvedDate ? "Approval Pending" : r.isApproved ? "Approved" : "Not Approved";

const statusColor = (label: string) =>
  label === "Approved" ? "#1E7A3D" : label === "Not Approved" ? "#B3261E" : "#8792A2";

const ShowContribution: React.FC = () => {
  const cardRef = useRef<HTMLDivElement>(null);
  const refundCardRef = useRef<HTMLDivElement>(null);

  const [staffNo] = useState<number | null>(() => AuthService.getStaffNo());
  const [member, setMember] = useState<Member | null>(null);

  const [contributions, setContributions] = useState<MemberAccountDetail[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [refunds, setRefunds] = useState<RefundContribution[]>([]);
  const [refundLoading, setRefundLoading] = useState(false);
  const [refundError, setRefundError] = useState<string | null>(null);

  useEffect(() => {
    const memberId = AuthService.getMemberId();

    const fetchMember = async () => {
      if (!memberId) return;
      try {
        const response = await MemberService.getMemberById(memberId);
        if (response?.isSucess && response.value) setMember(response.value);
      } catch (err) {
        console.error("Failed to fetch member details", err);
      }
    };

    const fetchContributions = async () => {
      try {
        setLoading(true);
        setError(null);
        if (!memberId) { setError("Member ID not found."); return; }
        setContributions(await MemberAccountsDetailsService.getById(memberId));
      } catch (err) {
        console.error("Failed to fetch contributions", err);
        setError("Failed to load contributions.");
      } finally {
        setLoading(false);
      }
    };

    const fetchRefunds = async () => {
      try {
        setRefundLoading(true);
        setRefundError(null);
        if (!memberId) { setRefundError("Member ID not found."); return; }
        const response = await RefundContributionService.getRefundContributionByMemberId(memberId);
        const rawValue = response.value;
        setRefunds(
          Array.isArray(rawValue)
            ? rawValue
            : rawValue
              ? [rawValue as unknown as RefundContribution]
              : []
        );
      } catch (err) {
        console.error("Failed to fetch refund contributions", err);
        setRefundError("Failed to load refund contributions.");
      } finally {
        setRefundLoading(false);
      }
    };

    fetchMember();
    fetchContributions();
    fetchRefunds();
  }, []);

  const { grouped, years, grandTotal } = useMemo(() => {
    const grouped = contributions.reduce<Record<number, Record<number, number>>>((acc, item) => {
      if (!acc[item.yearOf]) acc[item.yearOf] = {};
      acc[item.yearOf][item.monthCode] = (acc[item.yearOf][item.monthCode] ?? 0) + item.amount;
      return acc;
    }, {});
    const years = Object.keys(grouped).map(Number).sort((a, b) => b - a);
    const grandTotal = contributions.reduce((s, c) => s + c.amount, 0);
    return { grouped, years, grandTotal };
  }, [contributions]);

  const refundGrandTotal = useMemo(
    () => refunds.filter((r) => r.approvedDate && r.isApproved).reduce((s, r) => s + (r.amount || 0), 0),
    [refunds]
  );

  return (
    <>
      <div ref={cardRef}>
        <Card className="sc-card">
          <div className="sc-header fs-6">CONTRIBUTION</div>
          <Card.Body>

            {/* ── Staff details ── */}
            <div style={{ fontSize: 13, lineHeight: 1.7, marginBottom: 12, textAlign: "left" }}>
              <div><b>Id :</b> {member?.memberId ?? "—"}</div>
              <div style={{ fontSize: 16 }}><b>Name : {member?.name || "—"}</b></div>
              <div style={{ fontSize: 16 }}><b>Staff No : {member?.staffNo ?? staffNo ?? "—"}</b></div>
              <div><b>Gender :</b> {member?.gender || "—"}</div>
              <div><b>Dob :</b> {formatDate(member?.dobString)}</div>
              <div><b>Category :</b> {member?.categoryname || "—"}</div>
              <div><b>DpCode :</b> {member?.dpCode || "—"}</div>
              <div><b>Designation :</b> {member?.designationName || "—"}</div>
              <div><b>Date of joining :</b> {formatDate(member?.dojString)}</div>
              <div><b>Date of joining to Scheme :</b> {formatDate(member?.dojtoSchemeString)}</div>
              <div><b>Status :</b> {member?.status || "—"}</div>
            </div>

            {loading && (
              <div className="d-flex justify-content-center py-4">
                <Spinner animation="border" />
              </div>
            )}

            {!loading && error && (
              <div className="text-center text-danger py-4">{error}</div>
            )}

            {!loading && !error && contributions.length === 0 && (
              <div className="text-center text-muted py-4">No contribution records found.</div>
            )}

            {!loading && !error && contributions.length > 0 && (
              <div className="table-responsive">
                <Table bordered hover size="sm" className="sc-table">
                  <thead>
                    <tr>
                      <th>Year</th>
                      {MONTHS.map((m) => (
                        <th key={m}>{m}</th>
                      ))}
                      <th>Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {years.map((year) => {
                      const monthMap = grouped[year];
                      const yearTotal = Object.values(monthMap).reduce((s, v) => s + v, 0);
                      return (
                        <tr key={year}>
                          <td className="fw-medium">{year}</td>
                          {MONTHS.map((_, i) => {
                            const amount = monthMap[i + 1];
                            return (
                              <td
                                key={i}
                                style={{ color: amount ? "#0f2a55" : "#adb5bd", fontWeight: amount ? 500 : 400 }}
                              >
                                {amount ? inr(amount) : "—"}
                              </td>
                            );
                          })}
                          <td className="fw-bold" style={{ color: "#0f2a55" }}>{inr(yearTotal)}</td>
                        </tr>
                      );
                    })}

                    <tr className="sc-total-row">
                      <td className="fw-bold">Total</td>
                      <td colSpan={12}></td>
                      <td className="sc-grand-total fw-bold">{inr(grandTotal)}</td>
                    </tr>
                  </tbody>
                </Table>
              </div>
            )}

            {!loading && contributions.length > 0 && (
              <div className="sc-print">
                <Button
                  variant="button"
                  size="sm"
                  className="text-danger"
                  onClick={() => printCard(cardRef.current, "Canara Bank Employees Union - Contribution Statement")}
                >
                  <FaPrint /> Print
                </Button>
              </div>
            )}

          </Card.Body>
        </Card>
      </div>

      <div ref={refundCardRef} className="mt-3">
        <Card className="sc-card">
          <div className="sc-header fs-6">REFUND CONTRIBUTION</div>
          <Card.Body>

            {refundLoading && (
              <div className="d-flex justify-content-center py-4">
                <Spinner animation="border" />
              </div>
            )}

            {!refundLoading && refundError && (
              <div className="text-center text-danger py-4">{refundError}</div>
            )}

            {!refundLoading && !refundError && refunds.length === 0 && (
              <div className="text-center text-muted py-4">No refund contribution records found.</div>
            )}

            {!refundLoading && !refundError && refunds.length > 0 && (
              <div className="table-responsive">
                <Table bordered hover size="sm" className="sc-table">
                  <thead>
                    <tr>
                      <th>Year</th>
                      <th>Refund No</th>
                      <th>Type</th>
                      <th>Amount</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {refunds.map((r) => {
                      const label = refundStatus(r);
                      return (
                        <tr key={r.refundContributionId}>
                          <td className="fw-medium">{r.yearName}</td>
                          <td>{r.refundNO}</td>
                          <td>{r.type}</td>
                          <td style={{ color: "#0f2a55", fontWeight: 500 }}>
                            {r.amount ? inr(r.amount) : "—"}
                          </td>
                          <td style={{ color: statusColor(label), fontWeight: 600 }}>{label}</td>
                        </tr>
                      );
                    })}

                    <tr className="sc-total-row">
                      <td className="fw-bold" colSpan={3}>Total (Approved only)</td>
                      <td className="sc-grand-total fw-bold">{inr(refundGrandTotal)}</td>
                      <td></td>
                    </tr>
                  </tbody>
                </Table>
              </div>
            )}

            {!refundLoading && refunds.length > 0 && (
              <div className="sc-print">
                <Button
                  variant="button"
                  size="sm"
                  className="text-danger"
                  onClick={() => printCard(refundCardRef.current, "Canara Bank Employees Union - Refund Contribution Statement")}
                >
                  <FaPrint /> Print
                </Button>
              </div>
            )}

          </Card.Body>
        </Card>
      </div>
    </>
  );
};

export default ShowContribution;