import { API_ENDPOINTS } from "../../../CONSTANTS/API_ENDPOINTS";
import HttpService from "../../../Services/Http.services";
import type { CustomResponse } from "../../../Types/ApiTypes";
import type { ApprovalPreview, ApproveParams, ApproveResponse, ContributionMaster, ParkedItemsParams, ParkedItemsResponse } from "../../Types/Contributions/ContributionMaster.types";
import AuthService from "../../../Services/Auth.services";


// Resolve the logged-in user's id from the stored user, then fall back to the JWT claims.
export const readSessionUserId = (): number | undefined => {
  const toId = (v: unknown): number | undefined => {
    const n = Number(v);
    return v !== undefined && v !== null && v !== "" && Number.isFinite(n) && n > 0 ? n : undefined;
  };

  const user = AuthService.getCurrentUser() as unknown as Record<string, unknown> | null;
  const fromUser = toId(user?.userId ?? user?.userID ?? user?.id);
  if (fromUser) return fromUser;

  const token = AuthService.getToken();
  if (token) {
    try {
      const payload = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
      const claims = JSON.parse(atob(payload)) as Record<string, unknown>;
      return toId(
        claims.userId ??
        claims.UserId ??
        claims.nameid ??
        claims.sub ??
        claims["http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier"]
      );
    } catch {
      return undefined;
    }
  }
  return undefined;
};

// HttpService throws "Error: <status> - <body>"; pull the readable message out of the body.
const toApiMessage = (err: unknown, fallback: string): string => {
  const raw = err instanceof Error ? err.message : String(err ?? "");
  const body = raw.replace(/^Error:\s*\d+\s*-\s*/, "").trim();
  if (!body) return fallback;
  try {
    const j = JSON.parse(body) as Record<string, unknown>;
    const fieldErrors =
      j.errors && typeof j.errors === "object"
        ? Object.values(j.errors as Record<string, unknown>).flat().join(" ")
        : "";
    const msg = j.customMessage || j.error || j.message || fieldErrors || j.title;
    return msg ? String(msg) : fallback;
  } catch {
    return body;
  }
};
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

  static async getApprovalPreview(masterId: number): Promise<ApprovalPreview> {
    const response = await HttpService.callApi<CustomResponse<ApprovalPreview>>(
      API_ENDPOINTS.CONTRIBUTION_MASTER.APPROVAL_PREVIEW(masterId),
      "GET"
    );

    if (!response?.isSucess || !response.value) {
      throw new Error(response?.customMessage || response?.error || "Could not load the approval preview.");
    }
    return response.value;
  }

  static async approve({
    masterId,
    approve = true,
    currentUserId,
  }: ApproveParams): Promise<ApproveResponse> {
    const userId = currentUserId ?? readSessionUserId();
    if (userId === undefined) {
      throw new Error("Could not identify the logged-in user. Please log in again.");
    }

    const params = new URLSearchParams({
      approve: String(approve),
      currentUserId: String(userId),
    });
    const url = `${API_ENDPOINTS.CONTRIBUTION_MASTER.APPROVE(masterId)}?${params.toString()}`;

    try {
      const response = await HttpService.callApi<CustomResponse<ApproveResponse>>(url, "POST");

      if (response && response.isSucess === false) {
        throw new Error(response.customMessage || response.error || "Approval failed.");
      }
      return response?.value ?? response;
    } catch (err) {
      throw new Error(toApiMessage(err, "Approval failed. Please try again."));
    }
  }
}