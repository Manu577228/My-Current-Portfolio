// src/pages/home/panelsData.js
// The two pop-ups on the home page ("Support me" and "Hire me") read
// everything from here. Change a value and both pop-ups follow.
//
// Put the two files in your project's public folder:
//   public/images/upi-qr.png
//   public/resume/Manu-Bharadwaj-Resume.pdf

// Support me
export const UPI_ID = "manubharadwaj.manu-2@oksbi";
export const UPI_NAME = "Manu Bharadwaj";
export const QR_SRC = "/images/upi-qr.png";

// PayPal.Me, shown next to the QR for supporters outside India
export const PAYPAL_HANDLE = "paypal.me/Manu577228";
export const PAYPAL_URL = "https://paypal.me/Manu577228";

// Hire me: the resume preview, the Download button and the phone card
// all use this one path.
export const RESUME_SRC = "/resume/Manu-Bharadwaj-Resume.pdf";
export const RESUME_FILENAME = "Manu-Bharadwaj-Resume.pdf";

// The page you paste everywhere you ask for support (see SupportPage.jsx).
export const SUPPORT_PATH = "/support";
