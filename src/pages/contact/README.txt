Copy these three files into src/pages/contact/ (replace Nova.jsx and Novacontact.jsx).
The existing NovaPortrait component MUST implement ampRef-driven visible mouth deformation.
This patch drives ampRef from the actual MP3 waveform, but cannot create mouth movement in an unmodified static image.
MP3s must exist under public/audio/ as referenced in Nova.jsx, and public/audio/contact/ for Novacontact.jsx.
AudioContext may require a user gesture; the existing unlock function attempts that.
Test playback, mute, close, missing audio and browser autoplay restrictions.
