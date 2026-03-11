package ai.aren.app.protocol

import org.junit.Assert.assertEquals
import org.junit.Test

class ArenProtocolConstantsTest {
  @Test
  fun canvasCommandsUseStableStrings() {
    assertEquals("canvas.present", ArenCanvasCommand.Present.rawValue)
    assertEquals("canvas.hide", ArenCanvasCommand.Hide.rawValue)
    assertEquals("canvas.navigate", ArenCanvasCommand.Navigate.rawValue)
    assertEquals("canvas.eval", ArenCanvasCommand.Eval.rawValue)
    assertEquals("canvas.snapshot", ArenCanvasCommand.Snapshot.rawValue)
  }

  @Test
  fun a2uiCommandsUseStableStrings() {
    assertEquals("canvas.a2ui.push", ArenCanvasA2UICommand.Push.rawValue)
    assertEquals("canvas.a2ui.pushJSONL", ArenCanvasA2UICommand.PushJSONL.rawValue)
    assertEquals("canvas.a2ui.reset", ArenCanvasA2UICommand.Reset.rawValue)
  }

  @Test
  fun capabilitiesUseStableStrings() {
    assertEquals("canvas", ArenCapability.Canvas.rawValue)
    assertEquals("camera", ArenCapability.Camera.rawValue)
    assertEquals("voiceWake", ArenCapability.VoiceWake.rawValue)
    assertEquals("location", ArenCapability.Location.rawValue)
    assertEquals("sms", ArenCapability.Sms.rawValue)
    assertEquals("device", ArenCapability.Device.rawValue)
    assertEquals("notifications", ArenCapability.Notifications.rawValue)
    assertEquals("system", ArenCapability.System.rawValue)
    assertEquals("photos", ArenCapability.Photos.rawValue)
    assertEquals("contacts", ArenCapability.Contacts.rawValue)
    assertEquals("calendar", ArenCapability.Calendar.rawValue)
    assertEquals("motion", ArenCapability.Motion.rawValue)
  }

  @Test
  fun cameraCommandsUseStableStrings() {
    assertEquals("camera.list", ArenCameraCommand.List.rawValue)
    assertEquals("camera.snap", ArenCameraCommand.Snap.rawValue)
    assertEquals("camera.clip", ArenCameraCommand.Clip.rawValue)
  }

  @Test
  fun notificationsCommandsUseStableStrings() {
    assertEquals("notifications.list", ArenNotificationsCommand.List.rawValue)
    assertEquals("notifications.actions", ArenNotificationsCommand.Actions.rawValue)
  }

  @Test
  fun deviceCommandsUseStableStrings() {
    assertEquals("device.status", ArenDeviceCommand.Status.rawValue)
    assertEquals("device.info", ArenDeviceCommand.Info.rawValue)
    assertEquals("device.permissions", ArenDeviceCommand.Permissions.rawValue)
    assertEquals("device.health", ArenDeviceCommand.Health.rawValue)
  }

  @Test
  fun systemCommandsUseStableStrings() {
    assertEquals("system.notify", ArenSystemCommand.Notify.rawValue)
  }

  @Test
  fun photosCommandsUseStableStrings() {
    assertEquals("photos.latest", ArenPhotosCommand.Latest.rawValue)
  }

  @Test
  fun contactsCommandsUseStableStrings() {
    assertEquals("contacts.search", ArenContactsCommand.Search.rawValue)
    assertEquals("contacts.add", ArenContactsCommand.Add.rawValue)
  }

  @Test
  fun calendarCommandsUseStableStrings() {
    assertEquals("calendar.events", ArenCalendarCommand.Events.rawValue)
    assertEquals("calendar.add", ArenCalendarCommand.Add.rawValue)
  }

  @Test
  fun motionCommandsUseStableStrings() {
    assertEquals("motion.activity", ArenMotionCommand.Activity.rawValue)
    assertEquals("motion.pedometer", ArenMotionCommand.Pedometer.rawValue)
  }
}
