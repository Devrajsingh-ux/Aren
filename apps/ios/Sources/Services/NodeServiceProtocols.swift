import CoreLocation
import Foundation
import ArenKit
import UIKit

typealias ArenCameraSnapResult = (format: String, base64: String, width: Int, height: Int)
typealias ArenCameraClipResult = (format: String, base64: String, durationMs: Int, hasAudio: Bool)

protocol CameraServicing: Sendable {
    func listDevices() async -> [CameraController.CameraDeviceInfo]
    func snap(params: ArenCameraSnapParams) async throws -> ArenCameraSnapResult
    func clip(params: ArenCameraClipParams) async throws -> ArenCameraClipResult
}

protocol ScreenRecordingServicing: Sendable {
    func record(
        screenIndex: Int?,
        durationMs: Int?,
        fps: Double?,
        includeAudio: Bool?,
        outPath: String?) async throws -> String
}

@MainActor
protocol LocationServicing: Sendable {
    func authorizationStatus() -> CLAuthorizationStatus
    func accuracyAuthorization() -> CLAccuracyAuthorization
    func ensureAuthorization(mode: ArenLocationMode) async -> CLAuthorizationStatus
    func currentLocation(
        params: ArenLocationGetParams,
        desiredAccuracy: ArenLocationAccuracy,
        maxAgeMs: Int?,
        timeoutMs: Int?) async throws -> CLLocation
    func startLocationUpdates(
        desiredAccuracy: ArenLocationAccuracy,
        significantChangesOnly: Bool) -> AsyncStream<CLLocation>
    func stopLocationUpdates()
    func startMonitoringSignificantLocationChanges(onUpdate: @escaping @Sendable (CLLocation) -> Void)
    func stopMonitoringSignificantLocationChanges()
}

@MainActor
protocol DeviceStatusServicing: Sendable {
    func status() async throws -> ArenDeviceStatusPayload
    func info() -> ArenDeviceInfoPayload
}

protocol PhotosServicing: Sendable {
    func latest(params: ArenPhotosLatestParams) async throws -> ArenPhotosLatestPayload
}

protocol ContactsServicing: Sendable {
    func search(params: ArenContactsSearchParams) async throws -> ArenContactsSearchPayload
    func add(params: ArenContactsAddParams) async throws -> ArenContactsAddPayload
}

protocol CalendarServicing: Sendable {
    func events(params: ArenCalendarEventsParams) async throws -> ArenCalendarEventsPayload
    func add(params: ArenCalendarAddParams) async throws -> ArenCalendarAddPayload
}

protocol RemindersServicing: Sendable {
    func list(params: ArenRemindersListParams) async throws -> ArenRemindersListPayload
    func add(params: ArenRemindersAddParams) async throws -> ArenRemindersAddPayload
}

protocol MotionServicing: Sendable {
    func activities(params: ArenMotionActivityParams) async throws -> ArenMotionActivityPayload
    func pedometer(params: ArenPedometerParams) async throws -> ArenPedometerPayload
}

struct WatchMessagingStatus: Sendable, Equatable {
    var supported: Bool
    var paired: Bool
    var appInstalled: Bool
    var reachable: Bool
    var activationState: String
}

struct WatchQuickReplyEvent: Sendable, Equatable {
    var replyId: String
    var promptId: String
    var actionId: String
    var actionLabel: String?
    var sessionKey: String?
    var note: String?
    var sentAtMs: Int?
    var transport: String
}

struct WatchNotificationSendResult: Sendable, Equatable {
    var deliveredImmediately: Bool
    var queuedForDelivery: Bool
    var transport: String
}

protocol WatchMessagingServicing: AnyObject, Sendable {
    func status() async -> WatchMessagingStatus
    func setReplyHandler(_ handler: (@Sendable (WatchQuickReplyEvent) -> Void)?)
    func sendNotification(
        id: String,
        params: ArenWatchNotifyParams) async throws -> WatchNotificationSendResult
}

extension CameraController: CameraServicing {}
extension ScreenRecordService: ScreenRecordingServicing {}
extension LocationService: LocationServicing {}
