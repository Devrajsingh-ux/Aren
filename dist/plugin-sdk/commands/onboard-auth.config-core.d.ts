import type { ArenConfig } from "../config/config.js";
import { KILOCODE_BASE_URL } from "../providers/kilocode-shared.js";
export { applyCloudflareAiGatewayConfig, applyCloudflareAiGatewayProviderConfig, applyVercelAiGatewayConfig, applyVercelAiGatewayProviderConfig, } from "./onboard-auth.config-gateways.js";
export { applyLitellmConfig, applyLitellmProviderConfig, LITELLM_BASE_URL, LITELLM_DEFAULT_MODEL_ID, } from "./onboard-auth.config-litellm.js";
export declare function applyZaiProviderConfig(cfg: ArenConfig, params?: {
    endpoint?: string;
    modelId?: string;
}): ArenConfig;
export declare function applyZaiConfig(cfg: ArenConfig, params?: {
    endpoint?: string;
    modelId?: string;
}): ArenConfig;
export declare function applyOpenrouterProviderConfig(cfg: ArenConfig): ArenConfig;
export declare function applyOpenrouterConfig(cfg: ArenConfig): ArenConfig;
export declare function applyMoonshotProviderConfig(cfg: ArenConfig): ArenConfig;
export declare function applyMoonshotProviderConfigCn(cfg: ArenConfig): ArenConfig;
export declare function applyMoonshotConfig(cfg: ArenConfig): ArenConfig;
export declare function applyMoonshotConfigCn(cfg: ArenConfig): ArenConfig;
export declare function applyKimiCodeProviderConfig(cfg: ArenConfig): ArenConfig;
export declare function applyKimiCodeConfig(cfg: ArenConfig): ArenConfig;
export declare function applySyntheticProviderConfig(cfg: ArenConfig): ArenConfig;
export declare function applySyntheticConfig(cfg: ArenConfig): ArenConfig;
export declare function applyXiaomiProviderConfig(cfg: ArenConfig): ArenConfig;
export declare function applyXiaomiConfig(cfg: ArenConfig): ArenConfig;
/**
 * Apply Venice provider configuration without changing the default model.
 * Registers Venice models and sets up the provider, but preserves existing model selection.
 */
export declare function applyVeniceProviderConfig(cfg: ArenConfig): ArenConfig;
/**
 * Apply Venice provider configuration AND set Venice as the default model.
 * Use this when Venice is the primary provider choice during onboarding.
 */
export declare function applyVeniceConfig(cfg: ArenConfig): ArenConfig;
/**
 * Apply Together provider configuration without changing the default model.
 * Registers Together models and sets up the provider, but preserves existing model selection.
 */
export declare function applyTogetherProviderConfig(cfg: ArenConfig): ArenConfig;
/**
 * Apply Together provider configuration AND set Together as the default model.
 * Use this when Together is the primary provider choice during onboarding.
 */
export declare function applyTogetherConfig(cfg: ArenConfig): ArenConfig;
/**
 * Apply Hugging Face (Inference Providers) provider configuration without changing the default model.
 */
export declare function applyHuggingfaceProviderConfig(cfg: ArenConfig): ArenConfig;
/**
 * Apply Hugging Face provider configuration AND set Hugging Face as the default model.
 */
export declare function applyHuggingfaceConfig(cfg: ArenConfig): ArenConfig;
export declare function applyXaiProviderConfig(cfg: ArenConfig): ArenConfig;
export declare function applyXaiConfig(cfg: ArenConfig): ArenConfig;
export declare function applyMistralProviderConfig(cfg: ArenConfig): ArenConfig;
export declare function applyMistralConfig(cfg: ArenConfig): ArenConfig;
export { KILOCODE_BASE_URL };
/**
 * Apply Kilo Gateway provider configuration without changing the default model.
 * Registers Kilo Gateway and sets up the provider, but preserves existing model selection.
 */
export declare function applyKilocodeProviderConfig(cfg: ArenConfig): ArenConfig;
/**
 * Apply Kilo Gateway provider configuration AND set Kilo Gateway as the default model.
 * Use this when Kilo Gateway is the primary provider choice during onboarding.
 */
export declare function applyKilocodeConfig(cfg: ArenConfig): ArenConfig;
export declare function applyAuthProfileConfig(cfg: ArenConfig, params: {
    profileId: string;
    provider: string;
    mode: "api_key" | "oauth" | "token";
    email?: string;
    preferProfileFirst?: boolean;
}): ArenConfig;
export declare function applyQianfanProviderConfig(cfg: ArenConfig): ArenConfig;
export declare function applyQianfanConfig(cfg: ArenConfig): ArenConfig;
