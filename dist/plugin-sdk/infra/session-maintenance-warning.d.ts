import type { ArenConfig } from "../config/config.js";
import type { SessionEntry, SessionMaintenanceWarning } from "../config/sessions.js";
type WarningParams = {
    cfg: ArenConfig;
    sessionKey: string;
    entry: SessionEntry;
    warning: SessionMaintenanceWarning;
};
export declare function deliverSessionMaintenanceWarning(params: WarningParams): Promise<void>;
export {};
