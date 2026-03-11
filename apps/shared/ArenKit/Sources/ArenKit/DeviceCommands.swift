import Foundation

public enum ArenDeviceCommand: String, Codable, Sendable {
    case status = "device.status"
    case info = "device.info"
}

public enum ArenBatteryState: String, Codable, Sendable {
    case unknown
    case unplugged
    case charging
    case full
}

public enum ArenThermalState: String, Codable, Sendable {
    case nominal
    case fair
    case serious
    case critical
}

public enum ArenNetworkPathStatus: String, Codable, Sendable {
    case satisfied
    case unsatisfied
    case requiresConnection
}

public enum ArenNetworkInterfaceType: String, Codable, Sendable {
    case wifi
    case cellular
    case wired
    case other
}

public struct ArenBatteryStatusPayload: Codable, Sendable, Equatable {
    public var level: Double?
    public var state: ArenBatteryState
    public var lowPowerModeEnabled: Bool

    public init(level: Double?, state: ArenBatteryState, lowPowerModeEnabled: Bool) {
        self.level = level
        self.state = state
        self.lowPowerModeEnabled = lowPowerModeEnabled
    }
}

public struct ArenThermalStatusPayload: Codable, Sendable, Equatable {
    public var state: ArenThermalState

    public init(state: ArenThermalState) {
        self.state = state
    }
}

public struct ArenStorageStatusPayload: Codable, Sendable, Equatable {
    public var totalBytes: Int64
    public var freeBytes: Int64
    public var usedBytes: Int64

    public init(totalBytes: Int64, freeBytes: Int64, usedBytes: Int64) {
        self.totalBytes = totalBytes
        self.freeBytes = freeBytes
        self.usedBytes = usedBytes
    }
}

public struct ArenNetworkStatusPayload: Codable, Sendable, Equatable {
    public var status: ArenNetworkPathStatus
    public var isExpensive: Bool
    public var isConstrained: Bool
    public var interfaces: [ArenNetworkInterfaceType]

    public init(
        status: ArenNetworkPathStatus,
        isExpensive: Bool,
        isConstrained: Bool,
        interfaces: [ArenNetworkInterfaceType])
    {
        self.status = status
        self.isExpensive = isExpensive
        self.isConstrained = isConstrained
        self.interfaces = interfaces
    }
}

public struct ArenDeviceStatusPayload: Codable, Sendable, Equatable {
    public var battery: ArenBatteryStatusPayload
    public var thermal: ArenThermalStatusPayload
    public var storage: ArenStorageStatusPayload
    public var network: ArenNetworkStatusPayload
    public var uptimeSeconds: Double

    public init(
        battery: ArenBatteryStatusPayload,
        thermal: ArenThermalStatusPayload,
        storage: ArenStorageStatusPayload,
        network: ArenNetworkStatusPayload,
        uptimeSeconds: Double)
    {
        self.battery = battery
        self.thermal = thermal
        self.storage = storage
        self.network = network
        self.uptimeSeconds = uptimeSeconds
    }
}

public struct ArenDeviceInfoPayload: Codable, Sendable, Equatable {
    public var deviceName: String
    public var modelIdentifier: String
    public var systemName: String
    public var systemVersion: String
    public var appVersion: String
    public var appBuild: String
    public var locale: String

    public init(
        deviceName: String,
        modelIdentifier: String,
        systemName: String,
        systemVersion: String,
        appVersion: String,
        appBuild: String,
        locale: String)
    {
        self.deviceName = deviceName
        self.modelIdentifier = modelIdentifier
        self.systemName = systemName
        self.systemVersion = systemVersion
        self.appVersion = appVersion
        self.appBuild = appBuild
        self.locale = locale
    }
}
