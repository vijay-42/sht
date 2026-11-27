import { qrSvg } from "@/lib/qr";

/** Vector QR code — best for professional printing. */
export async function GET() {
  return new Response(await qrSvg(), {
    headers: {
      "Content-Type": "image/svg+xml",
      "Content-Disposition": 'attachment; filename="SHT-Healthcare-QR.svg"',
    },
  });
}
