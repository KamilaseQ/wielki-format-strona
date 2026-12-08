import { loadCarriers } from "@/features/carriers/server";

export const revalidate = 3600;

export async function GET() {
  const carriers = await loadCarriers();

  return Response.json(
    {
      carriers,
      generatedAt: new Date().toISOString(),
    },
    {
      headers: {
        "Cache-Control": "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
        "X-Robots-Tag": "noindex",
      },
    }
  );
}
