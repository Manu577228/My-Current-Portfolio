HOME NOVA LIP-SYNC UPDATE

1. Back up src/pages/home/HomeNova.jsx.
2. Replace it with HomeNova.jsx from this ZIP.
3. Homenova.css is included unchanged for convenience; keep your existing CSS if already working.
4. Keep NovaIntro.js (NAME, AUDIO_SRC, lines) and ../about/NovaFaceImage.jsx unchanged.
5. Ensure AUDIO_SRC points to the recorded MP3, accessible in the browser.

The MP3 audio drives NovaPortrait ampRef via Web Audio time-domain RMS with a noise gate. Silence, pause and end close the mouth. Browser speech synthesis is still an approximation because browser TTS does not expose audio samples. Silent caption fallback no longer pretends to speak.

No changes to HomePanels.css are needed.
