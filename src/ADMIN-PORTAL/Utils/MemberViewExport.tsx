import { useState, type FC } from "react";
import * as XLSX from "xlsx";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import toast from "react-hot-toast";
import type { MemberAccountDetail } from "../Types/Contributions/MemberAccountsDetails.types";

type ExportKind = "xlsx" | "pdf";
type Cell = string | number;

interface MemberExportInfo {
  memberId?: number | null;
  staffNo?: string | number | null;
  oldStaffNo?: string | number | null;
  name?: string | null;
  gender?: string | null;
  designationName?: string | null;
  categoryname?: string | null;
  branchName?: string | null;
  dpCode?: string | null;
  status?: string | null;
  dobString?: string | null;
  dojString?: string | null;
  dojtoSchemeString?: string | null;
  isRegCompleted?: boolean | null;
  nominee?: string | null;
  nomineeRelation?: string | null;
  nomineeIDentity?: string | null;
  unionMember?: boolean | string | null;
}

interface ExportData {
  member: MemberExportInfo;
  contributions: MemberAccountDetail[];
  approvedRefundTotal: number;
}

interface DetailSection {
  title: string;
  rows: [string, string][];
}

interface ExportSummary {
  count: number;
  totalPaid: number;
  totalRefund: number;
  lastContribution: string;
}

interface Pivot {
  years: number[];
  byYear: Record<number, Record<number, number>>;
  yearTotals: number[];
  monthTotals: number[];
  grandTotal: number;
}

type DocWithTable = jsPDF & { lastAutoTable?: { finalY: number } };

const DASH = "-";
const THEME_RGB: [number, number, number] = [27, 55, 99];
const SOFT_RGB: [number, number, number] = [238, 241, 247];

const MONTHS: string[] = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const MONTHS_SHORT: string[] = MONTHS.map((m) => m.slice(0, 3));

// Indian digit grouping (12,34,567.00) for Excel cells
const INR_FORMAT = "[>=10000000]##\\,##\\,##\\,##0.00;[>=100000]##\\,##\\,##0.00;##,##0.00";
// Same grouping without decimals, for the month grid
const INR_FORMAT_INT = "[>=10000000]##\\,##\\,##\\,##0;[>=100000]##\\,##\\,##0;##,##0";

// ── Safe value helpers ──

const text = (v: unknown): string => {
  if (v === null || v === undefined) return DASH;
  const s = String(v).trim();
  return s === "" || s === "—" ? DASH : s;
};

const yesNo = (v: boolean | string | null | undefined): string => {
  if (typeof v === "boolean") return v ? "Yes" : "No";
  const s = text(v).toLowerCase();
  if (s === "1" || s === "true" || s === "yes") return "Yes";
  if (s === "0" || s === "false" || s === "no") return "No";
  return text(v);
};

const num = (v: unknown): number => {
  const n = Number(v);
  return Number.isFinite(n) ? n : 0;
};

const stamp = (): string => new Date().toISOString().split("T")[0];

const rs = (n: number): string =>
  `Rs. ${n.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

const plain = (n: number): string =>
  n.toLocaleString("en-IN", { minimumFractionDigits: 0, maximumFractionDigits: 2 });

const periodLabel = (monthCode: number, year: number): string => {
  const month = MONTHS[num(monthCode) - 1];
  return month ? `${month} ${year}` : DASH;
};

const fileBase = (member: MemberExportInfo): string => {
  const id = text(member.staffNo !== undefined && member.staffNo !== null ? member.staffNo : member.memberId);
  return `Member_${id.replace(/[^A-Za-z0-9_-]/g, "_")}_${stamp()}`;
};

// ── Data shaping ──

const buildSections = (m: MemberExportInfo): DetailSection[] => [
  {
    title: "Personal Details",
    rows: [
      ["Name", text(m.name)],
      ["Staff No", text(m.staffNo)],
      ["Old Staff No", text(m.oldStaffNo)],
      ["Member ID", text(m.memberId)],
      ["Status", text(m.status)],
      ["Gender", text(m.gender)],
      ["Date of Birth", text(m.dobString)],
      ["DP Code", text(m.dpCode)],
    ],
  },
  {
    title: "Employment Details",
    rows: [
      ["Designation", text(m.designationName)],
      ["Category", text(m.categoryname)],
      ["Branch", text(m.branchName)],
    ],
  },
  {
    title: "Scheme Details",
    rows: [
      ["Date of Joining", text(m.dojString)],
      ["DOJ to Scheme", text(m.dojtoSchemeString)],
      ["Registration Completed", yesNo(m.isRegCompleted)],
      ["Union Member", yesNo(m.unionMember)],
    ],
  },
  {
    title: "Nominee Details",
    rows: [
      ["Nominee", text(m.nominee)],
      ["Relation", text(m.nomineeRelation)],
      ["Nominee Identity", text(m.nomineeIDentity)],
    ],
  },
];

const summarize = (d: ExportData): ExportSummary => {
  const rows = d.contributions;
  const totalPaid = rows.reduce((s, c) => s + num(c.amount), 0);
  const latest = rows.reduce<MemberAccountDetail | null>((best, c) => {
    if (!best) return c;
    const a = num(c.yearOf) * 100 + num(c.monthCode);
    const b = num(best.yearOf) * 100 + num(best.monthCode);
    return a > b ? c : best;
  }, null);

  return {
    count: rows.length,
    totalPaid,
    totalRefund: num(d.approvedRefundTotal),
    lastContribution: latest
      ? `${periodLabel(latest.monthCode, latest.yearOf)} - ${rs(num(latest.amount))}`
      : DASH,
  };
};

const buildPivot = (rows: MemberAccountDetail[]): Pivot => {
  const byYear: Record<number, Record<number, number>> = {};
  rows.forEach((c) => {
    const y = num(c.yearOf);
    const m = num(c.monthCode);
    if (!y || m < 1 || m > 12) return;
    if (!byYear[y]) byYear[y] = {};
    byYear[y][m] = (byYear[y][m] || 0) + num(c.amount);
  });

  const years = Object.keys(byYear).map(Number).sort((a, b) => a - b);
  const yearTotals = years.map((y) => Object.values(byYear[y]).reduce((s, v) => s + v, 0));
  const monthTotals = MONTHS.map((_, i) =>
    years.reduce((s, y) => s + (byYear[y][i + 1] || 0), 0)
  );
  const grandTotal = yearTotals.reduce((s, v) => s + v, 0);

  return { years, byYear, yearTotals, monthTotals, grandTotal };
};

const HISTORY_HEADERS: string[] = [
  "#", "Month / Year", "Circle", "Branch", "Amount", "Trans. Mode", "Reference", "Remark",
];
const HISTORY_AMOUNT_COL = 4;

const buildHistoryBody = (rows: MemberAccountDetail[]): Cell[][] =>
  rows.map((c, i) => [
    i + 1,
    periodLabel(c.monthCode, c.yearOf),
    text(c.circleName),
    text(c.branchName),
    num(c.amount),
    `Mode ${text(c.transMode)}`,
    text(c.reference),
    text(c.remark),
  ]);

const applyMoneyFormat = (
  ws: XLSX.WorkSheet,
  cells: { r: number; c: number }[],
  format: string = INR_FORMAT
): void => {
  cells.forEach(({ r, c }) => {
    const cell = ws[XLSX.utils.encode_cell({ r, c })];
    if (cell && cell.t === "n") cell.z = format;
  });
};

const whoLabel = (m: MemberExportInfo): string => `${text(m.name)} (${text(m.staffNo)})`;

// ── Excel (single sheet) ──

const SHEET_COLS = 14; // Year + 12 months + Total

// Column spans (start, end inclusive) of each Contribution History field on the 14-column grid
const HISTORY_SPANS: [number, number][] = [
  [0, 0], // #
  [1, 2], // Month / Year
  [3, 4], // Circle
  [5, 7], // Branch
  [8, 9], // Amount
  [10, 10], // Trans. Mode
  [11, 12], // Reference
  [13, 13], // Remark
];

const buildMemberWorkbook = (d: ExportData): XLSX.WorkBook => {
  const summary = summarize(d);
  const aoa: Cell[][] = [];
  const merges: XLSX.Range[] = [];
  const moneyDec: { r: number; c: number }[] = [];
  const moneyInt: { r: number; c: number }[] = [];

  // Adds one row from [column, value] pairs and returns its row index
  const push = (entries: [number, Cell][]): number => {
    const row: Cell[] = Array.from({ length: SHEET_COLS }, () => "");
    entries.forEach(([c, v]) => {
      row[c] = v;
    });
    aoa.push(row);
    return aoa.length - 1;
  };
  const mergeCols = (r: number, s: number, e: number): void => {
    if (e > s) merges.push({ s: { r, c: s }, e: { r, c: e } });
  };
  // label in A, value in B (merged B:E so long values are not clipped)
  const pushField = (label: string, value: Cell): number => {
    const r = push([[0, label], [1, value]]);
    mergeCols(r, 1, 4);
    return r;
  };

  // Top block: member details + summary
  push([[0, `Member Details - ${whoLabel(d.member)}`]]);
  push([[0, `Exported on ${stamp()}`]]);
  push([]);
  buildSections(d.member).forEach((section) => {
    push([[0, section.title.toUpperCase()]]);
    section.rows.forEach(([label, value]) => pushField(label, value));
    push([]);
  });
  push([[0, "SUMMARY"]]);
  pushField("Contributions Recorded", summary.count);
  moneyDec.push({ r: pushField("Total Paid", summary.totalPaid), c: 1 });
  moneyDec.push({ r: pushField("Total Refund (Approved)", summary.totalRefund), c: 1 });
  pushField("Last Contribution", summary.lastContribution);

  // Middle block: Year x Jan-Dec + Total matrix
  push([]);
  push([[0, "CONTRIBUTIONS"]]);

  if (d.contributions.length === 0) {
    push([[0, "No contributions recorded for this member yet."]]);
  } else {
    const pivot = buildPivot(d.contributions);
    if (pivot.years.length > 0) {
      push([
        [0, "Year"],
        ...MONTHS_SHORT.map((m, i): [number, Cell] => [i + 1, m]),
        [13, "Total"],
      ]);
      pivot.years.forEach((y, i) => {
        const r = push([
          [0, y],
          ...MONTHS.map((_, mi): [number, Cell] => [mi + 1, pivot.byYear[y][mi + 1] || "—"]),
          [13, pivot.yearTotals[i]],
        ]);
        for (let c = 1; c <= 13; c++) moneyInt.push({ r, c });
      });
      const totalR = push([
        [0, "Total"],
        ...pivot.monthTotals.map((v, i): [number, Cell] => [i + 1, v || "—"]),
        [13, pivot.grandTotal],
      ]);
      for (let c = 1; c <= 13; c++) moneyInt.push({ r: totalR, c });
    }

    // Bottom block: contribution history
    push([]);
    push([[0, "CONTRIBUTION HISTORY"]]);
    const headR = push(HISTORY_HEADERS.map((h, i): [number, Cell] => [HISTORY_SPANS[i][0], h]));
    HISTORY_SPANS.forEach(([s, e]) => mergeCols(headR, s, e));

    const amountCol = HISTORY_SPANS[HISTORY_AMOUNT_COL][0];
    buildHistoryBody(d.contributions).forEach((line) => {
      const r = push(line.map((v, i): [number, Cell] => [HISTORY_SPANS[i][0], v]));
      HISTORY_SPANS.forEach(([s, e]) => mergeCols(r, s, e));
      moneyDec.push({ r, c: amountCol });
    });

    const histTotalR = push([
      [HISTORY_SPANS[HISTORY_AMOUNT_COL - 1][0], "Total"],
      [amountCol, summary.totalPaid],
    ]);
    mergeCols(histTotalR, HISTORY_SPANS[HISTORY_AMOUNT_COL][0], HISTORY_SPANS[HISTORY_AMOUNT_COL][1]);
    moneyDec.push({ r: histTotalR, c: amountCol });
  }

  const ws = XLSX.utils.aoa_to_sheet(aoa);
  ws["!merges"] = merges;
  ws["!cols"] = [{ wch: 24 }, ...Array.from({ length: 12 }, () => ({ wch: 12 })), { wch: 30 }];
  applyMoneyFormat(ws, moneyDec, INR_FORMAT);
  applyMoneyFormat(ws, moneyInt, INR_FORMAT_INT);

  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Member Details");
  return wb;
};

// ── PDF ──

const lastY = (doc: jsPDF, fallback: number): number =>
  (doc as DocWithTable).lastAutoTable?.finalY ?? fallback;

// Draws a section heading (adds a page if too close to the bottom). Returns the table startY.
const heading = (doc: jsPDF, label: string, y: number): number => {
  let top = y;
  if (top > doc.internal.pageSize.getHeight() - 35) {
    doc.addPage();
    top = 15;
  }
  doc.setFontSize(11);
  doc.setTextColor(THEME_RGB[0], THEME_RGB[1], THEME_RGB[2]);
  doc.text(label, 14, top);
  doc.setTextColor(0, 0, 0);
  return top + 3;
};

const buildMemberPdf = (d: ExportData): jsPDF => {
  const doc = new jsPDF({ orientation: "landscape", unit: "mm", format: "a4" });
  const summary = summarize(d);

  doc.setFontSize(15);
  doc.text("Member Details", 14, 14);
  doc.setFontSize(9);
  doc.text(
    `${text(d.member.name)} | Staff No: ${text(d.member.staffNo)} | Exported on ${stamp()}`,
    14,
    20
  );

  // Member details: 4-column grid (label, value, label, value)
  const flat = buildSections(d.member).flatMap((s) => s.rows);
  const paired: string[][] = [];
  for (let i = 0; i < flat.length; i += 2) {
    const a = flat[i];
    const b = flat[i + 1];
    paired.push([a[0], a[1], b ? b[0] : "", b ? b[1] : ""]);
  }

  autoTable(doc, {
    startY: 25,
    body: paired,
    theme: "grid",
    styles: { fontSize: 8.5, cellPadding: 2 },
    columnStyles: {
      "0": { fontStyle: "bold", fillColor: SOFT_RGB, cellWidth: 38 },
      "1": { cellWidth: 94 },
      "2": { fontStyle: "bold", fillColor: SOFT_RGB, cellWidth: 38 },
      "3": { cellWidth: 94 },
    },
  });

  // Summary strip
  let y = heading(doc, "Summary", lastY(doc, 25) + 8);
  autoTable(doc, {
    startY: y,
    head: [["Contributions Recorded", "Total Paid", "Total Refund (Approved)", "Last Contribution"]],
    body: [[String(summary.count), rs(summary.totalPaid), rs(summary.totalRefund), summary.lastContribution]],
    styles: { fontSize: 9, cellPadding: 2.5 },
    headStyles: { fillColor: THEME_RGB },
  });

  if (d.contributions.length === 0) {
    doc.setFontSize(9);
    doc.text("No contributions recorded for this member yet.", 14, lastY(doc, y) + 8);
  } else {
    // Monthly summary
    const pivot = buildPivot(d.contributions);
    if (pivot.years.length > 0) {
      y = heading(doc, "Monthly Contribution Summary (amounts in Rs.)", lastY(doc, y) + 8);
      const rightAligned: Record<string, { halign: "right" }> = {};
      for (let c = 1; c <= 13; c++) rightAligned[String(c)] = { halign: "right" };

      autoTable(doc, {
        startY: y,
        head: [["Year", ...MONTHS_SHORT, "Total"]],
        body: pivot.years.map((yr, i) => [
          String(yr),
          ...MONTHS.map((_, mi) => {
            const amt = pivot.byYear[yr][mi + 1];
            return amt ? plain(amt) : DASH;
          }),
          plain(pivot.yearTotals[i]),
        ]),
        foot: [["Grand Total", ...pivot.monthTotals.map((v) => (v ? plain(v) : DASH)), plain(pivot.grandTotal)]],
        showFoot: "lastPage",
        styles: { fontSize: 7, cellPadding: 1.6 },
        headStyles: { fillColor: THEME_RGB },
        footStyles: { fillColor: [241, 245, 249], textColor: [15, 23, 42] },
        columnStyles: { ...rightAligned, "0": { fontStyle: "bold", cellWidth: 22 } },
      });
    }

    // Contribution history
    y = heading(doc, "Contribution History", lastY(doc, y) + 8);
    const body = buildHistoryBody(d.contributions).map((line) =>
      line.map((cell, i) => (i === HISTORY_AMOUNT_COL ? rs(num(cell)) : String(cell)))
    );
    const foot: string[] = HISTORY_HEADERS.map(() => "");
    foot[HISTORY_AMOUNT_COL - 1] = "Total";
    foot[HISTORY_AMOUNT_COL] = rs(summary.totalPaid);

    autoTable(doc, {
      startY: y,
      head: [HISTORY_HEADERS],
      body,
      foot: [foot],
      showFoot: "lastPage",
      styles: { fontSize: 8, cellPadding: 2 },
      headStyles: { fillColor: THEME_RGB },
      footStyles: { fillColor: [241, 245, 249], textColor: [15, 23, 42] },
      columnStyles: { [String(HISTORY_AMOUNT_COL)]: { halign: "right" } },
    });
  }

  // Page numbers
  const pages = doc.getNumberOfPages();
  const w = doc.internal.pageSize.getWidth();
  const h = doc.internal.pageSize.getHeight();
  doc.setFontSize(8);
  for (let p = 1; p <= pages; p++) {
    doc.setPage(p);
    doc.text(`Page ${p} of ${pages}`, w - 14, h - 8, { align: "right" });
  }

  return doc;
};

// ── Buttons ──

interface MemberExportButtonsProps {
  member: MemberExportInfo | null;
  contributions: MemberAccountDetail[];
  approvedRefundTotal: number;
  disabled?: boolean;
  buttonClassName?: string;
}

export const MemberExportButtons: FC<MemberExportButtonsProps> = ({
  member,
  contributions,
  approvedRefundTotal,
  disabled = false,
  buttonClassName = "",
}) => {
  const [busy, setBusy] = useState<"" | ExportKind>("");

  const run = async (kind: ExportKind): Promise<void> => {
    if (busy) return;
    if (!member) {
      toast.error("Member details are not loaded yet.");
      return;
    }
    setBusy(kind);
    try {
      // let the "Exporting..." label paint before the synchronous file build
      await new Promise<void>((resolve) => setTimeout(resolve, 0));

      const data: ExportData = {
        member,
        contributions: Array.isArray(contributions) ? contributions : [],
        approvedRefundTotal,
      };
      const base = fileBase(member);

      if (kind === "xlsx") XLSX.writeFile(buildMemberWorkbook(data), `${base}.xlsx`);
      else buildMemberPdf(data).save(`${base}.pdf`);

      toast.success(kind === "xlsx" ? "Excel exported" : "PDF exported");
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Export failed.");
    } finally {
      setBusy("");
    }
  };

  const items: { kind: ExportKind; label: string; icon: string }[] = [
    { kind: "xlsx", label: "Excel", icon: "bi-file-earmark-excel" },
    { kind: "pdf", label: "PDF", icon: "bi-file-earmark-pdf" },
  ];

  return (
    <>
      {items.map(({ kind, label, icon }) => (
        <button
          key={kind}
          type="button"
          className={buttonClassName}
          onClick={() => void run(kind)}
          disabled={disabled || !member || !!busy}
        >
          <i className={`bi ${icon}`} /> {busy === kind ? "Exporting..." : label}
        </button>
      ))}
    </>
  );
};