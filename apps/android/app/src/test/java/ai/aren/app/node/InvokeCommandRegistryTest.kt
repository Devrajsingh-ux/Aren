package ai.aren.app.node

import ai.aren.app.protocol.ArenCalendarCommand
import ai.aren.app.protocol.ArenCameraCommand
import ai.aren.app.protocol.ArenCapability
import ai.aren.app.protocol.ArenContactsCommand
import ai.aren.app.protocol.ArenDeviceCommand
import ai.aren.app.protocol.ArenLocationCommand
import ai.aren.app.protocol.ArenMotionCommand
import ai.aren.app.protocol.ArenNotificationsCommand
import ai.aren.app.protocol.ArenPhotosCommand
import ai.aren.app.protocol.ArenSmsCommand
import ai.aren.app.protocol.ArenSystemCommand
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test

class InvokeCommandRegistryTest {
  private val coreCapabilities =
    setOf(
      ArenCapability.Canvas.rawValue,
      ArenCapability.Device.rawValue,
      ArenCapability.Notifications.rawValue,
      ArenCapability.System.rawValue,
      ArenCapability.Photos.rawValue,
      ArenCapability.Contacts.rawValue,
      ArenCapability.Calendar.rawValue,
    )

  private val optionalCapabilities =
    setOf(
      ArenCapability.Camera.rawValue,
      ArenCapability.Location.rawValue,
      ArenCapability.Sms.rawValue,
      ArenCapability.VoiceWake.rawValue,
      ArenCapability.Motion.rawValue,
    )

  private val coreCommands =
    setOf(
      ArenDeviceCommand.Status.rawValue,
      ArenDeviceCommand.Info.rawValue,
      ArenDeviceCommand.Permissions.rawValue,
      ArenDeviceCommand.Health.rawValue,
      ArenNotificationsCommand.List.rawValue,
      ArenNotificationsCommand.Actions.rawValue,
      ArenSystemCommand.Notify.rawValue,
      ArenPhotosCommand.Latest.rawValue,
      ArenContactsCommand.Search.rawValue,
      ArenContactsCommand.Add.rawValue,
      ArenCalendarCommand.Events.rawValue,
      ArenCalendarCommand.Add.rawValue,
    )

  private val optionalCommands =
    setOf(
      ArenCameraCommand.Snap.rawValue,
      ArenCameraCommand.Clip.rawValue,
      ArenCameraCommand.List.rawValue,
      ArenLocationCommand.Get.rawValue,
      ArenMotionCommand.Activity.rawValue,
      ArenMotionCommand.Pedometer.rawValue,
      ArenSmsCommand.Send.rawValue,
    )

  private val debugCommands = setOf("debug.logs", "debug.ed25519")

  @Test
  fun advertisedCapabilities_respectsFeatureAvailability() {
    val capabilities = InvokeCommandRegistry.advertisedCapabilities(defaultFlags())

    assertContainsAll(capabilities, coreCapabilities)
    assertMissingAll(capabilities, optionalCapabilities)
  }

  @Test
  fun advertisedCapabilities_includesFeatureCapabilitiesWhenEnabled() {
    val capabilities =
      InvokeCommandRegistry.advertisedCapabilities(
        defaultFlags(
          cameraEnabled = true,
          locationEnabled = true,
          smsAvailable = true,
          voiceWakeEnabled = true,
          motionActivityAvailable = true,
          motionPedometerAvailable = true,
        ),
      )

    assertContainsAll(capabilities, coreCapabilities + optionalCapabilities)
  }

  @Test
  fun advertisedCommands_respectsFeatureAvailability() {
    val commands = InvokeCommandRegistry.advertisedCommands(defaultFlags())

    assertContainsAll(commands, coreCommands)
    assertMissingAll(commands, optionalCommands + debugCommands)
  }

  @Test
  fun advertisedCommands_includesFeatureCommandsWhenEnabled() {
    val commands =
      InvokeCommandRegistry.advertisedCommands(
        defaultFlags(
          cameraEnabled = true,
          locationEnabled = true,
          smsAvailable = true,
          motionActivityAvailable = true,
          motionPedometerAvailable = true,
          debugBuild = true,
        ),
      )

    assertContainsAll(commands, coreCommands + optionalCommands + debugCommands)
  }

  @Test
  fun advertisedCommands_onlyIncludesSupportedMotionCommands() {
    val commands =
      InvokeCommandRegistry.advertisedCommands(
        NodeRuntimeFlags(
          cameraEnabled = false,
          locationEnabled = false,
          smsAvailable = false,
          voiceWakeEnabled = false,
          motionActivityAvailable = true,
          motionPedometerAvailable = false,
          debugBuild = false,
        ),
      )

    assertTrue(commands.contains(ArenMotionCommand.Activity.rawValue))
    assertFalse(commands.contains(ArenMotionCommand.Pedometer.rawValue))
  }

  private fun defaultFlags(
    cameraEnabled: Boolean = false,
    locationEnabled: Boolean = false,
    smsAvailable: Boolean = false,
    voiceWakeEnabled: Boolean = false,
    motionActivityAvailable: Boolean = false,
    motionPedometerAvailable: Boolean = false,
    debugBuild: Boolean = false,
  ): NodeRuntimeFlags =
    NodeRuntimeFlags(
      cameraEnabled = cameraEnabled,
      locationEnabled = locationEnabled,
      smsAvailable = smsAvailable,
      voiceWakeEnabled = voiceWakeEnabled,
      motionActivityAvailable = motionActivityAvailable,
      motionPedometerAvailable = motionPedometerAvailable,
      debugBuild = debugBuild,
    )

  private fun assertContainsAll(actual: List<String>, expected: Set<String>) {
    expected.forEach { value -> assertTrue(actual.contains(value)) }
  }

  private fun assertMissingAll(actual: List<String>, forbidden: Set<String>) {
    forbidden.forEach { value -> assertFalse(actual.contains(value)) }
  }
}
