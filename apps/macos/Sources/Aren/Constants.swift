import Foundation

// Stable identifier used for both the macOS LaunchAgent label and Nix-managed defaults suite.
// nix-aren writes app defaults into this suite to survive app bundle identifier churn.
let launchdLabel = "ai.aren.mac"
let gatewayLaunchdLabel = "ai.aren.gateway"
let onboardingVersionKey = "aren.onboardingVersion"
let onboardingSeenKey = "aren.onboardingSeen"
let currentOnboardingVersion = 7
let pauseDefaultsKey = "aren.pauseEnabled"
let iconAnimationsEnabledKey = "aren.iconAnimationsEnabled"
let swabbleEnabledKey = "aren.swabbleEnabled"
let swabbleTriggersKey = "aren.swabbleTriggers"
let voiceWakeTriggerChimeKey = "aren.voiceWakeTriggerChime"
let voiceWakeSendChimeKey = "aren.voiceWakeSendChime"
let showDockIconKey = "aren.showDockIcon"
let defaultVoiceWakeTriggers = ["aren"]
let voiceWakeMaxWords = 32
let voiceWakeMaxWordLength = 64
let voiceWakeMicKey = "aren.voiceWakeMicID"
let voiceWakeMicNameKey = "aren.voiceWakeMicName"
let voiceWakeLocaleKey = "aren.voiceWakeLocaleID"
let voiceWakeAdditionalLocalesKey = "aren.voiceWakeAdditionalLocaleIDs"
let voicePushToTalkEnabledKey = "aren.voicePushToTalkEnabled"
let talkEnabledKey = "aren.talkEnabled"
let iconOverrideKey = "aren.iconOverride"
let connectionModeKey = "aren.connectionMode"
let remoteTargetKey = "aren.remoteTarget"
let remoteIdentityKey = "aren.remoteIdentity"
let remoteProjectRootKey = "aren.remoteProjectRoot"
let remoteCliPathKey = "aren.remoteCliPath"
let canvasEnabledKey = "aren.canvasEnabled"
let cameraEnabledKey = "aren.cameraEnabled"
let systemRunPolicyKey = "aren.systemRunPolicy"
let systemRunAllowlistKey = "aren.systemRunAllowlist"
let systemRunEnabledKey = "aren.systemRunEnabled"
let locationModeKey = "aren.locationMode"
let locationPreciseKey = "aren.locationPreciseEnabled"
let peekabooBridgeEnabledKey = "aren.peekabooBridgeEnabled"
let deepLinkKeyKey = "aren.deepLinkKey"
let modelCatalogPathKey = "aren.modelCatalogPath"
let modelCatalogReloadKey = "aren.modelCatalogReload"
let cliInstallPromptedVersionKey = "aren.cliInstallPromptedVersion"
let heartbeatsEnabledKey = "aren.heartbeatsEnabled"
let debugPaneEnabledKey = "aren.debugPaneEnabled"
let debugFileLogEnabledKey = "aren.debug.fileLogEnabled"
let appLogLevelKey = "aren.debug.appLogLevel"
let voiceWakeSupported: Bool = ProcessInfo.processInfo.operatingSystemVersion.majorVersion >= 26
