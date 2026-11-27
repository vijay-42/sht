import { qrPng } from "@/lib/qr";

/** High-resolution QR code for printing on visiting cards, brochures and banners. */
export async function GET() {
  const png = await qrPng(1200);
  return new Response(new Uint8Array(png), {
    headers: {
      "Content-Type": "image/png",
      "Content-Disposition": 'attachment; filename="SHT-Healthcare-QR.png"',
    },
  });
}
