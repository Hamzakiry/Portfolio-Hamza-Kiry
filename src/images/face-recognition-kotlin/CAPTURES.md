# Actual application captures

Captured on 18 December 2026 using Android UiAutomation.takeScreenshot during StartupTest, against the improved application on a Pixel 9 Pro / Android 16 emulator. Unmodified PNG screenshots, no generated UI, faces or recognition results.

- app-home.png: actual home screen; native FaceSDK unavailable on this emulator, face actions disabled.
- app-settings.png: actual settings screen and default configuration values.

The startup fix keeps all FaceSDK accesses inside the LinkageError guard. Camera recognition and native SDK activation remain unverified on compatible physical hardware. Captures do not constitute biometric accuracy evidence.
