import Foundation
import SwabbleKit
import Testing
@testable import Aren

private let arenTranscript = "hey aren do thing"

private func arenSegments(postTriggerStart: TimeInterval) -> [WakeWordSegment] {
    makeSegments(
        transcript: arenTranscript,
        words: [
            ("hey", 0.0, 0.1),
            ("aren", 0.2, 0.1),
            ("do", postTriggerStart, 0.1),
            ("thing", postTriggerStart + 0.2, 0.1),
        ])
}

@Suite struct VoiceWakeManagerExtractCommandTests {
    @Test func extractCommandReturnsNilWhenNoTriggerFound() {
        let transcript = "hello world"
        let segments = makeSegments(
            transcript: transcript,
            words: [("hello", 0.0, 0.1), ("world", 0.2, 0.1)])
        #expect(VoiceWakeManager.extractCommand(from: transcript, segments: segments, triggers: ["aren"]) == nil)
    }

    @Test func extractCommandTrimsTokensAndResult() {
        let segments = arenSegments(postTriggerStart: 0.9)
        let cmd = VoiceWakeManager.extractCommand(
            from: arenTranscript,
            segments: segments,
            triggers: ["  aren  "],
            minPostTriggerGap: 0.3)
        #expect(cmd == "do thing")
    }

    @Test func extractCommandReturnsNilWhenGapTooShort() {
        let segments = arenSegments(postTriggerStart: 0.35)
        let cmd = VoiceWakeManager.extractCommand(
            from: arenTranscript,
            segments: segments,
            triggers: ["aren"],
            minPostTriggerGap: 0.3)
        #expect(cmd == nil)
    }

    @Test func extractCommandReturnsNilWhenNothingAfterTrigger() {
        let transcript = "hey aren"
        let segments = makeSegments(
            transcript: transcript,
            words: [("hey", 0.0, 0.1), ("aren", 0.2, 0.1)])
        #expect(VoiceWakeManager.extractCommand(from: transcript, segments: segments, triggers: ["aren"]) == nil)
    }

    @Test func extractCommandIgnoresEmptyTriggers() {
        let segments = arenSegments(postTriggerStart: 0.9)
        let cmd = VoiceWakeManager.extractCommand(
            from: arenTranscript,
            segments: segments,
            triggers: ["", "   ", "aren"],
            minPostTriggerGap: 0.3)
        #expect(cmd == "do thing")
    }
}

private func makeSegments(
    transcript: String,
    words: [(String, TimeInterval, TimeInterval)])
-> [WakeWordSegment] {
    var searchStart = transcript.startIndex
    var output: [WakeWordSegment] = []
    for (word, start, duration) in words {
        let range = transcript.range(of: word, range: searchStart..<transcript.endIndex)
        output.append(WakeWordSegment(text: word, start: start, duration: duration, range: range))
        if let range { searchStart = range.upperBound }
    }
    return output
}
