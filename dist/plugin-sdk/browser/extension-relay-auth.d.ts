export declare function resolveRelayAcceptedTokensForPort(port: number): Promise<string[]>;
export declare function resolveRelayAuthTokenForPort(port: number): Promise<string>;
export declare function probeAuthenticatedArenRelay(params: {
    baseUrl: string;
    relayAuthHeader: string;
    relayAuthToken: string;
    timeoutMs?: number;
}): Promise<boolean>;
