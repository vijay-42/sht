import { vCard } from "@/lib/qr";

export async function GET() {
  return new Response(vCard(), {
    headers: {
      "Content-Type": "text/vcard; charset=utf-8",
      "Content-Disposition": 'attachment; filename="SHT-Healthcare.vcf"',
    },
  });
}
