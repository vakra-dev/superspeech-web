---
title: "Mac Dictation Not Working? 10 Fixes That Help"
description: "Mac dictation stopped working? Here are 10 fixes for common issues, from microphone permissions to Voice Control conflicts. Step by step for macOS."
publishDate: 2026-07-15
updatedDate: 2026-07-15
category: "how-to"
author: "SuperSpeech Team"
faq:
  - question: "Why does Mac dictation stop after 30 seconds?"
    answer: "Apple Dictation has a built in session timeout. It stops listening after roughly 30 seconds of silence. This is a design limitation, not a bug. Third party dictation apps like SuperSpeech use a hold to release model with no timeout."
  - question: "Does Mac dictation work offline?"
    answer: "On Apple Silicon Macs, basic dictation runs on device for most languages. On Intel Macs, dictation may require an internet connection. Check System Settings, Keyboard, Dictation for details."
  - question: "Why is Mac dictation inaccurate?"
    answer: "Common causes include background noise, a weak microphone signal, the wrong language selected, or speaking too quickly. Try a quieter environment, check your input device in System Settings, Sound, Input, and speak at a steady pace."
  - question: "What is the best alternative to Apple Dictation?"
    answer: "It depends on your needs. SuperSpeech is a dedicated Mac dictation app with three speed modes, no session timeout, and a free plan. See our full comparison of dictation apps for Mac."
---

Mac dictation stops working for a few common reasons: a flipped settings toggle, a revoked microphone permission, a conflict with Voice Control, or a glitch after a macOS update. Most fixes take under two minutes.

Here are 10 fixes, starting with the most common. Work through them in order.


---

## Fix 1: Check that Dictation is enabled.

macOS updates sometimes toggle Dictation off without warning.

1. Open **System Settings**.
2. Click **Keyboard** in the sidebar.
3. Scroll down to **Dictation**.
4. If the toggle is off, turn it on and click **Enable** when prompted.

If it was already on, toggle it off, wait 10 seconds, then toggle it back on. This forces macOS to reinitialize the speech recognition system.

---

## Fix 2: Check microphone permissions.

If dictation works in Apple Notes or TextEdit but fails in Chrome, Slack, VS Code, or another third party app, the app does not have microphone permission.

1. Open **System Settings**.
2. Click **Privacy and Security** in the sidebar.
3. Click **Microphone**.
4. Find the app where dictation is failing and make sure it is toggled on.
5. If the app is not listed, open the app and try dictating once. macOS should prompt you for permission.
6. After granting permission, **quit the app completely** (Command + Q) and relaunch it. macOS only refreshes microphone permissions on app launch, not while the app is running.

---

## Fix 3: Check your microphone input.

Your Mac may be using the wrong microphone, or the input volume may be too low.

1. Open **System Settings**.
2. Click **Sound** in the sidebar.
3. Click **Input**.
4. Select the correct microphone (built in microphone, headset, or external mic).
5. Speak and watch the input level bar. If it does not move, your microphone is not picking up sound.
6. If the level is low, increase the input volume slider.

Quick test: open **QuickTime Player**, go to File, New Audio Recording, and speak. If you can hear yourself, the mic works. If not, the issue is hardware or permissions, not dictation.

---

## Fix 4: Turn off Voice Control.

Voice Control and Dictation share the same audio input. When both are enabled, Voice Control takes priority and Dictation fails silently. macOS does not display an error message when this happens.

1. Open **System Settings**.
2. Click **Accessibility** in the sidebar.
3. Click **Voice Control**.
4. If the toggle is on, turn it off.
5. Go back to Keyboard, Dictation and confirm Dictation is still enabled.
6. Test dictation in any text field.

Note: macOS updates can re-enable Voice Control. If dictation stops working after an update, check Voice Control first.

---

## Fix 5: Check the keyboard shortcut.

The default dictation shortcut is pressing the fn (Globe) key twice. If you or a third party app has changed or intercepted the shortcut, dictation will not activate.

1. Open **System Settings**, **Keyboard**, **Dictation**.
2. Check the **Shortcut** dropdown. Confirm the assigned shortcut matches what you are pressing.
3. If you use Karabiner-Elements, BetterTouchTool, Raycast, Hyperkey, or another keyboard utility, check whether it intercepts the fn key.

To test: quit all keyboard utilities, try the dictation shortcut, and confirm it works. Then re-enable utilities one at a time to find the conflict.

---

## Fix 6: Check your internet connection.

Apple Dictation uses server-based processing for some languages and modes. If your internet connection is down or unstable, dictation may fail.

On Apple Silicon Macs, basic dictation runs on device for most major languages. But some features and languages still require a connection.

Test with a different network or check System Settings, Network, to confirm connectivity.

---

## Fix 7: Restart the speech daemon.

If the dictation icon appears but no text shows up when you speak, the speech recognition process may be stuck.

Open **Terminal** and run:

```
killall corespeechd
```

This restarts the speech daemon. Then go to System Settings, Keyboard, Dictation and verify Dictation is still enabled. Test in any text field.

---

## Fix 8: Update macOS.

Dictation bugs are often fixed in macOS point releases. An outdated version may have a known issue that Apple has already patched.

1. Open **System Settings**.
2. Click **General** in the sidebar.
3. Click **Software Update**.
4. Install any available updates.

This is especially important if dictation broke after a recent major macOS upgrade. Apple frequently releases follow-up patches that fix dictation regressions.

---

## Fix 9: Check for conflicting apps.

Some apps intercept the microphone or fn key and prevent dictation from working.

Common culprits: Krisp, Loopback, Audio Hijack, SoundSource, and other virtual audio drivers. Bluetooth audio devices (AirPods, headsets) can also cause routing issues.

To test:
1. Quit all audio related apps.
2. Switch from Bluetooth to the built in microphone.
3. Try dictation.

If it works, re-enable apps one at a time to find the conflict.

---

## Fix 10: Remove and re-add dictation languages.

A corrupted or partially downloaded language model can cause dictation to fail silently.

1. Open **System Settings**, **Keyboard**, **Dictation**.
2. Remove all dictation languages.
3. Restart your Mac.
4. Go back to Dictation settings and re-add your languages.

This forces macOS to re-download the language models from scratch.

---

## Still not working?

If you have tried all 10 fixes and dictation still fails, the issue may be a limitation of Apple Dictation rather than a bug. Apple Dictation has a session timeout (roughly 30 seconds of silence), limited handling of technical vocabulary, no searchable history, and no voice templates.

SuperSpeech is a dedicated dictation app that works alongside Apple Dictation. It uses a hold to release model (hold fn to dictate, release to stop) with no session timeout. It includes three speed modes, voice templates, a persistent voice notepad, and searchable transcription history.

The free plan includes 100 transcriptions per day. No credit card required.

[Download SuperSpeech free](https://superspeech.ai/download)

For a full comparison of the two tools, see [SuperSpeech vs Apple Dictation](/compare/apple-dictation).

---

## Frequently asked questions.

**Why does Mac dictation stop after 30 seconds?**
Apple Dictation has a built in session timeout. It stops listening after roughly 30 seconds of silence. This is a design limitation, not a bug. Third party dictation apps like SuperSpeech use a hold to release model with no timeout.

**Does Mac dictation work offline?**
On Apple Silicon Macs, basic dictation runs on device for most languages. On Intel Macs, dictation may require an internet connection. Check System Settings, Keyboard, Dictation for details.

**Why is Mac dictation inaccurate?**
Common causes: background noise, weak microphone signal, wrong language selected, or speaking too quickly. Try a quieter environment, check your input device in System Settings, Sound, Input, and speak at a steady pace.

**What is the best alternative to Apple Dictation?**
It depends on your needs. SuperSpeech is a dedicated Mac dictation app with three speed modes, no session timeout, and a free plan with 100 transcriptions per day. See the [full comparison of dictation apps for Mac](/blog/best-dictation-software-mac).
