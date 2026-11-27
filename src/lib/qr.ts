import QRCode from "qrcode";
import { site } from "./site";

/** The page the printed QR code opens. */
export const qrTargetUrl = `${site.url}/qr`;

const options = { errorCorrectionLevel: "H" as const, margin: 1, color: { dark: "#0b1b33", light: "#ffffff" } };

export function qrSvg() {
  return QRCode.toString(qrTargetUrl, { ...options, type: "svg" });
}

export function qrPng(width = 1200) {
  return QRCode.toBuffer(qrTargetUrl, { ...options, type: "png", width });
}

/** vCard 3.0 so phones can "Save contact" in one tap. */
export function vCard() {
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:;${site.name};;;`,
    `FN:${site.name}`,
    `ORG:${site.name}`,
    "TITLE:Medical travel coordination",
    `TEL;TYPE=CELL,VOICE:${site.phoneHref.replace("tel:", "")}`,
    `EMAIL;TYPE=WORK:${site.email}`,
    `EMAIL;TYPE=WORK:${site.emailAlt}`,
    `URL:${site.url}`,
    `ADR;TYPE=WORK:;;;Bengaluru;Karnataka;;India`,
    `NOTE:${site.tagline} WhatsApp: +${site.whatsappNumber}`,
    "END:VCARD",
  ];
  return lines.join("\r\n") + "\r\n";
}
