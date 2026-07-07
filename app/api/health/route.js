export function GET() {
  return Response.json({
    ok: true,
    service: "vercel-next-sample",
    timestamp: new Date().toISOString(),
  });
}
