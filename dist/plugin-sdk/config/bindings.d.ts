import type { ArenConfig } from "./config.js";
import type { AgentAcpBinding, AgentBinding, AgentRouteBinding } from "./types.agents.js";
export declare function isRouteBinding(binding: AgentBinding): binding is AgentRouteBinding;
export declare function isAcpBinding(binding: AgentBinding): binding is AgentAcpBinding;
export declare function listConfiguredBindings(cfg: ArenConfig): AgentBinding[];
export declare function listRouteBindings(cfg: ArenConfig): AgentRouteBinding[];
export declare function listAcpBindings(cfg: ArenConfig): AgentAcpBinding[];
