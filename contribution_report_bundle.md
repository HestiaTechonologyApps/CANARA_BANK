

## FILE: src\ADMIN-PORTAL\Routes\Route.tsx
```tsx
// Routes/AdminRoutes.tsx
import { Route } from 'react-router-dom';
import DashBoard from '../Pages/Dashboard/DashBoard';
import DashboardHome from '../Pages/Dashboard/DashboardHome'; 
import PageNotFound from '../Pages/Dashboard/PageNotFound';
import ProtectedRoute from '../../PUBLIC-PORTAL/Auth/ProtectedRoute';
import Notifications from '../Pages/Notifications/Notifications';

//Settings
//Branch
import BranchList from '../Pages/Branch/List';
import BranchCreate from '../Pages/Branch/Create';
import BranchEdit from '../Pages/Branch/Edit';
import BranchView from '../Pages/Branch/View';

//Category
import CategoryEdit from '../Pages/Settings/Category/Edit';
import CategoryView from '../Pages/Settings/Category/View';
import CategoryCreate from '../Pages/Settings/Category/Create';
import CategoryList from '../Pages/Settings/Category/List';

//Circle
import CircleList from '../Pages/Circle/List';
import CircleCreate from '../Pages/Circle/Create';
import CircleEdit from '../Pages/Circle/Edit';
import CircleView from '../Pages/Circle/View';

//Company
import CompanyList from '../Pages/Settings/Company/List';
import CompanyCreate from '../Pages/Settings/Company/Create';
import CompanyEdit from '../Pages/Settings/Company/Edit';
import CompanyView from '../Pages/Settings/Company/View';

//Designation
import DesignationList from '../Pages/Settings/Designation/List';
import DesignationCreate from '../Pages/Settings/Designation/Create';
import DesignationEdit from '../Pages/Settings/Designation/Edit';
import DesignationView from '../Pages/Settings/Designation/View';

//Month
import MonthList from '../Pages/Settings/Month/List';
import MonthCreate from '../Pages/Settings/Month/Create';
import MonthEdit from '../Pages/Settings/Month/Edit';
import MonthView from '../Pages/Settings/Month/View';

//ReportEngine
import ReportEngineCreate from '../Pages/Settings/ReportEngine/Create';
import ReportEngineList from '../Pages/Settings/ReportEngine/List';
import ReportEngineEdit from '../Pages/Settings/ReportEngine/Edit';
import ReportEngineView from '../Pages/Settings/ReportEngine/View';

//Report Type
import ReportTypeList from '../Pages/Settings/ReportType/List';
import ReportTypeCreate from '../Pages/Settings/ReportType/Create';
import ReportTypeEdit from '../Pages/Settings/ReportType/Edit';
import ReportTypeView from '../Pages/Settings/ReportType/View';

//State
import StateList from '../Pages/Settings/State/List';
import StateCreate from '../Pages/Settings/State/Create';
import StateEdit from '../Pages/Settings/State/Edit';
import StateView from '../Pages/Settings/State/View';

//Status
import StatusCreate from '../Pages/Settings/Status/Create';
import StatusEdit from '../Pages/Settings/Status/Edit';
import StatusView from '../Pages/Settings/Status/View';
import StatusList from '../Pages/Settings/Status/List';

//User
import UserList from '../Pages/User/List';
import UserCreate from '../Pages/User/Create';
import UserEdit from '../Pages/User/Edit';
import UserView from '../Pages/User/View';

//UserType
import UserTypeList from '../Pages/UserType/List';
import UserTypeCreate from '../Pages/UserType/Create';
import UserTypeEdit from '../Pages/UserType/Edit';
import UserTypeView from '../Pages/UserType/View';

//Year Master
import YearMasterList from '../Pages/YearMaster/List';
import YearMasterCreate from '../Pages/YearMaster/Create';
import YearMasterEdit from '../Pages/YearMaster/Edit';
import YearMasterView from '../Pages/YearMaster/View';

//Contributions
import AccountDirectEntryList from '../Pages/Contributions/AccountDirectEntry/List';
import AccountDirectEntryCreate from '../Pages/Contributions/AccountDirectEntry/Create';
import AccountDirectEntryEdit from '../Pages/Contributions/AccountDirectEntry/Edit';
import AccountDirectEntryView from '../Pages/Contributions/AccountDirectEntry/View';

import DirectPaymentList from '../Pages/Contributions/DirectPay/List';
import DirectPaymentCreate from '../Pages/Contributions/DirectPay/Create';
import DirectPaymentEdit from '../Pages/Contributions/DirectPay/Edit';
import DirectPaymentView from '../Pages/Contributions/DirectPay/View';

import MemberList from '../Pages/Contributions/Member/List';
import MemberCreate from '../Pages/Contributions/Member/Create';
import MemberEdit from '../Pages/Contributions/Member/Edit';
import MemberView from '../Pages/Contributions/Member/View';

//Claims
import DeathClaimList from '../Pages/Claims/DeathClaims/List';
import DeathClaimCreate from '../Pages/Claims/DeathClaims/Create';
import DeathClaimEdit from '../Pages/Claims/DeathClaims/Edit';
import DeathClaimView from '../Pages/Claims/DeathClaims/View';

import RefundContributionList from '../Pages/Claims/Refund/List';
import RefundContributionCreate from '../Pages/Claims/Refund/Create';
import RefundContributionEdit from '../Pages/Claims/Refund/Edit';
import RefundContributionView from '../Pages/Claims/Refund/View';

//CMS
import AttachmentList from '../Pages/Attachment/List';
import AttachmentCreate from '../Pages/Attachment/Create';
import AttachmentEdit from '../Pages/Attachment/Edit';
import AttachmentView from '../Pages/Attachment/View';

import ContactMessageList from '../Pages/CMS/ContactMessages/List';
import ContactMessageView from '../Pages/CMS/ContactMessages/View';

import DailyNewsList from '../Pages/DailyNews/List';
import DailyNewsCreate from '../Pages/DailyNews/Create';
import DailyNewsEdit from '../Pages/DailyNews/Edit';
import DailyNewsView from '../Pages/DailyNews/View';

import ManagingCommitteeList from '../Pages/ManagingCommittee/List';
import ManagingCommitteeCreate from '../Pages/ManagingCommittee/Create';
import ManagingCommitteeEdit from '../Pages/ManagingCommittee/Edit';
import ManagingCommitteeView from '../Pages/ManagingCommittee/View';

import PublicPageList from '../Pages/PublicPage/List';
import PublicPageCreate from '../Pages/PublicPage/Create';
import PublicPageView from '../Pages/PublicPage/View';
import PublicPageEdit from '../Pages/PublicPage/Edit';

import DayQuoteList from '../Pages/DayQuote/List';
import DayQuoteCreate from '../Pages/DayQuote/Create';
import DayQuoteEdit from '../Pages/DayQuote/Edit';
import DayQuoteView from '../Pages/DayQuote/View';

//Report
import ReportsList from '../Pages/Reports/List';
import ReportsCreate from '../Pages/Reports/Create';
import ReportsEdit from '../Pages/Reports/Edit';
import ReportsView from '../Pages/Reports/View';

//Support Ticket
import SupportTicketList from '../Pages/SupportTickets/List';
import SupportTicketCreate from '../Pages/SupportTickets/Create';
import SupportTicketEdit from '../Pages/SupportTickets/Edit';
import SupportTicketView from '../Pages/SupportTickets/View';

//Monthly Contribution
import ContributionMasterCreate from '../Pages/Contributions/MonthlyContribution/Create';
import ContributionMasterList from '../Pages/Contributions/MonthlyContribution/List';
import ContributionMasterView from '../Pages/Contributions/MonthlyContribution/View';
import ContributionMasterEdit from '../Pages/Contributions/MonthlyContribution/Edit';

//Approval
import ContributionMasterApprovalList from '../Pages/Approval/MonthlyContributionList';
import ContributionMasterApprovalView from '../Pages/Approval/MonthlyContributionView';
import UserApprovalView from '../Pages/Approval/UserView';
import ExpenseTypeList from '../Pages/Administration/Expense Type/List';
import ExpenseTypeCreate from '../Pages/Administration/Expense Type/Create';
import ExpenseTypeEdit from '../Pages/Administration/Expense Type/Edit';
import ExpenseTypeView from '../Pages/Administration/Expense Type/View';
import ExpenseMasterList from '../Pages/Administration/Expense Master/List';
import ExpenseMasterCreate from '../Pages/Administration/Expense Master/Create';
import ExpenseMasterEdit from '../Pages/Administration/Expense Master/Edit';
import ExpenseMasterView from '../Pages/Administration/Expense Master/View';
import DirectPaymentApprovalEdit from '../Pages/Approval/DirectPaymentEdit';
import AccountDirectEntryApprovalEdit from '../Pages/Approval/AccountDirectEntryEdit';
import DeathClaimApprovalEdit from '../Pages/Approval/DeathClaimEdit';
import RefundContributionApprovalEdit from '../Pages/Approval/RefundEdit';
import ExpenseMasterApprovalEdit from '../Pages/Approval/ExpenseMasterEdit';


export const adminRoutes = (
  <>
 <Route
  path="/dashboard"
  element={
    <ProtectedRoute allowedRoles={['SystemAdmin', 'Administrator']}>
      <DashBoard />
    </ProtectedRoute>
  }
>
      {/* ✅ INDEX route — renders DashboardHome at exactly "/dashboard" */}
      <Route index element={<DashboardHome />} />

      {/* Settings */}
      <Route path="settings/branch-list" element={<BranchList />} />
      <Route path="settings/branch-create" element={<BranchCreate />} />
      <Route path="settings/branch-edit/:branchId" element={<BranchEdit />} />
      <Route path="settings/branch-view/:branchId" element={<BranchView />} />

      <Route path="settings/category-list" element={<CategoryList />} />
      <Route path="settings/category-create" element={<CategoryCreate />} />
      <Route path="settings/category-edit/:categoryId" element={<CategoryEdit />} />
      <Route path="settings/category-view/:categoryId" element={<CategoryView />} />

      <Route path="settings/circle-list" element={<CircleList />} />
      <Route path="settings/circle-create" element={<CircleCreate />} />
      <Route path="settings/circle-edit/:circleId" element={<CircleEdit />} />
      <Route path="settings/circle-view/:circleId" element={<CircleView />} />

      <Route path="settings/company-list" element={<CompanyList />} />
      <Route path="settings/company-create" element={<CompanyCreate />} />
      <Route path="settings/company-edit/:companyId" element={<CompanyEdit />} />
      <Route path="settings/company-view/:companyId" element={<CompanyView />} />

      <Route path="settings/designation-list" element={<DesignationList />} />
      <Route path="settings/designation-create" element={<DesignationCreate />} />
      <Route path="settings/designation-edit/:designationId" element={<DesignationEdit />} />
      <Route path="settings/designation-view/:designationId" element={<DesignationView />} />

      <Route path="settings/month-list" element={<MonthList />} />
      <Route path="settings/month-create" element={<MonthCreate />} />
      <Route path="settings/month-edit/:monthId" element={<MonthEdit />} />
      <Route path="settings/month-view/:monthId" element={<MonthView />} />

      <Route path="settings/reportEngine-list" element={<ReportEngineList />} />
      <Route path="settings/reportEngine-create" element={<ReportEngineCreate />} />
      <Route path="settings/reportEngine-edit/:reportEngineId" element={<ReportEngineEdit />} />
      <Route path="settings/reportEngine-view/:reportEngineId" element={<ReportEngineView />} />

      <Route path="settings/reportType-list" element={<ReportTypeList />} />
      <Route path="settings/reportType-create" element={<ReportTypeCreate />} />
      <Route path="settings/reportType-edit/:reportTypeId" element={<ReportTypeEdit />} />
      <Route path="settings/reportType-view/:reportTypeId" element={<ReportTypeView />} />

      <Route path="settings/state-list" element={<StateList />} />
      <Route path="settings/state-create" element={<StateCreate />} />
      <Route path="settings/state-edit/:stateId" element={<StateEdit />} />
      <Route path="settings/state-view/:stateId" element={<StateView />} />

      <Route path="settings/status-list" element={<StatusList />} />
      <Route path="settings/status-create" element={<StatusCreate />} />
      <Route path="settings/status-edit/:statusId" element={<StatusEdit />} />
      <Route path="settings/status-view/:statusId" element={<StatusView />} />

      <Route path="settings/user-list" element={<UserList />} />
      <Route path="settings/user-create" element={<UserCreate />} />
      <Route path="settings/user-edit/:userId" element={<UserEdit />} />
      <Route path="settings/user-view/:userId" element={<UserView />} />

      <Route path="settings/usertype-list" element={<UserTypeList />} />
      <Route path="settings/usertype-create" element={<UserTypeCreate />} />
      <Route path="settings/usertype-edit/:userTypeId" element={<UserTypeEdit />} />
      <Route path="settings/usertype-view/:userTypeId" element={<UserTypeView />} />

      <Route path="settings/yearMaster-list" element={<YearMasterList />} />
      <Route path="settings/yearMaster-create" element={<YearMasterCreate />} />
      <Route path="settings/yearMaster-edit/:yearOf" element={<YearMasterEdit />} />
      <Route path="settings/yearMaster-view/:yearOf" element={<YearMasterView />} />

      {/* Contributions */}
      <Route path="contributions/accountDirectEntry-list" element={<AccountDirectEntryList />} />
      <Route path="contributions/accountDirectEntry-create" element={<AccountDirectEntryCreate />} />
      <Route path="contributions/accountDirectEntry-edit/:accountsDirectEntryID" element={<AccountDirectEntryEdit />} />
      <Route path="contributions/accountDirectEntry-view/:accountsDirectEntryID" element={<AccountDirectEntryView />} />
      <Route path="contributions/accountDirectEntry-approve/:accountsDirectEntryID" element={<AccountDirectEntryApprovalEdit />} />

      <Route path="contributions/directpayment-list" element={<DirectPaymentList />} />
      <Route path="contributions/directpayment-create" element={<DirectPaymentCreate />} />
      <Route path="contributions/directpayment-edit/:directPaymentId" element={<DirectPaymentEdit />} />
      <Route path="contributions/directpayment-view/:directPaymentId" element={<DirectPaymentView />} />

      <Route path="contributions/member-list" element={<MemberList />} />
      <Route path="contributions/member-create" element={<MemberCreate />} />
      <Route path="contributions/member-edit/:memberId" element={<MemberEdit />} />
      <Route path="contributions/member-view/:memberId" element={<MemberView />} />

      <Route path="contributions/monthlyContribution-list" element={<ContributionMasterList />} />
      <Route path="contributions/monthlyContribution-create" element={<ContributionMasterCreate />} />
      <Route path="contributions/monthlyContribution-edit/:contributionMasterId" element={<ContributionMasterEdit />} />
      <Route path="contributions/monthlyContribution-view/:contributionMasterId" element={<ContributionMasterView />} />

      {/* Claims */}
      <Route path="claims/deathclaims-list" element={<DeathClaimList />} />
      <Route path="claims/deathclaims-create" element={<DeathClaimCreate />} />
      <Route path="claims/deathclaims-edit/:deathClaimId" element={<DeathClaimEdit />} />
      <Route path="claims/deathclaims-view/:deathClaimId" element={<DeathClaimView />} />

      <Route path="claims/refundcontribution-list" element={<RefundContributionList />} />
      <Route path="claims/refundcontribution-create" element={<RefundContributionCreate />} />
      <Route path="claims/refundcontribution-edit/:refundContributionId" element={<RefundContributionEdit />} />
      <Route path="claims/refundcontribution-view/:refundContributionId" element={<RefundContributionView />} />

      {/* CMS */}
      <Route path="cms/attachments-list" element={<AttachmentList />} />
      <Route path="cms/attachments-create" element={<AttachmentCreate />} />
      <Route path="cms/attachments-edit/:attachmentId" element={<AttachmentEdit />} />
      <Route path="cms/attachments-view/:attachmentId" element={<AttachmentView />} />

      <Route path="cms/contactMessage-list" element={<ContactMessageList />} />
      <Route path="cms/contactMessage-view/:id" element={<ContactMessageView />} />

      <Route path="cms/dailynews-list" element={<DailyNewsList />} />
      <Route path="cms/dailynews-create" element={<DailyNewsCreate />} />
      <Route path="cms/dailynews-edit/:dailyNewsId" element={<DailyNewsEdit />} />
      <Route path="cms/dailynews-view/:dailyNewsId" element={<DailyNewsView />} />

      <Route path="cms/manage-committe-list" element={<ManagingCommitteeList />} />
      <Route path="cms/manage-committe-create" element={<ManagingCommitteeCreate />} />
      <Route path="cms/manage-committe-edit/:managingComiteeId" element={<ManagingCommitteeEdit />} />
      <Route path="cms/manage-committe-view/:managingComiteeId" element={<ManagingCommitteeView />} />

      <Route path="cms/publicPage-list" element={<PublicPageList />} />
      <Route path="cms/publicPage-create" element={<PublicPageCreate />} />
      <Route path="cms/publicPage-view/:publicPageId" element={<PublicPageView />} />
      <Route path="cms/publicPage-edit/:publicPageId" element={<PublicPageEdit />} />

      <Route path="cms/dayquote-list" element={<DayQuoteList />} />
      <Route path="cms/dayquote-create" element={<DayQuoteCreate />} />
      <Route path="cms/dayquote-edit/:dayQuoteId" element={<DayQuoteEdit />} />
      <Route path="cms/dayquote-view/:dayQuoteId" element={<DayQuoteView />} />

      {/* Reports */}
      <Route path="report-list" element={<ReportsList />} />
      <Route path="report-create" element={<ReportsCreate />} />
      <Route path="report-edit/:reportId" element={<ReportsEdit />} />
      <Route path="report-view/:reportId" element={<ReportsView />} />

      {/* Support Tickets */}
      <Route path="supportTickets-list" element={<SupportTicketList />} />
      <Route path="supportTickets-create" element={<SupportTicketCreate />} />
      <Route path="supportTickets-edit/:supportTicketId" element={<SupportTicketEdit />} />
      <Route path="supportTickets-view/:supportTicketId" element={<SupportTicketView />} />

      {/* Approval */}
      <Route path="approval-list" element={<ContributionMasterApprovalList />} />
      <Route path="contributions/approval-view/:masterId" element={<ContributionMasterApprovalView/>} />
      <Route path="approval/user-view/:userId" element={<UserApprovalView/>}/>
      <Route path="contributions/directpayment-approve/:directPaymentId" element={<DirectPaymentApprovalEdit />} />
      <Route path="claims/deathclaims-approve/:deathClaimId" element={<DeathClaimApprovalEdit />} />
      <Route path="claims/refundcontribution-approve/:refundContributionId" element={<RefundContributionApprovalEdit />} />
      <Route path="administration/expensemaster-approve/:expenseMasterId" element={<ExpenseMasterApprovalEdit />} />


      {/* Administration */}
      <Route path="administration/expensemaster-list" element={<ExpenseMasterList />} />
      <Route path="administration/expensemaster-create" element={<ExpenseMasterCreate/>} />
      <Route path="administration/expensemaster-edit/:expenseMasterId" element={<ExpenseMasterEdit />} />
      <Route path="administration/expensemaster-view/:expenseMasterId" element={<ExpenseMasterView />} />


      <Route path="administration/expensetype-list" element={<ExpenseTypeList />} />
      <Route path="administration/expensetype-create" element={<ExpenseTypeCreate />} />
      <Route path="administration/expensetype-edit/:id" element={<ExpenseTypeEdit />} />
      <Route path="administration/expensetype-view/:id" element={<ExpenseTypeView />} />

      <Route path="notifications" element={<Notifications />} />
    </Route>

    {/* Catch-All */}
    <Route path="*" element={<PageNotFound />} />
  </>
);


```

## FILE: src\ADMIN-PORTAL\Pages\Contributions\Member\View.tsx
```tsx
import React, { useEffect, useState, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import MemberService from "../../../Services/Contributions/Member.services";
import type { MemberAccountDetail } from "../../../Types/Contributions/MemberAccountsDetails.types";
import { getFullImageUrl } from "../../../../CONSTANTS/API_ENDPOINTS";
import defaultProfileImage from "../../../Assets/Images/profile.jpg";
import MemberAccountsDetailsService from "../../../Services/Contributions/MemberAccountsDetails.services";
import type { RefundContribution } from "../../../Types/Claims/Refund.types";
import RefundContributionService from "../../../Services/Claims/Refund.services";
import KiduServerTableNavbar from "../../../../Components/KiduServerTableNavbar";

const THEME = "#1B3763";
const THEME_SOFT = "#EEF1F7";
const THEME_ACCENT = "#3D5A80";

const MONTH_NAMES = [
  "", "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

const CONTRIBUTION_HISTORY_EXPORT_COLUMNS = [
  { key: "period", label: "Month / Year" },
  { key: "circleName", label: "Circle" },
  { key: "branchName", label: "Branch" },
  { key: "amount", label: "Amount" },
  { key: "transModeLabel", label: "Trans. Mode" },
  { key: "reference", label: "Reference" },
  { key: "remark", label: "Remark" },
];

const MONTHLY_SUMMARY_EXPORT_COLUMNS = [
  { key: "year", label: "Year" },
  { key: "month", label: "Month" },
  { key: "amount", label: "Amount" },
];

interface MemberDetail {
  memberId?: number;
  staffNo?: string;
  oldStaffNo?: number;
  name?: string;
  gender?: string;
  designationName?: string;
  categoryname?: string;
  branchName?: string;
  dpCode?: string;
  status?: string;
  dobString?: string;
  dojString?: string;
  dojtoSchemeString?: string;
  isRegCompleted?: boolean;
  nominee?: string;
  nomineeRelation?: string;
  nomineeIDentity?: string;
  unionMember?: boolean | string;
  totalRefund?: number;
  profileImageSrc?: string;
  [key: string]: any;
}

const formatDateOnly = (value?: string | null) => {
  if (!value) return "—";
  const d = new Date(value);
  if (isNaN(d.getTime())) return value;
  return d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
};

const formatCurrency = (value?: number) => {
  if (value === undefined || value === null || isNaN(value)) return "—";
  return `₹${value.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
};

const monthLabel = (monthCode?: number) => MONTH_NAMES[monthCode ?? 0] || "—";

const buildMonthlyPivot = (data: MemberAccountDetail[]) => {
  const pivot: Record<number, Record<number, number>> = {};

  data.forEach((c) => {
    if (!pivot[c.yearOf]) pivot[c.yearOf] = {};
    pivot[c.yearOf][c.monthCode] = (pivot[c.yearOf][c.monthCode] || 0) + (c.amount || 0);
  });

  const years = Object.keys(pivot)
    .map(Number)
    .sort((a, b) => a - b);

  return { pivot, years };
};

const statusTone = (status?: string) => {
  const s = (status || "").toLowerCase();
  if (s.includes("active") && !s.includes("inactive")) return { bg: "#E4F5E9", fg: "#1E7A3D" };
  if (s.includes("inactive") || s.includes("closed")) return { bg: "#FBE9E9", fg: "#B3261E" };
  return { bg: THEME_SOFT, fg: THEME };
};

// ── Small presentational pieces ──

const InfoRow: React.FC<{ icon: string; label: string; value: React.ReactNode }> = ({
  icon,
  label,
  value,
}) => (
  <div className="mv-info-row">
    <div className="mv-info-icon">
      <i className={`bi ${icon}`} />
    </div>
    <div className="mv-info-text">
      <div className="mv-info-label">{label}</div>
      <div className="mv-info-value">{value ?? "—"}</div>
    </div>
  </div>
);

const SectionCard: React.FC<{ title: string; icon: string; children: React.ReactNode }> = ({
  title,
  icon,
  children,
}) => (
  <div className="mv-card">
    <div className="mv-card-header">
      <i className={`bi ${icon}`} />
      <span>{title}</span>
    </div>
    <div className="mv-card-body">{children}</div>
  </div>
);

// ── Main component ─────────────────────

const MemberView: React.FC = () => {
  const { memberId } = useParams<{ memberId: string }>();
  const navigate = useNavigate();

  const [member, setMember] = useState<MemberDetail | null>(null);
  const [contributions, setContributions] = useState<MemberAccountDetail[]>([]);
  const [loading, setLoading] = useState(true);
  const [contribLoading, setContribLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  const [approvedRefundTotal, setApprovedRefundTotal] = useState(0);

  const loadMember = useCallback(async () => {
    if (!memberId) return;
    setLoading(true);
    setError(null);
    try {
      const response = await MemberService.getMemberById(Number(memberId));
      const value = response?.value ?? response;

      if (value) {
        value.profileImageSrc = value.profileImageSrc
          ? getFullImageUrl(value.profileImageSrc)
          : defaultProfileImage;
        value.dobString = formatDateOnly(value.dobString);
        value.dojString = formatDateOnly(value.dojString);
        value.dojtoSchemeString = formatDateOnly(value.dojtoSchemeString);
      }
      setMember(value ? (value as unknown as MemberDetail) : null);
    } catch (err) {
      console.error(err);
      setError("Could not load member details. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [memberId]);

  const loadContributions = useCallback(async () => {
    if (!memberId) return;
    setContribLoading(true);
    try {
      const data = await MemberAccountsDetailsService.getById(Number(memberId));
      const sorted = [...data].sort((a, b) => {
        if (b.yearOf !== a.yearOf) return b.yearOf - a.yearOf;
        return b.monthCode - a.monthCode;
      });
      setContributions(sorted);
    } catch (err) {
      console.error(err);
    } finally {
      setContribLoading(false);
    }
  }, [memberId]);

  const loadApprovedRefundTotal = useCallback(async () => {
    if (!memberId) return;
    try {
      const response = await RefundContributionService.getRefundContributionByMemberId(
        Number(memberId)
      );
      const rawValue = response.value;
      const refunds: RefundContribution[] = Array.isArray(rawValue)
        ? rawValue
        : rawValue
          ? [rawValue as unknown as RefundContribution]
          : [];

      const total = refunds
        .filter((r) => r.approvedDate && r.isApproved)
        .reduce((sum, r) => sum + (r.amount || 0), 0);

      setApprovedRefundTotal(total);
    } catch (err) {
      console.error("Failed to load refund contributions for member:", err);
    }
  }, [memberId]);

  useEffect(() => {
    loadMember();
    loadContributions();
    loadApprovedRefundTotal();
  }, [loadMember, loadContributions, loadApprovedRefundTotal]);

  const handleEdit = () => {
    navigate(`/dashboard/contributions/member-edit/${memberId}`);
  };

  const handleDelete = async () => {
    const result = await Swal.fire({
      title: "Delete this member?",
      text: "This action cannot be undone.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Delete",
      cancelButtonText: "Cancel",
      confirmButtonColor: "#B3261E",
      cancelButtonColor: THEME,
      customClass: { popup: "mv-swal-popup" },
    });

    if (!result.isConfirmed || !memberId) return;

    setDeleting(true);
    try {
      await MemberService.deleteMember(Number(memberId));
      await Swal.fire({
        title: "Deleted",
        text: "The member has been removed.",
        icon: "success",
        confirmButtonColor: THEME,
      });
      navigate("/dashboard/contributions/member-list");
    } catch (err) {
      console.error(err);
      Swal.fire({
        title: "Delete failed",
        text: "Something went wrong while deleting this member.",
        icon: "error",
        confirmButtonColor: THEME,
      });
    } finally {
      setDeleting(false);
    }
  };

  const totalContribution = contributions.reduce((sum, c) => sum + (c.amount || 0), 0);
  const lastContribution = contributions[0];
  const { pivot: monthlyPivot, years: monthlyYears } = buildMonthlyPivot(contributions);

  // Flattened, export-friendly versions of the two tables
  const contributionHistoryExportData = contributions.map((c) => ({
    period: `${monthLabel(c.monthCode)} ${c.yearOf}`,
    circleName: c.circleName || "—",
    branchName: c.branchName || "—",
    amount: c.amount || 0,
    transModeLabel: `Mode ${c.transMode}`,
    reference: c.reference || "—",
    remark: c.remark || "—",
  }));

  const monthlySummaryExportData = monthlyYears.flatMap((year) =>
    MONTH_NAMES.slice(1)
      .map((m, idx) => {
        const monthCode = idx + 1;
        const amt = monthlyPivot[year]?.[monthCode];
        return amt ? { year, month: m, amount: amt } : null;
      })
      .filter((row): row is { year: number; month: string; amount: number } => row !== null)
  );

  if (loading) {
    return (
      <div className="mv-loading">
        <div className="mv-spinner" />
        <span>Loading member details...</span>
      </div>
    );
  }

  if (error || !member) {
    return (
      <div className="mv-error">
        <i className="bi bi-exclamation-triangle" />
        <p>{error || "Member not found."}</p>
        <button className="mv-btn mv-btn-outline" onClick={() => navigate("/dashboard/contributions/member-list")}>
          Back to list
        </button>
      </div>
    );
  }

  const tone = statusTone(member.status);

  return (
    <div className="mv-wrapper">
    <style>{`
  .mv-wrapper { font-family: 'Segoe UI', system-ui, sans-serif; color: #1F2937; padding-bottom: 40px; }
  .mv-loading, .mv-error {
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    min-height: 300px; gap: 12px; color: ${THEME}; font-size: 15px;
  }
  .mv-spinner {
    width: 34px; height: 34px; border: 3px solid ${THEME_SOFT}; border-top-color: ${THEME};
    border-radius: 50%; animation: mv-spin 0.8s linear infinite;
  }
  @keyframes mv-spin { to { transform: rotate(360deg); } }
  .mv-error i { font-size: 28px; color: #B3261E; }

  .mv-topbar { display: flex; justify-content: flex-end; gap: 10px; margin-bottom: 16px; }
  .mv-btn {
    display: inline-flex; align-items: center; gap: 6px; padding: 8px 16px;
    border-radius: 8px; font-size: 13.5px; font-weight: 600; border: 1px solid transparent;
    cursor: pointer; transition: all 0.15s ease;
  }
  .mv-btn:disabled { opacity: 0.6; cursor: not-allowed; }
  .mv-btn-outline { background: #fff; color: ${THEME}; border-color: ${THEME}33; }
  .mv-btn-outline:hover { background: ${THEME_SOFT}; }
  .mv-btn-primary { background: ${THEME}; color: #fff; }
  .mv-btn-primary:hover { background: ${THEME_ACCENT}; }
  .mv-btn-danger { background: #fff; color: #B3261E; border-color: #B3261E33; }
  .mv-btn-danger:hover { background: #FBE9E9; }

  /* ── Header ── */
  .mv-header {
    display: flex; align-items: center; gap: 24px;
    background: linear-gradient(135deg, ${THEME} 0%, ${THEME_ACCENT} 100%);
    border-radius: 16px; padding: 26px 30px; color: #fff; margin-bottom: 22px;
    box-shadow: 0 6px 20px rgba(27,55,99,0.28);
    flex-wrap: wrap;
  }
  .mv-avatar {
    width: 92px; height: 92px; border-radius: 50%; object-fit: cover;
    border: 3px solid rgba(255,255,255,0.65); flex-shrink: 0;
    box-shadow: 0 3px 10px rgba(0,0,0,0.2);
  }
  .mv-header-name { font-size: 22px; font-weight: 700; margin: 0; line-height: 1.2; }
  .mv-header-sub { font-size: 13.5px; opacity: 0.85; margin-top: 4px; }
  .mv-status-badge {
    display: inline-flex; align-items: center; gap: 5px; margin-top: 10px;
    padding: 4px 12px; border-radius: 999px; font-size: 12px; font-weight: 700;
    background: ${tone.bg}; color: ${tone.fg};
  }

  .mv-stats-row { display: flex; gap: 14px; margin-left: auto; flex-wrap: wrap; }
  .mv-stat {
    background: rgba(255,255,255,0.14); border-radius: 12px; padding: 12px 20px;
    text-align: center; min-width: 130px;
  }
  .mv-stat-label { font-size: 11px; text-transform: uppercase; letter-spacing: 0.05em; opacity: 0.85; }
  .mv-stat-value { font-size: 19px; font-weight: 800; margin-top: 3px; }

  /* ── Info cards grid ── */
  .mv-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 16px; margin-bottom: 20px; }

  .mv-card { background: #fff; border-radius: 14px; border: 1px solid #E5E9F0; overflow: hidden; box-shadow: 0 1px 3px rgba(16,24,40,0.04); }
  .mv-card-header {
    display: flex; align-items: center; gap: 8px; padding: 13px 18px; background: ${THEME_SOFT};
    color: ${THEME}; font-weight: 700; font-size: 13px; text-transform: uppercase; letter-spacing: 0.04em;
  }
  .mv-card-body { padding: 6px 18px 10px; }

  .mv-info-row { display: flex; align-items: flex-start; gap: 12px; padding: 9px 0; border-bottom: 1px dashed #EEF1F5; }
  .mv-info-row:last-child { border-bottom: none; }
  .mv-info-icon {
    width: 30px; height: 30px; border-radius: 8px; background: ${THEME_SOFT}; color: ${THEME};
    display: flex; align-items: center; justify-content: center; flex-shrink: 0; font-size: 14px;
  }
  .mv-info-label { font-size: 11px; color: #8792A2; text-transform: uppercase; letter-spacing: 0.04em; }
  .mv-info-value { font-size: 14.5px; font-weight: 600; color: #1F2937; margin-top: 2px; }

  .mv-boolean-yes { color: #1E7A3D; font-weight: 700; }
  .mv-boolean-no { color: #B3261E; font-weight: 700; }

  /* ── Shared section wrapper ── */
  .mv-contrib-section, .mv-monthly-section {
    background: #fff; border-radius: 14px; border: 1px solid #E5E9F0; overflow: hidden;
    box-shadow: 0 1px 3px rgba(16,24,40,0.04);
  }
  .mv-monthly-section { margin-top: 20px; margin-bottom: 20px; }

  .mv-contrib-header {
    display: flex; align-items: center; justify-content: space-between; padding: 14px 22px;
    background: ${THEME_SOFT}; color: ${THEME};
  }
  .mv-contrib-header-title { font-weight: 700; font-size: 14.5px; display: flex; align-items: center; gap: 8px; }
  .mv-contrib-total {
    font-size: 13.5px; font-weight: 800; background: ${THEME}; color: #fff;
    padding: 5px 14px; border-radius: 999px;
  }

  .mv-table-wrap { overflow-x: auto; }
  table.mv-table { width: 100%; border-collapse: collapse; font-size: 13.5px; }
  table.mv-table thead th {
    text-align: left; padding: 11px 16px; background: #F8FAFC; color: #64748B;
    font-size: 11px; text-transform: uppercase; letter-spacing: 0.04em; border-bottom: 1px solid #E5E9F0; white-space: nowrap;
  }
  table.mv-table tbody td { padding: 12px 16px; border-bottom: 1px solid #F1F3F7; white-space: nowrap; vertical-align: middle; }
  table.mv-table tbody tr:nth-child(even) { background: #FAFBFD; }
  table.mv-table tbody tr:hover { background: ${THEME_SOFT}; }
  table.mv-table tbody tr:last-child td { border-bottom: none; }
  .mv-amount { font-weight: 700; color: ${THEME}; }

  /* Month/Year badge — Contribution History */
  .mv-month-year-badge {
    display: inline-flex; align-items: center; justify-content: center;
    padding: 5px 12px; border-radius: 7px; background: ${THEME_SOFT}; color: ${THEME};
    font-size: 12.5px; font-weight: 800; letter-spacing: 0.02em;
    border: 1px solid ${THEME}22;
  }

  .mv-empty-contrib {
    display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 42px 20px; color: #9AA5B1;
  }
  .mv-empty-contrib i { font-size: 26px; }

    .mv-contrib-loading { display: flex; align-items: center; gap: 8px; padding: 30px; color: ${THEME}; font-size: 13.5px; }
  .mv-contrib-loading .mv-spinner { width: 20px; height: 20px; border-width: 2px; }

  .mv-export-wrap { display: flex; align-items: center; height: 32px; }
  .mv-export-wrap, .mv-export-wrap * { margin: 0 !important; }
  .mv-export-wrap button {
    height: 32px !important; box-sizing: border-box !important; padding: 0 12px !important;
    border-radius: 10px !important; font-size: 12px !important; font-weight: 600 !important;
    line-height: 1 !important; display: flex !important; align-items: center !important;
  }

  /* ── Monthly summary table ── */
 

  /* Header badge — Year / month abbreviations */
  .mv-header-badge {
    display: inline-block;
    padding: 5px 11px;
    border-radius: 7px;
    background: ${THEME};
    color: #fff;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.03em;
  }

  /* Year column badge — body rows */
  .mv-year-badge {
    display: inline-block;
    padding: 5px 14px;
    border-radius: 7px;
    background: ${THEME};
    color: #fff;
    font-size: 13px;
    font-weight: 800;
    box-shadow: 0 1px 3px rgba(27,55,99,0.3);
  }
/* ── Monthly summary: table (months across top, years down the side) ── */
.mv-summary-table-wrap {
  overflow-x: auto;
  padding: 4px 4px 16px;
}

table.mv-summary-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 12.5px;
  min-width: 900px; /* keeps 12 month columns + year/total legible; scrolls on narrow screens */
}

table.mv-summary-table thead th {
  text-align: center;
  padding: 10px 8px;
  background: ${THEME_SOFT};
  color: ${THEME};
  font-size: 11px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  border-bottom: 2px solid ${THEME}33;
  white-space: nowrap;
}

table.mv-summary-table thead th.mv-summary-year-head {
  text-align: left;
  padding-left: 18px;
}

table.mv-summary-table thead th.mv-summary-total-head {
  background: ${THEME};
  color: #fff;
}

table.mv-summary-table tbody td {
  text-align: center;
  padding: 10px 8px;
  border-bottom: 1px solid #F1F3F7;
  white-space: nowrap;
}

table.mv-summary-table tbody tr:nth-child(even) { background: #FAFBFD; }
table.mv-summary-table tbody tr:hover { background: ${THEME_SOFT}; }
table.mv-summary-table tbody tr:last-child td { border-bottom: none; }

.mv-summary-year-cell {
  text-align: left !important;
  padding-left: 18px !important;
  font-weight: 800;
  color: #fff;
  background: ${THEME};
}

.mv-summary-total-cell {
  font-weight: 800;
  color: ${THEME};
  background: ${THEME_SOFT};
}

.mv-summary-cell.is-paid { color: ${THEME}; font-weight: 500; }
.mv-summary-cell.is-empty { color: #C7CDD6; font-weight: 400; }
  
`}</style>

      <div className="mv-topbar">
        <button className="mv-btn mv-btn-outline" onClick={() => navigate("/dashboard/contributions/member-list")}>
          <i className="bi bi-arrow-left" /> Back
        </button>
        <button className="mv-btn mv-btn-primary" onClick={handleEdit}>
          <i className="bi bi-pencil" /> Edit
        </button>
        <button className="mv-btn mv-btn-danger" onClick={handleDelete} disabled={deleting}>
          <i className="bi bi-trash" /> {deleting ? "Deleting..." : "Delete"}
        </button>
      </div>

      <div className="mv-header">
        <img
          src={member.profileImageSrc || defaultProfileImage}
          alt={member.name}
          className="mv-avatar"
        />
        <div>
          <h2 className="mv-header-name">{member.name || "—"}</h2>
          <div className="mv-header-sub">
            Staff No: {member.staffNo || "—"} &nbsp;·&nbsp; Member ID: {member.memberId ?? "—"}
          </div>
          <div className="mv-status-badge">
            <i className="bi bi-activity" /> {member.status || "Unknown"}
          </div>
        </div>

        <div className="mv-stats-row">
          <div className="mv-stat">
            <div className="mv-stat-label">Contributions</div>
            <div className="mv-stat-value">{contributions.length}</div>
          </div>
          <div className="mv-stat">
            <div className="mv-stat-label">Total Paid</div>
            <div className="mv-stat-value">{formatCurrency(totalContribution)}</div>
          </div>
          <div className="mv-stat">
            <div className="mv-stat-label">Total Refund</div>

            <div className="mv-stat-value">{formatCurrency(approvedRefundTotal)}</div>
          </div>
        </div>
      </div>

      <div className="mv-grid">
        <SectionCard title="Personal Details" icon="bi-person-vcard">
          <InfoRow icon="bi-gender-ambiguous" label="Gender" value={member.gender} />
          <InfoRow icon="bi-calendar" label="Date of Birth" value={member.dobString} />
          <InfoRow icon="bi-hash" label="DP Code" value={member.dpCode} />
          <InfoRow icon="bi-person-badge" label="Old Staff No" value={member.oldStaffNo} />
        </SectionCard>

        <SectionCard title="Employment Details" icon="bi-briefcase">
          <InfoRow icon="bi-briefcase" label="Designation" value={member.designationName} />
          <InfoRow icon="bi-ui-checks-grid" label="Category" value={member.categoryname} />
          <InfoRow icon="bi-building" label="Branch" value={member.branchName} />
        </SectionCard>

        <SectionCard title="Scheme Details" icon="bi-calendar-check">
          <InfoRow icon="bi-calendar-check" label="Date of Joining" value={member.dojString} />
          <InfoRow icon="bi-calendar-event" label="DOJ to Scheme" value={member.dojtoSchemeString} />
          <InfoRow
            icon="bi-clipboard-check"
            label="Registration Completed"
            value={
              member.isRegCompleted ? (
                <span className="mv-boolean-yes">Yes</span>
              ) : (
                <span className="mv-boolean-no">No</span>
              )
            }
          />
          <InfoRow
            icon="bi-patch-check"
            label="Union Member"
            value={
              typeof member.unionMember === "boolean" ? (
                member.unionMember ? (
                  <span className="mv-boolean-yes">Yes</span>
                ) : (
                  <span className="mv-boolean-no">No</span>
                )
              ) : (
                member.unionMember || "—"
              )
            }
          />
        </SectionCard>

        <SectionCard title="Nominee Details" icon="bi-person-heart">
          <InfoRow icon="bi-person-heart" label="Nominee" value={member.nominee} />
          <InfoRow icon="bi-people" label="Relation" value={member.nomineeRelation} />
          <InfoRow icon="bi-person-badge" label="Nominee Identity" value={member.nomineeIDentity} />
        </SectionCard>
      </div>

     {/* <div className="mv-monthly-section">
  <div className="mv-contrib-header">
    <div className="mv-contrib-header-title">
      <i className="bi bi-calendar3" /> Monthly Contribution Summary
    </div>
  </div> */}
  <div className="mv-monthly-section">
  <div className="mv-contrib-header">
    <div className="mv-contrib-header-title">
      <i className="bi bi-calendar3" /> Monthly Contribution Summary
    </div>
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
    {!contribLoading && monthlyYears.length > 0 && (
      <div className="mv-contrib-total">{formatCurrency(totalContribution)} total</div>
    )}
    {!contribLoading && monthlySummaryExportData.length > 0 && (
        <div className="mv-export-wrap">
          <KiduServerTableNavbar
            data={monthlySummaryExportData}
            columns={MONTHLY_SUMMARY_EXPORT_COLUMNS}
            title={`Monthly_Summary_${member.staffNo ?? member.memberId ?? ""}`}
            showExportButtons={true}
            showRowsPerPageSelector={false}
            rowsPerPage={monthlySummaryExportData.length}
            onRowsPerPageChange={() => {}}
            rowsPerPageOptions={[monthlySummaryExportData.length]}
            showFilter={false}
            filterColumns={[]}
            onFilterChange={() => {}}
            initialFilters={{}}
          />
        </div>
      )}
    </div>
  </div>
  {contribLoading ? (
    <div className="mv-contrib-loading">
      <div className="mv-spinner" /> Loading contributions...
    </div>
  ) : monthlyYears.length === 0 ? (
    <div className="mv-empty-contrib">
      <i className="bi bi-inbox" />
      <span>No contributions recorded for this member yet.</span>
    </div>
  ) : (
    <div className="mv-summary-table-wrap">
      <table className="mv-summary-table">
        <thead>
          <tr>
            <th className="mv-summary-year-head">Year</th>
            {MONTH_NAMES.slice(1).map((m) => (
              <th key={m}>{m.slice(0, 3)}</th>
            ))}
            <th className="mv-summary-total-head">Total</th>
          </tr>
        </thead>
        <tbody>
          {monthlyYears.map((year) => {
            const yearData = monthlyPivot[year] || {};
            const yearTotal = Object.values(yearData).reduce((sum, amt) => sum + amt, 0);

            return (
              <tr key={year}>
                <td className="mv-summary-year-cell">{year}</td>
                {MONTH_NAMES.slice(1).map((m, idx) => {
                  const monthCode = idx + 1;
                  const amt = yearData[monthCode];
                  return (
                    <td key={m} className={`mv-summary-cell ${amt ? "is-paid" : "is-empty"}`}>
                      {amt ? formatCurrency(amt) : "—"}
                    </td>
                  );
                })}
                <td className="mv-summary-total-cell">{formatCurrency(yearTotal)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  )}
</div>  

      <div className="mv-contrib-section">
        <div className="mv-contrib-header">
          <div className="mv-contrib-header-title">
            <i className="bi bi-cash-stack" /> Contribution History
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          {!contribLoading && contributions.length > 0 && (
            <div className="mv-contrib-total">{formatCurrency(totalContribution)} total</div>
          )}
          {!contribLoading && contributionHistoryExportData.length > 0 && (
              <div className="mv-export-wrap">
                <KiduServerTableNavbar
                  data={contributionHistoryExportData}
                  columns={CONTRIBUTION_HISTORY_EXPORT_COLUMNS}
                  title={`Contribution_History_${member.staffNo ?? member.memberId ?? ""}`}
                  showExportButtons={true}
                  showRowsPerPageSelector={false}
                  rowsPerPage={contributionHistoryExportData.length}
                  onRowsPerPageChange={() => {}}
                  rowsPerPageOptions={[contributionHistoryExportData.length]}
                  showFilter={false}
                  filterColumns={[]}
                  onFilterChange={() => {}}
                  initialFilters={{}}
                />
              </div>
            )}
          </div>
        </div>

        {contribLoading ? (
          <div className="mv-contrib-loading">
            <div className="mv-spinner" /> Loading contributions...
          </div>
        ) : contributions.length === 0 ? (
          <div className="mv-empty-contrib">
            <i className="bi bi-inbox" />
            <span>No contributions recorded for this member yet.</span>
          </div>
        ) : (
          <div className="mv-table-wrap">
            <table className="mv-table">
              <thead>
                <tr>
                  <th>Month / Year</th>
                  <th>Circle</th>
                  <th>Branch</th>
                  <th>Amount</th>
                  <th>Trans. Mode</th>
                  <th>Reference</th>
                  <th>Remark</th>
                </tr>
              </thead>
              <tbody>
                {contributions.map((c) => (
                  <tr key={c.accountId}>
                    {/* <td>{monthLabel(c.monthCode)} {c.yearOf}</td> */}
                    <td>
                      <span className="mv-month-year-badge">
                        {monthLabel(c.monthCode).slice(0, 3)} {c.yearOf}
                      </span>
                    </td>
                    <td>{c.circleName || "—"}</td>
                    <td>{c.branchName || "—"}</td>
                    <td className="mv-amount">{formatCurrency(c.amount)}</td>
                    {/* No transMode enum provided — showing raw code; swap for a label map if available */}
                    <td>Mode {c.transMode}</td>
                    <td>{c.reference || "—"}</td>
                    <td>{c.remark || "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {lastContribution && (
          <div style={{ padding: "10px 20px", fontSize: 12.5, color: "#8792A2", borderTop: "1px solid #F1F3F7" }}>
            Last contribution: {monthLabel(lastContribution.monthCode)} {lastContribution.yearOf} — {formatCurrency(lastContribution.amount)}
          </div>
        )}
      </div>
    </div>
  );
};

export default MemberView;
```

## FILE: src\ADMIN-PORTAL\Pages\Contributions\MonthlyContribution\View.tsx
```tsx
import ReactDOM from "react-dom";
import React, { useEffect, useState, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import MemberService from "../../../Services/Contributions/Member.services";
import BranchService from "../../../Services/Settings/Branch.services";
import CircleService from "../../../Services/Settings/Circle.services";
import ContributionDetailService from "../../../Services/Contributions/ContributionDetail.services";
import type { Branch } from "../../../Types/Settings/Branch.types";
import type { Circle } from "../../../Types/Settings/Circle.types";
import type { Member } from "../../../Types/Contributions/Member.types";
import BranchPopup from "../../Branch/BranchPopup";
import CirclePopup from "../../Circle/CirclePopup";
import StatePopup from "../../Settings/State/StatePopup";
import DesignationPopup from "../../Settings/Designation/DesignationPopup";
import CategoryPopup from "../../Settings/Category/CategoryPopup";
import StatusPopup from "../../Settings/Status/StatusPopup";
import type { State } from "../../../Types/Settings/States.types";
import type { Designation } from "../../../Types/Settings/Designation.types";
import type { Category } from "../../../Types/Settings/Category.types";
import type { Status } from "../../../Types/Settings/Status.types";
import type {
  ContributionDetail,
  ContributionReportType,
  MonthlyContributionMaster,
} from "../../../Types/Contributions/MonthlyContributionMasters.types";
import MonthlyContributionMasterService from "../../../Services/Contributions/MonthlyContributionMasters.services";
import MonthlyContributionService from "../../../Services/Contributions/MonthlyContribution.services";
import ContributionMasterService from "../../../Services/Contributions/ContributionMaster.services";
import UserService from "../../../Services/Settings/User.services";
import { ExportButtons } from "../../../Utils/ContributionExport";
import toast from "react-hot-toast";

const fmt = (n: number | string) => {
  const num = typeof n === "string" ? parseFloat(n) : n;
  return `₹\u202F${(num || 0).toLocaleString("en-IN", { minimumFractionDigits: 0 })}`;
};
const fmtDate = (v: string | null | undefined) =>
  v && v !== ""
    ? new Date(v).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    })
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
const initials = (name: string) =>
  name.split(" ").slice(0, 2).map((w) => w[0]).join("").toUpperCase();
const AVATAR_COLORS = [
  "#1B3763", "#0f5a8e", "#0d7377", "#14a085",
  "#2c3e7a", "#6b3fa0", "#8e3b46", "#3b6b8e",
];
const avatarColor = (name: string) =>
  AVATAR_COLORS[name.charCodeAt(0) % AVATAR_COLORS.length];

const CURRENT_USER_ID = 1;

const PARK_ELIGIBLE_REPORT_TYPES: ContributionReportType[] = [
  "NEWMEMBERS",
  "WRONGBRANCH",
  "WRONGCIRCLE",
];

let _toastContainer: HTMLDivElement | null = null;

const showToast = (
  title: string,
  message: string,
  blockers?: Array<{ label: string; icon: string; accent: string; count: number }>
) => {
  if (!_toastContainer) {
    _toastContainer = document.createElement("div");
    Object.assign(_toastContainer.style, {
      position: "fixed",
      top: "20px",
      right: "20px",
      zIndex: "99999",
      display: "flex",
      flexDirection: "column",
      gap: "8px",
      pointerEvents: "none",
      fontFamily: "'Sora', sans-serif",
    });
    document.body.appendChild(_toastContainer);
  }

  const toast = document.createElement("div");
  Object.assign(toast.style, {
    background: "#fff",
    border: "1px solid #e2e8f0",
    borderLeft: "3px solid #f59e0b",
    borderRadius: "12px",
    padding: "14px 16px",
    minWidth: "300px",
    maxWidth: "380px",
    boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
    pointerEvents: "all",
    animation: "toastIn 0.25s ease both",
    cursor: "default",
  });

  const pillsHtml =
    blockers && blockers.length
      ? `<div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:8px">
          ${blockers
        .map(
          (b) =>
            `<span style="font-size:10px;font-weight:700;padding:2px 9px;border-radius:99px;
                  background:${b.accent}18;color:${b.accent};border:1px solid ${b.accent}40;white-space:nowrap">
                  ${b.icon} ${b.count.toLocaleString()} ${b.label}
                </span>`
        )
        .join("")}
        </div>`
      : "";

  toast.innerHTML = `
    <div style="display:flex;align-items:flex-start;gap:10px">
      <div style="font-size:20px;flex-shrink:0;margin-top:1px">🔒</div>
      <div style="flex:1">
        <div style="font-size:13px;font-weight:800;color:#0f172a;margin-bottom:3px">${title}</div>
        <div style="font-size:12px;color:#64748b;line-height:1.5">${message}</div>
        ${pillsHtml}
      </div>
      <button onclick="this.closest('[data-toast]').remove()" style="background:none;border:none;cursor:pointer;color:#94a3b8;font-size:16px;padding:0;line-height:1;margin-top:-1px;flex-shrink:0">✕</button>
    </div>`;
  toast.setAttribute("data-toast", "1");
  _toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.style.animation = "toastOut 0.2s ease forwards";
    setTimeout(() => toast.remove(), 200);
  }, 5000);
};

const STYLE_TAG = `
  @import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap');
  @keyframes fadeUp  { from{opacity:0;transform:translateY(14px)} to{opacity:1;transform:translateY(0)} }
  @keyframes fadeIn  { from{opacity:0} to{opacity:1} }
  @keyframes slideUp { from{opacity:0;transform:translateY(40px)} to{opacity:1;transform:translateY(0)} }
  @keyframes spin    { to{transform:rotate(360deg)} }
  @keyframes toastIn  { from{opacity:0;transform:translateX(60px)} to{opacity:1;transform:translateX(0)} }
  @keyframes toastOut { from{opacity:1;transform:translateX(0)} to{opacity:0;transform:translateX(60px)} }
  .cmv-card:hover { border-color:#1B3763!important;box-shadow:0 4px 18px rgba(27,55,99,.11)!important;transform:translateY(-1px)!important; }
  .cmv-card:hover .cmv-card-amount { color:#0d7377!important; }
  .cmv-filter-btn:hover { background:rgba(27,55,99,.07)!important; }
  .cmv-page-btn:hover:not(:disabled) { background:#1B3763!important;color:#fff!important; }
  .cmv-back:hover { background:rgba(27,55,99,.08)!important; }
  .cmv-sort:hover { border-color:#1B3763!important;color:#1B3763!important; }
  input.cmv-search:focus { border-color:#1B3763!important;box-shadow:0 0 0 3px rgba(27,55,99,.1)!important; }
  .cmv-tab:hover { color:#1B3763!important; }
  .cmv-list-row:hover { background:#f8fafc!important; }
  .rpt-tab:hover { background:rgba(27,55,99,.06)!important; }
  .rpt-action-btn:hover { opacity:.85!important;transform:translateY(-1px)!important; }
  .modal-input:focus { border-color:#1B3763!important;box-shadow:0 0 0 3px rgba(27,55,99,0.1)!important;outline:none!important; }
  .modal-popup-btn:hover { border-color:#1B3763!important;background:#f0f4ff!important; }
  .modal-close-btn:hover { background:#fee2e2!important;color:#dc2626!important; }
  .modal-submit-btn:hover { opacity:0.9!important;transform:translateY(-1px)!important; }
  .modal-cancel-btn:hover { background:#f1f5f9!important; }
  .fwd-btn:hover:not([data-blocked]):not(:disabled) { background:#0f5a8e!important;transform:translateY(-2px)!important;box-shadow:0 6px 20px rgba(27,55,99,.35)!important; }
  .fwd-btn[data-blocked]:hover { background:rgba(255,255,255,0.18)!important;color:rgba(255,255,255,0.6)!important; }
  .fwd-confirm-yes:hover { background:#dc2626!important;transform:translateY(-1px)!important; }
  .fwd-confirm-no:hover  { background:#334155!important;transform:translateY(-1px)!important; }
  .park-btn:hover:not(:disabled) { opacity:.82!important;transform:translateY(-1px)!important; }
  .unpark-btn:hover:not(:disabled) { opacity:.82!important;transform:translateY(-1px)!important; }
  .delete-master-btn:hover { background:rgba(239,68,68,0.2)!important;border-color:rgba(239,68,68,0.65)!important; }
  .del-confirm-yes:hover { background:#b91c1c!important;transform:translateY(-1px)!important; }
  .del-confirm-no:hover { background:#334155!important;transform:translateY(-1px)!important; }

.cmv-export-wrap { display: flex; align-items: center; height: 32px; }
.cmv-export-wrap,
.cmv-export-wrap * {
  margin: 0 !important;
}
.cmv-export-wrap button {
  height: 32px !important;
  box-sizing: border-box !important;
  padding: 0 12px !important;
  border-radius: 10px !important;
  font-size: 12px !important;
  font-weight: 600 !important;
  font-family: 'Sora', sans-serif !important;
  line-height: 1 !important;
  display: flex !important;
  align-items: center !important;
}
`;

const REPORT_TABS: Array<{
  type: ContributionReportType;
  label: string;
  icon: string;
  accent: string;
  description: string;
  actionLabel?: string;
  modalType?: "member" | "branch" | "circle";
  blocksForward?: boolean;
}> = [
    { type: "NEWMEMBERS", label: "New Members", icon: "👤", accent: "#0d7377", description: "Staff found in this file who are not yet registered as members.", actionLabel: "+ Create Member", modalType: "member", blocksForward: true },
    { type: "WRONGBRANCH", label: "Wrong Branch", icon: "🏢", accent: "#e67e22", description: "Records where the DP code doesn't match any known branch.", actionLabel: "+ Create Branch", modalType: "branch", blocksForward: true },
    { type: "WRONGCIRCLE", label: "Wrong Circle", icon: "⭕", accent: "#8e3b46", description: "Records where the circle code doesn't match any known circle.", actionLabel: "+ Create Circle", modalType: "circle", blocksForward: true },
    { type: "PARKEDITEMS", label: "Parked Items", icon: "🅿️", accent: "#f59e0b", description: "All records that have been parked and are awaiting resolution." },
    { type: "ALL", label: "All Records", icon: "📋", accent: "#1B3763", description: "Complete list of all contribution detail records." },
  ];

const ParkReasonModal: React.FC<{
  row: ContributionDetail;
  onClose: () => void;
  onSuccess: () => void;
}> = ({ row, onClose, onSuccess }) => {
  const [reason, setReason] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handlePark = async () => {
    if (!reason.trim()) { setErrorMsg("Please provide a reason for parking."); return; }
    setSubmitting(true); setErrorMsg("");
    try {
      await ContributionDetailService.park(row.contributionDetailId, { parkReason: reason.trim() });
      onSuccess();
      onClose();
       } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : "Failed to park item.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      style={{ position: "fixed", inset: 0, zIndex: 1100, background: "rgba(15,23,42,0.6)", display: "flex", alignItems: "center", justifyContent: "center", animation: "fadeIn 0.2s ease", backdropFilter: "blur(4px)", padding: "16px" }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div style={{ background: "#fff", borderRadius: 18, width: "100%", maxWidth: 460, animation: "slideUp 0.25s ease", boxShadow: "0 25px 60px rgba(0,0,0,0.2)", fontFamily: "'Sora',sans-serif", overflow: "hidden" }}>
        <div style={{ background: "linear-gradient(135deg,#f59e0b,#d97706)", padding: "20px 24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 38, height: 38, borderRadius: 10, background: "rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>🅿️</div>
            <div>
              <h2 style={{ margin: 0, fontSize: 16, fontWeight: 800, color: "#fff" }}>Park Item</h2>
              <p style={{ margin: 0, fontSize: 11, color: "rgba(255,255,255,0.75)" }}>{row.name} · {row.staffNo}</p>
            </div>
          </div>
          <button className="modal-close-btn" onClick={onClose} style={{ width: 32, height: 32, borderRadius: 8, background: "rgba(255,255,255,0.2)", border: "1px solid rgba(255,255,255,0.3)", color: "#fff", fontSize: 16, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.15s", fontWeight: 700 }}>✕</button>
        </div>
        <div style={{ padding: "20px 24px" }}>
          {errorMsg && <div style={{ background: "#fee2e2", border: "1.5px solid #fca5a5", borderRadius: 8, padding: "10px 14px", marginBottom: 14, color: "#991b1b", fontSize: 12, fontWeight: 600 }}>❌ {errorMsg}</div>}
          <p style={{ margin: "0 0 6px", fontSize: 11, fontWeight: 700, color: "#475569", textTransform: "uppercase", letterSpacing: "0.06em" }}>Reason for Parking <span style={{ color: "#ef4444" }}>*</span></p>
          <textarea
            className="modal-input"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="Describe why this item is being parked…"
            rows={3}
            style={{ width: "100%", padding: "10px 14px", border: "1.5px solid #e2e8f0", borderRadius: 10, fontSize: 13, color: "#1e293b", background: "#fff", transition: "all 0.2s", boxSizing: "border-box", fontFamily: "'Sora',sans-serif", resize: "vertical" }}
          />
        </div>
        <div style={{ padding: "12px 24px 20px", display: "flex", gap: 10, justifyContent: "flex-end", borderTop: "1.5px solid #f1f5f9" }}>
          <button className="modal-cancel-btn" onClick={onClose} disabled={submitting} style={{ padding: "9px 20px", borderRadius: 9, border: "1.5px solid #e2e8f0", background: "#fff", color: "#64748b", fontSize: 13, fontWeight: 600, cursor: "pointer", transition: "all 0.15s", fontFamily: "'Sora',sans-serif" }}>Cancel</button>
          <button
            onClick={handlePark}
            disabled={submitting}
            style={{ padding: "9px 22px", borderRadius: 9, border: "none", background: "#f59e0b", color: "#fff", fontSize: 13, fontWeight: 700, cursor: submitting ? "not-allowed" : "pointer", transition: "all 0.15s", fontFamily: "'Sora',sans-serif", opacity: submitting ? 0.7 : 1, display: "flex", alignItems: "center", gap: 8 }}>
            {submitting && <div style={{ width: 12, height: 12, border: "2px solid rgba(255,255,255,0.4)", borderTop: "2px solid #fff", borderRadius: "50%", animation: "spin 0.7s linear infinite" }} />}
            {submitting ? "Parking…" : "🅿️ Park Item"}
          </button>
        </div>
      </div>
    </div>
  );
};

const BulkParkModal: React.FC<{
  masterId: number;
  detailIds: number[];
  onClose: () => void;
  onSuccess: () => void;
}> = ({ masterId, detailIds, onClose, onSuccess }) => {
  const [reason, setReason] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleBulkPark = async () => {
    if (!reason.trim()) { setErrorMsg("Please provide a reason for parking."); return; }
    setSubmitting(true); setErrorMsg("");
    try {
      const response = await ContributionDetailService.parkBulk(masterId, {
        detailIds,
        parkReason: reason.trim(),
      });
      if (response.isSucess && response.value) {
        const { requested, parked, skipped } = response.value;
        const msg = `Parked ${parked} of ${requested} records${skipped > 0 ? ` (${skipped} skipped)` : ""}`;
        if (parked > 0) toast.success(msg); else toast.error(msg);
        onSuccess();
      } else {
        toast.error(response.customMessage || response.error || "Failed to park selected records.");
      }
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Failed to park selected records.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      style={{ position: "fixed", inset: 0, zIndex: 1100, background: "rgba(15,23,42,0.6)", display: "flex", alignItems: "center", justifyContent: "center", animation: "fadeIn 0.2s ease", backdropFilter: "blur(4px)", padding: "16px" }}
      onClick={(e) => { if (e.target === e.currentTarget && !submitting) onClose(); }}
    >
      <div style={{ background: "#fff", borderRadius: 18, width: "100%", maxWidth: 460, animation: "slideUp 0.25s ease", boxShadow: "0 25px 60px rgba(0,0,0,0.2)", fontFamily: "'Sora',sans-serif", overflow: "hidden" }}>
        <div style={{ background: "linear-gradient(135deg,#f59e0b,#d97706)", padding: "20px 24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 38, height: 38, borderRadius: 10, background: "rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>🅿️</div>
            <div>
              <h2 style={{ margin: 0, fontSize: 16, fontWeight: 800, color: "#fff" }}>Park Selected</h2>
              <p style={{ margin: 0, fontSize: 11, color: "rgba(255,255,255,0.75)" }}>{detailIds.length} record(s) selected</p>
            </div>
          </div>
          <button className="modal-close-btn" onClick={onClose} disabled={submitting} style={{ width: 32, height: 32, borderRadius: 8, background: "rgba(255,255,255,0.2)", border: "1px solid rgba(255,255,255,0.3)", color: "#fff", fontSize: 16, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.15s", fontWeight: 700 }}>✕</button>
        </div>
        <div style={{ padding: "20px 24px" }}>
          {errorMsg && <div style={{ background: "#fee2e2", border: "1.5px solid #fca5a5", borderRadius: 8, padding: "10px 14px", marginBottom: 14, color: "#991b1b", fontSize: 12, fontWeight: 600 }}>❌ {errorMsg}</div>}
          <p style={{ margin: "0 0 6px", fontSize: 11, fontWeight: 700, color: "#475569", textTransform: "uppercase", letterSpacing: "0.06em" }}>Reason for Parking <span style={{ color: "#ef4444" }}>*</span></p>
          <textarea
            className="modal-input"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="Describe why these items are being parked…"
            rows={3}
            style={{ width: "100%", padding: "10px 14px", border: "1.5px solid #e2e8f0", borderRadius: 10, fontSize: 13, color: "#1e293b", background: "#fff", transition: "all 0.2s", boxSizing: "border-box", fontFamily: "'Sora',sans-serif", resize: "vertical" }}
          />
        </div>
        <div style={{ padding: "12px 24px 20px", display: "flex", gap: 10, justifyContent: "flex-end", borderTop: "1.5px solid #f1f5f9" }}>
          <button className="modal-cancel-btn" onClick={onClose} disabled={submitting} style={{ padding: "9px 20px", borderRadius: 9, border: "1.5px solid #e2e8f0", background: "#fff", color: "#64748b", fontSize: 13, fontWeight: 600, cursor: "pointer", transition: "all 0.15s", fontFamily: "'Sora',sans-serif" }}>Cancel</button>
          <button
            onClick={handleBulkPark}
            disabled={submitting}
            style={{ padding: "9px 22px", borderRadius: 9, border: "none", background: "#f59e0b", color: "#fff", fontSize: 13, fontWeight: 700, cursor: submitting ? "not-allowed" : "pointer", transition: "all 0.15s", fontFamily: "'Sora',sans-serif", opacity: submitting ? 0.7 : 1, display: "flex", alignItems: "center", gap: 8 }}>
            {submitting && <div style={{ width: 12, height: 12, border: "2px solid rgba(255,255,255,0.4)", borderTop: "2px solid #fff", borderRadius: "50%", animation: "spin 0.7s linear infinite" }} />}
            {submitting ? "Parking…" : `🅿️ Park ${detailIds.length} Item(s)`}
          </button>
        </div>
      </div>
    </div>
  );
};

const UnparkConfirmModal: React.FC<{
  row: ContributionDetail;
  masterId: number;
  onClose: () => void;
  onSuccess: () => void;
  onGoToReport: (type: ContributionReportType) => void;
}> = ({ row, masterId, onClose, onSuccess, onGoToReport }) => {
  const [checking, setChecking] = useState(true);
  const [issues, setIssues] = useState<Array<{ type: ContributionReportType; label: string; icon: string; accent: string }>>([]);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    const check = async () => {
      setChecking(true);
      try {
        const fetches = PARK_ELIGIBLE_REPORT_TYPES.map(type =>
          MonthlyContributionMasterService.getReport({ id: masterId, reportType: type, pageNumber: 1, pageSize: 9999 })
            .then(r => ({ type, found: r.data.some((d: ContributionDetail) => d.contributionDetailId === row.contributionDetailId) }))
            .catch(() => ({ type, found: false }))
        );
        const results = await Promise.all(fetches);
        const remaining = results
          .filter(r => r.found)
          .map(r => {
            const tab = REPORT_TABS.find(t => t.type === r.type)!;
            return { type: r.type, label: tab.label, icon: tab.icon, accent: tab.accent };
          });
        setIssues(remaining);
      } finally { setChecking(false); }
    };
    check();
  }, [row.contributionDetailId, masterId]);

  const doUnpark = async () => {
    setSubmitting(true); setErrorMsg("");
    try {
      await ContributionDetailService.unpark({ detailId: row.contributionDetailId, currentUserId: CURRENT_USER_ID });
      onSuccess(); onClose();
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : "Failed to unpark item.");
    } finally { setSubmitting(false); }
  };

  return (
    <div
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      style={{
        position: "fixed", inset: 0, zIndex: 1100,
        background: "rgba(15,23,42,0.45)",
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: "20px 16px 48px",          /* extra bottom padding = gap from screen edge */
        boxSizing: "border-box",
        fontFamily: "'Sora', sans-serif",
      }}
    >
      <div style={{
        background: "#fff",
        borderRadius: 16,
        width: "100%", maxWidth: 420,
        border: "2px solid #1B3763",        /* theme border like the reference image */
        boxShadow: "0 12px 40px rgba(0,0,0,0.15)",
        overflow: "hidden",
      }}>

        {/* ── Header ── */}
        <div style={{ padding: "16px 18px 14px", borderBottom: "1.5px solid #f1f5f9" }}>

          {/* Close button */}
          <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 10 }}>
            <button
              onClick={onClose}
              style={{
                width: 30, height: 30, borderRadius: 8,
                border: "1.5px solid #e2e8f0", background: "#f8fafc",
                color: "#64748b", fontSize: 14, fontWeight: 700,
                cursor: "pointer", display: "flex",
                alignItems: "center", justifyContent: "center",
                transition: "all 0.15s",
              }}>✕</button>
          </div>

          {/* Title */}
          {checking ? (
            <div style={{ display: "flex", alignItems: "center", gap: 10, paddingBottom: 4 }}>
              <div style={{ width: 18, height: 18, border: "2.5px solid #e2e8f0", borderTop: "2.5px solid #1B3763", borderRadius: "50%", animation: "spin 0.8s linear infinite", flexShrink: 0 }} />
              <p style={{ margin: 0, fontSize: 16, fontWeight: 700, color: "#475569" }}>Checking issues…</p>
            </div>
          ) : issues.length > 0 ? (
            <>
              <p style={{ margin: "0 0 4px", fontSize: 20, fontWeight: 800, color: "#92400e" }}>
                Cannot Unpark Now.
              </p>
              <p style={{ margin: 0, fontSize: 14, color: "#64748b", fontWeight: 500 }}>
                Tap below to fix each issue
              </p>
            </>
          ) : (
            <>
              <p style={{ margin: "0 0 4px", fontSize: 20, fontWeight: 800, color: "#166534" }}>
                Ready to Unpark
              </p>
              <p style={{ margin: 0, fontSize: 14, color: "#64748b", fontWeight: 500 }}>
                All issues resolved for <strong style={{ color: "#0f172a" }}>{row.name}</strong>
              </p>
            </>
          )}
        </div>


        <div style={{ padding: "14px 18px 18px" }}>


          {checking && (
            <p style={{ margin: 0, fontSize: 13, color: "#94a3b8", textAlign: "center", padding: "10px 0" }}>
              Please wait a moment…
            </p>
          )}


          {!checking && issues.length > 0 && (
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {issues.map((issue, idx) => (
                <button
                  key={issue.type}
                  onClick={() => { onClose(); onGoToReport(issue.type); }}
                  style={{
                    display: "flex", alignItems: "center", gap: 12,
                    padding: "13px 14px",
                    background: "#fff",
                    border: `2px solid ${issue.accent}`,
                    borderRadius: 10, cursor: "pointer",
                    fontFamily: "'Sora', sans-serif", textAlign: "left",
                    transition: "background 0.15s", width: "100%",
                  }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = `${issue.accent}0d`; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "#fff"; }}
                >

                  <div style={{
                    width: 28, height: 28, borderRadius: "50%",
                    background: issue.accent, color: "#fff",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 13, fontWeight: 800, flexShrink: 0,
                  }}>{idx + 1}</div>


                  <div style={{ flex: 1 }}>
                    <p style={{ margin: 0, fontSize: 14, fontWeight: 700, color: issue.accent }}>
                      {issue.icon} {issue.label}
                    </p>
                    <p style={{ margin: "1px 0 0", fontSize: 11, color: "#94a3b8" }}>
                      Tap to go and resolve
                    </p>
                  </div>

                  <span style={{ fontSize: 16, color: issue.accent, flexShrink: 0 }}>→</span>
                </button>
              ))}


              <button
                onClick={onClose}
                style={{
                  marginTop: 2, width: "100%", padding: "11px 0",
                  borderRadius: 10, border: "1.5px solid #e2e8f0",
                  background: "#f8fafc", color: "#64748b",
                  fontSize: 14, fontWeight: 600, cursor: "pointer",
                  fontFamily: "'Sora', sans-serif", transition: "all 0.15s",
                }}>
                Close
              </button>
            </div>
          )}


          {!checking && issues.length === 0 && (
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {row.parkReason && (
                <div style={{ background: "#fefce8", border: "1.5px solid #fde68a", borderRadius: 10, padding: "10px 14px" }}>
                  <p style={{ margin: "0 0 2px", fontSize: 10, fontWeight: 700, color: "#92400e", textTransform: "uppercase", letterSpacing: "0.06em" }}>Parked Reason</p>
                  <p style={{ margin: 0, fontSize: 13, color: "#78350f" }}>{row.parkReason}</p>
                </div>
              )}

              <p style={{ margin: "4px 0 6px", fontSize: 14, color: "#475569", lineHeight: 1.6 }}>
                Are you sure you want to restore this record to active status?
              </p>

              {errorMsg && (
                <div style={{ background: "#fee2e2", border: "1.5px solid #fca5a5", borderRadius: 10, padding: "10px 14px", color: "#991b1b", fontSize: 13, fontWeight: 600 }}>
                  ❌ {errorMsg}
                </div>
              )}

              <div style={{ display: "flex", gap: 10, marginTop: 2 }}>
                <button
                  onClick={onClose} disabled={submitting}
                  style={{
                    flex: 1, padding: "12px 0", borderRadius: 10,
                    border: "1.5px solid #e2e8f0", background: "#f8fafc",
                    color: "#475569", fontSize: 14, fontWeight: 600,
                    cursor: "pointer", fontFamily: "'Sora', sans-serif",
                  }}>
                  Cancel
                </button>
                <button
                  onClick={doUnpark} disabled={submitting}
                  style={{
                    flex: 1, padding: "12px 0", borderRadius: 10,
                    border: "none", background: "#1B3763",
                    color: "#fff", fontSize: 14, fontWeight: 700,
                    cursor: submitting ? "not-allowed" : "pointer",
                    fontFamily: "'Sora', sans-serif", opacity: submitting ? 0.7 : 1,
                    display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
                  }}>
                  {submitting && <div style={{ width: 14, height: 14, border: "2px solid rgba(255,255,255,0.4)", borderTop: "2px solid #fff", borderRadius: "50%", animation: "spin 0.7s linear infinite" }} />}
                  {submitting ? "Unparking…" : "♻️ Yes, Unpark"}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const DeleteConfirmModal: React.FC<{
  master: MonthlyContributionMaster;
  onClose: () => void;
  onConfirm: () => void;
  deleting: boolean;
}> = ({ master, onClose, onConfirm, deleting }) => (
  <div
    style={{ position: "fixed", inset: 0, zIndex: 1200, background: "rgba(15,23,42,0.65)", display: "flex", alignItems: "center", justifyContent: "center", animation: "fadeIn 0.2s ease", backdropFilter: "blur(4px)", padding: "16px" }}
    onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
  >
    <div style={{ background: "#fff", borderRadius: 18, width: "100%", maxWidth: 420, animation: "slideUp 0.25s ease", boxShadow: "0 25px 60px rgba(0,0,0,0.22)", fontFamily: "'Sora',sans-serif", overflow: "hidden" }}>
      <div style={{ background: "#7f1d1d", padding: "20px 24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 38, height: 38, borderRadius: 10, background: "rgba(255,255,255,0.15)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>🗑️</div>
          <div>
            <h2 style={{ margin: 0, fontSize: 16, fontWeight: 800, color: "#fff" }}>Delete Contribution</h2>
            <p style={{ margin: 0, fontSize: 11, color: "rgba(255,255,255,0.65)" }}>This action cannot be undone</p>
          </div>
        </div>
        <button className="modal-close-btn" onClick={onClose} style={{ width: 32, height: 32, borderRadius: 8, background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.25)", color: "#fff", fontSize: 16, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.15s", fontWeight: 700 }}>✕</button>
      </div>
      <div style={{ padding: "22px 24px" }}>
        <p style={{ margin: "0 0 14px", fontSize: 14, color: "#475569", lineHeight: 1.65 }}>
          Are you sure you want to permanently delete contribution{" "}
          <strong style={{ color: "#0f172a" }}>#{master.contributionMasterId} — {toMonthName(master.month)} {toFullYear(master.year)}</strong>?
        </p>
        <div style={{ background: "#fef2f2", border: "1px solid #fecaca", borderRadius: 10, padding: "12px 14px" }}>
          <p style={{ margin: "0 0 4px", fontSize: 11, fontWeight: 700, color: "#991b1b", textTransform: "uppercase", letterSpacing: "0.06em" }}>⚠️ Warning</p>
          <p style={{ margin: 0, fontSize: 12, color: "#b91c1c", lineHeight: 1.5 }}>
            All associated detail records and reports for this contribution master will be permanently removed.
          </p>
        </div>
      </div>
      <div style={{ padding: "12px 24px 20px", display: "flex", gap: 10, justifyContent: "flex-end", borderTop: "1.5px solid #f1f5f9" }}>
        <button className="modal-cancel-btn" onClick={onClose} disabled={deleting} style={{ padding: "9px 20px", borderRadius: 9, border: "1.5px solid #e2e8f0", background: "#fff", color: "#64748b", fontSize: 13, fontWeight: 600, cursor: "pointer", transition: "all 0.15s", fontFamily: "'Sora',sans-serif" }}>Cancel</button>
        <button
          className="del-confirm-yes"
          onClick={onConfirm}
          disabled={deleting}
          style={{ padding: "9px 22px", borderRadius: 9, border: "none", background: "#dc2626", color: "#fff", fontSize: 13, fontWeight: 700, cursor: deleting ? "not-allowed" : "pointer", transition: "all 0.15s", fontFamily: "'Sora',sans-serif", opacity: deleting ? 0.7 : 1, display: "flex", alignItems: "center", gap: 8 }}>
          {deleting && <div style={{ width: 12, height: 12, border: "2px solid rgba(255,255,255,0.4)", borderTop: "2px solid #fff", borderRadius: "50%", animation: "spin 0.7s linear infinite" }} />}
          {deleting ? "Deleting…" : "🗑️ Yes, Delete"}
        </button>
      </div>
    </div>
  </div>
);

const ModalShell: React.FC<{
  title: string;
  accent: string;
  icon: string;
  onClose: () => void;
  children: React.ReactNode;
  submitting?: boolean;
  onSubmit: () => void;
  submitLabel: string;
  successMsg?: string;
  errorMsg?: string;
}> = ({ title, icon, onClose, children, submitting, onSubmit, submitLabel, successMsg, errorMsg }) => {
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prev; };
  }, []);

  return ReactDOM.createPortal(
    <div
      style={{
        position: "fixed", inset: 0, zIndex: 1000,
        background: "rgba(15,23,42,0.6)",
        backdropFilter: "blur(4px)",
        animation: "fadeIn 0.2s ease",
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "center",
        overflowY: "scroll",
        padding: "40px 16px 60px",
        boxSizing: "border-box",
      }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        style={{
          background: "#fff",
          borderRadius: 20,
          width: "100%", maxWidth: 680,
          display: "flex", flexDirection: "column",
          animation: "slideUp 0.25s ease",
          boxShadow: "0 25px 60px rgba(0,0,0,0.25)",
          fontFamily: "'Sora',sans-serif",
          overflow: "visible",
          flexShrink: 0,
        }}
        onClick={(e) => e.stopPropagation()}
      >

        <div style={{
          background: "#1B3763",
          borderRadius: "20px 20px 0 0",
          padding: "22px 28px",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          flexShrink: 0,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 42, height: 42, borderRadius: 12, background: "rgba(255,255,255,0.15)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>{icon}</div>
            <div>
              <h2 style={{ margin: 0, fontSize: 18, fontWeight: 800, color: "#fff" }}>{title}</h2>
              <p style={{ margin: 0, fontSize: 12, color: "rgba(255,255,255,0.6)" }}>Fill in the details below</p>
            </div>
          </div>
          <button
            className="modal-close-btn"
            onClick={onClose}
            style={{ width: 36, height: 36, borderRadius: 10, background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.25)", color: "#fff", fontSize: 18, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.15s", fontWeight: 700 }}>
            ✕
          </button>
        </div>


        {/* <div style={{ padding: "24px 28px" }}>
          {successMsg && ( */}
        <div style={{ padding: "24px 28px", overflowY: "auto", flex: "1 1 auto", minHeight: 0 }}>
          {successMsg && (
            <div style={{ background: "#dcfce7", border: "1.5px solid #86efac", borderRadius: 10, padding: "12px 16px", marginBottom: 18, color: "#166534", fontSize: 13, fontWeight: 600 }}>
              ✅ {successMsg}
            </div>
          )}
          {errorMsg && (
            <div style={{ background: "#fee2e2", border: "1.5px solid #fca5a5", borderRadius: 10, padding: "12px 16px", marginBottom: 18, color: "#991b1b", fontSize: 13, fontWeight: 600 }}>
              ❌ {errorMsg}
            </div>
          )}
          {children}
        </div>


        <div style={{
          padding: "16px 28px 24px",
          display: "flex", gap: 10, justifyContent: "flex-end",
          borderTop: "1.5px solid #f1f5f9",
          flexShrink: 0,
          background: "#fff",
          borderRadius: "0 0 20px 20px",
        }}>
          <button
            className="modal-cancel-btn"
            onClick={onClose}
            disabled={submitting}
            style={{ padding: "10px 22px", borderRadius: 10, border: "1.5px solid #e2e8f0", background: "#fff", color: "#64748b", fontSize: 13, fontWeight: 600, cursor: "pointer", transition: "all 0.15s", fontFamily: "'Sora',sans-serif" }}>
            Cancel
          </button>
          <button
            className="modal-submit-btn"
            onClick={onSubmit}
            disabled={submitting}
            style={{ padding: "10px 24px", borderRadius: 10, border: "none", background: "#1B3763", color: "#fff", fontSize: 13, fontWeight: 700, cursor: submitting ? "not-allowed" : "pointer", transition: "all 0.15s", fontFamily: "'Sora',sans-serif", opacity: submitting ? 0.7 : 1, display: "flex", alignItems: "center", gap: 8 }}>
            {submitting && (
              <div style={{ width: 14, height: 14, border: "2px solid rgba(255,255,255,0.4)", borderTop: "2px solid #fff", borderRadius: "50%", animation: "spin 0.7s linear infinite" }} />
            )}
            {submitting ? "Saving…" : submitLabel}
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};
const FieldLabel: React.FC<{ label: string; required?: boolean }> = ({ label, required }) => (
  <p style={{ margin: "0 0 5px", fontSize: 11, fontWeight: 700, color: "#475569", textTransform: "uppercase", letterSpacing: "0.06em" }}>
    {label}{required && <span style={{ color: "#ef4444", marginLeft: 3 }}>*</span>}
  </p>
);

const TextInput: React.FC<{ value: string; onChange: (v: string) => void; placeholder?: string; type?: string; disabled?: boolean; max?: string; min?: string }> = ({ value, onChange, placeholder, type = "text", disabled, max, min }) => (
  <input className="modal-input" type={type} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} disabled={disabled} max={max} min={min}
    style={{ width: "100%", padding: "10px 14px", border: "1.5px solid #e2e8f0", borderRadius: 10, fontSize: 13, color: "#1e293b", background: disabled ? "#f8fafc" : "#fff", transition: "all 0.2s", boxSizing: "border-box", fontFamily: "'Sora',sans-serif" }} />
);
const SelectInput: React.FC<{ value: string | number; onChange: (v: string) => void; options: { value: string | number; label: string }[]; placeholder?: string }> = ({ value, onChange, options, placeholder }) => (
  <select className="modal-input" value={value} onChange={(e) => onChange(e.target.value)}
    style={{ width: "100%", padding: "10px 14px", border: "1.5px solid #e2e8f0", borderRadius: 10, fontSize: 13, color: "#1e293b", background: "#fff", transition: "all 0.2s", boxSizing: "border-box", fontFamily: "'Sora',sans-serif", cursor: "pointer" }}>
    {placeholder && <option value="">{placeholder}</option>}
    {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
  </select>
);
const PopupInput: React.FC<{ value: string; onOpen: () => void; placeholder?: string }> = ({ value, onOpen, placeholder }) => (
  <button className="modal-popup-btn" onClick={onOpen}
    style={{ width: "100%", padding: "10px 14px", border: "1.5px solid #e2e8f0", borderRadius: 10, fontSize: 13, color: value ? "#1e293b" : "#94a3b8", background: "#fff", textAlign: "left", cursor: "pointer", transition: "all 0.2s", fontFamily: "'Sora',sans-serif", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
    <span>{value || placeholder || "Select…"}</span>
    <span style={{ fontSize: 10, color: "#94a3b8" }}>▼</span>
  </button>
);
const ToggleInput: React.FC<{ value: boolean; onChange: (v: boolean) => void; label: string; accent?: string }> = ({ value, onChange, label, accent = "#1B3763" }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
    <div onClick={() => onChange(!value)} style={{ width: 44, height: 24, borderRadius: 99, background: value ? accent : "#e2e8f0", position: "relative", cursor: "pointer", transition: "background 0.2s", flexShrink: 0 }}>
      <div style={{ position: "absolute", top: 3, left: value ? 20 : 3, width: 18, height: 18, borderRadius: "50%", background: "#fff", transition: "left 0.2s", boxShadow: "0 1px 4px rgba(0,0,0,0.2)" }} />
    </div>
    <span style={{ fontSize: 13, color: "#475569", fontWeight: 500 }}>{label}</span>
  </div>
);
const FormGrid: React.FC<{ children: React.ReactNode; cols?: number }> = ({ children, cols = 2 }) => (
  <div style={{ display: "grid", gridTemplateColumns: `repeat(${cols},1fr)`, gap: "14px 18px" }}>{children}</div>
);
const FormSection: React.FC<{ title?: string; children: React.ReactNode; span?: boolean }> = ({ title, children, span }) => (
  <div style={span ? { gridColumn: "1 / -1" } : {}}>
    {title && <p style={{ margin: "0 0 10px", fontSize: 12, fontWeight: 700, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.08em", borderBottom: "1px solid #f1f5f9", paddingBottom: 6 }}>{title}</p>}
    {children}
  </div>
);

const todayStr = new Date().toISOString().split("T")[0]; // "YYYY-MM-DD", matches <input type="date"> format

const MemberCreateModal: React.FC<{ prefill: Partial<ContributionDetail>; onClose: () => void; onSuccess: () => void }> = ({ prefill, onClose, onSuccess }) => {
  const [staffNo, setStaffNo] = useState(prefill.staffNo || "");
  const [name, setName] = useState(prefill.name || "");
  const [genderId, setGenderId] = useState("");
  const [dob, setDob] = useState("");
  const [doj, setDoj] = useState("");
  const [dojtoScheme, setDojtoScheme] = useState("");
  const [nominee, setNominee] = useState("");
  const [nomineeRelation, setNomineeRelation] = useState("");
  const [nomineeIdentity, setNomineeIdentity] = useState("");
  const [unionMember, setUnionMember] = useState("");
  const [isRegCompleted, setIsRegCompleted] = useState(false);
  const [selectedBranch, setSelectedBranch] = useState<Branch | null>(null);
  const [selectedDesignation, setSelectedDesignation] = useState<Designation | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [selectedStatus, setSelectedStatus] = useState<Status | null>(null);
  const [showBranchPopup, setShowBranchPopup] = useState(false);
  const [showDesignationPopup, setShowDesignationPopup] = useState(false);
  const [showCategoryPopup, setShowCategoryPopup] = useState(false);
  const [showStatusPopup, setShowStatusPopup] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const toIso = (v?: string) => (v ? `${v}T00:00:00` : "");
  const handleSubmit = async () => {
    if (!staffNo || !name || !genderId || !selectedBranch || !selectedDesignation || !selectedCategory || !selectedStatus || !dob || !doj || !dojtoScheme) { setErrorMsg("Please fill all required fields."); return; }
    setSubmitting(true); setErrorMsg("");
    try {
      await MemberService.createMember({
        staffNo: Number(staffNo), name: name.trim(), genderId: Number(genderId), designationId: selectedDesignation.designationId, categoryId: selectedCategory.categoryId, branchId: selectedBranch.branchId, statusId: selectedStatus.statusId, dob: toIso(dob), dobString: toIso(dob), doj: toIso(doj), dojString: toIso(doj), dojtoScheme: toIso(dojtoScheme), dojtoSchemeString: toIso(dojtoScheme), isRegCompleted, nominee: nominee.trim(), nomineeRelation, nomineeIDentity: nomineeIdentity.trim(), profileImageSrc: "", unionMember,
      } as Omit<Member, "memberId" | "auditLogs">);
      setSuccessMsg("Member created successfully!");
      setTimeout(() => { onSuccess(); onClose(); }, 1500);
    } catch (err: unknown) { setErrorMsg(err instanceof Error ? err.message : "Failed to create member."); } finally { setSubmitting(false); }
  };

  return (
    <>
      <ModalShell title="Create Member" accent="#0d7377" icon="👤" onClose={onClose} onSubmit={handleSubmit} submitLabel="Create Member" submitting={submitting} successMsg={successMsg} errorMsg={errorMsg}>
        <FormGrid>
          <FormSection><FieldLabel label="Staff No" required /><TextInput value={String(staffNo)} onChange={setStaffNo} placeholder="e.g. 071532" type="number" /></FormSection>
          <FormSection><FieldLabel label="Name" required /><TextInput value={name} onChange={setName} placeholder="Full name" /></FormSection>
          <FormSection><FieldLabel label="Gender" required /><SelectInput value={genderId} onChange={setGenderId} placeholder="Select gender" options={[{ value: 0, label: "Male" }, { value: 1, label: "Female" }, { value: 2, label: "Others" }]} /></FormSection>
          <FormSection><FieldLabel label="Branch" required /><PopupInput value={selectedBranch ? `${selectedBranch.dpCode} - ${selectedBranch.name}` : ""} onOpen={() => setShowBranchPopup(true)} placeholder="Select branch" /></FormSection>
          <FormSection><FieldLabel label="Designation" required /><PopupInput value={selectedDesignation?.name || ""} onOpen={() => setShowDesignationPopup(true)} placeholder="Select designation" /></FormSection>
          <FormSection><FieldLabel label="Category" required /><PopupInput value={selectedCategory?.name || ""} onOpen={() => setShowCategoryPopup(true)} placeholder="Select category" /></FormSection>
          <FormSection><FieldLabel label="Status" required /><PopupInput value={selectedStatus?.name || ""} onOpen={() => setShowStatusPopup(true)} placeholder="Select status" /></FormSection>
          <FormSection><FieldLabel label="Date of Birth" required /><TextInput value={dob} onChange={setDob} type="date" max={todayStr} /></FormSection>
          <FormSection><FieldLabel label="Date of Joining" required /><TextInput value={doj} onChange={setDoj} type="date" /></FormSection>
          <FormSection><FieldLabel label="DOJ to Scheme" required /><TextInput value={dojtoScheme} onChange={setDojtoScheme} type="date" /></FormSection>
          <FormSection><FieldLabel label="Union Member" /><SelectInput value={unionMember} onChange={setUnionMember} placeholder="Select" options={[{ value: "Yes", label: "Yes" }, { value: "No", label: "No" }]} /></FormSection>
          <FormSection><FieldLabel label="Nominee Name" /><TextInput value={nominee} onChange={setNominee} placeholder="Nominee full name" /></FormSection>
          <FormSection><FieldLabel label="Nominee Relation" /><SelectInput value={nomineeRelation} onChange={setNomineeRelation} placeholder="Select relation" options={["Spouse", "Father", "Mother", "Son", "Daughter", "Sibling", "Nephew", "Niece", "Grandparent"].map(v => ({ value: v, label: v }))} /></FormSection>
          <FormSection span><FieldLabel label="Nominee Identity" /><TextInput value={nomineeIdentity} onChange={setNomineeIdentity} placeholder="Aadhar / PAN etc." /></FormSection>
          <FormSection span><ToggleInput value={isRegCompleted} onChange={setIsRegCompleted} label="Registration Completed" accent="#0d7377" /></FormSection>
        </FormGrid>
      </ModalShell>
      <BranchPopup show={showBranchPopup} handleClose={() => setShowBranchPopup(false)} onSelect={b => { setSelectedBranch(b); setShowBranchPopup(false); }} />
      <DesignationPopup show={showDesignationPopup} handleClose={() => setShowDesignationPopup(false)} onSelect={d => { setSelectedDesignation(d); setShowDesignationPopup(false); }} />
      <CategoryPopup show={showCategoryPopup} handleClose={() => setShowCategoryPopup(false)} onSelect={c => { setSelectedCategory(c); setShowCategoryPopup(false); }} />
      <StatusPopup show={showStatusPopup} handleClose={() => setShowStatusPopup(false)} onSelect={s => { setSelectedStatus(s); setShowStatusPopup(false); }} />
    </>
  );
};

const BranchCreateModal: React.FC<{ prefill: Partial<ContributionDetail>; onClose: () => void; onSuccess: () => void }> = ({ prefill, onClose, onSuccess }) => {
  const [dpCode, setDpCode] = useState(prefill.dpCode || "");
  const [name, setName] = useState("");
  const [district, setDistrict] = useState("");
  const [address1, setAddress1] = useState("");
  const [address2, setAddress2] = useState("");
  const [address3, setAddress3] = useState("");
  const [status, setStatus] = useState("Active");
  const [isRegCompleted, setIsRegCompleted] = useState(false);
  const [selectedState, setSelectedState] = useState<State | null>(null);
  const [selectedCircle, setSelectedCircle] = useState<Circle | null>(null);
  const [showStatePopup, setShowStatePopup] = useState(false);
  const [showCirclePopup, setShowCirclePopup] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async () => {
    if (!dpCode || !name || !district || !address1 || !selectedState || !selectedCircle) { setErrorMsg("Please fill all required fields."); return; }
    setSubmitting(true); setErrorMsg("");
    try {
      await BranchService.createBranch({ dpCode: Number(dpCode), name: name.trim(), district: district.trim(), address1: address1.trim(), address2: address2.trim(), address3: address3.trim(), stateId: selectedState.stateId, circleId: selectedCircle.circleId, status, isRegCompleted, stateName: selectedState.name, circleName: selectedCircle.name } as Omit<Branch, "branchId" | "auditLogs">);
      setSuccessMsg("Branch created successfully!");
      setTimeout(() => { onSuccess(); onClose(); }, 1500);
    } catch (err: unknown) { setErrorMsg(err instanceof Error ? err.message : "Failed to create branch."); } finally { setSubmitting(false); }
  };

  return (
    <>
      <ModalShell title="Create Branch" accent="#e67e22" icon="🏢" onClose={onClose} onSubmit={handleSubmit} submitLabel="Create Branch" submitting={submitting} successMsg={successMsg} errorMsg={errorMsg}>
        <FormGrid>
          <FormSection><FieldLabel label="DP Code" required /><TextInput value={String(dpCode)} onChange={setDpCode} placeholder="e.g. 08362" type="number" /></FormSection>
          <FormSection><FieldLabel label="Branch Name" required /><TextInput value={name} onChange={setName} placeholder="Branch name" /></FormSection>
          <FormSection><FieldLabel label="District" required /><TextInput value={district} onChange={setDistrict} placeholder="District" /></FormSection>
          <FormSection><FieldLabel label="Status" /><SelectInput value={status} onChange={setStatus} options={[{ value: "Active", label: "Active" }, { value: "Inactive", label: "Inactive" }]} /></FormSection>
          <FormSection span><FieldLabel label="Address Line 1" required /><TextInput value={address1} onChange={setAddress1} placeholder="Address line 1" /></FormSection>
          <FormSection span><FieldLabel label="Address Line 2" /><TextInput value={address2} onChange={setAddress2} placeholder="Address line 2 (optional)" /></FormSection>
          <FormSection span><FieldLabel label="Address Line 3" /><TextInput value={address3} onChange={setAddress3} placeholder="Address line 3 (optional)" /></FormSection>
          <FormSection><FieldLabel label="State" required /><PopupInput value={selectedState?.name || ""} onOpen={() => setShowStatePopup(true)} placeholder="Select state" /></FormSection>
          <FormSection><FieldLabel label="Circle" required /><PopupInput value={selectedCircle?.name || ""} onOpen={() => { if (!selectedState) { setErrorMsg("Please select a State first."); return; } setErrorMsg(""); setShowCirclePopup(true); }} placeholder="Select circle" /></FormSection>
          <FormSection span><ToggleInput value={isRegCompleted} onChange={setIsRegCompleted} label="Registration Completed" accent="#e67e22" /></FormSection>
        </FormGrid>
      </ModalShell>
      <StatePopup show={showStatePopup} handleClose={() => setShowStatePopup(false)} onSelect={s => { setSelectedState(s); setSelectedCircle(null); setShowStatePopup(false); }} />
      <CirclePopup show={showCirclePopup} handleClose={() => setShowCirclePopup(false)} onSelect={c => { setSelectedCircle(c); setShowCirclePopup(false); }} />
    </>
  );
};

const CircleCreateModal: React.FC<{ prefill: Partial<ContributionDetail>; onClose: () => void; onSuccess: () => void }> = ({ prefill, onClose, onSuccess }) => {
  const [circleCode, setCircleCode] = useState(String(prefill.circle || ""));
  const [name, setName] = useState("");
  const [abbreviation, setAbbreviation] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [isActive, setIsActive] = useState(true);
  const [selectedState, setSelectedState] = useState<State | null>(null);
  const [showStatePopup, setShowStatePopup] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async () => {
    if (!circleCode || !name || !abbreviation || !selectedState || !dateFrom || !dateTo) { setErrorMsg("Please fill all required fields."); return; }
    if (new Date(dateTo) < new Date(dateFrom)) { setErrorMsg("Date To cannot be before Date From."); return; }
    setSubmitting(true); setErrorMsg("");
    try {
      await CircleService.createCircle({ circleCode: Number(circleCode), name: name.trim(), abbreviation: abbreviation.trim(), stateId: selectedState.stateId, stateName: selectedState.name, dateFrom, dateFromString: "", dateTo, dateToString: "", isActive } as Omit<Circle, "circleId" | "auditLogs">);
      setSuccessMsg("Circle created successfully!");
      setTimeout(() => { onSuccess(); onClose(); }, 1500);
    } catch (err: unknown) { setErrorMsg(err instanceof Error ? err.message : "Failed to create circle."); } finally { setSubmitting(false); }
  };

  return (
    <>
      <ModalShell title="Create Circle" accent="#8e3b46" icon="⭕" onClose={onClose} onSubmit={handleSubmit} submitLabel="Create Circle" submitting={submitting} successMsg={successMsg} errorMsg={errorMsg}>
        <FormGrid>
          <FormSection><FieldLabel label="Circle Code" required /><TextInput value={circleCode} onChange={setCircleCode} type="number" placeholder="e.g. 7150" /></FormSection>
          <FormSection><FieldLabel label="Circle Name" required /><TextInput value={name} onChange={setName} placeholder="Circle name" /></FormSection>
          <FormSection><FieldLabel label="Abbreviation" required /><TextInput value={abbreviation} onChange={setAbbreviation} placeholder="e.g. MUM" /></FormSection>
          <FormSection><FieldLabel label="State" required /><PopupInput value={selectedState?.name || ""} onOpen={() => setShowStatePopup(true)} placeholder="Select state" /></FormSection>
          <FormSection><FieldLabel label="Date From" required /><TextInput value={dateFrom} onChange={setDateFrom} type="date" /></FormSection>
          <FormSection><FieldLabel label="Date To" required /><TextInput value={dateTo} onChange={setDateTo} type="date" /></FormSection>
          <FormSection span><ToggleInput value={isActive} onChange={setIsActive} label="Active" accent="#8e3b46" /></FormSection>
        </FormGrid>
      </ModalShell>
      <StatePopup show={showStatePopup} handleClose={() => setShowStatePopup(false)} onSelect={s => { setSelectedState(s); setShowStatePopup(false); }} />
    </>
  );
};

const StatBrick: React.FC<{ label: string; value: string | number; accent?: string; icon: string }> = ({ label, value, accent = "#1B3763", icon }) => (
  <div style={{ background: "#fff", border: "1.5px solid #e8edf5", borderRadius: 14, padding: "14px 16px", display: "flex", alignItems: "center", gap: 12, flex: "1 1 0", minWidth: 0 }}>
    <div style={{ width: 36, height: 36, borderRadius: 10, background: `${accent}14`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 17, flexShrink: 0 }}>{icon}</div>
    <div style={{ minWidth: 0 }}>
      <p style={{ margin: 0, fontSize: 10, fontWeight: 600, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.07em" }}>{label}</p>
      <p style={{ margin: "2px 0 0", fontSize: 15, fontWeight: 800, color: accent, letterSpacing: "-0.3px", fontFamily: "'JetBrains Mono',monospace" }}>{value}</p>
    </div>
  </div>
);

const ForwardGateBanner: React.FC<{
  blockers: { type: ContributionReportType; label: string; count: number; icon: string; accent: string }[];
  onGoToReport: (type: ContributionReportType) => void;
}> = ({ blockers, onGoToReport }) => (
  <div style={{ background: "#fff8f0", border: "1.5px solid #fde68a", borderRadius: 14, padding: "16px 20px", marginBottom: 16 }}>
    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
      <div style={{ width: 32, height: 32, borderRadius: 9, background: "#fef3c7", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>🔒</div>
      <div>
        <p style={{ margin: 0, fontSize: 13, fontWeight: 800, color: "#92400e" }}>Forward Blocked</p>
        <p style={{ margin: "2px 0 0", fontSize: 11, color: "#b45309" }}>Resolve all issues before this contribution can be forwarded</p>
      </div>
    </div>
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
      {blockers.map(b => (
        <button key={b.type} onClick={() => onGoToReport(b.type)}
          style={{ display: "flex", alignItems: "center", gap: 6, background: `${b.accent}12`, border: `1.5px solid ${b.accent}40`, borderRadius: 99, padding: "5px 12px", cursor: "pointer", fontFamily: "'Sora',sans-serif", transition: "all 0.15s" }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = `${b.accent}22`; }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = `${b.accent}12`; }}
        >
          <span style={{ fontSize: 13 }}>{b.icon}</span>
          <span style={{ fontSize: 12, fontWeight: 700, color: b.accent }}>{b.label}</span>
          <span style={{ background: b.accent, color: "#fff", fontSize: 10, fontWeight: 800, padding: "1px 7px", borderRadius: 99, fontFamily: "'JetBrains Mono',monospace" }}>{b.count}</span>
        </button>
      ))}
    </div>
  </div>
);

const MasterPanel: React.FC<{
  master: MonthlyContributionMaster;
  onForward: () => void;
  forwarding: boolean;
  forwardDone: boolean;
  forwardError: string;
  tabCounts: Partial<Record<ContributionReportType, number>>;
  countsLoading: boolean;
  onGoToReport: (type: ContributionReportType) => void;
  onDelete: () => void;
  parkedRefreshKey?: number;
}> = ({ master, onForward, forwarding, forwardDone, forwardError, tabCounts, countsLoading, onDelete, parkedRefreshKey = 0 }) => {
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const handleDeleteButtonClick = () => {
    if (master.isApproved) {
      showToast(
        "Cannot Delete",
        "This contribution has already been approved and can no longer be deleted."
      );
      return;
    }
    setDeleteModalOpen(true);
  };

  const [approvedByName, setApprovedByName] = useState<string>("—");
  useEffect(() => {
    if (!master?.approvedBy) { setApprovedByName("—"); return; }
    const parsed = parseInt(master.approvedBy, 10);
    if (isNaN(parsed)) { setApprovedByName(master.approvedBy); return; }
    UserService.getUserById(parsed)
      .then((res) => setApprovedByName(res?.value?.userName || `User #${parsed}`))
      .catch(() => setApprovedByName(`User #${parsed}`));
  }, [master?.approvedBy]);


  const rawMaster = master as unknown as { totalamount?: string | number; totalentry?: string | number };
  const totalAmount = parseFloat(String(rawMaster.totalamount ?? master.totalAmount ?? "0")) || 0;
  const totalEntry = parseInt(String(rawMaster.totalentry ?? master.totalEntry ?? "0"), 10) || 0;
  const newMemberCount = parseInt(master.newMemberCount ?? "0", 10) || 0;

  const [parkedCount, setParkedCount] = useState<number | null>(null);
  const [parkedAmount, setParkedAmount] = useState<number | null>(null);

  useEffect(() => {
    const id = master.contributionMasterId;
    if (!id) return;

    MonthlyContributionService.getParkedCount(id)
      .then(setParkedCount)
      .catch(() => setParkedCount(null));

    MonthlyContributionMasterService.getReport({
      id,
      reportType: "PARKEDITEMS",
      pageNumber: 1,
      pageSize: 9999,
    })
      .then(r => setParkedAmount(r.data.reduce((s, d) => s + (Number(d.amount) || 0), 0)))
      .catch(() => setParkedAmount(null));
  }, [master.contributionMasterId, tabCounts, parkedRefreshKey]);

  const parkedItemsDisplay = parkedCount === null ? "—" : String(parkedCount);
  const parkedAmountDisplay = parkedAmount === null ? "—" : fmt(parkedAmount);

  const isAlreadyForwarded =
    master.contributionStatus === "FORWARD" ||
    master.contributionStatus === "Forwarded" ||
    master.contributionStatus === "forwarded";

  const nonParkedCount = Math.max(0, totalEntry - (parkedCount ?? 0));

  const canForward = !countsLoading && nonParkedCount > 0 && !isAlreadyForwarded && !forwardDone;

  const handleForwardButtonClick = () => {
    if (isAlreadyForwarded || forwardDone) return;
    if (!canForward && !countsLoading) {
      showToast(
        "Cannot forward yet",
        "There are no non-parked members to forward in this contribution."
      );
      return;
    }
    if (canForward) {
      setConfirmOpen(true);
    }
  };

  const handleConfirmDelete = async () => {
    setDeleting(true);
    try {
      await onDelete();
    } finally {
      setDeleting(false);
      setDeleteModalOpen(false);
    }
  };

  const fields: Array<{
    label: string;
    value: React.ReactNode;
    full?: boolean;
    accent?: string;
    isStatus?: boolean;
  }> = [
    { label: "File Name", value: master.fileName, full: true },
    { label: "File Type", value: master.fileType },
    { label: "Extension", value: master.fileExtension },
    { label: "File Size", value: master.fileSize ? `${(master.fileSize / 1024).toFixed(2)} KB` : "N/A" },
    { label: "Month", value: toMonthName(master.month) },
    { label: "Year", value: toFullYear(master.year) },
    { label: "Circle", value: master.circle },
    { label: "Total Amount", value: fmt(totalAmount), accent: "#0d7377" },
    { label: "Total Entries", value: String(totalEntry) },
    { label: "New Members", value: String(newMemberCount) },
    { label: "Parked Members", value: parkedItemsDisplay },
    { label: "Parked Amount", value: parkedAmountDisplay },
    { label: "Status", value: master.contributionStatus, isStatus: true },
    { label: "Approved By", value: approvedByName },
    { label: "Approved Date", value: fmtDate(master.approvedDate) },
  ] ;

  return (
    <>
      <div style={{ background: "#fff", border: "1.5px solid #e8edf5", borderRadius: 18, overflow: "hidden", marginBottom: 28, animation: "fadeUp 0.4s ease both" }}>
        <div style={{ background: "linear-gradient(135deg,#1B3763 0%,#0f5a8e 60%,#0d7377 100%)", padding: "28px 32px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: master.isApproved ? "#22c55e" : "#f59e0b", boxShadow: `0 0 8px ${master.isApproved ? "#22c55e" : "#f59e0b"}` }} />
              <span style={{ fontSize: 11, fontWeight: 700, color: "rgba(255,255,255,0.65)", letterSpacing: "0.12em", textTransform: "uppercase" }}>{master.isApproved ? "Approved" : "Pending Approval"}</span>
            </div>
            <h1 style={{ margin: 0, fontSize: 26, fontWeight: 800, color: "#fff", letterSpacing: "-0.5px", fontFamily: "'Sora',sans-serif" }}>Monthly Contribution</h1>
            <p style={{ margin: "4px 0 0", fontSize: 13, color: "rgba(255,255,255,0.6)" }}>ID #{master.contributionMasterId} · {toMonthName(master.month)} {toFullYear(master.year)} · {master.circle}</p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 12 }}>
            <div style={{ background: "rgba(255,255,255,0.1)", borderRadius: 14, padding: "14px 22px", backdropFilter: "blur(8px)", border: "1px solid rgba(255,255,255,0.15)", textAlign: "right" }}>
              <p style={{ margin: 0, fontSize: 11, fontWeight: 600, color: "rgba(255,255,255,0.6)", textTransform: "uppercase", letterSpacing: "0.08em" }}>Total Amount</p>
              <p style={{ margin: "4px 0 0", fontSize: 28, fontWeight: 800, color: "#fff", fontFamily: "'JetBrains Mono',monospace", letterSpacing: "-0.5px" }}>{fmt(totalAmount)}</p>
            </div>
            {!confirmOpen ? (
              <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                <button
                  className="delete-master-btn"
                  // onClick={() => setDeleteModalOpen(true)}
                  onClick={handleDeleteButtonClick}
                  style={{ display: "flex", alignItems: "center", gap: 7, padding: "11px 18px", borderRadius: 10, border: "1.5px solid #dc2626", background: "#ef4444", color: "#fff", fontSize: 13, fontWeight: 800, cursor: "pointer", transition: "all 0.2s", fontFamily: "'Sora',sans-serif", boxShadow: "0 4px 14px rgba(239,68,68,0.45)" }}>
                  🗑️ Delete
                </button>
                {!master.isApproved && (
                  <button
                    className="fwd-btn"
                    onClick={handleForwardButtonClick}
                    disabled={forwarding}
                    {...(!canForward && !isAlreadyForwarded && !forwardDone ? { "data-blocked": "true" } : {})}
                    style={{ display: "flex", alignItems: "center", gap: 10, padding: "11px 26px", borderRadius: 10, border: "none", background: (isAlreadyForwarded || forwardDone) ? "rgba(255,255,255,0.15)" : canForward ? "rgba(255,255,255,0.95)" : "rgba(255,255,255,0.15)", color: (isAlreadyForwarded || forwardDone) ? "rgba(255,255,255,0.5)" : canForward ? "#1B3763" : "rgba(255,255,255,0.55)", fontSize: 14, fontWeight: 800, cursor: (isAlreadyForwarded || forwardDone || forwarding) ? "not-allowed" : "pointer", transition: "all 0.2s", fontFamily: "'Sora',sans-serif", boxShadow: canForward ? "0 4px 16px rgba(0,0,0,0.2)" : "none", minWidth: 160, justifyContent: "center" }}>
                    {countsLoading
                      ? <><div style={{ width: 14, height: 14, border: "2px solid rgba(255,255,255,0.4)", borderTop: "2px solid currentColor", borderRadius: "50%", animation: "spin 0.7s linear infinite" }} /> Checking…</>
                      : isAlreadyForwarded || forwardDone
                        ? <><span style={{ fontSize: 16 }}>✅</span> Forwarded</>
                        : !canForward
                          ? <><span style={{ fontSize: 16 }}>🔒</span> Forward Blocked</>
                          : <><span style={{ fontSize: 16 }}>📤</span> Forward</>
                    }
                  </button>
                )}
              </div>
            ) : (
              <div style={{ background: "rgba(255,255,255,0.97)", borderRadius: 14, padding: "18px 22px", minWidth: 280, boxShadow: "0 8px 32px rgba(0,0,0,0.25)" }}>
                <p style={{ margin: "0 0 6px", fontSize: 14, fontWeight: 800, color: "#0f172a" }}>Confirm Forward</p>
                <p style={{ margin: "0 0 14px", fontSize: 13, color: "#475569", lineHeight: 1.5 }}>
                  This will forward <strong>{nonParkedCount}</strong> non-parked member(s) for <strong>{toMonthName(master.month)} {toFullYear(master.year)}</strong>.<br />
                  {parkedCount ?? 0} parked member(s) will stay excluded.<br />Are you sure?
                </p>
                <div style={{ display: "flex", gap: 10 }}>
                  <button className="fwd-confirm-no" onClick={() => setConfirmOpen(false)} style={{ flex: 1, padding: "11px 0", borderRadius: 10, border: "none", background: "#e2e8f0", color: "#334155", fontSize: 14, fontWeight: 700, cursor: "pointer", transition: "all 0.15s", fontFamily: "'Sora',sans-serif" }}>✕ Cancel</button>
                  <button className="fwd-confirm-yes" onClick={() => { setConfirmOpen(false); onForward(); }} disabled={forwarding} style={{ flex: 1, padding: "11px 0", borderRadius: 10, border: "none", background: "#1B3763", color: "#fff", fontSize: 14, fontWeight: 700, cursor: "pointer", transition: "all 0.15s", fontFamily: "'Sora',sans-serif", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
                    {forwarding ? <><div style={{ width: 14, height: 14, border: "2px solid rgba(255,255,255,0.4)", borderTop: "2px solid #fff", borderRadius: "50%", animation: "spin 0.7s linear infinite" }} /> Forwarding…</> : "📤 Yes, Forward"}
                  </button>
                </div>
              </div>
            )}
            {forwardError && <div style={{ background: "#fee2e2", border: "1.5px solid #fca5a5", borderRadius: 10, padding: "10px 16px", fontSize: 13, fontWeight: 600, color: "#991b1b", maxWidth: 280, textAlign: "center" }}>❌ {forwardError}</div>}
          </div>
        </div>
        <div style={{ padding: "24px 32px", display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(200px,1fr))", gap: "18px 28px" }}>
          {fields.map((f) => (
            <div key={f.label} style={f.full ? { gridColumn: "1 / -1" } : {}}>
              <p style={{ margin: 0, fontSize: 10, fontWeight: 700, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.08em" }}>{f.label}</p>
              <p style={{ margin: "4px 0 0", fontSize: 14, fontWeight: 600, color: f.accent ? f.accent : f.isStatus ? (master.contributionStatus === "Processed" ? "#0d7377" : "#f59e0b") : "#1e293b", fontFamily: f.label.includes("Amount") ? "'JetBrains Mono',monospace" : "inherit" }}>
                {f.isStatus ? <span style={{ background: master.contributionStatus === "Processed" ? "#dcfdf7" : "#fef3c7", color: master.contributionStatus === "Processed" ? "#0d7377" : "#92400e", padding: "3px 10px", borderRadius: 99, fontSize: 12, fontWeight: 700 }}>{master.contributionStatus}</span> : f.value}
              </p>
            </div>
          ))}
        </div>
      </div>
      {deleteModalOpen && (
        <DeleteConfirmModal
          master={master}
          onClose={() => setDeleteModalOpen(false)}
          onConfirm={handleConfirmDelete}
          deleting={deleting}
        />
      )}
    </>
  );
};

const MetaItem: React.FC<{ label: string; value: string; mono?: boolean }> = ({ label, value, mono }) => (
  <div>
    <p style={{ margin: 0, fontSize: 9, fontWeight: 600, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.07em" }}>{label}</p>
    <p style={{ margin: "1px 0 0", fontSize: 11, fontWeight: 600, color: "#334155", fontFamily: mono ? "'JetBrains Mono',monospace" : "inherit" }}>{value}</p>
  </div>
);

const DetailCard: React.FC<{
  row: ContributionDetail;
  rank: number;
  hasDiscrepancy: boolean;
  onPark: (row: ContributionDetail) => void;
  onUnpark: (row: ContributionDetail) => void;
}> = ({ row, rank, hasDiscrepancy, onPark, onUnpark }) => {
  const bg = avatarColor(row.name);
  const pct = Math.min(100, (row.amount / 5000) * 100);

  const renderAction = () => {
    if (row.isParked) {
      return (
        <button
          className="unpark-btn"
          onClick={() => onUnpark(row)}
          style={{ width: "100%", padding: "7px 0", borderRadius: 8, border: "1.5px solid #0d7377", background: "#f0fafa", color: "#0d7377", fontSize: 11, fontWeight: 700, cursor: "pointer", transition: "all 0.15s", fontFamily: "'Sora',sans-serif", display: "flex", alignItems: "center", justifyContent: "center", gap: 5 }}>
          ♻️ Unpark
        </button>
      );
    }
    if (hasDiscrepancy) {
      return (
        <button
          className="park-btn"
          onClick={() => onPark(row)}
          style={{ width: "100%", padding: "7px 0", borderRadius: 8, border: "1.5px solid #f59e0b", background: "#fffbeb", color: "#b45309", fontSize: 11, fontWeight: 700, cursor: "pointer", transition: "all 0.15s", fontFamily: "'Sora',sans-serif", display: "flex", alignItems: "center", justifyContent: "center", gap: 5 }}>
          🅿️ Park
        </button>
      );
    }
    return <div aria-hidden="true" style={{ width: "100%", height: 31 }} />;
  };

  return (
    <div
      className="cmv-card"
      style={{ background: "#fff", border: "1.5px solid #e8edf5", borderRadius: 12, padding: "12px 14px", display: "flex", flexDirection: "column", gap: 10, transition: "all 0.2s ease", animation: "fadeUp 0.35s ease both", position: "relative", overflow: "hidden", width: "100%", boxSizing: "border-box" }}>
      <div style={{ position: "absolute", top: 0, right: 0, width: 60, height: 60, background: `${bg}06`, borderRadius: "0 12px 0 60px" }} />
      <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
        <div style={{ width: 36, height: 36, borderRadius: 10, background: bg, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 800, flexShrink: 0, fontFamily: "'Sora',sans-serif" }}>{initials(row.name)}</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <p style={{ margin: 0, fontSize: 12, fontWeight: 700, color: "#0f172a", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{row.name}</p>
          <p style={{ margin: "1px 0 0", fontSize: 10, color: "#64748b" }}>{row.designation}</p>
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 3, flexShrink: 0 }}>
          <span style={{ fontSize: 9, fontWeight: 700, color: "#cbd5e1" }}>#{rank}</span>
          {row.isParked && <span style={{ background: "#fef9c3", color: "#854d0e", fontSize: 9, fontWeight: 700, padding: "1px 6px", borderRadius: 99 }}>PARKED</span>}
        </div>
      </div>
      <div style={{ height: 1, background: "#f1f5f9" }} />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5px 10px" }}>
        <MetaItem label="Staff No" value={row.staffNo} mono />
        <MetaItem label="DP Code" value={row.dpCode} mono />
        <MetaItem label="Circle" value={String(row.circle)} />
        <MetaItem label="Period" value={`${toMonthName(row.month)} ${toFullYear(row.year)}`} />
      </div>
      <div style={{ background: "#f8fafc", borderRadius: 8, padding: "8px 10px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
          <span style={{ fontSize: 10, fontWeight: 600, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.07em" }}>Contribution</span>
          <span className="cmv-card-amount" style={{ fontSize: 14, fontWeight: 800, color: "#1B3763", fontFamily: "'JetBrains Mono',monospace", transition: "color 0.2s" }}>{fmt(row.amount)}</span>
        </div>
        <div style={{ height: 4, background: "#e2e8f0", borderRadius: 99, overflow: "hidden" }}>
          <div style={{ height: "100%", width: `${pct}%`, background: `linear-gradient(90deg,${bg},${bg}99)`, borderRadius: 99, transition: "width 0.6s ease" }} />
        </div>
      </div>
      <div style={{ borderTop: "1px solid #f1f5f9", paddingTop: 8 }}>
        {renderAction()}
      </div>
    </div>
  );
};

const ReportRow: React.FC<{
  row: ContributionDetail;
  rank: number;
  reportType: ContributionReportType;
  onAction: (row: ContributionDetail) => void;
  actionLabel?: string;
  accent: string;
  onPark: (row: ContributionDetail) => void;
  onUnpark: (row: ContributionDetail) => void;
  selectable?: boolean;
  selected?: boolean;
  onToggleSelect?: (id: number) => void;
}> = ({ row, rank, reportType, onAction, actionLabel, accent, onPark, onUnpark, selectable, selected, onToggleSelect }) => {
  const isParkedItemsTab = reportType === "PARKEDITEMS";

  const renderActions = () => {

    if (isParkedItemsTab) {
      return (
        <button className="unpark-btn" onClick={() => onUnpark(row)}
          style={{ background: "#f0fafa", border: "1.5px solid #0d7377", color: "#0d7377", borderRadius: 7, padding: "5px 9px", fontSize: 10, fontWeight: 700, cursor: "pointer", transition: "all 0.15s", whiteSpace: "nowrap", fontFamily: "'Sora',sans-serif" }}>
          ♻️ Unpark
        </button>
      );
    }

    return (
      <div style={{ display: "flex", gap: 5, alignItems: "center", flexWrap: "wrap" }}>

        {actionLabel && (
          <button className="rpt-action-btn" onClick={() => onAction(row)}
            style={{ background: accent, color: "#fff", border: "none", borderRadius: 7, padding: "5px 9px", fontSize: 10, fontWeight: 700, cursor: "pointer", transition: "all 0.15s", whiteSpace: "nowrap", fontFamily: "'Sora',sans-serif" }}>
            {actionLabel}
          </button>
        )}

        {row.isParked ? (

          <>
            <span style={{ background: "#fef9c3", color: "#854d0e", fontSize: 10, fontWeight: 700, padding: "3px 10px", borderRadius: 99, whiteSpace: "nowrap", border: "1px solid #fde68a" }}>
              🅿️ Parked
            </span>
            <button className="unpark-btn" onClick={() => onUnpark(row)}
              style={{ background: "#f0fafa", border: "1.5px solid #0d7377", color: "#0d7377", borderRadius: 7, padding: "5px 9px", fontSize: 10, fontWeight: 700, cursor: "pointer", transition: "all 0.15s", whiteSpace: "nowrap", fontFamily: "'Sora',sans-serif" }}>
              ♻️ Unpark
            </button>
          </>
        ) : (
          <button className="park-btn" onClick={() => onPark(row)}
            style={{ background: "#fffbeb", border: "1.5px solid #f59e0b", color: "#b45309", borderRadius: 7, padding: "5px 9px", fontSize: 10, fontWeight: 700, cursor: "pointer", transition: "all 0.15s", whiteSpace: "nowrap", fontFamily: "'Sora',sans-serif" }}>
            🅿️ Park
          </button>
        )}
      </div>
    );
  };

  return (
    <div className="cmv-list-row" style={{ display: "grid", gridTemplateColumns: "64px 2fr 1fr 1fr 1fr 1fr 110px 1fr", padding: "11px 20px", borderBottom: "1px solid #f1f5f9", alignItems: "center", gap: 10, transition: "background 0.15s", fontSize: 13, background: row.isParked && !isParkedItemsTab ? "#fffdf0" : "transparent" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        {selectable ? (
          <input
            type="checkbox"
            checked={!!selected}
            onChange={() => onToggleSelect?.(row.contributionDetailId)}
            style={{ width: 16, height: 16, cursor: "pointer", accentColor: "#1B3763" }}
          />
        ) : (
          <span style={{ display: "inline-block", width: 16 }} />
        )}
        <span style={{ fontSize: 11, color: "#cbd5e1", fontWeight: 600 }}>{rank}</span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ width: 32, height: 32, borderRadius: 9, background: avatarColor(row.name), color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 800, flexShrink: 0 }}>{initials(row.name)}</div>
        <div>
          <p style={{ margin: 0, fontWeight: 700, color: "#0f172a", fontSize: 13 }}>{row.name}</p>
          <p style={{ margin: 0, fontSize: 11, color: "#94a3b8" }}>{row.designation}</p>
        </div>
      </div>
      <span style={{ fontFamily: "'JetBrains Mono',monospace", color: "#475569", fontSize: 12 }}>{row.staffNo}</span>
      <span style={{ fontFamily: "'JetBrains Mono',monospace", color: "#475569", fontSize: 12 }}>{row.dpCode}</span>
      <span style={{ color: "#475569" }}>{String(row.circle)}</span>
      <span style={{ color: "#64748b" }}>{toMonthName(row.month)} {toFullYear(row.year)}</span>
      <span style={{ fontFamily: "'JetBrains Mono',monospace", fontWeight: 800, color: "#1B3763", fontSize: 13 }}>{fmt(row.amount)}</span>
      {renderActions()}
    </div>
  );
};

const Pagination: React.FC<{ page: number; totalPages: number; onPrev: () => void; onNext: () => void; onPageClick: (p: number) => void }> = ({ page, totalPages, onPrev, onNext, onPageClick }) => {
  const pages = Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
    if (totalPages <= 5) return i + 1;
    if (page <= 3) return i + 1;
    if (page >= totalPages - 2) return totalPages - 4 + i;
    return page - 2 + i;
  });
  const btn: React.CSSProperties = { border: "1.5px solid #e2e8f0", borderRadius: 9, background: "#fff", fontWeight: 600, fontSize: 13, cursor: "pointer", transition: "all 0.15s", fontFamily: "'Sora',sans-serif" };
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6, marginTop: 24 }}>
      <button className="cmv-page-btn" onClick={onPrev} disabled={page <= 1} style={{ ...btn, padding: "8px 16px", color: "#1B3763", opacity: page <= 1 ? 0.4 : 1 }}>← Prev</button>
      {pages.map(p => <button key={p} onClick={() => onPageClick(p)} className="cmv-page-btn" style={{ ...btn, width: 36, height: 36, borderColor: p === page ? "#1B3763" : "#e2e8f0", background: p === page ? "#1B3763" : "#fff", color: p === page ? "#fff" : "#64748b", fontWeight: p === page ? 700 : 500 }}>{p}</button>)}
      <button className="cmv-page-btn" onClick={onNext} disabled={page >= totalPages} style={{ ...btn, padding: "8px 16px", color: "#1B3763", opacity: page >= totalPages ? 0.4 : 1 }}>Next →</button>
    </div>
  );
};

const ReportPanel: React.FC<{
  masterId: number;
  onCountsChange: (counts: Partial<Record<ContributionReportType, number>>) => void;
  onGoToReport: (type: ContributionReportType) => void;
  onUnparked?: (row: ContributionDetail) => void;
}> = ({ masterId, onCountsChange, onGoToReport, onUnparked }) => {
  const [activeReport, setActiveReport] = useState<ContributionReportType>("NEWMEMBERS");
  const [rows, setRows] = useState<ContributionDetail[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [totalPages, setTotalPages] = useState(1);
  const [tabCounts, setTabCounts] = useState<Partial<Record<ContributionReportType, number>>>({});
  const [countsLoading, setCountsLoading] = useState(true);
  const [modalType, setModalType] = useState<"member" | "branch" | "circle" | null>(null);
  const [modalPrefill, setModalPrefill] = useState<Partial<ContributionDetail>>({});
  const [parkRow, setParkRow] = useState<ContributionDetail | null>(null);
  const [unparkRow, setUnparkRow] = useState<ContributionDetail | null>(null);
  const [selectedDetailIds, setSelectedDetailIds] = useState<number[]>([]);
  const [bulkParkOpen, setBulkParkOpen] = useState(false);
  const [parkAllLoading, setParkAllLoading] = useState(false);

  const PAGE_SIZE = 10;
  const currentTab = REPORT_TABS.find(t => t.type === activeReport)!;

  const loadTabCounts = useCallback(async () => {
    setCountsLoading(true);
    try {
      const results = await Promise.all(
        REPORT_TABS.map(tab => {

          if (tab.blocksForward) {
            return MonthlyContributionMasterService.getReport({ id: masterId, reportType: tab.type, pageNumber: 1, pageSize: 9999 })
              .then(r => ({ type: tab.type, count: r.data.filter(d => !d.isParked).length }))
              .catch(() => ({ type: tab.type, count: 0 }));
          }
          return MonthlyContributionMasterService.getReport({ id: masterId, reportType: tab.type, pageNumber: 1, pageSize: 1 })
            .then(r => ({ type: tab.type, count: r.totalRecords }))
            .catch(() => ({ type: tab.type, count: 0 }));
        })
      );
      const counts: Partial<Record<ContributionReportType, number>> = {};
      results.forEach(r => { counts[r.type] = r.count; });
      setTabCounts(counts);
      onCountsChange(counts);
    } finally { setCountsLoading(false); }
  }, [masterId, onCountsChange]);

  useEffect(() => { loadTabCounts(); }, [loadTabCounts]);

  const loadReport = useCallback(async () => {
    setLoading(true);
    try {
      const result = await MonthlyContributionMasterService.getReport({ id: masterId, reportType: activeReport, pageNumber: page, pageSize: PAGE_SIZE });
      setRows(result.data);
      setTotal(result.totalRecords);
      setTotalPages(result.totalPages);
    } catch (err) { console.error("Failed to load report:", err); setRows([]); setTotal(0); }
    finally { setLoading(false); }
  }, [masterId, activeReport, page]);

  useEffect(() => { loadReport(); }, [loadReport]);
  useEffect(() => { setPage(1); setSelectedDetailIds([]); }, [activeReport]);

  const handleAction = (row: ContributionDetail) => {
    setModalPrefill(row);
    setModalType(currentTab.modalType || null);
  };

  const handleCreateSuccess = () => {
    refreshAll();
  };
  const refreshAll = () => {
    loadReport();
    loadTabCounts();
  };

  const eligibleIds =
    activeReport === "PARKEDITEMS"
      ? []
      : rows.filter(r => !r.isParked).map(r => r.contributionDetailId);
  const allEligibleSelected =
    eligibleIds.length > 0 && eligibleIds.every(id => selectedDetailIds.includes(id));

  const toggleSelectOne = (id: number) => {
    setSelectedDetailIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };
  const toggleSelectAll = () => {
    setSelectedDetailIds(prev =>
      allEligibleSelected
        ? prev.filter(id => !eligibleIds.includes(id))
        : Array.from(new Set([...prev, ...eligibleIds]))
    );
  };
  const handleBulkParkSuccess = () => {
    setSelectedDetailIds([]);
    setBulkParkOpen(false);
    refreshAll();
  };

  const handleParkAll = async () => {
    setParkAllLoading(true);
    try {
      const result = await MonthlyContributionMasterService.getReport({
        id: masterId,
        reportType: activeReport,
        pageNumber: 1,
        pageSize: 9999,
      });
      const ids = (result.data as ContributionDetail[])
        .filter(d => !d.isParked)
        .map(d => d.contributionDetailId);
      if (ids.length === 0) {
        toast.error("No unparked records to park in this tab.");
        return;
      }
      
      setSelectedDetailIds(ids);
      setBulkParkOpen(true);
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Failed to load records.");
    } finally {
      setParkAllLoading(false);
    }
  };
  const handleUnparkSuccess = () => {
    if (unparkRow) onUnparked?.(unparkRow);
    refreshAll();
  };

  return (
    <>
      <div style={{ background: "#fff", border: "1.5px solid #e8edf5", borderRadius: 18, overflow: "hidden", animation: "fadeUp 0.5s ease 0.2s both" }}>
        <div style={{ padding: "22px 28px 0", borderBottom: "1.5px solid #f1f5f9" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16, flexWrap: "wrap", gap: 10 }}>
            <div>
              <h2 style={{ margin: 0, fontSize: 18, fontWeight: 800, color: "#0f172a", letterSpacing: "-0.4px" }}>Discrepancy Reports</h2>
              <p style={{ margin: "3px 0 0", fontSize: 13, color: "#64748b" }}>{currentTab.description}</p>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
              {activeReport === "PARKEDITEMS" && (
                <ExportButtons
                  title="Parked Members"
                  includeParkReason
                  fileName={`Parked_Members_${masterId}`}
                  context={`ID #${masterId} | Parked items`}
                  disabled={loading || total === 0}
                  getRows={async () => {
                    const result = await MonthlyContributionMasterService.getReport({
                      id: masterId,
                      reportType: "PARKEDITEMS",
                      pageNumber: 1,
                      pageSize: 9999,
                    });
                    return Array.isArray(result?.data)
                      ? (result.data as ContributionDetail[])
                      : [];
                  }}
                />
              )}
              {currentTab.blocksForward && (tabCounts[activeReport] ?? 0) > 0 && (
                <button className="park-btn" onClick={handleParkAll} disabled={parkAllLoading}
                  style={{ padding: "7px 14px", borderRadius: 8, border: "1.5px solid #f59e0b", background: "#fffbeb", color: "#b45309", fontSize: 12, fontWeight: 700, cursor: parkAllLoading ? "not-allowed" : "pointer", transition: "all 0.15s", fontFamily: "'Sora',sans-serif", opacity: parkAllLoading ? 0.7 : 1 }}>
                  {parkAllLoading ? "Loading…" : `🅿️ Park All (${(tabCounts[activeReport] ?? 0).toLocaleString()})`}
                </button>
              )}
              {total > 0 && <span style={{ background: `${currentTab.accent}14`, color: currentTab.accent, fontWeight: 700, fontSize: 13, padding: "6px 16px", borderRadius: 99 }}>{total.toLocaleString()} records</span>}
            </div>
          </div>
          <div style={{ display: "flex", gap: 4, overflowX: "auto" }}>
            {REPORT_TABS.map(tab => {
              const count = tabCounts[tab.type];
              const hasCount = count !== undefined && !countsLoading;
              return (
                <button key={tab.type} className="rpt-tab" onClick={() => setActiveReport(tab.type)}
                  style={{ display: "flex", alignItems: "center", gap: 6, padding: "10px 14px", border: "none", borderRadius: "10px 10px 0 0", fontSize: 12, fontWeight: activeReport === tab.type ? 700 : 500, cursor: "pointer", transition: "all 0.15s", whiteSpace: "nowrap", fontFamily: "'Sora',sans-serif", background: activeReport === tab.type ? "#f8fafc" : "transparent", color: activeReport === tab.type ? tab.accent : "#64748b", borderBottom: activeReport === tab.type ? `2.5px solid ${tab.accent}` : "2.5px solid transparent" }}>
                  <span>{tab.icon}</span>{tab.label}
                  {hasCount && count! > 0 && <span style={{ background: activeReport === tab.type ? tab.accent : "#e2e8f0", color: activeReport === tab.type ? "#fff" : "#64748b", fontSize: 10, fontWeight: 700, padding: "1px 7px", borderRadius: 99, minWidth: 20, textAlign: "center", fontFamily: "'JetBrains Mono',monospace" }}>{count!.toLocaleString()}</span>}
                  {countsLoading && <span style={{ width: 14, height: 14, border: "2px solid #e2e8f0", borderTop: `2px solid ${tab.accent}`, borderRadius: "50%", animation: "spin 0.7s linear infinite", display: "inline-block" }} />}
                </button>
              );
            })}
          </div>
        </div>
        <div style={{ background: "#f1f5f9" }}>
          <div style={{ display: "grid", gridTemplateColumns: "64px 2fr 1fr 1fr 1fr 1fr 110px 1fr", padding: "10px 20px", fontSize: 10, fontWeight: 700, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.08em", gap: 10, borderBottom: "1.5px solid #e8edf5" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              {eligibleIds.length > 0 ? (
                <input
                  type="checkbox"
                  checked={allEligibleSelected}
                  onChange={toggleSelectAll}
                  title={allEligibleSelected ? "Deselect all" : "Select all on this page"}
                  style={{ width: 16, height: 16, cursor: "pointer", accentColor: "#1B3763" }}
                />
              ) : (
                <span style={{ display: "inline-block", width: 16 }} />
              )}
              <span>#</span>
            </div>
            <span>Name</span><span>Staff No</span><span>DP Code</span><span>Circle</span><span>Period</span><span>Amount</span><span>Actions</span>
          </div>
        </div>
        {selectedDetailIds.length > 0 && (
          <div style={{ background: "#fff", borderBottom: "1.5px solid #e8edf5", padding: "10px 20px", display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
            <span style={{ fontSize: 12, fontWeight: 700, color: "#475569" }}>{selectedDetailIds.length} selected</span>
            <button className="park-btn" onClick={() => setBulkParkOpen(true)}
              style={{ padding: "7px 14px", borderRadius: 8, border: "1.5px solid #f59e0b", background: "#fffbeb", color: "#b45309", fontSize: 12, fontWeight: 700, cursor: "pointer", transition: "all 0.15s", fontFamily: "'Sora',sans-serif" }}>
              🅿️ Park Selected ({selectedDetailIds.length})
            </button>
            <button className="cmv-sort" onClick={() => setSelectedDetailIds([])}
              style={{ padding: "7px 14px", borderRadius: 8, border: "1.5px solid #e2e8f0", background: "#f8fafc", color: "#475569", fontSize: 12, fontWeight: 600, cursor: "pointer", transition: "all 0.15s", fontFamily: "'Sora',sans-serif" }}>
              Clear Selection
            </button>
          </div>
        )}
        {loading ? (
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "60px 0", gap: 12 }}>
            <div style={{ width: 36, height: 36, border: "3px solid #e2e8f0", borderTop: `3px solid ${currentTab.accent}`, borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
            <p style={{ color: "#94a3b8", fontSize: 13 }}>Loading {currentTab.label}…</p>
          </div>
        ) : rows.length === 0 ? (
          <div style={{ textAlign: "center", padding: "60px 0", color: "#94a3b8" }}>
            <div style={{ fontSize: 36, marginBottom: 10 }}>{currentTab.icon}</div>
            <p style={{ fontSize: 14, fontWeight: 600 }}>No {currentTab.label} found</p>
            <p style={{ fontSize: 13, marginTop: 4, color: "#cbd5e1" }}>This report has no records for this contribution</p>
          </div>
        ) : (
          <div style={{ background: "#fff" }}>
            {rows.map((row, i) => (
              <ReportRow
                key={row.contributionDetailId}
                row={row}
                rank={(page - 1) * PAGE_SIZE + i + 1}
                reportType={activeReport}
                onAction={handleAction}
                actionLabel={currentTab.actionLabel}
                accent={currentTab.accent}
                onPark={r => setParkRow(r)}
                onUnpark={r => setUnparkRow(r)}
                selectable={activeReport !== "PARKEDITEMS" && !row.isParked}
                selected={selectedDetailIds.includes(row.contributionDetailId)}
                onToggleSelect={toggleSelectOne}
              />
            ))}
          </div>
        )}
        {totalPages > 1 && !loading && <div style={{ padding: "0 0 20px" }}><Pagination page={page} totalPages={totalPages} onPrev={() => setPage(p => p - 1)} onNext={() => setPage(p => p + 1)} onPageClick={p => setPage(p)} /></div>}
      </div>

      {modalType === "member" && (
        <MemberCreateModal prefill={modalPrefill} onClose={() => setModalType(null)} onSuccess={handleCreateSuccess} />
      )}
      {modalType === "branch" && (
        <BranchCreateModal prefill={modalPrefill} onClose={() => setModalType(null)} onSuccess={handleCreateSuccess} />
      )}
      {modalType === "circle" && (
        <CircleCreateModal prefill={modalPrefill} onClose={() => setModalType(null)} onSuccess={handleCreateSuccess} />
      )}

      {parkRow && (
        <ParkReasonModal row={parkRow} onClose={() => setParkRow(null)} onSuccess={refreshAll} />
      )}
      {bulkParkOpen && (
        <BulkParkModal
          masterId={masterId}
          detailIds={selectedDetailIds}
          onClose={() => setBulkParkOpen(false)}
          onSuccess={handleBulkParkSuccess}
        />
      )}
      {unparkRow && (
        <UnparkConfirmModal
          row={unparkRow}
          masterId={masterId}
          onClose={() => setUnparkRow(null)}
          onSuccess={handleUnparkSuccess}
          onGoToReport={(type) => { setUnparkRow(null); onGoToReport(type); setActiveReport(type); }}
        />
      )}
    </>
  );
};

const ContributionMasterView: React.FC = () => {
  const { contributionMasterId } = useParams<{ contributionMasterId: string }>();
  const navigate = useNavigate();

  const masterId = contributionMasterId ? Number(contributionMasterId) : null;

  const [master, setMaster] = useState<MonthlyContributionMaster | null>(null);
  const [masterLoading, setMasterLoading] = useState(true);
  const [rows, setRows] = useState<ContributionDetail[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [filterParked, setFilterParked] = useState<"all" | "true" | "false">("all");
  const [loading, setLoading] = useState(false);
  const [sortDesc, setSortDesc] = useState(true);
  const [activeTab, setActiveTab] = useState<"grid" | "list">("grid");
  const [mainSection, setMainSection] = useState<"entries" | "reports">("entries");
  const [forwarding, setForwarding] = useState(false);
  const [forwardDone, setForwardDone] = useState(false);
  const [forwardError, setForwardError] = useState("");
  const [reportCounts, setReportCounts] = useState<Partial<Record<ContributionReportType, number>>>({});
  const [countsLoading, setCountsLoading] = useState(true);

  const [parkRow, setParkRow] = useState<ContributionDetail | null>(null);
  const [unparkRow, setUnparkRow] = useState<ContributionDetail | null>(null);

  const [discrepancyIds, setDiscrepancyIds] = useState<Set<number>>(new Set());
  const [parkedRefreshKey, setParkedRefreshKey] = useState(0);

  const PAGE_SIZE = 12;

  // One loader for both jobs: Park-button IDs and Forward-gate counts.
  // Both need the same 3 reports (PARK_ELIGIBLE_REPORT_TYPES == blocksForward tabs).
  // If those two lists ever differ, split this loader again.
  const loadDiscrepancyData = useCallback(async () => {
    if (!masterId) return;
    setCountsLoading(true);
    try {
      const results = await Promise.all(
        PARK_ELIGIBLE_REPORT_TYPES.map(type =>
          MonthlyContributionMasterService.getReport({
            id: masterId,
            reportType: type,
            pageNumber: 1,
            pageSize: 9999,
          })
            .then(r => ({ type, data: r.data as ContributionDetail[] }))
            .catch(() => ({ type, data: [] as ContributionDetail[] }))
        )
      );

      const ids = new Set<number>();
      const counts: Partial<Record<ContributionReportType, number>> = {};
      results.forEach(({ type, data }) => {
        data.forEach(d => ids.add(d.contributionDetailId));  // all rows -> Park button
        counts[type] = data.filter(d => !d.isParked).length; // open problems -> Forward gate
      });

      setDiscrepancyIds(ids);
      setReportCounts(prev => ({ ...prev, ...counts }));
    } finally {
      setCountsLoading(false);
    }
  }, [masterId]);

  useEffect(() => { loadDiscrepancyData(); }, [loadDiscrepancyData]);

  const handleForward = async () => {
    if (!masterId) return;
    setForwarding(true);
    setForwardError("");
    try {
      await ContributionMasterService.forward(masterId);

      const updated = await ContributionMasterService.getById(masterId);
      if (updated) setMaster(updated as unknown as MonthlyContributionMaster);

      setForwardDone(true);
      toast.success("Contribution forwarded successfully");
      
    } catch (err: unknown) {
  const msg = err instanceof Error ? err.message : "Failed to forward. Please try again.";
  setForwardError(msg);
  toast.error(msg);
  setTimeout(() => setForwardError(""), 5000);
} finally {
      setForwarding(false);
    }
  };
  const handleDelete = async () => {
    if (!masterId) return;
    await ContributionMasterService.delete(masterId);
    navigate("/dashboard/contributions/monthlyContribution-list");
  };

  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(search), 400);
    return () => clearTimeout(t);
  }, [search]);

  useEffect(() => {
    if (!masterId) return;
    (async () => {
      try {
        setMasterLoading(true);
        const all = await MonthlyContributionMasterService.getAll();
        const found = all.find(item => String(item.contributionMasterId) === String(masterId));
        if (found) setMaster(found as unknown as MonthlyContributionMaster);
      } catch (err) { console.error(err); }
      finally { setMasterLoading(false); }
    })();
  }, [masterId]);

  const loadDetails = useCallback(async () => {
    if (!masterId) return;
    setLoading(true);
    try {
      const result = await MonthlyContributionMasterService.getById({
        id: masterId,
        PageNumber: page,
        PageSize: PAGE_SIZE,
        SearchTerm: debouncedSearch || undefined,
        IsParked: filterParked === "true" ? true : filterParked === "false" ? false : undefined,
        SortDescending: sortDesc,
      });
      setRows(result.data as unknown as ContributionDetail[]);
      setTotal(result.totalRecords);
    } catch (err) {
      console.error("loadDetails error:", err);
      setRows([]);
      setTotal(0);
    } finally {
      setLoading(false);
    }
  }, [masterId, page, debouncedSearch, filterParked, sortDesc]);

  useEffect(() => { loadDetails(); }, [loadDetails]);
  useEffect(() => { setPage(1); }, [debouncedSearch, filterParked]);

  const totalPages = Math.ceil(total / PAGE_SIZE);
  const totalAmt = rows.reduce((s, r) => s + (r.amount || 0), 0);
  const parkedCnt = rows.filter(r => r.isParked).length;
  const maxAmt = rows.length ? Math.max(...rows.map(r => r.amount)) : 0;
  const avgAmt = rows.length ? Math.round(totalAmt / rows.length) : 0;

  const handleCountsChange = useCallback((counts: Partial<Record<ContributionReportType, number>>) => {
    setReportCounts(prev => ({ ...prev, ...counts }));
    setCountsLoading(false);
  }, []);

  const forwardBlockers = REPORT_TABS
    .filter(t => t.blocksForward)
    .map(t => ({ type: t.type, label: t.label, count: reportCounts[t.type] || 0, icon: t.icon, accent: t.accent }))
    .filter(b => b.count > 0);

  const handleGoToReport = () => {
  setMainSection("reports");
 };

  const handleParkSuccess = () => {
    setParkRow(null);
    loadDetails();
    loadDiscrepancyData();
  };
  const applyUnparkToMaster = (row: ContributionDetail) => {
    setMaster(prev => {
      if (!prev) return prev;
      const raw = prev as unknown as { totalamount?: string | number };
      const currentTotal = parseFloat(String(raw.totalamount ?? prev.totalAmount ?? "0")) || 0;
      const nextTotal = currentTotal + (Number(row.amount) || 0);
      const nextNew = Math.max(0, (parseInt(prev.newMemberCount ?? "0", 10) || 0) - 1);
      return {
        ...prev,
        totalAmount: typeof prev.totalAmount === "number" ? nextTotal : String(nextTotal),
        ...(raw.totalamount !== undefined ? { totalamount: nextTotal } : {}),
        newMemberCount: String(nextNew),
      } as unknown as MonthlyContributionMaster;
    });
    setParkedRefreshKey(k => k + 1);
  };

  const handleUnparkSuccess = () => {
    if (unparkRow) applyUnparkToMaster(unparkRow);
    setUnparkRow(null);
    loadDetails();
    loadDiscrepancyData();
  };

  return (
    <>
      <style>{STYLE_TAG}</style>
      <div style={{ fontFamily: "'Sora','Segoe UI',sans-serif", background: "#f1f5f9", minHeight: "100vh", padding: "24px 20px", boxSizing: "border-box" }}>

        {/* Nav */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24, flexWrap: "wrap", gap: 12 }}>
          <button className="cmv-back" onClick={() => navigate("/dashboard/contributions/monthlyContribution-list")}
            style={{ display: "flex", alignItems: "center", gap: 8, background: "#fff", border: "1.5px solid #e2e8f0", borderRadius: 10, padding: "8px 16px", cursor: "pointer", color: "#475569", fontSize: 13, fontWeight: 600, transition: "all 0.15s", fontFamily: "'Sora',sans-serif" }}>
            <span style={{ fontSize: 16 }}>←</span> Back to List
          </button>
          <div style={{ display: "flex", alignItems: "center", gap: 8, color: "#94a3b8", fontSize: 13 }}>
            <span>Contributions</span><span style={{ color: "#cbd5e1" }}>/</span>
            <span style={{ color: "#1B3763", fontWeight: 600 }}>#{contributionMasterId}</span>
          </div>
        </div>

        {/* Master panel */}
        {masterLoading ? (
          <div style={{ background: "#fff", borderRadius: 18, height: 220, display: "flex", alignItems: "center", justifyContent: "center", border: "1.5px solid #e8edf5", marginBottom: 28 }}>
            <div style={{ textAlign: "center" }}>
              <div style={{ width: 32, height: 32, border: "3px solid #e2e8f0", borderTop: "3px solid #1B3763", borderRadius: "50%", animation: "spin 0.8s linear infinite", margin: "0 auto 12px" }} />
              <p style={{ color: "#94a3b8", fontSize: 13 }}>Loading…</p>
            </div>
          </div>
        ) : master ? (
          <MasterPanel
            master={master}
            onForward={handleForward}
            forwarding={forwarding}
            forwardDone={forwardDone}
            forwardError={forwardError}
            tabCounts={reportCounts}
            countsLoading={countsLoading}
            onGoToReport={handleGoToReport}
            onDelete={handleDelete}
            parkedRefreshKey={parkedRefreshKey}
          />
        ) : (
          <div style={{ background: "#fff", borderRadius: 18, padding: "32px", textAlign: "center", marginBottom: 28, border: "1.5px solid #e8edf5" }}>
            <p style={{ color: "#94a3b8", fontSize: 14 }}>Master record not found.</p>
          </div>
        )}

        {masterId && (
          <div style={{ animation: "fadeUp 0.5s ease 0.15s both" }}>

            {/* Section switcher */}
            <div style={{ display: "flex", gap: 8, marginBottom: 22 }}>
              {(["entries", "reports"] as const).map(s => (
                <button key={s} onClick={() => setMainSection(s)}
                  style={{ padding: "9px 22px", borderRadius: 10, border: "1.5px solid", fontSize: 13, fontWeight: 700, cursor: "pointer", transition: "all 0.15s", fontFamily: "'Sora',sans-serif", borderColor: mainSection === s ? "#1B3763" : "#e2e8f0", background: mainSection === s ? "#1B3763" : "#fff", color: mainSection === s ? "#fff" : "#64748b" }}>
                  {s === "entries" ? "📄 Entries" : (
                    <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      ⚠️ Discrepancies
                      {!countsLoading && forwardBlockers.length > 0 && (
                        <span style={{ background: "#ef4444", color: "#fff", fontSize: 10, fontWeight: 800, padding: "1px 6px", borderRadius: 99, fontFamily: "'JetBrains Mono',monospace" }}>
                          {forwardBlockers.reduce((s, b) => s + b.count, 0)}
                        </span>
                      )}
                    </span>
                  )}
                </button>
              ))}
            </div>

            {/* ── Entries section ── */}
            {mainSection === "entries" && (
              <>
                {!countsLoading && forwardBlockers.length > 0 && (
                  <ForwardGateBanner blockers={forwardBlockers} onGoToReport={handleGoToReport} />
                )}

                {/* <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18, flexWrap: "wrap", gap: 10 }}>
                  <div>
                    <h2 style={{ margin: 0, fontSize: 20, fontWeight: 800, color: "#0f172a", letterSpacing: "-0.4px" }}>Contribution Entries</h2>
                    <p style={{ margin: "3px 0 0", fontSize: 13, color: "#64748b" }}>Individual staff records from the uploaded file</p>
                  </div>
                  <span style={{ background: "#e8edf5", color: "#1B3763", fontWeight: 700, fontSize: 13, padding: "6px 16px", borderRadius: 99 }}>{total.toLocaleString()} entries</span>
                </div> */}
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18, flexWrap: "wrap", gap: 10 }}>
                  <div>
                    <h2 style={{ margin: 0, fontSize: 20, fontWeight: 800, color: "#0f172a", letterSpacing: "-0.4px" }}>Contribution Entries</h2>
                    <p style={{ margin: "3px 0 0", fontSize: 13, color: "#64748b" }}>Individual staff records from the uploaded file</p>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
                    <span style={{ background: "#e8edf5", color: "#1B3763", fontWeight: 700, fontSize: 13, padding: "6px 16px", borderRadius: 99 }}>{total.toLocaleString()} entries</span>
                    {/* <KiduServerTableNavbar
      data={rows}
      columns={ENTRY_EXPORT_COLUMNS}
      title={`Contribution_${master?.month ?? ""}_${master?.year ?? ""}`}
      showExportButtons={true}
      showRowsPerPageSelector={false}
      rowsPerPage={PAGE_SIZE}
      onRowsPerPageChange={() => {}}
      rowsPerPageOptions={[PAGE_SIZE]}
      showFilter={false}
      filterColumns={[]}
      onFilterChange={() => {}}
      initialFilters={{}}
    /> */}
                  </div>
                </div>

                <div style={{ display: "flex", gap: 10, marginBottom: 18, flexWrap: "wrap" }}>
                  <StatBrick label="Page Total" value={fmt(totalAmt)} icon="💰" />
                  <StatBrick label="Highest" value={fmt(maxAmt)} accent="#0d7377" icon="📈" />
                  <StatBrick label="Average" value={fmt(avgAmt)} accent="#6366f1" icon="📊" />
                  <StatBrick label="Parked" value={parkedCnt} accent="#f59e0b" icon="🅿️" />
                </div>

                <div style={{ background: "#fff", border: "1.5px solid #e8edf5", borderRadius: 14, padding: "12px 16px", marginBottom: 18, display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
                  <div style={{ position: "relative", flex: "1 1 240px", display: "flex", alignItems: "center" }}>
                    <svg style={{ position: "absolute", left: 10, width: 14, height: 14, pointerEvents: "none" }} viewBox="0 0 20 20" fill="none">
                      <circle cx="9" cy="9" r="6" stroke="#94a3b8" strokeWidth="1.8" />
                      <path d="M13.5 13.5L17 17" stroke="#94a3b8" strokeWidth="1.8" strokeLinecap="round" />
                    </svg>
                    <input className="cmv-search" style={{ width: "100%", padding: "9px 32px", border: "1.5px solid #e2e8f0", borderRadius: 10, fontSize: 13, color: "#1e293b", background: "#f8fafc", outline: "none", transition: "all 0.2s", boxSizing: "border-box", fontFamily: "'Sora',sans-serif" }}
                      placeholder="Search name, staff no, DP code…" value={search} onChange={e => setSearch(e.target.value)} />
                    {search && <button onClick={() => setSearch("")} style={{ position: "absolute", right: 10, background: "none", border: "none", cursor: "pointer", color: "#94a3b8", fontSize: 14, padding: 2 }}>✕</button>}
                  </div>
                  <div style={{ display: "flex", gap: 3, background: "#f1f5f9", borderRadius: 10, padding: 3 }}>
                    {(["all", "false", "true"] as const).map(v => (
                      <button key={v} className="cmv-filter-btn" onClick={() => setFilterParked(v)}
                        style={{ padding: "6px 12px", border: "none", borderRadius: 8, fontSize: 12, fontWeight: filterParked === v ? 700 : 500, cursor: "pointer", transition: "all 0.15s", background: filterParked === v ? "#fff" : "transparent", color: filterParked === v ? "#1B3763" : "#64748b", boxShadow: filterParked === v ? "0 1px 4px rgba(0,0,0,0.09)" : "none", fontFamily: "'Sora',sans-serif" }}>
                        {v === "all" ? "All" : v === "false" ? "Active" : "Parked"}
                      </button>
                    ))}
                  </div>
                  <button className="cmv-sort" onClick={() => setSortDesc(d => !d)}
                    style={{ display: "flex", alignItems: "center", gap: 6, padding: "7px 12px", border: "1.5px solid #e2e8f0", borderRadius: 10, background: "#f8fafc", color: "#475569", fontSize: 12, fontWeight: 600, cursor: "pointer", whiteSpace: "nowrap", transition: "all 0.15s", fontFamily: "'Sora',sans-serif" }}>
                    <span>{sortDesc ? "↓" : "↑"}</span>{sortDesc ? "Newest first" : "Oldest first"}
                  </button>
                  {/* <div style={{ display: "flex", gap: 3, background: "#f1f5f9", borderRadius: 10, padding: 3 }}>
                    {(["grid", "list"] as const).map(v => (
                      <button key={v} className="cmv-tab" onClick={() => setActiveTab(v)}
                        style={{ padding: "6px 11px", border: "none", borderRadius: 8, fontSize: 12, fontWeight: activeTab === v ? 700 : 500, cursor: "pointer", transition: "all 0.15s", background: activeTab === v ? "#fff" : "transparent", color: activeTab === v ? "#1B3763" : "#64748b", boxShadow: activeTab === v ? "0 1px 4px rgba(0,0,0,0.09)" : "none", fontFamily: "'Sora',sans-serif" }}>
                        {v === "grid" ? "⊞ Grid" : "≡ List"}
                      </button>
                    ))}
                  </div> */}


                  <div style={{ display: "flex", gap: 3, background: "#f1f5f9", borderRadius: 10, padding: 3 }}>
                    {(["grid", "list"] as const).map(v => (
                      <button key={v} className="cmv-tab" onClick={() => setActiveTab(v)}
                        style={{ padding: "6px 11px", border: "none", borderRadius: 8, fontSize: 12, fontWeight: activeTab === v ? 700 : 500, cursor: "pointer", transition: "all 0.15s", background: activeTab === v ? "#fff" : "transparent", color: activeTab === v ? "#1B3763" : "#64748b", boxShadow: activeTab === v ? "0 1px 4px rgba(0,0,0,0.09)" : "none", fontFamily: "'Sora',sans-serif" }}>
                        {v === "grid" ? "⊞ Grid" : "≡ List"}
                      </button>
                    ))}
                  </div>

                  <ExportButtons
                    title="Individual Contributions"
                    fileName={`Contribution_${masterId}_${master?.month ?? ""}_${master?.year ?? ""}`}
                    context={`ID #${masterId} | ${master ? `${toMonthName(master.month)} ${toFullYear(master.year)}` : ""} | ${master?.circle ?? ""} | Filter: ${filterParked === "all" ? "All" : filterParked === "true" ? "Parked" : "Active"}${debouncedSearch ? ` | Search: ${debouncedSearch}` : ""}`}
                    disabled={loading || total === 0}
                    getRows={async () => {
                      const result = await MonthlyContributionMasterService.getById({
                        id: masterId,
                        PageNumber: 1,
                        PageSize: 9999,
                        SearchTerm: debouncedSearch || undefined,
                        IsParked: filterParked === "true" ? true : filterParked === "false" ? false : undefined,
                        SortDescending: sortDesc,
                      });
                      return Array.isArray(result?.data)
                        ? (result.data as unknown as ContributionDetail[])
                        : [];
                    }}
                  />
                </div>

                {loading ? (
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "80px 0", gap: 14 }}>
                    <div style={{ width: 40, height: 40, border: "3px solid #e2e8f0", borderTop: "3px solid #1B3763", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
                    <p style={{ color: "#94a3b8", fontSize: 14 }}>Fetching entries…</p>
                  </div>
                ) : rows.length === 0 ? (
                  <div style={{ textAlign: "center", padding: "80px 0", color: "#94a3b8" }}>
                    <div style={{ fontSize: 40, marginBottom: 12 }}>🔍</div>
                    <p style={{ fontSize: 15, fontWeight: 600 }}>No entries found</p>
                    <p style={{ fontSize: 13, marginTop: 4 }}>Try adjusting your search or filters</p>
                  </div>
                ) : activeTab === "grid" ? (
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(260px,1fr))", gap: 12, width: "100%" }}>
                    {rows.map((row, i) => (
                      <DetailCard
                        key={row.contributionDetailId}
                        row={row}
                        rank={(page - 1) * PAGE_SIZE + i + 1}
                        hasDiscrepancy={discrepancyIds.has(row.contributionDetailId)}
                        onPark={r => setParkRow(r)}
                        onUnpark={r => setUnparkRow(r)}
                      />
                    ))}
                  </div>
                ) : (
                  <div style={{ background: "#fff", border: "1.5px solid #e8edf5", borderRadius: 14, overflow: "hidden" }}>
                    <div style={{ display: "grid", gridTemplateColumns: "40px 2fr 1fr 1fr 1fr 1fr 120px 110px", padding: "10px 20px", background: "#f8fafc", borderBottom: "1.5px solid #e8edf5", fontSize: 10, fontWeight: 700, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.08em", gap: 12 }}>
                      <span>#</span><span>Name</span><span>Staff No</span><span>DP Code</span><span>Circle</span><span>Period</span><span style={{ textAlign: "right" }}>Amount</span><span>Action</span>
                    </div>
                    {rows.map((row, i) => {
                      const hasDiscrepancy = discrepancyIds.has(row.contributionDetailId);
                      return (
                        <div key={row.contributionDetailId} className="cmv-list-row"
                          style={{ display: "grid", gridTemplateColumns: "40px 2fr 1fr 1fr 1fr 1fr 120px 110px", padding: "12px 20px", borderBottom: "1px solid #f1f5f9", alignItems: "center", gap: 12, transition: "background 0.15s", fontSize: 13, background: "transparent" }}>
                          <span style={{ fontSize: 11, color: "#cbd5e1", fontWeight: 600 }}>{(page - 1) * PAGE_SIZE + i + 1}</span>
                          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                            <div style={{ width: 32, height: 32, borderRadius: 9, background: avatarColor(row.name), color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 800, flexShrink: 0 }}>{initials(row.name)}</div>
                            <div>
                              <p style={{ margin: 0, fontWeight: 700, color: "#0f172a", fontSize: 13 }}>{row.name}</p>
                              <p style={{ margin: 0, fontSize: 11, color: "#94a3b8" }}>{row.designation}</p>
                            </div>
                          </div>
                          <span style={{ fontFamily: "'JetBrains Mono',monospace", color: "#475569", fontSize: 12 }}>{row.staffNo}</span>
                          <span style={{ fontFamily: "'JetBrains Mono',monospace", color: "#475569", fontSize: 12 }}>{row.dpCode}</span>
                          <span style={{ color: "#475569" }}>{String(row.circle)}</span>
                          <span style={{ color: "#64748b" }}>{toMonthName(row.month)} {toFullYear(row.year)}</span>
                          <div style={{ textAlign: "right", display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 3 }}>
                            <span style={{ fontFamily: "'JetBrains Mono',monospace", fontWeight: 800, color: "#1B3763", fontSize: 14 }}>{fmt(row.amount)}</span>
                            {row.isParked && <span style={{ background: "#fef9c3", color: "#854d0e", fontSize: 9, fontWeight: 700, padding: "1px 7px", borderRadius: 99 }}>PARKED</span>}
                          </div>
                          <div>
                            {row.isParked ? (
                              <button className="unpark-btn" onClick={() => setUnparkRow(row)}
                                style={{ background: "#f0fafa", border: "1.5px solid #0d7377", color: "#0d7377", borderRadius: 7, padding: "5px 8px", fontSize: 10, fontWeight: 700, cursor: "pointer", transition: "all 0.15s", whiteSpace: "nowrap", fontFamily: "'Sora',sans-serif" }}>
                                ♻️ Unpark
                              </button>
                            ) : hasDiscrepancy ? (
                              <button className="park-btn" onClick={() => setParkRow(row)}
                                style={{ background: "#fffbeb", border: "1.5px solid #f59e0b", color: "#b45309", borderRadius: 7, padding: "5px 8px", fontSize: 10, fontWeight: 700, cursor: "pointer", transition: "all 0.15s", whiteSpace: "nowrap", fontFamily: "'Sora',sans-serif" }}>
                                🅿️ Park
                              </button>
                            ) : (
                              <span style={{ display: "inline-block", width: 1 }} />
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
                {totalPages > 1 && <Pagination page={page} totalPages={totalPages} onPrev={() => setPage(p => p - 1)} onNext={() => setPage(p => p + 1)} onPageClick={p => setPage(p)} />}
              </>
            )}

            {mainSection === "reports" && (
              <ReportPanel
                masterId={masterId}
                onCountsChange={handleCountsChange}
                onGoToReport={handleGoToReport}
              />
            )}
          </div>
        )}
      </div>

      {parkRow && (
        <ParkReasonModal row={parkRow} onClose={() => setParkRow(null)} onSuccess={handleParkSuccess} />
      )}
      {unparkRow && (
        <UnparkConfirmModal
          row={unparkRow}
          masterId={masterId!}
          onClose={() => setUnparkRow(null)}
          onSuccess={handleUnparkSuccess}
          onGoToReport={handleGoToReport}
        />
      )}
    </>
  );
};

export default ContributionMasterView;
```

## FILE: D:\Coding Stuffs\Hestia\CANARA_BANK\src\ADMIN-PORTAL\Services\Contributions\AccountDirectEntry.services.ts
```tsx
import { API_ENDPOINTS } from "../../../CONSTANTS/API_ENDPOINTS";
import HttpService from "../../../Services/Http.services";
import type { CustomResponse } from "../../../Types/ApiTypes";
import type { AccountDirectEntry, ApproveAccountDirectEntryParams } from "../../Types/Contributions/AccountDirectEntry.types";

const AccountDirectEntryService = {
  
  async getAllAccountDirectEntries(): Promise<AccountDirectEntry[]> {
    const response = await HttpService.callApi<
      CustomResponse<AccountDirectEntry[]>
    >(
      API_ENDPOINTS.ACCOUNT_DIRECT_ENTRY.GET_ALL,
      "GET"
    );
    return response.value;
  },

 
  async getAccountDirectEntryById(
    id: number
  ): Promise<CustomResponse<AccountDirectEntry>> {
    const response = await HttpService.callApi<
      CustomResponse<AccountDirectEntry>
    >(
      API_ENDPOINTS.ACCOUNT_DIRECT_ENTRY.GET_BY_ID(id),
      "GET"
    );
    return response;
  },

 
  async createAccountDirectEntry(
    data: Omit<AccountDirectEntry, "accountsDirectEntryID" | "auditLogs">
  ): Promise<AccountDirectEntry> {
    const response = await HttpService.callApi<
      CustomResponse<AccountDirectEntry>
    >(
      API_ENDPOINTS.ACCOUNT_DIRECT_ENTRY.CREATE,
      "POST",
      data
    );
    return response.value;
  },

 
  async updateAccountDirectEntry(
    id: number,
    data: Partial<Omit<AccountDirectEntry, "accountsDirectEntryID" | "auditLogs">>
  ): Promise<AccountDirectEntry> {
    const response = await HttpService.callApi<
      CustomResponse<AccountDirectEntry>
    >(
      API_ENDPOINTS.ACCOUNT_DIRECT_ENTRY.UPDATE(id),
      "PUT",
      data
    );
    return response.value;
  },

  
  async deleteAccountDirectEntry(id: number): Promise<void> {
    await HttpService.callApi<CustomResponse<void>>(
      API_ENDPOINTS.ACCOUNT_DIRECT_ENTRY.DELETE(id),
      "DELETE"
    );
  },

 
  async getAccountDirectEntryByStaffId(
    memberId: number
  ): Promise<CustomResponse<AccountDirectEntry[]>> {
    const response = await HttpService.callApi<
      CustomResponse<AccountDirectEntry[]>
    >(
      API_ENDPOINTS.ACCOUNT_DIRECT_ENTRY.GET_BY_STAFFID(memberId),
      "GET"
    );
    return response;
  },

async approveAccountDirectEntry(
  id: number,
  params: ApproveAccountDirectEntryParams
): Promise<AccountDirectEntry> {
  const url = `${API_ENDPOINTS.ACCOUNT_DIRECT_ENTRY.UPDATE_BY_APPROVE(id)}?approve=${params.approve}&currentUserId=${params.currentUserId}`;
  const response = await HttpService.callApi<CustomResponse<AccountDirectEntry>>(url, "PUT");
  return response.value;
},

    async getPagedAccountDirectEntries(params: {
    pageNumber: number;
    pageSize: number;
    searchTerm?: string;
    sortBy?: string;
    sortOrder?: "asc" | "desc";
  }): Promise<{ data: AccountDirectEntry[]; total: number }> {
    const isAll = params.pageSize === -1;
    const queryParams = new URLSearchParams();
    queryParams.append("PageNumber", String(params.pageNumber));
    queryParams.append("PageSize", String(isAll ? 1 : params.pageSize));
    if (isAll) queryParams.append("GetAll", "true");
    if (params.searchTerm) queryParams.append("SearchTerm", params.searchTerm);
    if (params.sortBy) queryParams.append("SortBy", params.sortBy);
    if (params.sortOrder) queryParams.append("SortDescending", String(params.sortOrder === "desc"));

    const url = `${API_ENDPOINTS.ACCOUNT_DIRECT_ENTRY.GET_PAGED}?${queryParams.toString()}`;

    type PagedAccountDirectEntryResponse = CustomResponse<{
      data: AccountDirectEntry[];
      totalRecords: number;
      pageNumber: number;
      pageSize: number;
    }>;

    const response = await HttpService.callApi<PagedAccountDirectEntryResponse>(url, "GET");

    return {
      data: response.value.data,
      total: response.value.totalRecords,
    };
  },
};

export default AccountDirectEntryService;

```

## FILE: D:\Coding Stuffs\Hestia\CANARA_BANK\src\ADMIN-PORTAL\Services\Contributions\ContributionDetail.services.ts
```tsx
import { API_ENDPOINTS } from "../../../CONSTANTS/API_ENDPOINTS";
import HttpService from "../../../Services/Http.services";
import type { CustomResponse } from "../../../Types/ApiTypes";
import type {
  ContributionDetailItem,
  ParkPayload,
  UnparkParams,
  BulkParkRequest,
  BulkParkResponse,
} from "../../Types/Contributions/ContributionDetail.types";

export default class ContributionDetailService {
  static async getByDetailId(
    detailId: number
  ): Promise<ContributionDetailItem> {
    const response = await HttpService.callApi<CustomResponse<ContributionDetailItem>>(
      API_ENDPOINTS.CONTRIBUTION_DETAIL.GET_BY_DETAIL_ID(detailId),
      "GET"
    );

    return response?.value ?? response;
  }

  static async park(
    detailId: number,
    payload: ParkPayload
  ): Promise<void> {
    await HttpService.callApi<CustomResponse<void>>(
      API_ENDPOINTS.CONTRIBUTION_DETAIL.CREATE_PARK(detailId),
      "POST",
      payload
    );
  }

  static async parkBulk(
    masterId: number,
    payload: BulkParkRequest
  ): Promise<CustomResponse<BulkParkResponse>> {
    return HttpService.callApi<CustomResponse<BulkParkResponse>>(
      API_ENDPOINTS.CONTRIBUTION_DETAIL.CREATE_PARK_BULK(masterId),
      "POST",
      payload
    );
  }

  static async unpark(
    params: UnparkParams
  ): Promise<void> {
    const { detailId, currentUserId } = params;

    const query = new URLSearchParams();
    query.append("currentUserId", String(currentUserId));

    const url = `${API_ENDPOINTS.CONTRIBUTION_DETAIL.CREATE_UNPARK(detailId)}?${query.toString()}`;

    await HttpService.callApi<CustomResponse<void>>(
      url,
      "POST"
    );
  }
}
```

## FILE: D:\Coding Stuffs\Hestia\CANARA_BANK\src\ADMIN-PORTAL\Services\Contributions\ContributionMaster.services.ts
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

## FILE: D:\Coding Stuffs\Hestia\CANARA_BANK\src\ADMIN-PORTAL\Services\Contributions\Directpayment.services.ts
```tsx
import { API_ENDPOINTS } from "../../../CONSTANTS/API_ENDPOINTS";
import HttpService from "../../../Services/Http.services";
import type { CustomResponse } from "../../../Types/ApiTypes";
import type { ApproveDirectPaymentParams, DirectPayment } from "../../Types/Contributions/Directpayment.types";

const DirectPaymentService = {
 
  async getAllDirectPayments(): Promise<DirectPayment[]> {
    const response = await HttpService.callApi<CustomResponse<DirectPayment[]>>(
      API_ENDPOINTS.DIRECT_PAY.GET_ALL,
      "GET"
    );
    return response.value;
  },

  async getDirectPaymentById(
    id: number
  ): Promise<CustomResponse<DirectPayment>> {
    return await HttpService.callApi<CustomResponse<DirectPayment>>(
      API_ENDPOINTS.DIRECT_PAY.GET_BY_ID(id),
      "GET"
    );
  },

  async createDirectPayment(
    data: Omit<DirectPayment, "directPaymentId" | "auditLogs">
  ): Promise<DirectPayment> {
    const response = await HttpService.callApi<CustomResponse<DirectPayment>>(
      API_ENDPOINTS.DIRECT_PAY.CREATE,
      "POST",
      data
    );
    return response.value;
  },

  async updateDirectPayment(
    id: number,
    data: Partial<Omit<DirectPayment, "directPaymentId" | "auditLogs">>
  ): Promise<DirectPayment> {
    const response = await HttpService.callApi<CustomResponse<DirectPayment>>(
      API_ENDPOINTS.DIRECT_PAY.UPDATE(id),
      "PUT",
      data
    );
    return response.value;
  },

  async deleteDirectPayment(id: number): Promise<void> {
    await HttpService.callApi<CustomResponse<void>>(
      API_ENDPOINTS.DIRECT_PAY.DELETE(id),
      "DELETE"
    );
  },
  
   async approveDirectPayment(
    id: number,
    params: ApproveDirectPaymentParams
  ): Promise<DirectPayment> {
    const url = `${API_ENDPOINTS.DIRECT_PAY.UPDATE_BY_APPROVE(id)}?approve=${params.approve}&currentUserId=${params.currentUserId}`;
    const response = await HttpService.callApi<CustomResponse<DirectPayment>>(url, "PUT");
    return response.value;
  },
};

export default DirectPaymentService;

```

## FILE: D:\Coding Stuffs\Hestia\CANARA_BANK\src\ADMIN-PORTAL\Services\Contributions\Member.services.ts
```tsx
import { API_ENDPOINTS } from "../../../CONSTANTS/API_ENDPOINTS";
import AuthService from "../../../Services/Auth.services";
import HttpService from "../../../Services/Http.services";
import { createPaginatedService } from "../../../Services/Pagination.services"; 
import type { CustomResponse } from "../../../Types/ApiTypes";
import type { Member, MemberStatus } from "../../Types/Contributions/Member.types";

const MemberService = {
  
  async getAllMembers(): Promise<Member[]> {
    try {
      const response = await HttpService.callApi<CustomResponse<Member[]>>(
        API_ENDPOINTS.MEMBER.GET_ALL,
        "GET"
      );
      return response.value || [];
    } catch (error) {
      console.error('Error fetching all members:', error);
      return [];
    }
  },

  
  async getMemberById(id: number): Promise<CustomResponse<Member>> {
    const response = await HttpService.callApi<CustomResponse<Member>>(
      API_ENDPOINTS.MEMBER.GET_BY_ID(id),
      "GET"
    );
    return response;
  },


  async getCurrentStaffMember(): Promise<CustomResponse<Member>> {
    const memberId = AuthService.getMemberId();
    
    if (!memberId) {
      throw new Error("Member ID not found. Please ensure you're logged in as a staff member.");
    }
    
    console.log('Fetching member details for memberId:', memberId);
    return this.getMemberById(memberId);
  },

 
  isCurrentUserMember(): boolean {
    const memberId = AuthService.getMemberId();
    return memberId !== null && memberId > 0;
  },


async createMember(
    data: Omit<Member, "memberId" | "auditLogs">
  ): Promise<Member> {
    const response = await HttpService.callApi<CustomResponse<Member>>(
      API_ENDPOINTS.MEMBER.CREATE,
      "POST",
      data
    );
    if (!response.isSucess) {
      throw new Error(response.error || "Failed to create member");
    }
    return response.value;
  },


async updateMember(
    id: number,
    data: Partial<Omit<Member, "memberId" | "auditLogs">>
  ): Promise<Member> {
    const response = await HttpService.callApi<CustomResponse<Member>>(
      API_ENDPOINTS.MEMBER.UPDATE(id),
      "PUT",
      data
    );
    if (!response.isSucess) {
      throw new Error(response.error || "Failed to update member");
    }
    return response.value;
  },  


  async updateCurrentStaffMember(
    data: Partial<Omit<Member, "memberId" | "auditLogs">>
  ): Promise<Member> {
    const memberId = AuthService.getMemberId();
    
    if (!memberId) {
      throw new Error("Member ID not found. Cannot update profile.");
    }
    
    console.log('Updating member profile for memberId:', memberId);
    return this.updateMember(memberId, data);
  },

 
  async deleteMember(id: number): Promise<void> {
    await HttpService.callApi<CustomResponse<void>>(
      API_ENDPOINTS.MEMBER.DELETE(id),
      "DELETE"
    );
  },

 
  async uploadProfilePicture(file: File, memberId?: number): Promise<string> {
    try {
      
      if (!file) {
        throw new Error('No file provided');
      }

      const maxFileSize = 2 * 1024 * 1024;
      if (file.size > maxFileSize) {
        throw new Error('File size exceeds 2MB. Please choose a smaller image.');
      }

      const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
      if (!allowedTypes.includes(file.type)) {
        throw new Error('Only image files (JPG, PNG, GIF, WEBP) are allowed.');
      }

      
      const memberIdToUse = memberId || AuthService.getMemberId();
      
      if (!memberIdToUse) {
        throw new Error('Member ID is required for profile picture upload');
      }

      
      const formData = new FormData();
      formData.append('MemberId', memberIdToUse.toString());
      formData.append('ProfilePic', file);

      console.log('📤 Uploading profile picture:', {
        memberId: memberIdToUse,
        fileName: file.name,
        fileSize: `${(file.size / 1024).toFixed(2)} KB`,
        fileType: file.type,
        lastModified: new Date(file.lastModified).toISOString()
      });

      
      const token = AuthService.getToken();
      if (!token) {
        throw new Error('No authentication token found. Please log in again.');
      }

    
      const response = await fetch(API_ENDPOINTS.MEMBER.UPLOAD_PROFILE_PIC, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          
        },
        body: formData,
      });

      console.log('📥 Upload response:', {
        status: response.status,
        statusText: response.statusText,
        ok: response.ok,
      });

      
      const responseText = await response.text();
      console.log('📄 Response text:', responseText);

      
      if (!response.ok) {
        let errorMessage = `Upload failed: ${response.status} ${response.statusText}`;
        
        try {
          const errorData = JSON.parse(responseText);
          errorMessage = errorData.error || errorData.message || errorMessage;
        } catch {
          errorMessage = responseText || errorMessage;
        }
        
        throw new Error(errorMessage);
      }

      
      let result;
      try {
        result = JSON.parse(responseText);
      } catch {
        
        result = responseText;
      }

      console.log('✅ Upload successful:', result);

      
      let filePath = '';
      
      if (typeof result === 'object' && result !== null) {
      
        filePath = result.value || 
                   result.fileName || 
                   result.filePath || 
                   result.path || 
                   result.url || 
                   result.data || 
                   result.profileImageSrc ||
                   '';
      } else if (typeof result === 'string') {
        filePath = result;
      }

      if (!filePath) {
        console.warn('⚠️ No file path returned from server');
      }

      return filePath;

    } catch (error) {
      console.error('❌ Error uploading profile picture:', error);
      
      if (error instanceof Error) {
        throw new Error(`Failed to upload profile picture: ${error.message}`);
      }
      
      throw new Error('Failed to upload profile picture. Please try again.');
    }
  },


  getMembersPaginated: createPaginatedService<Member>(API_ENDPOINTS.MEMBER.GET_ALL_PAGINETED),

  async getStatusFilters(): Promise<MemberStatus[]> {
    const response = await HttpService.callApi<CustomResponse<MemberStatus[]>>(
      API_ENDPOINTS.MEMBER.GET_STATUS_FILTER,
      "GET"
    );
    return response.value || [];
  },

};

export default MemberService;
```

## FILE: D:\Coding Stuffs\Hestia\CANARA_BANK\src\ADMIN-PORTAL\Services\Contributions\MemberAccountsDetails.services.ts
```tsx
import { API_ENDPOINTS } from "../../../CONSTANTS/API_ENDPOINTS";
import HttpService from "../../../Services/Http.services";
import type { CustomResponse } from "../../../Types/ApiTypes";
import type { MemberAccountDetail, MemberAccountsDetailsResponse } from "../../Types/Contributions/MemberAccountsDetails.types";

export default class MemberAccountsDetailsService {

  static async getById(id: number): Promise<MemberAccountDetail[]> {
    const response = await HttpService.callApi<CustomResponse<MemberAccountsDetailsResponse>>(
      API_ENDPOINTS.MEMBER_ACCOUNTS_DETAILS.GET_BY_ID(id),
      "GET"
    );

    const result = response?.value ?? response;
    return Array.isArray(result?.value) ? result.value : [];
  }

}
```

## FILE: D:\Coding Stuffs\Hestia\CANARA_BANK\src\ADMIN-PORTAL\Services\Contributions\MonthlyContribution.services.ts
```tsx
import { API_ENDPOINTS } from "../../../CONSTANTS/API_ENDPOINTS";
import AuthService from "../../../Services/Auth.services";
import HttpService from "../../../Services/Http.services";
import type { CustomResponse } from "../../../Types/ApiTypes";
import type { MonthlyContribution, MonthlyContributionUploadResponse } from "../../Types/Contributions/MonthlyContribution.types";

const MonthlyContributionService = {

  async getAllMonthlyContributions(): Promise<MonthlyContribution[]> {
    const response = await HttpService.callApi<CustomResponse<MonthlyContribution[]>>(
      API_ENDPOINTS.MONTHLY_CONTRIBUTION.GET_ALL,
      "GET"
    );
    return response.value;
  },

  async getMonthlyContributionById(id: number): Promise<CustomResponse<MonthlyContribution>> {
    const response = await HttpService.callApi<CustomResponse<MonthlyContribution>>(
      API_ENDPOINTS.MONTHLY_CONTRIBUTION.GET_BY_ID(id),
      "GET"
    );
    return response;
  },

  async createMonthlyContribution(
    data: Omit<MonthlyContribution, "monthlyContributionId" | "auditLogs">
  ): Promise<MonthlyContribution> {
    const response = await HttpService.callApi<CustomResponse<MonthlyContribution>>(
      API_ENDPOINTS.MONTHLY_CONTRIBUTION.CREATE,
      "POST",
      data
    );
    return response.value;
  },

  async updateMonthlyContribution(
    id: number,
    data: Partial<Omit<MonthlyContribution, "monthlyContributionId" | "auditLogs">>
  ): Promise<MonthlyContribution> {
    const response = await HttpService.callApi<CustomResponse<MonthlyContribution>>(
      API_ENDPOINTS.MONTHLY_CONTRIBUTION.UPDATE(id),
      "PUT",
      data
    );
    return response.value;
  },

  async deleteMonthlyContribution(id: number): Promise<void> {
    await HttpService.callApi<CustomResponse<void>>(
      API_ENDPOINTS.MONTHLY_CONTRIBUTION.DELETE(id),
      "DELETE"
    );
  },

  async getParkedCount(id: number): Promise<number> {
    type ParkedCountValue = number | { parkedCount?: number; count?: number };

    const response = await HttpService.callApi<CustomResponse<ParkedCountValue>>(
      API_ENDPOINTS.MONTHLY_CONTRIBUTION_MASTERS.GET_PARKED_COUNT(id),
      "GET"
    );

    const result: unknown = response?.value ?? response;

    if (typeof result === "number") return result;

    const obj = result as { parkedCount?: number; count?: number } | null;
    return Number(obj?.parkedCount ?? obj?.count ?? 0);
  },

  async uploadFile(
    file: File,
    monthCode: number,
    yearOf: number
  ): Promise<MonthlyContributionUploadResponse> {
    try {
      const formData = new FormData();
      
      formData.append('ContributionFile', file);
      formData.append('MonthCode', monthCode.toString());
      formData.append('YearOf', yearOf.toString());

      console.log('Uploading contribution file:', {
        name: file.name,
        size: file.size,
        type: file.type,
        monthCode,
        yearOf,
      });

      const token = AuthService.getToken();
      if (!token) {
        throw new Error('No authentication token found');
      }

      const response = await fetch(API_ENDPOINTS.MONTHLY_CONTRIBUTION.UPLOAD_FILE, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          
        },
        body: formData,
      });

      console.log('Upload response:', {
        status: response.status,
        statusText: response.statusText,
        ok: response.ok,
      });

    
      const responseText = await response.text();
      console.log('Response text:', responseText);

      if (!response.ok) {
        let errorMessage = `Upload failed: ${response.status} ${response.statusText}`;
        
        try {
          const errorData = JSON.parse(responseText);
          errorMessage = errorData.message || errorData.error || errorMessage;
        } catch {
          errorMessage = responseText || errorMessage;
        }
        
        throw new Error(errorMessage);
      }

      
      let result: MonthlyContributionUploadResponse;
      try {
        result = JSON.parse(responseText);
      } catch {
        throw new Error('Invalid response format from server');
      }

      console.log('Upload successful, result:', result);

      return result;
    } catch (error) {
      console.error('Error in uploadFile:', error);
      
      if (error instanceof Error) {
        throw new Error(`Failed to upload contribution file: ${error.message}`);
      }
      
      throw new Error('Failed to upload contribution file');
    }
  },
};

export default MonthlyContributionService;
```

## FILE: D:\Coding Stuffs\Hestia\CANARA_BANK\src\ADMIN-PORTAL\Services\Contributions\MonthlyContributionMasters.services.ts
```tsx
import { API_ENDPOINTS } from "../../../CONSTANTS/API_ENDPOINTS";
import HttpService from "../../../Services/Http.services";
import type { CustomResponse } from "../../../Types/ApiTypes";
import type { ContributionDetail, 
  ContributionDetailPaginatedResponse, 
  ContributionDetailParams, 
  ContributionReportParams, 
  ContributionUpdatePayload, 
  ContributionUpdateResponse, 
  ContributionUploadPayload, 
  ContributionUploadResponse, 
  MonthlyContributionMaster} from "../../Types/Contributions/MonthlyContributionMasters.types";

export default class MonthlyContributionMasterService {

  static async uploadAndSave(
  payload: ContributionUploadPayload
): Promise<ContributionUploadResponse> {
  const formData = new FormData();
  formData.append("MonthCode",        String(payload.MonthCode));
  formData.append("YearOf",           String(payload.YearOf));
  formData.append("ContributionFile", payload.ContributionFile);

  const response = await HttpService.callApi<CustomResponse<ContributionUploadResponse>>(
    API_ENDPOINTS.MONTHLY_CONTRIBUTION_MASTERS.CREATE,
    "POST",
    formData,
    false,
    true
  );

  if (!response.isSucess && !response.isSuccess) {
    throw new Error(response.customMessage || response.error || "Upload failed");
  }

  return response.value;
}

  static async getAll(): Promise<MonthlyContributionMaster[]> {
    const response = await HttpService.callApi<CustomResponse<MonthlyContributionMaster[]>>(
      API_ENDPOINTS.MONTHLY_CONTRIBUTION_MASTERS.GET_ALL,
      "GET"
    );

    const result = response?.value ?? response;
    return Array.isArray(result) ? result : [];
  }

  static async getById(
    params: ContributionDetailParams
  ): Promise<ContributionDetailPaginatedResponse> {
    const {
      id,
      PageNumber    = 1,
      PageSize      = 10,
      GetAll        = false,
      StaffNo,
      Name,
      DpCode,
      IsParked,
      SearchTerm,
      SortBy,
      SortDescending,
    } = params;

    const query = new URLSearchParams();
    query.append("PageNumber",    String(PageNumber));
    query.append("PageSize",      String(PageSize));
    query.append("GetAll",        String(GetAll));
    if (StaffNo       !== undefined) query.append("StaffNo",       StaffNo);
    if (Name          !== undefined) query.append("Name",          Name);
    if (DpCode        !== undefined) query.append("DpCode",        DpCode);
    if (IsParked      !== undefined) query.append("IsParked",      String(IsParked));
    if (SearchTerm    !== undefined) query.append("SearchTerm",    SearchTerm);
    if (SortBy        !== undefined) query.append("SortBy",        SortBy);
    if (SortDescending !== undefined) query.append("SortDescending", String(SortDescending));

    const url = `${API_ENDPOINTS.MONTHLY_CONTRIBUTION_MASTERS.GET_BY_ID(id)}?${query.toString()}`;

    const response = await HttpService.callApi<CustomResponse<ContributionDetailPaginatedResponse>>(
      url,
      "GET"
    );

    const result = response?.value ?? response;

    return {
      data:         result?.data         ?? [],
      totalRecords: result?.totalRecords ?? 0,
      pageNumber:   result?.pageNumber   ?? PageNumber,
      pageSize:     result?.pageSize     ?? PageSize,
      totalPages:   result?.totalPages   ?? 1,
      hasPrevious:  result?.hasPrevious  ?? false,
      hasNext:      result?.hasNext      ?? false,
    };
  }

  static async getAllDetails(id: number): Promise<ContributionDetail[]> {
    const result = await MonthlyContributionMasterService.getById({
      id,
      GetAll:    true,
      PageNumber: 1,
      PageSize:   99999,
    });
    return result.data;
  }

static async getReport(
  params: ContributionReportParams
): Promise<ContributionDetailPaginatedResponse> {
  const {
    id,
    reportType,
    pageNumber = 1,
    pageSize   = 10,
  } = params;

  const query = new URLSearchParams();
  query.append("type",       reportType);   
  query.append("pageNumber", String(pageNumber));
  query.append("pageSize",   String(pageSize));

  const url = `${API_ENDPOINTS.MONTHLY_CONTRIBUTION_MASTERS.GET_BY_REPORT(id)}?${query.toString()}`;

  const response = await HttpService.callApi<CustomResponse<ContributionDetailPaginatedResponse>>(
    url,
    "GET"
  );

  const result = response?.value ?? response;

  return {
    data:         result?.data         ?? [],
    totalRecords: result?.totalRecords ?? 0,
    pageNumber:   result?.pageNumber   ?? pageNumber,
    pageSize:     result?.pageSize     ?? pageSize,
    totalPages:   result?.totalPages   ?? 1,
    hasPrevious:  result?.hasPrevious  ?? false,
    hasNext:      result?.hasNext      ?? false,
  };
}

static async update(
  payload: ContributionUpdatePayload
): Promise<ContributionUpdateResponse> {
  const formData = new FormData();
  formData.append("MonthCode",        String(payload.MonthCode));
  formData.append("YearOf",           String(payload.YearOf));
  formData.append("ContributionFile", payload.ContributionFile);

  const response = await HttpService.callApi<CustomResponse<ContributionUpdateResponse>>(
    API_ENDPOINTS.MONTHLY_CONTRIBUTION_MASTERS.UPDATE(payload.id),
    "PUT",
    formData,
    false,
    true
  );

  if (!response.isSucess && !response.isSuccess) {
    throw new Error(response.customMessage || response.error || "Update failed");
  }

  return response.value;
}

}
```

## FILE: D:\Coding Stuffs\Hestia\CANARA_BANK\src\ADMIN-PORTAL\Types\Contributions\AccountDirectEntry.types.ts
```tsx
import type { AuditTrails } from "../../../Types/AuditLog.types";

export interface AccountDirectEntry {
  accountsDirectEntryID: number;
  memberId: number;
  memberName?:string;
  branchId: number;
  branchName?:string;
  monthName?:string;
  monthCode: number;
  yearOf?: number;
  yearName?:number;
  ddIba: string;
  ddIbaDate: Date | string;
  ddIbaDateString?:string;
  amt: number;
  enrl: string;
  fine: string;
  f9: string;
  f10: string;
  f11: string;
  status: string;
  isApproved: boolean;
  approvedBy?: string;
  approvedDate?: Date | string;
  approvedDateString?:string;
  auditLogs?: AuditTrails[];
}
export interface ApproveAccountDirectEntryParams {
  approve: boolean;
  currentUserId: number;
}

```

## FILE: D:\Coding Stuffs\Hestia\CANARA_BANK\src\ADMIN-PORTAL\Types\Contributions\ContributionDetail.types.ts
```tsx
export interface ContributionDetailItem {
  contributionDetailId: number;
  fullString:           string;
  circle:               number;
  month:                string;
  year:                 string;
  dpCode:               string;
  staffNo:              string;
  name:                 string;
  designation:          string;
  amount:               number;
  isParked:             boolean;
  contributionMasterId: number;
  parkReason:           string;
  parkedon:             string | null;
  unParkedon:           string | null;
  total:                string;
}

export interface ParkPayload {
  parkReason: string;
}

export interface UnparkParams {
  detailId:      number;
  currentUserId: number;
}
export interface BulkParkRequest {
  detailIds: number[];
  parkReason: string;
}

export interface BulkParkResponse {
  requested: number;
  parked: number;
  skipped: number;
}
```

## FILE: D:\Coding Stuffs\Hestia\CANARA_BANK\src\ADMIN-PORTAL\Types\Contributions\ContributionMaster.types.ts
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

## FILE: D:\Coding Stuffs\Hestia\CANARA_BANK\src\ADMIN-PORTAL\Types\Contributions\Directpayment.types.ts
```tsx
import type { AuditTrails } from "../../../Types/AuditLog.types";

export interface DirectPayment {
  directPaymentId: number;
  memberId: number;
  memberName:string;
  amount: number;
  paymentDate: Date | string;
  paymentDatestring: string;
  paymentMode: string;
  referenceNo: string;
  remarks: string;
  createdByUserId: number;
  createdDate: Date | string;
  createdDatestring: string;
  isDeleted: boolean;
  isApproved: boolean;
  approvedBy?: string;
  approvedDate?: Date | string;
  approvedDateString?: string;
  auditLogs?: AuditTrails[];
}

export interface ApproveDirectPaymentParams {
  approve: boolean;
  currentUserId: number;
}

```

## FILE: D:\Coding Stuffs\Hestia\CANARA_BANK\src\ADMIN-PORTAL\Types\Contributions\Member.types.ts
```tsx
import type { AuditTrails } from "../../../Types/AuditLog.types";

export interface Member {
  memberId: number;
  staffNo: number;
  oldStaffNo?: number;
  designationId: number;
  designationName?:string;
  categoryId: number;
  branchName?:string;
  branchId: number;
  categoryname?:string;
  name: string;
  genderId: number;
  gender?:string;
  dpCode?:string;
  dob?: Date | string | null; 
  dobString?: string | null;
  doj?: Date | string | null; 
  dojString?: string | null;
  dojtoScheme: Date | string; 
  dojtoSchemeString?: string;
  statusId: number;
  status?:string;
  isRegCompleted: boolean;
  createdByUserId: number;
  createdDate: Date | string;
  createdDateString: Date | string;
  modifiedByUserId: number;
  modifiedDate: Date | string;
  modifiedDateString: string;
  nominee: string;
  profileImageSrc?: string;
  nomineeRelation: string;
  nomineeIDentity: string;
  unionMember: string;
  totalRefund: string;
  auditLogs?: AuditTrails[];
}

export interface PaginatedResponse<T> {
  data: T[];
  totalRecords: number;
  pageNumber: number;
  pageSize: number;
  totalPages: number;
  hasPrevious: boolean;
  hasNext: boolean;
}

export interface MemberPaginationParams {
  pageNumber?: number;
  pageSize?: number;
  searchTerm?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  statusId?: number;
}

export interface MemberStatus {
  statusId: number;
  name: string;
}
```

## FILE: D:\Coding Stuffs\Hestia\CANARA_BANK\src\ADMIN-PORTAL\Types\Contributions\MemberAccountsDetails.types.ts
```tsx
export interface MemberAccountDetail {
  accountId: number;
  circleId: number;
  branchId: number;
  memeberId: number; 
  monthCode: number;
  yearOf: number;
  amount: number;
  transMode: number;
  reference: string;
  remark: string;
  circleName: string;
  branchName: string;
}

export interface MemberAccountsDetailsResponse {
  value: MemberAccountDetail[];
}
```

## FILE: D:\Coding Stuffs\Hestia\CANARA_BANK\src\ADMIN-PORTAL\Types\Contributions\MonthlyContribution.types.ts
```tsx
export interface MonthlyContribution {
  monthlyContributionId?: number;
  fileName?: string;
  fileLocation?: string;
  fileType?: string;
  fileExtension?: string;
  fileSize?: number;
  monthCode?: number;
  monthId?: number;
  monthName?: string;
  yearOF?: number;
  yearOf?: number;
  yearName?: string;
  createdDate?: string;
  createdByUserId?: number;
  modifiedDate?: string;
  modifiedByUserId?: number;
}

export interface MonthlyContributionCreatePayload {
  YearOF: number;
  MonthId: number;
}

export interface MonthlyContributionFileInfo {
  monthlyContributionId: number;
  fileName: string;
  fileLocation: string;
  fileType: string;
  fileExtension: string;
  fileSize: number;
  monthCode: number;
  yearOf: number;
  createdDate: string;
  createdByUserId: number;
  modifiedDate: string;
  modifiedByUserId: number;
}

export interface MonthlyContributionUploadResponse {
  statusCode: number;
  error: string | null;
  customMessage: string | null;
  isSucess: boolean;
  value: MonthlyContributionFileInfo;
}

export interface MonthlyContributionCreateResponse {
  monthlyContributionId: number;
  yearOF: number;
  monthId: number;
  filePath?: string;
}

export interface MonthlyContributionParkedCountResponse {
  parkedCount: number;
}
```

## FILE: D:\Coding Stuffs\Hestia\CANARA_BANK\src\ADMIN-PORTAL\Types\Contributions\MonthlyContributionMasters.types.ts
```tsx
export interface ContributionUploadPayload {
  MonthCode: number;
  YearOf:    number;
  ContributionFile: File;
}

export interface ContributionUploadResponse {
  monthlyContributionId: number;
  contributionMasterId:  number;
  totalEntry:            number;
  totalAmount:           number;
  savedDetails:          number;
  errorCount:            number;
  errorLines:            string[];
}

export interface MonthlyContributionMaster {
  contributionMasterId:  number;
  fileName:              string;
  fileLocation:          string;
  fileType:              string;
  fileExtension:         string;
  fileSize:              number;
  month:                 string;
  monthName:             string;
  year:                  string;
  circle:                string;
  totalAmount:           string;
  totalEntry:            string;
  contributionStatus:    string;
  newMemberCount:        string;
  approvedBy:            string;
  approvedDate:          string;
  isApproved:            boolean;
}

export interface ContributionDetail {
  contributionDetailId:  number;
  fullString:            string;
  circle:                number;
  month:                 string;
  year:                  string;
  dpCode:                string;
  staffNo:               string;
  name:                  string;
  designation:           string;
  amount:                number;
  isParked:              boolean;
  contributionMasterId:  number;
  parkReason:            string;
  parkedon:              string | null;
  unParkedon:            string | null;
  total:                 string;
}

export interface ContributionDetailPaginatedResponse {
  data:          ContributionDetail[];
  totalRecords:  number;
  pageNumber:    number;
  pageSize:      number;
  totalPages:    number;
  hasPrevious:   boolean;
  hasNext:       boolean;
}

export interface ContributionDetailParams {
  id:             number;
  PageNumber?:    number;
  PageSize?:      number;
  GetAll?:        boolean;
  StaffNo?:       string;
  Name?:          string;
  DpCode?:        string;
  IsParked?:      boolean;
  SearchTerm?:    string;
  SortBy?:        string;
  SortDescending?: boolean;
}

export type ContributionReportType =
  | "NEWMEMBERS"
  | "WRONGBRANCH"
  | "WRONGCIRCLE"
  | "PARKEDITEMS"
  | "ALL"
  | "DEFAULTER";

export interface ContributionReportParams {
  id:          number;
  reportType:  ContributionReportType;
  pageNumber?: number;
  pageSize?:   number;
}

export interface ContributionUpdatePayload {
  id:               number;   // path param
  MonthCode:        number;
  YearOf:           number;
  ContributionFile: File;
}

export interface ContributionUpdateResponse {
  contributionMasterId: number;
  totalEntry:           number;
  totalAmount:          number;
  savedDetails:         number;
  newMemberCount:       number;
  errorCount:           number;
  errorLines:           string[];
}

export type ContributionReportResponse = ContributionDetailPaginatedResponse;
```
