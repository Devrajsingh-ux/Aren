import type { ArenConfig } from "../config/config.js";
export declare function getPath(root: unknown, segments: string[]): unknown;
export declare function setPathCreateStrict(root: ArenConfig, segments: string[], value: unknown): boolean;
export declare function setPathExistingStrict(root: ArenConfig, segments: string[], value: unknown): boolean;
export declare function deletePathStrict(root: ArenConfig, segments: string[]): boolean;
