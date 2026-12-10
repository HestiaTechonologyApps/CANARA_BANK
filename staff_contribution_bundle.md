

## FILE: src\STAFF-PORTAL\Routes\Routes.tsx
```
import { Route } from 'react-router-dom';
import StaffLayout from '../Layout/Layout';
import Profile from '../Pages/Profile';
import ShowContribution from '../Pages/ShowContribution';
import AccountSettings from '../Pages/AccountSetting';
import ProtectedRoute from '../../PUBLIC-PORTAL/Auth/ProtectedRoute';
import StaffAccountDirectEntryList from '../Pages/AccountDirectEntry/List';
import StaffAccountDirectEntryCreate from '../Pages/AccountDirectEntry/Create';
import StaffAccountDirectEntryEdit from '../Pages/AccountDirectEntry/Edit';
import StaffEdit from '../Pages/StaffEdit';
import StaffAccountDirectEntryView from '../Pages/AccountDirectEntry/View';
import Claims from '../../PUBLIC-PORTAL/Pages/Claims';
import RefundContributionByMemberList from '../Pages/Refund/List';
import MemberRefundContributionCreate from '../Pages/Refund/Create';
import MemberRefundContributionEdit from '../Pages/Refund/Edit';
import MemberRefundContributionView from '../Pages/Refund/View';

export const staffRoutes = (
 <Route
  path="/staff-portal"
  element={
    <ProtectedRoute allowedRoles={['OfficeStaff', 'DEO']}>
      <StaffLayout />
    </ProtectedRoute>
  }
>
    <Route index element={<Profile />} />
    <Route path="staff-edit/:memberId" element={<StaffEdit />} />
    <Route path="contribution-list" element={<StaffAccountDirectEntryList />} />
    <Route path="contributions/staffaccountDirectEntry-create" element={<StaffAccountDirectEntryCreate />} />
    <Route path="contributions/staffaccountDirectEntry-view/:accountsDirectEntryID" element={<StaffAccountDirectEntryView />} />
    <Route path="contributions/staffaccountDirectEntry-edit/:accountsDirectEntryID" element={<StaffAccountDirectEntryEdit />} />
    <Route path="settings" element={<AccountSettings />} />
    <Route path="history" element={<ShowContribution />} />
    <Route path="claims" element={<Claims />} />
    <Route path="refund-list" element={<RefundContributionByMemberList />} />
    <Route path="refund-list/MemberRefundContribution-create" element={<MemberRefundContributionCreate/>}/>
    <Route path="refund-list/MemberRefundContribution-edit/:refundContributionId" element={<MemberRefundContributionEdit/>}/>
    <Route path="refund-list/MemberRefundContribution-view/:refundContributionId" element={<MemberRefundContributionView/>}/>
  </Route>
);

export const getStaffRoutes = () => staffRoutes;
```

## FILE: src\Services\Auth.services.ts
```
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

## FILE: src\ADMIN-PORTAL\Services\Contributions\MemberAccountsDetails.services.ts
```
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

## FILE: src\ADMIN-PORTAL\Types\Contributions\MemberAccountsDetails.types.ts
```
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

## FILE: D:\Coding Stuffs\Hestia\CANARA_BANK\src\STAFF-PORTAL\Layout\Layout.tsx
```
import { useState } from "react";
import { Outlet } from "react-router-dom";
import "../Style/Layout.css";
import "../Style/Staff.global.css";
import StaffNavbar from "./Navbar";
import StaffSidebar from "./Sidebar";

const StaffLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="staff-root" style={{ fontFamily: "Urbanist", fontSize: "12px" }}>
      <div className="staff-layout">
        <StaffSidebar open={sidebarOpen} />

        <div className={`staff-main ${sidebarOpen ? "expanded" : "collapsed"}`}>
          <StaffNavbar
            sidebarOpen={sidebarOpen}
            toggleSidebar={() => setSidebarOpen(!sidebarOpen)}
          />

          <div className="staff-content">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
};

export default StaffLayout;

```

## FILE: D:\Coding Stuffs\Hestia\CANARA_BANK\src\STAFF-PORTAL\Layout\Navbar.tsx
```
import { Menu, X, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
import AuthService from "../../Services/Auth.services";
import { useState } from "react";
import KiduLogoutModal from "../../Components/KiduLogoutModal";
import { Image } from "react-bootstrap";
import { getFullImageUrl } from "../../CONSTANTS/API_ENDPOINTS";
import profiledefaultImg from "../../ADMIN-PORTAL/Assets/Images/profile.jpg";

interface Props {
  sidebarOpen: boolean;
  toggleSidebar: () => void;
}

const STYLE_TAG = `
  @import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap');
  .snv-toggle-btn:hover { background:#f1f5f9!important; }
  .snv-logout-btn:hover { background:#fee2e2!important; border-color:#fca5a5!important; color:#dc2626!important; }
`;

const StaffNavbar = ({ sidebarOpen, toggleSidebar }: Props) => {
  const navigate = useNavigate();
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const storedUser = localStorage.getItem("user");
  const parsedUser = storedUser ? JSON.parse(storedUser) : null;

  const userName = parsedUser?.userName || "—";
  const staffNo = parsedUser?.staffNo ?? "—";
  const memberId = parsedUser?.memberId;

  const goToUpdateProfile = () => {
    if (memberId) navigate(`/staff-portal/staff-edit/${memberId}`);
  };
  const profilePic = parsedUser?.profileImageSrc ? getFullImageUrl(parsedUser.profileImageSrc) : profiledefaultImg;

  const handleLogout = () => setShowLogoutModal(true);
  const confirmLogout = () => {
    AuthService.logout();
    navigate("/");
  };

  return (
    <>
      <style>{STYLE_TAG}</style>
      <header
        style={{
          position: "fixed", top: 0, right: 0,
          left: sidebarOpen ? 240 : 76,
          height: 64, zIndex: 900,
          background: "#fff",
          borderBottom: "1.5px solid #eef1f6",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "0 22px",
          fontFamily: "'Sora',sans-serif",
          transition: "left 0.25s ease",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <button
            onClick={toggleSidebar}
            className="snv-toggle-btn"
            style={{
              width: 36, height: 36, borderRadius: 9,
              border: "1.5px solid #e2e8f0", background: "#fff",
              display: "flex", alignItems: "center", justifyContent: "center",
              cursor: "pointer", color: "#1B3763", transition: "background 0.15s",
            }}
          >
            {sidebarOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
          <div>
            <p style={{ margin: 0, fontSize: 11, fontWeight: 700, color: "#e6a817", textTransform: "uppercase", letterSpacing: "0.06em" }}>Welcome back,</p>
            <p style={{ margin: 0, fontSize: 14.5, fontWeight: 700, color: "#1f3d6b" }}>{userName}</p>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <Image
            src={profilePic}
            alt="profile"
            style={{ width: 34, height: 34, borderRadius: "50%", objectFit: "cover", border: "2px solid #f0f4ff" }}
          />

          {/* <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.2 }}>
            <span style={{ fontSize: 10, fontWeight: 700, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.06em" }}>Staff No.</span>
            <strong style={{ fontSize: 13, fontFamily: "'JetBrains Mono',monospace", color: "#0f172a" }}>{staffNo}</strong>
          </div> */}
          <div
            onClick={goToUpdateProfile}
            style={{ display: "flex", flexDirection: "column", lineHeight: 1.2, cursor: "pointer" }}
            title="Update profile"
          >
            <span style={{ fontSize: 10, fontWeight: 700, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.06em" }}>Staff No.</span>
            <strong style={{ fontSize: 13, fontFamily: "'JetBrains Mono',monospace", color: "#0f172a" }}>{staffNo}</strong>
          </div>

          <div style={{ width: 1, height: 28, background: "#e2e8f0" }} />

          <button
            className="snv-logout-btn"
            onClick={handleLogout}
            style={{
              display: "flex", alignItems: "center", gap: 6,
              padding: "8px 14px", borderRadius: 9,
              border: "1.5px solid #e2e8f0", background: "#fff",
              color: "#64748b", fontSize: 12.5, fontWeight: 700,
              cursor: "pointer", transition: "all 0.15s", fontFamily: "'Sora',sans-serif",
            }}
          >
            <LogOut size={14} /> Logout
          </button>
        </div>
      </header>

      <KiduLogoutModal show={showLogoutModal} onCancel={() => setShowLogoutModal(false)} onConfirm={confirmLogout} />
    </>
  );
};

export default StaffNavbar;
```

## FILE: D:\Coding Stuffs\Hestia\CANARA_BANK\src\STAFF-PORTAL\Layout\Sidebar.tsx
```
import { NavLink, useNavigate } from "react-router-dom";
import { User, UserCog, CreditCard, HandCoins, Settings, BarChart, LogOut } from "lucide-react";
import "../Style/Sidebar.css";
import AuthService from "../../Services/Auth.services";
import { useState } from "react";
import KiduLogoutModal from "../../Components/KiduLogoutModal";

interface Props {
  open: boolean;
}
const ICON_SIZE = 16;

const STAFF_SIDEBAR_STYLE = `
  @import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700;800&display=swap');

  .staff-sidebar {
    font-family: 'Sora', sans-serif;
    background: #101f34;
    display: flex;
    flex-direction: column;
    transition: width 0.25s ease;
  }

  .staff-sidebar .sidebar-header {
    padding: 18px 16px;
    border-bottom: 1px solid rgba(255,255,255,0.08);
  }
  .staff-sidebar .sidebar-header h3 {
    margin: 0;
    font-size: 14px;
    font-weight: 800;
    color: #5eead4;
  }

  .staff-sidebar .sidebar-nav {
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 10px 8px;
    flex: 1;
  }

  .staff-sidebar .sidebar-nav a {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 9px 12px;
    border-radius: 10px;
    color: rgba(255,255,255,0.72);
    text-decoration: none;
    font-size: 13.5px;
    font-weight: 600;
    transition: background 0.15s, color 0.15s;
  }
  .staff-sidebar .sidebar-nav a:hover {
    background: rgba(255,255,255,0.06);
    color: #fff;
  }
  .staff-sidebar .sidebar-nav a.active {
    background: rgba(94,234,212,0.14);
    color: #fff;
    box-shadow: inset 3px 0 0 #5eead4;
  }

  .staff-sidebar .sidebar-footer {
    padding: 12px 8px 16px;
    border-top: 1px solid rgba(255,255,255,0.08);
  }
  .staff-sidebar .sidebar-footer button {
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: left;
    gap: 10px;
    width: 100%;
    padding: 9px 12px;
    border-radius: 10px;
    border: 1px solid rgba(239,68,68,0.25);
    background: rgba(239,68,68,0.12);
    color: #fca5a5 !important;
    font-family: 'Sora', sans-serif;
    font-size: 13px;
    font-weight: 600;
    line-height: 1;
    cursor: pointer;
    appearance: none;
    -webkit-appearance: none;
    box-sizing: border-box;
    transition: background 0.15s;
  }

  .staff-sidebar .sidebar-footer button svg {
    flex-shrink: 0;
  }
  .staff-sidebar .sidebar-footer button:hover {
    background: rgba(239,68,68,0.2);
  }

  .staff-sidebar.collapsed .sidebar-nav a {
    justify-content: center;
    padding: 10px 0;
  }
  .staff-sidebar.collapsed .sidebar-footer button {
    justify-content: center;
    padding: 10px 0;
  }
`;

const StaffSidebar = ({ open }: Props) => {
  const navigate = useNavigate();
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const storedUser = localStorage.getItem("user");
  const parsedUser = storedUser ? JSON.parse(storedUser) : null;
  const memberId = parsedUser?.memberId;

  const handleLogout = () => {
    setShowLogoutModal(true);
  };
  const confirmLogout = () => {
    AuthService.logout();
    navigate("/");
  };

  return (
    <>
      <style>{STAFF_SIDEBAR_STYLE}</style>
      <aside className={`staff-sidebar ${open ? "open" : "collapsed"}`}>
        <div className="sidebar-header">
          {open && <h3>Member Portal</h3>}
        </div>

        <nav className="sidebar-nav">
          <NavLink to="/staff-portal" end><User size={ICON_SIZE} /> {open && "Profile"}</NavLink>
          <NavLink to={`staff-edit/${memberId}`}><UserCog size={ICON_SIZE} /> {open && "Update Profile"}</NavLink>
          <NavLink to="contribution-list"><CreditCard size={ICON_SIZE} /> {open && "Direct Contribution"}</NavLink>
          <NavLink to="refund-list"><HandCoins size={ICON_SIZE} /> {open && "Refund"}</NavLink>
          <NavLink to="settings"><Settings size={ICON_SIZE} /> {open && "Account Settings"}</NavLink>
          <NavLink to="history"><BarChart size={ICON_SIZE} /> {open && "Contribution History"}</NavLink>
        </nav>

        <div className="sidebar-footer">
          <button className="text-danger" onClick={handleLogout}>
            <LogOut size={ICON_SIZE} /> {open && "Logout"}
          </button>
        </div>
      </aside>
      <KiduLogoutModal
        show={showLogoutModal}
        onCancel={() => setShowLogoutModal(false)}
        onConfirm={confirmLogout}
      />
    </>
  );
};

export default StaffSidebar;
```

## FILE: D:\Coding Stuffs\Hestia\CANARA_BANK\src\STAFF-PORTAL\Pages\AccountSetting.tsx
```
import React, { useState, useEffect } from "react";
import { Row, Col, Card } from "react-bootstrap";
import toast from "react-hot-toast";
import type { Field } from "../../ADMIN-PORTAL/Components/KiduCreate";
import UserService from "../../ADMIN-PORTAL/Services/Settings/User.services";
import KiduCreate from "../../ADMIN-PORTAL/Components/KiduCreate";

interface User {
  userId: number;
  userName: string;
  userEmail: string;
  phoneNumber: string;
}

type EditableField = "userName" | "userEmail" | "phoneNumber";

const fieldTypeMap: Record<EditableField, "username" | "useremail" | "phonenumber"> = {
  userName: "username",
  userEmail: "useremail",
  phoneNumber: "phonenumber",
};

const fieldLabelMap: Record<EditableField, string> = {
  userName: "User Name",
  userEmail: "Email",
  phoneNumber: "Phone Number",
};

const AccountSettings: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const [editingField, setEditingField] = useState<EditableField | null>(null);
  const [editValue, setEditValue] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    const userDataString = localStorage.getItem("user");

    if (userDataString) {
      try {
        const userData = JSON.parse(userDataString);
        setCurrentUser(userData);
      } catch (error) {
        console.error("Error parsing user data:", error);
        toast.error("Unable to load user information");
      }
    } else {
      toast.error("User information not found. Please login again.");
    }

    setIsLoading(false);
  }, []);

  const handleSubmit = async (formData: Record<string, any>) => {
    if (!currentUser) {
      throw new Error("User information not found");
    }

    if (formData.newPassword !== formData.confirmPassword) {
      throw new Error("New password and confirm password do not match");
    }

    if (formData.oldPassword === formData.newPassword) {
      throw new Error("New password must be different from current password");
    }

    const changePasswordData = {
      userId: currentUser.userId,
      oldPassword: formData.oldPassword,
      newPassword: formData.newPassword,
    };

    await UserService.changePassword(changePasswordData);
  };

  const startEdit = (field: EditableField) => {
    if (!currentUser) return;
    setEditingField(field);
    setEditValue(currentUser[field] || "");
  };

  const cancelEdit = () => {
    setEditingField(null);
    setEditValue("");
  };

  const saveEdit = async () => {
    if (!currentUser || !editingField) return;

    if (!editValue.trim()) {
      toast.error(`${fieldLabelMap[editingField]} cannot be empty`);
      return;
    }

    setIsSaving(true);
    try {
      const response = await UserService.updateUserPartially(currentUser.userId, {
        userId: currentUser.userId,
        typeofUpdate: fieldTypeMap[editingField],
        [editingField]: editValue,
      });

      const updatedUser = { ...currentUser, [editingField]: editValue };
      setCurrentUser(updatedUser);
      localStorage.setItem("user", JSON.stringify(updatedUser));

      toast.success(response?.customMessage || `${fieldLabelMap[editingField]} updated successfully`);
      setEditingField(null);
      setEditValue("");
    } catch (error) {
      console.error("Error updating field:", error);
      toast.error(`Failed to update ${fieldLabelMap[editingField].toLowerCase()}. Please try again.`);
    } finally {
      setIsSaving(false);
    }
  };

  const handleEditKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      saveEdit();
    } else if (e.key === "Escape") {
      cancelEdit();
    }
  };

  if (isLoading || !currentUser) {
    return (
      <div className="container-fluid px-2 mt-1" style={{ fontFamily: "Urbanist" }}>
        <div
          className="shadow-sm rounded p-4"
          style={{ backgroundColor: "white", maxWidth: "1200px", margin: "0 auto" }}
        >
          <p className="text-center">Loading user information...</p>
        </div>
      </div>
    );
  }

  const fields: Field[] = [
    { name: "oldPassword", rules: { type: "password", label: "Current Password", required: true, minLength: 6, placeholder: "Enter current password", colWidth: 4 } },
    { name: "newPassword", rules: { type: "password", label: "New Password", required: true, minLength: 6, placeholder: "Enter new password", colWidth: 4 } },
    { name: "confirmPassword", rules: { type: "password", label: "Confirm Password", required: true, minLength: 6, placeholder: "Confirm new password", colWidth: 4 } },
  ];

  const renderEditableField = (field: EditableField, colWidth: 3 | 2 | 4 = 3) => {
    const isEditing = editingField === field;

    return (
      <Col md={colWidth}>
        <div className="mb-2">
          <small className="text-muted d-block" style={{ fontSize: "0.8rem" }}>
            {fieldLabelMap[field]}
          </small>

          {isEditing ? (
            <div className="d-flex align-items-center gap-2 mt-1">
              <input
                type={field === "userEmail" ? "email" : "text"}
                className="form-control form-control-sm"
                value={editValue}
                onChange={(e) => setEditValue(e.target.value)}
                onKeyDown={handleEditKeyDown}
                autoFocus
                disabled={isSaving}
              />
              <button
                type="button"
                className="btn btn-sm btn-success"
                disabled={isSaving}
                onClick={saveEdit}
                title="Save"
              >
                {isSaving ? (
                  <span className="spinner-border spinner-border-sm" role="status" />
                ) : (
                  "✓"
                )}
              </button>
              <button
                type="button"
                className="btn btn-sm btn-outline-secondary"
                disabled={isSaving}
                onClick={cancelEdit}
                title="Cancel"
              >
                ✕
              </button>
            </div>
          ) : (
            <div className="d-flex align-items-center gap-2">
              <strong style={{ fontSize: "0.95rem" }}>{currentUser[field] || "—"}</strong>
              <i
                className="bi bi-pencil-square text-primary"
                role="button"
                style={{ cursor: "pointer", fontSize: "0.85rem" }}
                onClick={() => startEdit(field)}
                title={`Edit ${fieldLabelMap[field].toLowerCase()}`}
              />
            </div>
          )}
        </div>
      </Col>
    );
  };

  return (
    <div className="container-fluid px-2 mt-1" style={{ fontFamily: "Urbanist" }}>
      <div
        className="shadow-sm rounded p-4"
        style={{
          backgroundColor: "white",
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        <h4 className="fw-bold mb-3" style={{ color: "#1B3763" }}>
          User Account Settings
        </h4>
        <hr />

        <Card className="mb-4" style={{ backgroundColor: "#f8f9fa" }}>
          <Card.Body>
            <h6 className="fw-bold mb-3" style={{ color: "#1B3763" }}>
              Account Information
            </h6>
            <Row>
              <Col md={2}>
                <div className="mb-2">
                  <small className="text-muted d-block" style={{ fontSize: "0.8rem" }}>
                    User ID
                  </small>
                  <strong className="text-danger" style={{ fontSize: "0.95rem" }}>
                    {currentUser.userId}
                  </strong>
                </div>
              </Col>

              {renderEditableField("userName", 3)}
              {renderEditableField("userEmail", 3)}
              {renderEditableField("phoneNumber", 3)}
            </Row>
          </Card.Body>
        </Card>

        <h6 className="fw-bold " style={{ color: "#1B3763" }}>
          Change Password
        </h6>

        <KiduCreate
          title=""
          fields={fields}
          onSubmit={handleSubmit}
          submitButtonText="Update Password"
          showResetButton={true}
          showBackButton={false}
          successMessage="Password changed successfully"
          errorMessage="Failed to change password. Please check your current password."
          navigateOnSuccess=""
          themeColor="#1B3763"
          containerStyle={{
            backgroundColor: "transparent",
            boxShadow: "none",
            padding: 0,
          }}
        />
      </div>
    </div>
  );
};

export default AccountSettings;
```

## FILE: D:\Coding Stuffs\Hestia\CANARA_BANK\src\STAFF-PORTAL\Pages\Profile.tsx
```
import React, { useEffect, useState } from "react";
import { Card, Row, Col, Button } from "react-bootstrap";
import "../Style/Profile.css";
import { useNavigate } from "react-router-dom";
import type { Member } from "../../ADMIN-PORTAL/Types/Contributions/Member.types";
import MemberService from "../../ADMIN-PORTAL/Services/Contributions/Member.services";
import AuthService from "../../Services/Auth.services";
import KiduLoader from "../../Components/KiduLoader";

const Profile: React.FC = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<Member | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fields = [
    { label: "Staff No", key: "staffNo" },
    { label: "Name", key: "name" },
    { label: "Gender", key: "gender" },
    { label: "Designation", key: "designationName" },
    { label: "Category", key: "categoryname" },
    { label: "Date of Birth", key: "dateOfBirth" },
    { label: "Date of Join", key: "dojtoSchemeString" },
    { label: "DP Code", key: "dpCode" },
    { label: "Date From", key: "dateFrom" },
    { label: "Date To", key: "dateTo" },
    { label: "Retirement Date", key: "retirementDate" },
    { label: "Status", key: "status" },
    { label: "Nominee", key: "nominee" },
    { label: "Nominee Relationship", key: "nomineeRelationship" },
  ];

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        setError(null);

        const memberId = AuthService.getMemberId();
        if (!memberId) {
          setError("Member ID not found. Please log in again.");
          setLoading(false);
          return;
        }
        console.log("Fetching profile for memberId:", memberId);

        const response = await MemberService.getMemberById(memberId);

        if (response.isSucess && response.value) {
          setUser(response.value);
          console.log("Profile loaded:", response.value);
        } else {
          setError("Failed to load profile data.");
        }
      } catch (error: any) {
        console.error("Failed to load profile:", error);
        setError(error.message || "Failed to load profile. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleShowContribution = () => {
    console.log("Show Contribution clicked");
    navigate("/staff-portal/history");
  };

  const handleStaffNoClick = () => {
    if (user?.memberId) navigate(`/staff-portal/staff-edit/${user.memberId}`);
  };

  if (loading) {
    return (
      <Card className="profile-card mt-2">
        <Card.Body>
          <KiduLoader type="staff details" />
        </Card.Body>
      </Card>
    );
  }

  if (error) {
    return (
      <Card className="profile-card mt-2">
        <Card.Body>
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
          <Button
            variant="primary"
            onClick={() => window.location.reload()}
          >
            Retry
          </Button>
        </Card.Body>
      </Card>
    );
  }

  return (
    <Card className="profile-card mt-2">
      <Card.Body>
        <div className="profile-details">
          <Row>
            <Col md={4} className="profile-row">
              <span className="profile-label">{fields[0].label}</span>
              {/* <span className="profile-value">{user?.staffNo || "—"}</span> */}
              <span
                className="profile-value"
                onClick={handleStaffNoClick}
                style={{ cursor: "pointer" }}
                title="Update profile"
              >
                {user?.staffNo || "—"}
              </span>
            </Col>

            <Col md={4} className="profile-row">
              <span className="profile-label">{fields[1].label}</span>
              <span className="profile-value">{user?.name || "—"}</span>
            </Col>
            <Col md={4} className="profile-row">
              <span className="profile-label">{fields[2].label}</span>
              <span className="profile-value">{user?.gender || "—"}</span>
            </Col>
          </Row>
          <Row>
            <Col md={4} className="profile-row">
              <span className="profile-label">{fields[3].label}</span>
              <span className="profile-value">{user?.designationName || "—"}</span>
            </Col>
            <Col md={4} className="profile-row">
              <span className="profile-label">{fields[4].label}</span>
              <span className="profile-value">{user?.categoryname || "—"}</span>
            </Col>

            <Col md={4} className="profile-row">
              <span className="profile-label">{fields[5].label}</span>
              <span className="profile-value">{user?.dobString ? user.dobString.split(" ").slice(0, 3).join(" ") : "—"}</span>
            </Col>
          </Row>

          <Row>
            <Col md={4} className="profile-row">
              <span className="profile-label">{fields[6].label}</span>
              <span className="profile-value">
                {user?.dojString ? user.dojString.split(" ").slice(0, 3).join(" ") : "—"}
              </span>
            </Col>

            <Col md={4} className="profile-row">
              <span className="profile-label">{fields[7].label}</span>
              <span className="profile-value">{user?.dpCode || "—"}</span>
            </Col>
            <Col md={4} className="profile-row">
              <span className="profile-label">{fields[8].label}</span>
              <span className="profile-value">{user?.dojtoSchemeString ? user.dojtoSchemeString.split(" ").slice(0, 3).join(" ") : "—"}</span>
            </Col> {/* from date needed */}
          </Row>

          <Row>
            <Col md={4} className="profile-row">
              <span className="profile-label">{fields[9].label}</span>
              <span className="profile-value">{user?.dojtoSchemeString ? user.dojtoSchemeString.split(" ").slice(0, 3).join(" ") : "—"}</span>
            </Col>
            <Col md={4} className="profile-row">
              <span className="profile-label">{fields[10].label}</span>
              <span className="profile-value">{user?.modifiedDateString ? user.modifiedDateString.split(" ").slice(0, 3).join(" ") : "—"}</span>
            </Col>

            <Col md={4} className="profile-row">
              <span className="profile-label">{fields[11].label}</span>
              <span className="profile-value">{user?.status || "—"}</span>
            </Col>
          </Row>

          <Row>
            <Col md={4} className="profile-row">
              <span className="profile-label">{fields[12].label}</span>
              <span className="profile-value">{user?.nominee || "—"}</span>
            </Col>
            <Col md={4} className="profile-row">
              <span className="profile-label">{fields[13].label}</span>
              <span className="profile-value">
                {user?.nomineeRelation || "—"}
              </span>
            </Col>
          </Row>
        </div>
        <div className="profile-action text-end">
          <Button
            className="profile-btn"
            onClick={handleShowContribution}
          >
            ₹ Show Contribution
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
};

export default Profile;

```

## FILE: D:\Coding Stuffs\Hestia\CANARA_BANK\src\STAFF-PORTAL\Pages\ShowContribution.tsx
```
import React, { useEffect, useRef, useState } from "react";
import { Card, Table, Button, Spinner } from "react-bootstrap";
import "../Style/ShowContribution.css";
import { FaPrint } from "react-icons/fa6";
import type { MemberAccountDetail } from "../../ADMIN-PORTAL/Types/Contributions/MemberAccountsDetails.types";
import MemberAccountsDetailsService from "../../ADMIN-PORTAL/Services/Contributions/MemberAccountsDetails.services";
import type { RefundContribution } from "../../ADMIN-PORTAL/Types/Claims/Refund.types";
import RefundContributionService from "../../ADMIN-PORTAL/Services/Claims/Refund.services";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const ShowContribution: React.FC = () => {
  const cardRef = useRef<HTMLDivElement>(null);
  const refundCardRef = useRef<HTMLDivElement>(null);

  const [contributions, setContributions] = useState<MemberAccountDetail[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [refunds, setRefunds] = useState<RefundContribution[]>([]);
  const [refundLoading, setRefundLoading] = useState(false);
  const [refundError, setRefundError] = useState<string | null>(null);

  useEffect(() => {
    const fetchContributions = async () => {
      try {
        setLoading(true);
        setError(null);
        const storedUser = localStorage.getItem("user");
        if (!storedUser) { setError("User not found."); return; }
        const parsedUser = JSON.parse(storedUser);
        const memberId = parsedUser?.memberId;
        if (!memberId) { setError("Member ID not found."); return; }
        const data = await MemberAccountsDetailsService.getById(memberId);
        setContributions(data);
      } catch (err) {
        console.error("Failed to fetch contributions", err);
        setError("Failed to load contributions.");
      } finally {
        setLoading(false);
      }
    };
    fetchContributions();
  }, []);

  useEffect(() => {
    const fetchRefunds = async () => {
      try {
        setRefundLoading(true);
        setRefundError(null);
        const storedUser = localStorage.getItem("user");
        if (!storedUser) { setRefundError("User not found."); return; }
        const parsedUser = JSON.parse(storedUser);
        const memberId = parsedUser?.memberId;
        if (!memberId) { setRefundError("Member ID not found."); return; }

        const response = await RefundContributionService.getRefundContributionByMemberId(Number(memberId));
        const rawValue = response.value;
        const data: RefundContribution[] = Array.isArray(rawValue)
          ? rawValue
          : rawValue
            ? [rawValue as unknown as RefundContribution]
            : [];
        setRefunds(data);
      } catch (err) {
        console.error("Failed to fetch refund contributions", err);
        setRefundError("Failed to load refund contributions.");
      } finally {
        setRefundLoading(false);
      }
    };
    fetchRefunds();
  }, []);


  const grouped = contributions.reduce<Record<number, Record<number, number>>>(
    (acc, item) => {
      if (!acc[item.yearOf]) acc[item.yearOf] = {};
      acc[item.yearOf][item.monthCode] =
        (acc[item.yearOf][item.monthCode] ?? 0) + item.amount;
      return acc;
    },
    {}
  );

  const years = Object.keys(grouped)
    .map(Number)
    .sort((a, b) => b - a);

  const grandTotal = contributions.reduce((s, c) => s + c.amount, 0);

  const handlePrint = () => {
    if (!cardRef.current) return;
    const iframe = document.createElement("iframe");
    iframe.style.cssText = "position:fixed;right:0;bottom:0;width:0;height:0;border:0;";
    document.body.appendChild(iframe);
    const iframeDoc = iframe.contentWindow?.document;
    if (!iframeDoc) return;
    iframeDoc.open();
    iframeDoc.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>Canara Bank Employees Union - Contribution Statement</title>
          <style>
            body { font-family: Arial, sans-serif; padding: 20px; }
            table { width: 100%; border-collapse: collapse; font-size: 12px; }
            th, td { border: 1px solid #000; padding: 6px; text-align: center; }
            th { background: #f2f2f2; }
            .sc-header { font-weight: bold; margin-bottom: 12px; text-align: center; }
            .sc-print { display: none !important; }
          </style>
        </head>
        <body>${cardRef.current.innerHTML}</body>
      </html>
    `);
    iframeDoc.close();
    iframe.contentWindow?.focus();
    iframe.contentWindow?.print();
    setTimeout(() => document.body.removeChild(iframe), 1000);
  };

  const refundGrandTotal = refunds
    .filter((r) => r.approvedDate && r.isApproved)
    .reduce((s, r) => s + (r.amount || 0), 0);

  const handleRefundPrint = () => {
    if (!refundCardRef.current) return;
    const iframe = document.createElement("iframe");
    iframe.style.cssText = "position:fixed;right:0;bottom:0;width:0;height:0;border:0;";
    document.body.appendChild(iframe);
    const iframeDoc = iframe.contentWindow?.document;
    if (!iframeDoc) return;
    iframeDoc.open();
    iframeDoc.write(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>Canara Bank Employees Union - Refund Contribution Statement</title>
        <style>
          body { font-family: Arial, sans-serif; padding: 20px; }
          table { width: 100%; border-collapse: collapse; font-size: 12px; }
          th, td { border: 1px solid #000; padding: 6px; text-align: center; }
          th { background: #f2f2f2; }
          .sc-header { font-weight: bold; margin-bottom: 12px; text-align: center; }
          .sc-print { display: none !important; }
        </style>
      </head>
      <body>${refundCardRef.current.innerHTML}</body>
    </html>
  `);
    iframeDoc.close();
    iframe.contentWindow?.focus();
    iframe.contentWindow?.print();
    setTimeout(() => document.body.removeChild(iframe), 1000);
  };

  return (
    <>
      <div ref={cardRef}>
        <Card className="sc-card">
          <div className="sc-header fs-6">CONTRIBUTION</div>
          <Card.Body>

            {/* ── Loading ── */}
            {loading && (
              <div className="d-flex justify-content-center py-4">
                <Spinner animation="border" />
              </div>
            )}

            {/* ── Error ── */}
            {!loading && error && (
              <div className="text-center text-danger py-4">{error}</div>
            )}

            {/* ── Empty ── */}
            {!loading && !error && contributions.length === 0 && (
              <div className="text-center text-muted py-4">
                No contribution records found.
              </div>
            )}

            {/* ── Table ── */}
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
                      const yearTotal = Object.values(monthMap).reduce(
                        (s, v) => s + v,
                        0
                      );
                      return (
                        <tr key={year}>
                          <td className="fw-medium">{year}</td>
                          {Array.from({ length: 12 }, (_, i) => i + 1).map(
                            (monthCode) => {
                              const amount = monthMap[monthCode];
                              return (
                                <td
                                  key={monthCode}
                                  style={{
                                    color: amount ? "#0f2a55" : "#adb5bd",
                                    fontWeight: amount ? 500 : 400,
                                  }}
                                >
                                  {amount
                                    ? `₹${amount.toLocaleString("en-IN")}`
                                    : "—"}
                                </td>
                              );
                            }
                          )}
                          <td className="fw-bold" style={{ color: "#0f2a55" }}>
                            ₹{yearTotal.toLocaleString("en-IN")}
                          </td>
                        </tr>
                      );
                    })}

                    {/* ── Grand Total Row ── */}
                    <tr className="sc-total-row">
                      <td className="fw-bold">Total</td>
                      <td colSpan={12}></td>
                      <td className="sc-grand-total fw-bold">
                        ₹{grandTotal.toLocaleString("en-IN")}
                      </td>
                    </tr>
                  </tbody>
                </Table>
              </div>
            )}

            {/* ── Print button ── */}
            {!loading && contributions.length > 0 && (
              <div className="sc-print">
                <Button
                  variant="button"
                  size="sm"
                  className="text-danger"
                  onClick={handlePrint}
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
              <div className="text-center text-muted py-4">
                No refund contribution records found.
              </div>
            )}

            {!refundLoading && !refundError && refunds.length > 0 && (
              <div className="table-responsive">
                <Table bordered hover size="sm" className="sc-table">
                  <thead>
                    <tr>
                      <th>Year</th>
                      <th>Refund No</th>
                      <th>Type</th>
                      {/* <th>DD No</th>
                    <th>DD Date</th> */}
                      <th>Amount</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {refunds.map((r) => {
                      const statusLabel = !r.approvedDate
                        ? "Approval Pending"
                        : r.isApproved
                        ? "Approved"
                        : "Not Approved";

                      return (
                        <tr key={r.refundContributionId}>
                          <td className="fw-medium">{r.yearName}</td>
                          <td>{r.refundNO}</td>
                          <td>{r.type}</td>
                          <td style={{ color: "#0f2a55", fontWeight: 500 }}>
                            {r.amount ? `₹${r.amount.toLocaleString("en-IN")}` : "—"}
                          </td>
                          <td
                            style={{
                              color:
                                statusLabel === "Approved"
                                  ? "#1E7A3D"
                                  : statusLabel === "Not Approved"
                                  ? "#B3261E"
                                  : "#8792A2",
                              fontWeight: 600,
                            }}
                          >
                            {statusLabel}
                          </td>
                        </tr>
                      );
                    })}

                    <tr className="sc-total-row">
                      <td className="fw-bold" colSpan={5}>Total (Approved only)</td>
                      <td className="sc-grand-total fw-bold">
                        ₹{refundGrandTotal.toLocaleString("en-IN")}
                      </td>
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
                  onClick={handleRefundPrint}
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
```

## FILE: D:\Coding Stuffs\Hestia\CANARA_BANK\src\STAFF-PORTAL\Pages\StaffEdit.tsx
```
import React, { useState } from "react";
import type { Branch } from "../../ADMIN-PORTAL/Types/Settings/Branch.types";
import type { Designation } from "../../ADMIN-PORTAL/Types/Settings/Designation.types";
import type { Category } from "../../ADMIN-PORTAL/Types/Settings/Category.types";
import type { Status } from "../../ADMIN-PORTAL/Types/Settings/Status.types";
import type { Field } from "../../ADMIN-PORTAL/Components/KiduEdit";
import MemberService from "../../ADMIN-PORTAL/Services/Contributions/Member.services";
import type { Member } from "../../ADMIN-PORTAL/Types/Contributions/Member.types";
import KiduEdit from "../../ADMIN-PORTAL/Components/KiduEdit";
import BranchPopup from "../../ADMIN-PORTAL/Pages/Branch/BranchPopup";
import DesignationPopup from "../../ADMIN-PORTAL/Pages/Settings/Designation/DesignationPopup";
import CategoryPopup from "../../ADMIN-PORTAL/Pages/Settings/Category/CategoryPopup";
import StatusPopup from "../../ADMIN-PORTAL/Pages/Settings/Status/StatusPopup";
import { getFullImageUrl } from "../../CONSTANTS/API_ENDPOINTS";
import profiledefaultimg from "../../ADMIN-PORTAL/Assets/Images/profile.jpg";

const StaffEdit: React.FC = () => {

  const [showBranchPopup, setShowBranchPopup] = useState(false);
  const [showDesignationPopup, setShowDesignationPopup] = useState(false);
  const [showCategoryPopup, setShowCategoryPopup] = useState(false);
  const [showStatusPopup, setShowStatusPopup] = useState(false);

  const [selectedBranch, setSelectedBranch] = useState<Branch | null>(null);
  const [selectedDesignation, setSelectedDesignation] = useState<Designation | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [selectedStatus, setSelectedStatus] = useState<Status | null>(null);
  const [_isUploading, setIsUploading] = useState(false);

  const [initialBranch, setInitialBranch] = useState<Branch | null>(null);
  const [initialDesignation, setInitialDesignation] = useState<Designation | null>(null);
  const [initialCategory, setInitialCategory] = useState<Category | null>(null);
  const [initialStatus, setInitialStatus] = useState<Status | null>(null);

  const fields: Field[] = [
    { name: "staffNo", rules: { type: "number", label: "Staff No", required: true, colWidth: 3, disabled: true } },
    { name: "name", rules: { type: "text", label: "Name", required: true, colWidth: 3 } },
    { name: "dob", rules: { type: "date", label: "Date of Birth", required: true, colWidth: 3 } },
    { name: "genderId", rules: { type: "select", label: "Gender", required: true, colWidth: 3 } },
    { name: "designationId", rules: { type: "popup", label: "Designation", required: true, colWidth: 3 } },
    { name: "categoryId", rules: { type: "popup", label: "Category", required: true, colWidth: 3 } },
    { name: "branchId", rules: { type: "popup", label: "Branch", required: true, colWidth: 3 } },
    { name: "statusId", rules: { type: "popup", label: "Status", required: true, colWidth: 3 } },
    { name: "doj", rules: { type: "date", label: "Date of Joining", required: true, colWidth: 3 } },
    { name: "dojtoScheme", rules: { type: "date", label: "DOJ to Scheme", required: true, colWidth: 3 } },
    { name: "isRegCompleted", rules: { type: "toggle", label: "Registration Completed" } },
    { name: "nominee", rules: { type: "text", label: "Nominee Name", colWidth: 3 } },
    { name: "nomineeRelation", rules: { type: "select", label: "Nominee Relation", colWidth: 3 } },
    { name: "nomineeIDentity", rules: { type: "text", label: "Nominee Identity Number", colWidth: 3 } },
    { name: "unionMember", rules: { type: "select", label: "Union Member", colWidth: 3 } },
   // { name: "totalRefund", rules: { type: "text", label: "Total Refund", colWidth: 3 } },
  ];

  // Gender options
  const genderOptions = [
    { value: 0, label: "Male" },
    { value: 1, label: "Female" },
    { value: 2, label: "Others" }
  ];

  // Union Member options
  const unionMemberOptions = [
    { value: "Yes", label: "Yes" },
    { value: "No", label: "No" }
  ];

  //Nominee relation options
  const nomineeRelationOptions = [
    { value: "Spouse", label: "Spouse" },
    { value: "Father", label: "Father" },
    { value: "Mother", label: "Mother" },
    { value: "Son", label: "Son" },
    { value: "Daughter", label: "Daughter" },
    { value: "Sibling", label: "Sibling" },
    { value: "Nephew", label: "Nephew" },
    { value: "Niece", label: "Niece" },
    { value: "Grandparent", label: "Grandparent" }
  ]

  const fromIso = (isoString?: string | Date | null) => {
    if (!isoString) return "";
    const dateString = isoString instanceof Date ? isoString.toISOString() : isoString;
    return dateString.split('T')[0]; 
  };

  const toIsoMidnight = (val?: string) => {
    if (!val) return "";

    const dateParts = val.split('-');
    if (dateParts.length !== 3) return val; 

    return `${val}T00:00:00`;
  };
 
  const handleFetch = async (id: string) => {
    const response = await MemberService.getMemberById(Number(id));
    const member = response.value;

    if (member) {
      const branch = { branchId: member.branchId, name: member.branchName, dpCode: member.dpCode } as unknown as Branch;
      const designation = { designationId: member.designationId, name: member.designationName } as unknown as Designation;
      const category = { categoryId: member.categoryId, name: member.categoryname } as unknown as Category;
      const status = { statusId: member.statusId, name: member.status } as unknown as Status;

      setSelectedBranch(branch);
      setSelectedDesignation(designation);
      setSelectedCategory(category);
      setSelectedStatus(status);

      setInitialBranch(branch);
      setInitialDesignation(designation);
      setInitialCategory(category);
      setInitialStatus(status);

      return {
        ...response,
        value: {
          ...member,
          dob: fromIso(member.dob),
          doj: fromIso(member.doj),
          dojtoScheme: fromIso(member.dojtoScheme),
          genderId: member.genderId,
          profileImage: member.profileImageSrc ? getFullImageUrl(member.profileImageSrc) : "",
        }
      };
    }

    return response;
  };

  const handleReset = () => {
    setSelectedBranch(initialBranch);
    setSelectedDesignation(initialDesignation);
    setSelectedCategory(initialCategory);
    setSelectedStatus(initialStatus);
  };

  const handleUpdate = async (id: string, formData: Record<string, any>) => {
    if (!selectedBranch || !selectedDesignation || !selectedCategory || !selectedStatus) {
      throw new Error("Please select all required values");
    }

    const payload: Omit<Member, "auditLogs"> = {
      memberId: Number(id),
      staffNo: Number(formData.staffNo),
      name: formData.name.trim(),
      genderId: Number(formData.genderId),
      designationId: selectedDesignation.designationId,
      categoryId: selectedCategory.categoryId,
      branchId: selectedBranch.branchId,
      statusId: selectedStatus.statusId,
      dob: toIsoMidnight(formData.dob),
      dobString: toIsoMidnight(formData.dob),
      doj: toIsoMidnight(formData.doj),
      dojString: toIsoMidnight(formData.doj),
      dojtoScheme: toIsoMidnight(formData.dojtoScheme),
      dojtoSchemeString: toIsoMidnight(formData.dojtoScheme),
      isRegCompleted: Boolean(formData.isRegCompleted),
      profileImageSrc: formData.profileImageSrc || "",
      // profileImageSrc: "", 
      nominee: formData.nominee || "",
      nomineeRelation: formData.nomineeRelation || "",
      nomineeIDentity: formData.nomineeIDentity || "",
      unionMember: formData.unionMember || "",
      totalRefund: formData.totalRefund || "0",
      createdByUserId: formData.createdByUserId,
      createdDate: formData.createdDate,
      createdDateString: formData.createdDateString,
      modifiedByUserId: formData.modifiedByUserId,
      modifiedDate: formData.modifiedDate,
      modifiedDateString: formData.modifiedDateString,
    };

    await MemberService.updateMember(Number(id), payload);
    if (formData.profileImage instanceof File) {
      setIsUploading(true);
      await MemberService.uploadProfilePicture(
        formData.profileImage,
        Number(id)
      );
      setIsUploading(false);
    }
  };

  const popupHandlers = {
    branchId: {
      value: selectedBranch ? `${selectedBranch.dpCode} - ${selectedBranch.name}` : "",
      actualValue: selectedBranch?.branchId,
      onOpen: () => setShowBranchPopup(true),
    },
    designationId: {
      value: selectedDesignation?.name || "",
      actualValue: selectedDesignation?.designationId,
      onOpen: () => setShowDesignationPopup(true),
    },
    categoryId: {
      value: selectedCategory?.name || "",
      actualValue: selectedCategory?.categoryId,
      onOpen: () => setShowCategoryPopup(true),
    },
    statusId: {
      value: selectedStatus?.name || "",
      actualValue: selectedStatus?.statusId,
      onOpen: () => setShowStatusPopup(true),
    },
  };

  return (
    <>
      <KiduEdit
        title="Edit Member"
        fields={fields}
        onFetch={handleFetch}
        onUpdate={handleUpdate}
        loadingText="Staff edit"
        paramName="memberId"
        navigateBackPath="/staff-portal"
        auditLogConfig={{ tableName: "Member", recordIdField: "memberId" }}
        popupHandlers={popupHandlers}
        themeColor="#1f4e8c"
        showBackButton={false}
        imageConfig={{
          fieldName: "profileImage",
          defaultImage: profiledefaultimg,
          label: "Profile Picture",
          editable: true,
        }}
        options={{
          genderId: genderOptions,
          unionMember: unionMemberOptions,
          nomineeRelation: nomineeRelationOptions
        }}
        onReset={handleReset}
      />

      <BranchPopup
        show={showBranchPopup}
        handleClose={() => setShowBranchPopup(false)}
        onSelect={setSelectedBranch}
        showAddButton={false}
      />
      <DesignationPopup
        show={showDesignationPopup}
        handleClose={() => setShowDesignationPopup(false)}
        onSelect={setSelectedDesignation}
        showAddButton={false}
      />
      <CategoryPopup
        show={showCategoryPopup}
        handleClose={() => setShowCategoryPopup(false)}
        onSelect={setSelectedCategory}
        showAddButton={false}
      />
      <StatusPopup
        show={showStatusPopup}
        handleClose={() => setShowStatusPopup(false)}
        onSelect={setSelectedStatus}
        showAddButton={false}
      />
    </>
  );
};

export default StaffEdit
```

## FILE: D:\Coding Stuffs\Hestia\CANARA_BANK\src\STAFF-PORTAL\Pages\AccountDirectEntry\Create.tsx
```
import React, { useEffect, useRef, useState } from "react";
import type { Member } from "../../../ADMIN-PORTAL/Types/Contributions/Member.types";
import type { Branch } from "../../../ADMIN-PORTAL/Types/Settings/Branch.types";
import type { Month } from "../../../ADMIN-PORTAL/Types/Settings/Month.types";
import type { Field } from "../../../ADMIN-PORTAL/Components/KiduCreate";
import KiduCreate from "../../../ADMIN-PORTAL/Components/KiduCreate";
import MemberPopup from "../../../ADMIN-PORTAL/Pages/Contributions/Member/MemberPopup";
import BranchPopup from "../../../ADMIN-PORTAL/Pages/Branch/BranchPopup";
import MonthPopup from "../../../ADMIN-PORTAL/Pages/Settings/Month/MonthPopup";
import AccountDirectEntryService from "../../../ADMIN-PORTAL/Services/Contributions/AccountDirectEntry.services";
import type { AccountDirectEntry } from "../../../ADMIN-PORTAL/Types/Contributions/AccountDirectEntry.types";
import type { YearMaster } from "../../../ADMIN-PORTAL/Types/Settings/YearMaster.types";
import YearMasterPopup from "../../../ADMIN-PORTAL/Pages/YearMaster/YearMasterPopup";
import MemberService from "../../../ADMIN-PORTAL/Services/Contributions/Member.services";
import type { AttachmentsStagingHandle } from "../../../Components/KiduCreateAttachment";
import AttachmentsStaging from "../../../Components/KiduCreateAttachment";

const StaffAccountDirectEntryCreate: React.FC = () => {
  const attachmentsRef = useRef<AttachmentsStagingHandle>(null);
  const [showMemberPopup, setShowMemberPopup] = useState(false);
  const [showBranchPopup, setShowBranchPopup] = useState(false);
  const [showMonthPopup, setShowMonthPopup] = useState(false);
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);
  const [selectedBranch, setSelectedBranch] = useState<Branch | null>(null);
  const [selectedMonth, setSelectedMonth] = useState<Month | null>(null);
  const [selectedYearMaster, setSelectedYearMaster] = useState<YearMaster | null>(null);
  const [showYearMasterPopup, setShowYearMasterPopup] = useState(false);

  useEffect(() => {
    const loadOwnMember = async () => {
      const storedUser = localStorage.getItem("user");
      if (!storedUser) return;
      const user = JSON.parse(storedUser);

      const memberRes = await MemberService.getMemberById(Number(user.memberId));
      const member = memberRes.value;
      if (!member) return;

      setSelectedMember(member);
    };

    loadOwnMember();
  }, []);

  const handleReset = () => {
    setSelectedBranch(null);
    setSelectedMonth(null);
    setSelectedYearMaster(null);
    attachmentsRef.current?.clear();
  };

  const fields: Field[] = [
    { name: "memberId", rules: { type: "popup", label: "Member", required: true, colWidth: 4, disabled: true } },
    { name: "branchId", rules: { type: "popup", label: "Branch", required: true, colWidth: 4 } },
    { name: "monthCode", rules: { type: "popup", label: "Month Code", required: true, colWidth: 4 } },
    { name: "yearOf", rules: { type: "popup", label: "Year", required: true, colWidth: 4 } },
    { name: "ddIba", rules: { type: "text", label: "DD / IBA No", colWidth: 4, required: true } },
    { name: "ddIbaDate", rules: { type: "date", label: "DD / IBA Date", colWidth: 4, required: true } },
    { name: "amt", rules: { type: "number", label: "Amount", required: true, colWidth: 3 } },
    { name: "status", rules: { type: "select", label: "Status", colWidth: 3, required: true } },
    { name: "enrl", rules: { type: "text", label: "ENRL", colWidth: 3 } },
    { name: "fine", rules: { type: "text", label: "Fine", colWidth: 3 } },
    //{ name: "f9", rules: { type: "text", label: "F9", colWidth: 2 } },
    //{ name: "f10", rules: { type: "text", label: "F10", colWidth: 2 } },
    //{ name: "f11", rules: { type: "text", label: "F11", colWidth: 2 } },
  ];

  const toIso = (v?: string) => (v ? `${v}T00:00:00` : "");

  const handleSubmit = async (formData: Record<string, any>) => {
    if (!selectedMember) throw new Error("Select member");
    if (!selectedBranch) throw new Error("Select branch");
    if (!selectedMonth) throw new Error("Select month");
    if (!selectedYearMaster) throw new Error("Please select Year");

    const payload: Omit<AccountDirectEntry, "accountsDirectEntryID" | "auditLogs"> = {
      memberId: selectedMember.memberId,
      branchId: selectedBranch.branchId,
      monthCode: selectedMonth.monthCode,
      yearOf: selectedYearMaster.yearOf,
      ddIba: formData.ddIba || "",
      ddIbaDate: toIso(formData.ddIbaDate),
      amt: Number(formData.amt),
      enrl: formData.enrl || "",
      fine: formData.fine || "",
      f9: formData.f9 || "",
      f10: formData.f10 || "",
      f11: formData.f11 || "",
      status: formData.status || "Submitted",
      isApproved: Boolean(formData.isApproved),
      approvedBy: formData.approvedBy || "",
      approvedDate: formData.approvedDate ? `${formData.approvedDate}T00:00:00` : undefined,
    };

    const created = await AccountDirectEntryService.createAccountDirectEntry(payload);

    if (attachmentsRef.current?.hasFiles() && created?.accountsDirectEntryID) {
      await attachmentsRef.current.uploadAll(
        "AccountDirectEntry",              
        created.accountsDirectEntryID
      );
    }
  };

  const popupHandlers = {
    memberId: {
      value: selectedMember?.name || "",
      actualValue: selectedMember?.memberId,
      onOpen: () => setShowMemberPopup(false), 
    },
    branchId: {
      value: selectedBranch?.name || "",
      actualValue: selectedBranch?.branchId,
      onOpen: () => setShowBranchPopup(true),
    },
    monthCode: {
      value: selectedMonth?.monthName || "",
      actualValue: selectedMonth?.monthCode,
      onOpen: () => setShowMonthPopup(true),
    },
    yearOf: {
      value: selectedYearMaster?.yearName?.toString() || "",
      actualValue: selectedYearMaster?.yearOf,
      onOpen: () => setShowYearMasterPopup(true),
    },
  };

  const statusOptions = [
    { value: "Submitted", label: "Submitted" },
  ];

  return (
    <>
     
      <style>{`
        .hide-member-search-btn [name="memberId"] ~ button,
        .hide-member-search-btn input[value="${selectedMember?.name || ''}"][readonly] ~ button {
          display: none !important;
        }
        .hide-member-search-btn input[value="${selectedMember?.name || ''}"][readonly] {
          border-radius: 4px !important;
          background-color: #f5f5f5 !important;
          cursor: not-allowed;
        }
      `}</style>

      <div className="hide-member-search-btn">
        <KiduCreate
          title="Create Account Direct Entry"
          fields={fields}
          onSubmit={handleSubmit}
          popupHandlers={popupHandlers}
          submitButtonText="Create"
          showResetButton
          navigateOnSuccess="/staff-portal/contribution-list"
          successMessage="Entry created successfully"
          errorMessage="Failed to create entry. Please try again."
          themeColor="#1B3763"
          navigateDelay={1200}
          options={{
            status: statusOptions,
          }}
          onReset={handleReset}
        >
        <AttachmentsStaging ref={attachmentsRef} />   
        </KiduCreate>
      </div>

      <MemberPopup
        show={showMemberPopup}
        handleClose={() => setShowMemberPopup(false)}
        onSelect={setSelectedMember}
        showAddButton={false}
      />
      <BranchPopup
        show={showBranchPopup}
        handleClose={() => setShowBranchPopup(false)}
        onSelect={setSelectedBranch}
        showAddButton={false}
      />
      <MonthPopup
        show={showMonthPopup}
        handleClose={() => setShowMonthPopup(false)}
        onSelect={setSelectedMonth}
        showAddButton={false}
      />
      <YearMasterPopup
        show={showYearMasterPopup}
        handleClose={() => setShowYearMasterPopup(false)}
        onSelect={setSelectedYearMaster}
        showAddButton={false}
      />
    </>
  );
};

export default StaffAccountDirectEntryCreate;
```

## FILE: D:\Coding Stuffs\Hestia\CANARA_BANK\src\STAFF-PORTAL\Pages\AccountDirectEntry\Edit.tsx
```
import React, { useState, useEffect, useRef } from "react";
import type { Member } from "../../../ADMIN-PORTAL/Types/Contributions/Member.types";
import type { Branch } from "../../../ADMIN-PORTAL/Types/Settings/Branch.types";
import type { Month } from "../../../ADMIN-PORTAL/Types/Settings/Month.types";
import AccountDirectEntryService from "../../Services/AccountDirectEntry.services";
import KiduEdit, { type Field } from "../../../ADMIN-PORTAL/Components/KiduEdit";
import MemberPopup from "../../../ADMIN-PORTAL/Pages/Contributions/Member/MemberPopup";
import BranchPopup from "../../../ADMIN-PORTAL/Pages/Branch/BranchPopup";
import MonthPopup from "../../../ADMIN-PORTAL/Pages/Settings/Month/MonthPopup";
import type { AccountDirectEntry } from "../../../ADMIN-PORTAL/Types/Contributions/AccountDirectEntry.types";
import type { YearMaster } from "../../../ADMIN-PORTAL/Types/Settings/YearMaster.types";
import YearMasterPopup from "../../../ADMIN-PORTAL/Pages/YearMaster/YearMasterPopup";

const StaffAccountDirectEntryEdit: React.FC = () => {
  const [showMemberPopup, setShowMemberPopup] = useState(false);
  const [showBranchPopup, setShowBranchPopup] = useState(false);
  const [showMonthPopup, setShowMonthPopup] = useState(false);
  const [showYearMasterPopup, setShowYearMasterPopup] = useState(false);

  const [selectedMember, setSelectedMember] = useState<Member | null>(null);
  const [selectedBranch, setSelectedBranch] = useState<Branch | null>(null);
  const [selectedMonth, setSelectedMonth] = useState<Month | null>(null);
  const [selectedYearMaster, setSelectedYearMaster] = useState<YearMaster | null>(null);

  const [initialMember, setInitialMember] = useState<Member | null>(null);
  const [initialBranch, setInitialBranch] = useState<Branch | null>(null);
  const [initialMonth, setInitialMonth] = useState<Month | null>(null);
  const [initialYearMaster, setInitialYearMaster] = useState<YearMaster | null>(null);

  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hideButton = () => {
      if (!wrapperRef.current) return;
      const inputGroups = wrapperRef.current.querySelectorAll(".input-group");
      inputGroups.forEach((group) => {
        const input = group.querySelector("input");
        if (input && input.readOnly && input.disabled) {
          const btn = group.querySelector("button");
          if (btn) btn.style.display = "none";
          input.style.borderRadius = "4px";
        }
      });
    };
    hideButton();
    const timer = setTimeout(hideButton, 300);
    return () => clearTimeout(timer);
  }, [selectedMember]);

  const toIso = (v?: string): string | null => {
    if (!v || v.trim() === "") return null;
    return `${v}T00:00:00`;
  };

  const fromIso = (isoString?: string): string => {
    if (!isoString) return "";
    return isoString.split("T")[0];
  };

  const fields: Field[] = [
    { name: "memberId", rules: { type: "popup", label: "Member", required: true, colWidth: 4, disabled: true } },
    { name: "branchId", rules: { type: "popup", label: "Branch", required: true, colWidth: 4 } },
    { name: "monthCode", rules: { type: "popup", label: "Month", required: true, colWidth: 4 } },
    { name: "yearOf", rules: { type: "popup", label: "Year", required: true, colWidth: 4 } },
    { name: "ddIba", rules: { type: "text", label: "DD / IBA", required: true, colWidth: 4 } },
    { name: "ddIbaDate", rules: { type: "date", label: "DD / IBA Date", required: true, colWidth: 4 } },
    { name: "amt", rules: { type: "number", label: "Amount", required: true, colWidth: 4 } },
    { name: "enrl", rules: { type: "text", label: "ENRL", colWidth: 3 } },
    { name: "fine", rules: { type: "text", label: "Fine", colWidth: 3 } },
   // { name: "f9", rules: { type: "text", label: "F9", colWidth: 4 } },
   // { name: "f10", rules: { type: "text", label: "F10", colWidth: 4 } },
   // { name: "f11", rules: { type: "text", label: "F11", colWidth: 4 } },
    { name: "status", rules: { type: "text", label: "Status", required: true, colWidth: 4, disabled: true } },
    { name: "approvedBy", rules: { type: "text", label: "Approved By", colWidth: 3, disabled: true } },
    { name: "approvedDate", rules: { type: "date", label: "Approved Date", colWidth: 3, disabled: true } },
  ];

  const handleFetch = async (id: string) => {
    const response = await AccountDirectEntryService.getAccountDirectEntryById(Number(id));
    const entry = response.value;

    if (entry) {
      const member: Member = {
        memberId: entry.memberId,
        name: entry.memberName || (entry as any).name,
      } as Member;

      const branch: Branch = {
        branchId: entry.branchId,
        name: entry.branchName,
      } as Branch;

      const month: Month = {
        monthCode: entry.monthCode,
        monthName: entry.monthName,
      } as Month;

      const year: YearMaster = {
        yearOf: entry.yearOf,
        yearName: entry.yearName,
      } as YearMaster;

      setSelectedMember(member);
      setSelectedBranch(branch);
      setSelectedMonth(month);
      setSelectedYearMaster(year);

      setInitialMember(member);
      setInitialBranch(branch);
      setInitialMonth(month);
      setInitialYearMaster(year);

      entry.ddIbaDate = fromIso(entry.ddIbaDate as string);
      entry.approvedDate = fromIso(entry.approvedDate as string);
    }

    return response;
  };

  const handleReset = () => {
    setSelectedMember(initialMember);
    setSelectedBranch(initialBranch);
    setSelectedMonth(initialMonth);
    setSelectedYearMaster(initialYearMaster);
  };

  const handleUpdate = async (id: string, formData: Record<string, any>) => {
    if (!selectedMember || !selectedBranch || !selectedMonth || !selectedYearMaster) {
      throw new Error("Please select all required values");
    }
    if (!formData.ddIbaDate) {
      throw new Error("DD / IBA Date is required");
    }

    const payload: Omit<AccountDirectEntry, "auditLogs"> = {
      accountsDirectEntryID: Number(id),
      memberId: selectedMember.memberId,
      memberName: selectedMember.name,
      branchId: selectedBranch.branchId,
      monthCode: selectedMonth.monthCode,
      yearOf: selectedYearMaster.yearOf,
      ddIba: formData.ddIba || "",
      ddIbaDate: toIso(formData.ddIbaDate) as string,
      amt: Number(formData.amt),
      enrl: formData.enrl || "",
      fine: formData.fine || "",
      f9: formData.f9 || "",
      f10: formData.f10 || "",
      f11: formData.f11 || "",
      status: formData.status || "",
      isApproved: Boolean(formData.isApproved),
      approvedBy: formData.approvedBy || "",
      approvedDate: toIso(formData.approvedDate) ?? undefined,
    };

    console.log("UPDATE PAYLOAD →", JSON.stringify(payload, null, 2));

    await AccountDirectEntryService.updateAccountDirectEntry(Number(id), payload);
    return true;
  };

  const popupHandlers = {
    memberId: {
      value: selectedMember?.name || "",
      actualValue: selectedMember?.memberId,
      onOpen: () => setShowMemberPopup(false),
    },
    branchId: {
      value: selectedBranch?.name || "",
      actualValue: selectedBranch?.branchId,
      onOpen: () => setShowBranchPopup(true),
    },
    monthCode: {
      value: selectedMonth?.monthName || "",
      actualValue: selectedMonth?.monthCode,
      onOpen: () => setShowMonthPopup(true),
    },
    yearOf: {
      value: selectedYearMaster?.yearName?.toString() || "",
      actualValue: selectedYearMaster?.yearOf,
      onOpen: () => setShowYearMasterPopup(true),
    },
  };

  return (
    <>
      <div ref={wrapperRef}>
        <KiduEdit
          title="Edit Account Direct Entry"
          fields={fields}
          onFetch={handleFetch}
          onUpdate={handleUpdate}
          onReset={handleReset}
          paramName="accountsDirectEntryID"
          popupHandlers={popupHandlers}
          auditLogConfig={{ tableName: "ACCOUNT_DIRECT_ENTRY", recordIdField: "accountsDirectEntryID" }}
          themeColor="#1B3763"
          attachmentConfig={{
            tableName: "AccountDirectEntry",
            recordIdField: "accountsDirectEntryID"
          }}
        />
      </div>

      <MemberPopup
        show={showMemberPopup}
        handleClose={() => setShowMemberPopup(false)}
        onSelect={setSelectedMember}
        showAddButton={false}
      />
      <BranchPopup
        show={showBranchPopup}
        handleClose={() => setShowBranchPopup(false)}
        onSelect={setSelectedBranch}
        showAddButton={false}
      />
      <MonthPopup
        show={showMonthPopup}
        handleClose={() => setShowMonthPopup(false)}
        onSelect={setSelectedMonth}
        showAddButton={false}
      />
      <YearMasterPopup
        show={showYearMasterPopup}
        handleClose={() => setShowYearMasterPopup(false)}
        onSelect={setSelectedYearMaster}
        showAddButton={false}
      />
    </>
  );
};

export default StaffAccountDirectEntryEdit;

```

## FILE: D:\Coding Stuffs\Hestia\CANARA_BANK\src\STAFF-PORTAL\Pages\AccountDirectEntry\List.tsx
```
import React from "react";
import KiduServerTableList from "../../../Components/KiduServerTableList";
import AccountDirectEntryService from "../../../ADMIN-PORTAL/Services/Contributions/AccountDirectEntry.services";

const columns = [
  { key: "accountsDirectEntryID", label: "ID", enableSorting: true, type: "text" as const },
  { key: "memberName", label: "Member", enableSorting: true, type: "text" as const },
  { key: "branchName", label: "Branch", enableSorting: true, type: "text" as const },
  { key: "monthName", label: "Month", enableSorting: true, type: "text" as const },
  { key: "yearName", label: "Year", enableSorting: true, type: "text" as const },
  { key: "amt", label: "Amount", enableSorting: true, type: "text" as const },
  { key: "status", label: "Status", enableSorting: true, type: "text" as const },
  { key: "isApproved", label: "Approved", enableSorting: true, type: "checkbox" as const },
];

const StaffAccountDirectEntryList: React.FC = () => {

  const fetchService = async () => {
    const storedUser = localStorage.getItem("user");
    const parsedUser = storedUser ? JSON.parse(storedUser) : null;
    const staffId = parsedUser?.memberId;
    if (!staffId) return [];
    const response = await AccountDirectEntryService.getAccountDirectEntryByStaffId(staffId);
    return response.value ?? [];
  };

  const transformData = (entries: any[]) => {
    return entries.map((e: any) => ({
      ...e,
      monthName: e.monthName ?? e.monthCode,
      branchName: e.branchName ?? "-",
      _disableEdit: e.isApproved === true || e.status === "Approved",
    }));
  };

  return (
    <KiduServerTableList
      title="Account Direct Entry"
      subtitle="Manage entry with search and pagination"
      columns={columns}
      idKey="accountsDirectEntryID"
      addButtonLabel="Add New"
      fetchService={fetchService}
      transformData={transformData}
      addRoute="/staff-portal/contributions/staffaccountDirectEntry-create"
      editRoute="/staff-portal/contributions/staffaccountDirectEntry-edit"
      viewRoute="/staff-portal/contributions/staffaccountDirectEntry-view"
      showActions
      showAddButton
      showSearch
      showExport
      rowsPerPage={10}
    />
  );
};

export default StaffAccountDirectEntryList;
```

## FILE: D:\Coding Stuffs\Hestia\CANARA_BANK\src\STAFF-PORTAL\Pages\AccountDirectEntry\View.tsx
```
import React from "react";
import type { ViewField } from "../../../ADMIN-PORTAL/Components/KiduView";
import AccountDirectEntryService from "../../Services/AccountDirectEntry.services";
import KiduView from "../../../ADMIN-PORTAL/Components/KiduView";

const fields: ViewField[] = [
    { key: "accountsDirectEntryID", label: "Entry ID", icon: "bi-hash" },
    { key: "name", label: "Member Name", icon: "bi-person" },
    { key: "branchName", label: "Branch Name", icon: "bi-building" },
    { key: "monthName", label: "Month", icon: "bi-calendar" },
    { key: "yearOf", label: "Year", icon: "bi-calendar2" },
    { key: "ddIba", label: "DDIBA", icon: "bi-calendar2" },
    { key: "ddIbaDateString", label: "DDIBADate", icon: "bi-calendar2" },
    { key: "amt", label: "Amount", icon: "bi-cash" },
    { key: "enrl", label: "Enrl", icon: "bi-hash" },
    { key: "fine", label: "Fine", icon: "bi-cash" },
   // { key: "f9", label: "f9", icon: "bi-hash" },
   // { key: "f10", label: "f10", icon: "bi-hash" },
   // { key: "f11", label: "f11", icon: "bi-hash" },
    { key: "status", label: "Status", icon: "bi-activity" },
    { key: "isApproved", label: "Approved", icon: "bi-check2-circle", isBoolean: true },
    { key: "approvedBy", label: "Approved By", icon: "bi-person" },
    { key: "approvedDateString", label: "Approved Date", icon: "bi-calendar2" },
];

const StaffAccountDirectEntryView: React.FC = () => {
    const handleFetch = async (id: string) =>
        AccountDirectEntryService.getAccountDirectEntryById(Number(id));

    const handleDelete = async (id: string) =>
        AccountDirectEntryService.deleteAccountDirectEntry(Number(id));

    return (
        <KiduView
            title="Account Direct Entry Details"
            fields={fields}
            onFetch={handleFetch}
            onDelete={handleDelete}
            paramName="accountsDirectEntryID"
            editRoute="/staff-portal/contributions/staffaccountDirectEntry-edit"
            listRoute="/staff-portal/contribution-list"
            auditLogConfig={{ tableName: "ACCOUNT_DIRECT_ENTRY", recordIdField: "accountsDirectEntryID" }}
            themeColor="#1B3763"
            loadingText="Loading entry details..."
            showDeleteButton={true}
            showEditButton={true}
            deleteConfirmMessage="Are you sure you want to delete this entry? This action cannot be undone."
             attachmentConfig={{
          tableName: "AccountDirectEntry",
          recordIdField: "accountsDirectEntryID"
        }}
        disableEditWhen={(data) => data.isApproved === true || data.status === "Approved"}
        disableDeleteWhen={(data) => data.isApproved === true || data.status === "Approved"}
        />
    );
};

export default StaffAccountDirectEntryView;

```

## FILE: D:\Coding Stuffs\Hestia\CANARA_BANK\src\STAFF-PORTAL\Pages\Refund\Create.tsx
```
import React, { useEffect, useRef, useState } from "react";
import type { AttachmentsStagingHandle } from "../../../Components/KiduCreateAttachment";
import type { State } from "../../../ADMIN-PORTAL/Types/Settings/States.types";
import type { Member } from "../../../ADMIN-PORTAL/Types/Contributions/Member.types";
import type { Designation } from "../../../ADMIN-PORTAL/Types/Settings/Designation.types";
import type { YearMaster } from "../../../ADMIN-PORTAL/Types/Settings/YearMaster.types";
import type { Field } from "../../../ADMIN-PORTAL/Components/KiduCreate";
import type { MemberRefundEligibility } from "../../../ADMIN-PORTAL/Types/Claims/Refund.types";
import RefundContributionService from "../../../ADMIN-PORTAL/Services/Claims/Refund.services";
import KiduCreate from "../../../ADMIN-PORTAL/Components/KiduCreate";
import AttachmentsStaging from "../../../Components/KiduCreateAttachment";
import StatePopup from "../../../ADMIN-PORTAL/Pages/Settings/State/StatePopup";
import YearMasterPopup from "../../../ADMIN-PORTAL/Pages/YearMaster/YearMasterPopup";
import MemberService from "../../../ADMIN-PORTAL/Services/Contributions/Member.services";
import DesignationService from "../../../ADMIN-PORTAL/Services/Settings/Designation.services";
import BranchService from "../../../ADMIN-PORTAL/Services/Settings/Branch.services";
import type { Branch } from "../../../ADMIN-PORTAL/Types/Settings/Branch.types";
import BranchPopup from "../../../ADMIN-PORTAL/Pages/Branch/BranchPopup";

const MemberRefundContributionCreate: React.FC = () => {
  const attachmentsRef = useRef<AttachmentsStagingHandle>(null);
  const [showStatePopup, setShowStatePopup] = useState(false);
  const [showYearMasterPopup, setShowYearMasterPopup] = useState(false);

  const [selectedState, setSelectedState] = useState<State | null>(null);
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);
  const [selectedDesignation, setSelectedDesignation] = useState<Designation | null>(null);
  const [selectedYearMaster, setSelectedYearMaster] = useState<YearMaster | null>(null);

  const [presetValues, setPresetValues] = useState<Record<string, any>>({});

  const [showBranchPopup, setShowBranchPopup] = useState(false);
  const [selectedBranch, setSelectedBranch] = useState<Branch | null>(null);

  // Refund eligibility for the logged-in member
  const [eligibility, setEligibility] = useState<MemberRefundEligibility | null>(null);
  const [eligibilityLoading, setEligibilityLoading] = useState(false);
  const [eligibilityError, setEligibilityError] = useState<string | null>(null);

  // Auto-generated refund number for the selected state
  const [nextRefundNo, setNextRefundNo] = useState<string>("");
  const [refundNoLoading, setRefundNoLoading] = useState(false);
  const [refundNoError, setRefundNoError] = useState<string | null>(null);

  // Live-tracked amount value, used to warn the user as they type (before submit)
  const [amountValue, setAmountValue] = useState<string>("");

  const loadNextRefundNo = async (stateId: number) => {
    setRefundNoLoading(true);
    setRefundNoError(null);
    try {
      const res = await RefundContributionService.getNextRefundNumber(stateId);
      if (res.isSucess) {
        setNextRefundNo(res.value);
        setPresetValues(prev => ({ ...prev, refundNO: res.value }));
      } else {
        setNextRefundNo("");
        setRefundNoError(res.error || "Unable to generate refund number for this state.");
      }
    } catch (err: any) {
      setNextRefundNo("");
      setRefundNoError(err?.message || "Unable to generate refund number for this state.");
    } finally {
      setRefundNoLoading(false);
    }
  };

  const loadEligibility = async (memberId: number) => {
    setEligibilityLoading(true);
    setEligibilityError(null);
    try {
      const res = await RefundContributionService.getMemberEligibility(memberId);
      if (res.isSucess) {
        setEligibility(res.value);
      } else {
        setEligibility(null);
        setEligibilityError(res.error || "Unable to fetch your refund eligibility.");
      }
    } catch (err: any) {
      setEligibility(null);
      setEligibilityError(err?.message || "Unable to fetch your refund eligibility.");
    } finally {
      setEligibilityLoading(false);
    }
  };

  // Auto-fill Member (from session), Designation and DP Code (from member's own record)
  useEffect(() => {
    const loadOwnDetails = async () => {
      const storedUser = localStorage.getItem("user");
      if (!storedUser) return;
      const user = JSON.parse(storedUser);

      const memberRes = await MemberService.getMemberById(Number(user.memberId));
      const member = memberRes.value;
      if (!member) return;

      setSelectedMember(member);

      if (member.designationId) {
        const designation = (await DesignationService.getDesignationById(member.designationId)).value;
        setSelectedDesignation(designation);
      }

      let dpCode = "";
      if (member.branchId) {
        const branchRes = await BranchService.getBranchById(member.branchId);
        const branch = branchRes?.value as any;
        dpCode = branch?.dpCode || branch?.dpcode || "";
      }

      setPresetValues({ dpcodeOfTime: dpCode });

      loadEligibility(member.memberId);
    };

    loadOwnDetails();
  }, []);

  const handleReset = () => {
    setSelectedState(null);
    setSelectedYearMaster(null);
    attachmentsRef.current?.clear();
    setSelectedBranch(null);
    setNextRefundNo("");
    setRefundNoError(null);
    setAmountValue("");
  };

  const isAmountExceeding =
    !!eligibility && amountValue !== "" && Number(amountValue) > eligibility.availableAmount;

  const fields: Field[] = [
    { name: "stateId", rules: { type: "popup", label: "State", required: true, colWidth: 4 } },
    { name: "refundNO", rules: { type: "text", label: "Refund No", required: true, colWidth: 4, disabled: true } },
    { name: "memberId", rules: { type: "popup", label: "Member", required: true, colWidth: 4, disabled: true } },
    { name: "designationId", rules: { type: "popup", label: "Designation", required: true, colWidth: 4, disabled: true } },
    { name: "branchNameOFTime", rules: { type: "popup", label: "Branch Name (At the Time)", required: true, colWidth: 4 } },
    { name: "dpcodeOfTime", rules: { type: "text", label: "DP Code (At the Time)", required: true, colWidth: 4, disabled: true } },
    { name: "type", rules: { type: "select", label: "Type", required: true, colWidth: 4 } },
    //{ name: "ddno", rules: { type: "text", label: "DD No", required: true, colWidth: 4 } },
    //{ name: "dddate", rules: { type: "date", label: "DD Date", required: true, colWidth: 4 } },
    { name: "amount", rules: { type: "number", label: "Amount", required: true, colWidth: 4 } },
    // "lastContribution" intentionally removed from here — rendered as a read-only block below,
    // populated from the eligibility API on load.
    //{ name: "yearOF", rules: { type: "popup", label: "Year", required: true, colWidth: 4 } },
    { name: "remark", rules: { type: "textarea", label: "Remark", colWidth: 4 } },
  ];

  //const toIso = (val?: string) => (val ? `${val}T00:00:00` : "");

  const handleSubmit = async (formData: Record<string, any>) => {
    if (!selectedState) throw new Error("Please select State");
    if (!selectedMember) throw new Error("Please select Member");
    if (!selectedDesignation) throw new Error("Please select Designation");
    //if (!selectedYearMaster) throw new Error("Please select Year");
    if (!selectedBranch) throw new Error("Please select Branch");

    const requestedAmount = Number(formData.amount);

    if (!eligibility) {
      throw new Error("Your refund eligibility could not be verified. Please reload the page.");
    }
    if (requestedAmount > eligibility.availableAmount) {
      // Silent: the inline highlighted warning already tells the user this —
      // no toast/Swal popup needed for this specific case.
      const err: any = new Error(
        `Amount (${requestedAmount}) exceeds your available refund balance (${eligibility.availableAmount}).`
      );
      err.silent = true;
      throw err;
    }

    if (!nextRefundNo) {
      throw new Error("Refund number could not be generated. Please reselect the state.");
    }

    const currentYear = new Date().getFullYear();

    const payload = {
      staffNo: selectedMember.staffNo,
      stateId: selectedState.stateId,
      memberId: selectedMember.memberId,
      designationId: selectedDesignation.designationId,
      refundContribution: formData.type,
      refundNO: nextRefundNo,
      //refundNO: String(formData.refundNO || "").trim(),
      //branchNameOFTime: String(formData.branchNameOFTime || "").trim(),
      branchNameOFTime: selectedBranch.name,
      dpcodeOfTime: String(formData.dpcodeOfTime || "").trim(),
      type: formData.type,
      remark: String(formData.remark || "").trim(),
      //ddno: String(formData.ddno || "").trim(),
      //dddate: toIso(formData.dddate),
      //dddateString: toIso(formData.dddate),
      ddno:"",
      dddate:null,
      dddateString:"",
      amount: requestedAmount,
      lastContribution: eligibility.lastContributionAmount,
      //yearOF: selectedYearMaster.yearOf,
      yearOF: currentYear,
      deathDate: null,
      deathDateString: "",
    };

    const created = await RefundContributionService.createRefundContribution(payload as any);

    if (attachmentsRef.current?.hasFiles() && created?.refundContributionId) {
      await attachmentsRef.current.uploadAll("RefundContribution", created.refundContributionId);
    }
  };

  const popupHandlers = {
    stateId: {
      value: selectedState?.name || "",
      actualValue: selectedState?.stateId,
      onOpen: () => setShowStatePopup(true),
    },
    memberId: {
      value: selectedMember?.name || "",
      actualValue: selectedMember?.memberId,
      onOpen: () => {},
    },
    designationId: {
      value: selectedDesignation?.name || "",
      actualValue: selectedDesignation?.designationId,
      onOpen: () => {}, // no-op, field is disabled
    },
    branchNameOFTime: {
      value: selectedBranch?.name || "",
      actualValue: selectedBranch?.name,
      onOpen: () => setShowBranchPopup(true),
    },
    yearOF: {
      value: selectedYearMaster ? String(selectedYearMaster.yearName) : "",
      actualValue: selectedYearMaster?.yearOf,
      onOpen: () => setShowYearMasterPopup(true),
    },
  };

  const typeOptions = [
    { value: "Refund", label: "Refund" },
    { value: "Loan", label: "Loan" },
    { value: "Emergency", label: "Emergency" },
  ];

  return (
    <>
      <style>{`
        .hide-search-btn input:disabled ~ button {
          display: none !important;
        }
        .hide-search-btn input:disabled {
          border-radius: 4px !important;
          background-color: #f5f5f5 !important;
          cursor: not-allowed;
        }
      `}</style>

      <div className="hide-search-btn">
        <KiduCreate
          title="Create Refund Contribution"
          fields={fields}
          onSubmit={handleSubmit}
          submitButtonText="Create Refund"
          showResetButton
          successMessage="Refund created successfully!"
          errorMessage="Failed to create refund. Please try again."
          popupHandlers={popupHandlers}
          options={{ type: typeOptions }}
          navigateOnSuccess="/staff-portal/refund-list"
          themeColor="#1B3763"
          onReset={handleReset}
          presetValues={presetValues}
          fieldChangeHandlers={{
            amount: (value) => setAmountValue(value),
          }}
        >
          {refundNoLoading && (
            <div className="ms-1 mb-2 text-muted" style={{ fontSize: "13px" }}>
              Generating refund number…
            </div>
          )}
          {refundNoError && (
            <div className="ms-1 mb-2 text-danger" style={{ fontSize: "13px" }}>
              {refundNoError}
            </div>
          )}

          {selectedMember && (
            <div className="row mb-3 ms-1">
              {eligibilityLoading && (
                <div className="col-12 text-muted" style={{ fontSize: "13px" }}>
                  Loading refund eligibility…
                </div>
              )}

              {eligibilityError && (
                <div className="col-12 text-danger" style={{ fontSize: "13px" }}>
                  {eligibilityError}
                </div>
              )}

              {eligibility && !eligibilityLoading && (
                <>
                  <div className="col-md-4 mb-2">
                    <label className="fw-bold">Last Contribution</label>
                    <input
                      type="text"
                      className="form-control"
                      readOnly
                      disabled
                      value={
                        eligibility.lastContributionMonth
                          ? `${eligibility.lastContributionMonth}-${eligibility.lastContributionYear} - ${eligibility.lastContributionAmount}`
                          : "No contribution found"
                      }
                    />
                  </div>
                  <div className="col-md-4 mb-2">
                    <label className="fw-bold">Total Approved Refund Amount</label>
                    <input
                      type="text"
                      className="form-control"
                      readOnly
                      disabled
                      value={eligibility.approvedAmount}
                    />
                  </div>
                  <div className="col-md-4 mb-2">
                    <label className="fw-bold">Total Pending/Rejected Refund Amount</label>
                    <input
                      type="text"
                      className="form-control"
                      readOnly
                      disabled
                      value={eligibility.pendingAmount}
                    />
                  </div>
                  <div className="col-12">
                    <span className="fw-bold" style={{ fontSize: "13px" }}>
                      Available for refund:
                    </span>{" "}
                    <span
                      style={{ fontSize: "13px" }}
                      className={eligibility.availableAmount > 0 ? "text-success" : "text-danger"}
                    >
                      {eligibility.availableAmount}
                    </span>
                  </div>
                  {isAmountExceeding && (
                    <div className="col-12 mt-2">
                      <span
                        className="fw-bold d-inline-block"
                        style={{
                          fontSize: "13px",
                          color: "#b45309",
                          background: "#fffbeb",
                          border: "1px solid #fcd34d",
                          borderRadius: "6px",
                          padding: "4px 10px",
                        }}
                      >
                        ⚠ Amount ({amountValue}) exceeds your available refund balance ({eligibility.availableAmount}).
                      </span>
                    </div>
                  )}
                </>
              )}
            </div>
          )}

          <AttachmentsStaging ref={attachmentsRef} />
        </KiduCreate>
      </div>

      <StatePopup
        show={showStatePopup}
        handleClose={() => setShowStatePopup(false)}
        onSelect={(s) => {
          setSelectedState(s);
          setShowStatePopup(false);
          loadNextRefundNo(s.stateId);
        }}
      />
      <YearMasterPopup
        show={showYearMasterPopup}
        handleClose={() => setShowYearMasterPopup(false)}
        onSelect={(y) => {
          setSelectedYearMaster(y);
          setShowYearMasterPopup(false);
        }}
      />
      <BranchPopup
        show={showBranchPopup}
        handleClose={() => setShowBranchPopup(false)}
        onSelect={(b) => {
          setSelectedBranch(b);
          setShowBranchPopup(false);
        }}
      />
    </>
  );
};

export default MemberRefundContributionCreate;
```

## FILE: D:\Coding Stuffs\Hestia\CANARA_BANK\src\STAFF-PORTAL\Pages\Refund\Edit.tsx
```
import React, { useState } from "react";
import type { State } from "../../../ADMIN-PORTAL/Types/Settings/States.types";
import type { Member } from "../../../ADMIN-PORTAL/Types/Contributions/Member.types";
import type { Designation } from "../../../ADMIN-PORTAL/Types/Settings/Designation.types";
import type { YearMaster } from "../../../ADMIN-PORTAL/Types/Settings/YearMaster.types";
import type { Field } from "../../../ADMIN-PORTAL/Components/KiduEdit";
import RefundContributionService from "../../../ADMIN-PORTAL/Services/Claims/Refund.services";
import StateService from "../../../ADMIN-PORTAL/Services/Settings/State.services";
import MemberService from "../../../ADMIN-PORTAL/Services/Contributions/Member.services";
import DesignationService from "../../../ADMIN-PORTAL/Services/Settings/Designation.services";
import YearMasterService from "../../../ADMIN-PORTAL/Services/Settings/YearMaster.services";
import type { RefundContribution, MemberRefundEligibility } from "../../../ADMIN-PORTAL/Types/Claims/Refund.types";
import KiduEdit from "../../../ADMIN-PORTAL/Components/KiduEdit";
import StatePopup from "../../../ADMIN-PORTAL/Pages/Settings/State/StatePopup";
import YearMasterPopup from "../../../ADMIN-PORTAL/Pages/YearMaster/YearMasterPopup";
import type { Branch } from "../../../ADMIN-PORTAL/Types/Settings/Branch.types";
import BranchPopup from "../../../ADMIN-PORTAL/Pages/Branch/BranchPopup";

const MemberRefundContributionEdit: React.FC = () => {
  const [showStatePopup, setShowStatePopup] = useState(false);
  const [showYearMasterPopup, setShowYearMasterPopup] = useState(false);

  const [selectedState, setSelectedState] = useState<State | null>(null);
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);
  const [selectedDesignation, setSelectedDesignation] = useState<Designation | null>(null);
  const [selectedYearMaster, setSelectedYearMaster] = useState<YearMaster | null>(null);

  const [initialState, setInitialState] = useState<State | null>(null);
  const [initialMember, setInitialMember] = useState<Member | null>(null);
  const [initialDesignation, setInitialDesignation] = useState<Designation | null>(null);
  const [initialYearMaster, setInitialYearMaster] = useState<YearMaster | null>(null);

  const [showBranchPopup, setShowBranchPopup] = useState(false);
  const [selectedBranch, setSelectedBranch] = useState<Branch | null>(null);
  const [initialBranch, setInitialBranch] = useState<Branch | null>(null);

  const [currentRefundId, setCurrentRefundId] = useState<number | null>(null);

  // Refund eligibility for the member
  const [eligibility, setEligibility] = useState<MemberRefundEligibility | null>(null);
  const [eligibilityLoading, setEligibilityLoading] = useState(false);
  const [eligibilityError, setEligibilityError] = useState<string | null>(null);

  // Auto-generated refund number — only regenerated when the user picks a (new)
  // state via the popup, never on the initial fetch of the existing record.
  const [presetValues, setPresetValues] = useState<Record<string, any>>({});
  const [refundNoLoading, setRefundNoLoading] = useState(false);
  const [refundNoError, setRefundNoError] = useState<string | null>(null);

  // Live-tracked amount value, used to warn the user as they type (before submit)
  const [amountValue, setAmountValue] = useState<string>("");
  const [currentAmountAtFetch, setCurrentAmountAtFetch] = useState<string>("");

  const regenerateRefundNo = async (stateId: number) => {
    setRefundNoLoading(true);
    setRefundNoError(null);
    try {
      const res = await RefundContributionService.getNextRefundNumber(stateId);
      if (res.isSucess) {
        setPresetValues(prev => ({ ...prev, refundNO: res.value }));
      } else {
        setRefundNoError(res.error || "Unable to generate refund number for this state.");
      }
    } catch (err: any) {
      setRefundNoError(err?.message || "Unable to generate refund number for this state.");
    } finally {
      setRefundNoLoading(false);
    }
  };

  const loadEligibility = async (memberId: number, excludeId?: number) => {
    setEligibilityLoading(true);
    setEligibilityError(null);
    try {
      const res = await RefundContributionService.getMemberEligibility(memberId, excludeId);
      if (res.isSucess) {
        setEligibility(res.value);
      } else {
        setEligibility(null);
        setEligibilityError(res.error || "Unable to fetch your refund eligibility.");
      }
    } catch (err: any) {
      setEligibility(null);
      setEligibilityError(err?.message || "Unable to fetch your refund eligibility.");
    } finally {
      setEligibilityLoading(false);
    }
  };

  const isAmountExceeding =
    !!eligibility && amountValue !== "" && Number(amountValue) > eligibility.availableAmount;

  const fields: Field[] = [
    { name: "stateId", rules: { type: "popup", label: "State", required: true, colWidth: 4 } },
    { name: "refundNO", rules: { type: "text", label: "Refund No", required: true, colWidth: 4, disabled: true } },
    { name: "memberId", rules: { type: "popup", label: "Member", required: true, colWidth: 4, disabled: true } },
    { name: "designationId", rules: { type: "popup", label: "Designation", required: true, colWidth: 4, disabled: true } },
    { name: "branchNameOFTime", rules: { type: "popup", label: "Branch Name (At the Time)", required: true, colWidth: 4 } },
    { name: "dpcodeOfTime", rules: { type: "text", label: "DP Code (At the Time)", required: true, colWidth: 4, disabled: true } },
    { name: "type", rules: { type: "select", label: "Type", required: true, colWidth: 4 } },
    { name: "ddno", rules: { type: "text", label: "DD No", required: true, colWidth: 4 } },
    { name: "dddate", rules: { type: "date", label: "DD Date", required: true, colWidth: 4 } },
    { name: "amount", rules: { type: "number", label: "Amount", required: true, colWidth: 4 } },
    { name: "lastContribution", rules: { type: "number", label: "Last Contribution", colWidth: 4 } },
    { name: "yearOF", rules: { type: "popup", label: "Year", required: true, colWidth: 4 } },
    { name: "remark", rules: { type: "textarea", label: "Remark", colWidth: 4 } },
  ];

  const typeOptions = [
    { value: "Refund", label: "Refund" },
    { value: "Loan", label: "Loan" },
    { value: "Emergency", label: "Emergency" },
  ];

  const toIso = (val?: string) => (val ? `${val}T00:00:00` : "");

  const handleFetch = async (id: string) => {
    const response = await RefundContributionService.getRefundContributionById(Number(id));
    const refund = response.value;
    if (!refund) return response;

    setCurrentRefundId(Number(id));
    const fetchedAmount = refund.amount != null ? String(refund.amount) : "";
    setAmountValue(fetchedAmount);
    setCurrentAmountAtFetch(fetchedAmount);

    if (refund.stateId) {
      const state = (await StateService.getStateById(refund.stateId)).value;
      setSelectedState(state);
      setInitialState(state);
    }

    if (refund.staffNo) {
      const memberRes = await MemberService.getMembersPaginated({
        pageNumber: 1,
        pageSize: 1,
        searchTerm: String(refund.staffNo),
      });
      const member = memberRes?.data?.[0] || null;
      setSelectedMember(member);
      setInitialMember(member);
      if (member?.memberId) {
        loadEligibility(member.memberId, Number(id));
      }
    }

    if (refund.branchNameOFTime) {
      const branchFromSnapshot = {
        branchId: 0,
        dpCode: Number(refund.dpcodeOfTime) || 0,
        name: refund.branchNameOFTime,
      } as Branch;
      setSelectedBranch(branchFromSnapshot);
      setInitialBranch(branchFromSnapshot);
    }

    if (refund.designationId) {
      const designation = (await DesignationService.getDesignationById(refund.designationId)).value;
      setSelectedDesignation(designation);
      setInitialDesignation(designation);
    }

    if (refund.yearOF) {
      const year = (await YearMasterService.getYearMasterById(refund.yearOF)).value;
      setSelectedYearMaster(year);
      setInitialYearMaster(year);
    }

    return {
      ...response,
      value: {
        ...refund,
        dddate: refund.dddate ? String(refund.dddate).split("T")[0] : "",
      },
    };
  };

  const handleReset = () => {
    setSelectedState(initialState);
    setSelectedMember(initialMember);
    setSelectedDesignation(initialDesignation);
    setSelectedYearMaster(initialYearMaster);
    setSelectedBranch(initialBranch);
    setPresetValues({});
    setRefundNoError(null);
    setAmountValue(currentAmountAtFetch);
    if (initialMember?.memberId) {
      loadEligibility(initialMember.memberId, currentRefundId ?? undefined);
    }
  };

  const handleUpdate = async (id: string, formData: Record<string, any>) => {
    if (!selectedState || !selectedMember || !selectedDesignation || !selectedYearMaster || !selectedBranch) {
      throw new Error("Please select all required values");
    }

    const requestedAmount = Number(formData.amount);

    if (eligibility && requestedAmount > eligibility.availableAmount) {
      // Silent: the inline highlighted warning already tells the user this —
      // no toast/Swal popup needed for this specific case.
      const err: any = new Error(
        `Amount (${requestedAmount}) exceeds your available refund balance (${eligibility.availableAmount}).`
      );
      err.silent = true;
      throw err;
    }

    const payload: Partial<Omit<RefundContribution, "auditLogs">> = {
      refundContributionId: Number(id),
      staffNo: selectedMember.staffNo,
      stateId: selectedState.stateId,
      memberId: selectedMember.memberId,
      designationId: selectedDesignation.designationId,
      refundNO: String(formData.refundNO || "").trim(),
      branchNameOFTime: selectedBranch.name,
      dpcodeOfTime: String(formData.dpcodeOfTime || "").trim(),
      type: formData.type,
      remark: String(formData.remark || "").trim(),
      ddno: String(formData.ddno || "").trim(),
      dddate: toIso(formData.dddate),
      dddateString: toIso(formData.dddate),
      amount: requestedAmount,
      lastContribution: Number(formData.lastContribution || 0),
      yearOF: selectedYearMaster?.yearOf,
      deathDate: "",
      deathDateString: "",
    };

    await RefundContributionService.updateRefundContribution(Number(id), payload);
  };

  const popupHandlers = {
    stateId: {
      value: selectedState?.name || "",
      actualValue: selectedState?.stateId,
      onOpen: () => setShowStatePopup(true),
    },
    memberId: {
      value: selectedMember?.name || "",
      actualValue: selectedMember?.memberId,
      onOpen: () => { },
    },
    designationId: {
      value: selectedDesignation?.name || "",
      actualValue: selectedDesignation?.designationId,
      onOpen: () => { },
    },
    branchNameOFTime: {
      value: selectedBranch?.name || "",
      actualValue: selectedBranch?.name,
      onOpen: () => setShowBranchPopup(true),
    },
    yearOF: {
      value: selectedYearMaster ? String(selectedYearMaster.yearName) : "",
      actualValue: selectedYearMaster?.yearOf,
      onOpen: () => setShowYearMasterPopup(true),
    },
  };

  return (
    <>
      <style>{`
        .hide-search-btn input:disabled ~ button {
          display: none !important;
        }
        .hide-search-btn input:disabled {
          border-radius: 4px !important;
          background-color: #f5f5f5 !important;
          cursor: not-allowed;
        }
      `}</style>

      <div className="hide-search-btn">
        <KiduEdit
          title="Edit Refund Contribution"
          fields={fields}
          onFetch={handleFetch}
          onUpdate={handleUpdate}
          submitButtonText="Update Refund"
          showResetButton
          paramName="refundContributionId"
          successMessage="Refund updated successfully!"
          errorMessage="Failed to update refund. Please try again."
          loadingText="Loading Refund Contribution..."
          navigateBackPath="/staff-portal/refund-list"
          auditLogConfig={{ tableName: "RefundContribution", recordIdField: "refundContributionId" }}
          popupHandlers={popupHandlers}
          options={{ type: typeOptions }}
          themeColor="#1B3763"
          attachmentConfig={{ tableName: "RefundContribution", recordIdField: "refundContributionId" }}
          onReset={handleReset}
          presetValues={presetValues}
          fieldChangeHandlers={{
            amount: (value) => setAmountValue(value),
          }}
        >
          {refundNoLoading && (
            <div className="ms-1 mb-2 text-muted" style={{ fontSize: "13px" }}>
              Generating new refund number…
            </div>
          )}
          {refundNoError && (
            <div className="ms-1 mb-2 text-danger" style={{ fontSize: "13px" }}>
              {refundNoError}
            </div>
          )}
          {selectedMember && (
            <div className="row mb-3 ms-1">
              {eligibilityLoading && (
                <div className="col-12 text-muted" style={{ fontSize: "13px" }}>
                  Loading refund eligibility…
                </div>
              )}

              {eligibilityError && (
                <div className="col-12 text-danger" style={{ fontSize: "13px" }}>
                  {eligibilityError}
                </div>
              )}

              {eligibility && !eligibilityLoading && (
                <>
                  <div className="col-md-4 mb-2">
                    <label className="fw-bold">Last Contribution</label>
                    <input
                      type="text"
                      className="form-control"
                      readOnly
                      disabled
                      value={
                        eligibility.lastContributionMonth
                          ? `${eligibility.lastContributionMonth}-${eligibility.lastContributionYear} - ${eligibility.lastContributionAmount}`
                          : "No contribution found"
                      }
                    />
                  </div>
                  <div className="col-md-4 mb-2">
                    <label className="fw-bold">Total Approved Refund Amount</label>
                    <input
                      type="text"
                      className="form-control"
                      readOnly
                      disabled
                      value={eligibility.approvedAmount}
                    />
                  </div>
                  <div className="col-md-4 mb-2">
                    <label className="fw-bold">Total Pending/Rejected Refund Amount</label>
                    <input
                      type="text"
                      className="form-control"
                      readOnly
                      disabled
                      value={eligibility.pendingAmount}
                    />
                  </div>
                  <div className="col-12">
                    <span className="fw-bold" style={{ fontSize: "13px" }}>
                      Available for refund:
                    </span>{" "}
                    <span
                      style={{ fontSize: "13px" }}
                      className={eligibility.availableAmount > 0 ? "text-success" : "text-danger"}
                    >
                      {eligibility.availableAmount}
                    </span>
                  </div>
                  {isAmountExceeding && (
                    <div className="col-12 mt-2">
                      <span
                        className="fw-bold d-inline-block"
                        style={{
                          fontSize: "13px",
                          color: "#b45309",
                          background: "#fffbeb",
                          border: "1px solid #fcd34d",
                          borderRadius: "6px",
                          padding: "4px 10px",
                        }}
                      >
                        ⚠ Amount ({amountValue}) exceeds your available refund balance ({eligibility.availableAmount}).
                      </span>
                    </div>
                  )}
                </>
              )}
            </div>
          )}
        </KiduEdit>
      </div>

      {/* <StatePopup show={showStatePopup} handleClose={() => setShowStatePopup(false)} onSelect={setSelectedState} /> */}
      <StatePopup
        show={showStatePopup}
        handleClose={() => setShowStatePopup(false)}
        onSelect={(s) => {
          setSelectedState(s);
          setShowStatePopup(false);
          regenerateRefundNo(s.stateId);
        }}
      />
      <YearMasterPopup
        show={showYearMasterPopup}
        handleClose={() => setShowYearMasterPopup(false)}
        onSelect={(y) => {
          setSelectedYearMaster(y);
          setShowYearMasterPopup(false);
        }}
      />
      <BranchPopup
        show={showBranchPopup}
        handleClose={() => setShowBranchPopup(false)}
        onSelect={(b) => {
          setSelectedBranch(b);
          setShowBranchPopup(false);
        }}
      />
    </>
  );
};

export default MemberRefundContributionEdit;
```

## FILE: D:\Coding Stuffs\Hestia\CANARA_BANK\src\STAFF-PORTAL\Pages\Refund\List.tsx
```
import React from "react";
import KiduServerTableList from "../../../Components/KiduServerTableList";
import RefundContributionService from "../../../ADMIN-PORTAL/Services/Claims/Refund.services";
import type { RefundContribution } from "../../../ADMIN-PORTAL/Types/Claims/Refund.types";
import AuthService from "../../../Services/Auth.services";

const RefundContributionByMemberList: React.FC = () => {
  const memberId = AuthService.getMemberId();

  return (
    <KiduServerTableList
    fetchService={async () => {
        if (!memberId) return [];

        const response = await RefundContributionService.getRefundContributionByMemberId(
          Number(memberId)
        );

        console.log("DEBUG - raw response.value:", response.value);

        const rawValue = response.value;
        const refunds: RefundContribution[] = Array.isArray(rawValue)
          ? rawValue
          : rawValue
          ? [rawValue as unknown as RefundContribution]
          : [];

        return refunds.map(r => ({
          ...r,
          deathDateString: r.deathDate
            ? new Date(r.deathDate).toLocaleDateString("en-IN")
            : "",
          dddateString: r.dddate
            ? new Date(r.dddate).toLocaleDateString("en-IN")
            : "",
          status: !r.approvedDate
            ? "Approval Pending"
            : r.isApproved
            ? "Approved"
            : "Rejected",
        }));
      }}

      columns={[
        { key: "refundContributionId", label: "Refund ID", enableSorting: true, type: "text" },
        { key: "memberName", label: "Member", enableSorting: true, type: "text" },
        { key: "stateName", label: "State", enableSorting: true, type: "text" },
        { key: "designationName", label: "Designation", enableSorting: true, type: "text" },
       // { key: "deathDateString", label: "Death Date", enableSorting: true, type: "text" },
        { key: "refundNO", label: "Refund No", enableSorting: true, type: "text" },
        { key: "type", label: "Type", enableSorting: true, type: "text" },
        { key: "ddno", label: "DD No", enableSorting: true, type: "text" },
        { key: "dddateString", label: "DD Date", enableSorting: true, type: "text" },
        { key: "amount", label: "Amount", enableSorting: true, type: "text" },
        { key: "yearName", label: "Year", enableSorting: true, type: "text" },
        { key: "status", label: "Status", enableSorting: true, type: "text" },
      ]}

      filterColumns={[
        { key: "refundContributionId", label: "Refund ID", type: "text" },
        { key: "memberName", label: "Member", type: "text" },
        { key: "stateName", label: "State", type: "text" },
        { key: "designationName", label: "Designation", type: "text" },
        { key: "refundNO", label: "Refund No", type: "text" },
        { key: "type", label: "Type", type: "text" },
        { key: "ddno", label: "DD No", type: "text" },
        { key: "amount", label: "Amount", type: "text" },
        { key: "yearName", label: "Year", type: "text" },
        { key: "status", label: "Status", type: "text" },
      ]}

      idKey="refundContributionId"
      title="Refund Contributions"
      subtitle="Your refund contribution history."
      addButtonLabel="Add New"
      addRoute="/staff-portal/refund-list/MemberRefundContribution-create"
      editRoute="/staff-portal/refund-list/MemberRefundContribution-edit"
      viewRoute="/staff-portal/refund-list/MemberRefundContribution-view"
      showAddButton={true}
      showExport={true}
      showSearch={true}
      showActions={true}
      rowsPerPage={10}
      disableEditWhen={(row) => row.isApproved === true}
      disabledEditTooltip="This refund has already been approved and cannot be edited"
    />
  );
};

export default RefundContributionByMemberList;
```

## FILE: D:\Coding Stuffs\Hestia\CANARA_BANK\src\STAFF-PORTAL\Pages\Refund\View.tsx
```
import React from "react";
import type { ViewField } from "../../../ADMIN-PORTAL/Components/KiduView";
import RefundContributionService from "../../../ADMIN-PORTAL/Services/Claims/Refund.services";
import KiduView from "../../../ADMIN-PORTAL/Components/KiduView";

const MemberRefundContributionView: React.FC = () => {
  const fields: ViewField[] = [
    { key: "refundContributionId", label: "Refund Contribution ID", icon: "bi-hash" },
    { key: "stateName", label: "State", icon: "bi-geo-alt" },
    { key: "refundNO", label: "Refund No", icon: "bi-receipt" },
    { key: "staffNo", label: "Staff No", icon: "bi-123" },
    { key: "memberName", label: "Member", icon: "bi-person" },
    { key: "designationName", label: "Designation", icon: "bi-briefcase" },
    { key: "deathDateString", label: "Death Date", icon: "bi-calendar-x" },
    { key: "branchNameOFTime", label: "Branch (At Time)", icon: "bi-building" },
    { key: "dpcodeOfTime", label: "DP Code (At Time)", icon: "bi-upc" },
    { key: "type", label: "Type", icon: "bi-tags" },
    { key: "remark", label: "Remark", icon: "bi-chat-text" },
    { key: "ddno", label: "DD No", icon: "bi-credit-card" },
    { key: "dddateString", label: "DD Date", icon: "bi-calendar-event" },
    { key: "amount", label: "Amount", icon: "bi-currency-rupee" },
    { key: "lastContribution", label: "Last Contribution", icon: "bi-cash-stack" },
    { key: "approvedAmount", label: "Total Approved Refund Amount", icon: "bi-check-circle" },
    { key: "pendingAmount", label: "Total Pending/Rejected Refund Amount", icon: "bi-hourglass-split" },
    { key: "availableAmount", label: "Available For Refund", icon: "bi-wallet2" },
    { key: "yearName", label: "Year", icon: "bi-calendar" },
  ];

  const formatDateOnly = (value?: string | Date | null) => {
    if (!value) return "";
    return new Date(value).toLocaleDateString("en-IN");
  };

  const handleFetch = async (id: string) => {
    const response = await RefundContributionService.getRefundContributionById(Number(id));

    if (response.value) {
      response.value.deathDateString = formatDateOnly(response.value.deathDateString);
      response.value.dddateString = formatDateOnly(response.value.dddateString);

      if (response.value.memberId) {
        try {
          const eligibilityRes = await RefundContributionService.getMemberEligibility(response.value.memberId);
          if (eligibilityRes.isSucess && eligibilityRes.value) {
            (response.value as any).approvedAmount = eligibilityRes.value.approvedAmount;
            (response.value as any).pendingAmount = eligibilityRes.value.pendingAmount;
            (response.value as any).availableAmount = eligibilityRes.value.availableAmount;
          }
        } catch (err) {
          console.error("Failed to fetch refund eligibility:", err);
        }
      }
    }

    return response;
  };

  const handleDelete = async (id: string) => {
    await RefundContributionService.deleteRefundContribution(Number(id));
  };

  return (
    <KiduView
      title="Refund Contribution Details"
      fields={fields}
      onFetch={handleFetch}
      onDelete={handleDelete}
      paramName="refundContributionId"
      listRoute="/staff-portal/refund-list"
      editRoute="/staff-portal/refund-list/MemberRefundContribution-edit"
      auditLogConfig={{ tableName: "RefundContribution", recordIdField: "refundContributionId" }}
      attachmentConfig={{ tableName: "RefundContribution", recordIdField: "refundContributionId" }}
      themeColor="#1B3763"
      loadingText="Loading Refund details..."
      showEditButton={true}
      showDeleteButton={true}
      deleteConfirmMessage="Are you sure you want to delete this refund? This action cannot be undone."
      disableEditWhen={(data) => data.isApproved === true}
      disabledEditTooltip="This refund has already been approved and cannot be edited"
      disableDeleteWhen={(data) => data.isApproved === true}
      disabledDeleteTooltip="This refund has already been approved and cannot be deleted"
    />
  );
};

export default MemberRefundContributionView;
```
