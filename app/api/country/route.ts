/* The visitor's country, for example "ET", so the page can offer Amharic or Chinese. Nothing is stored. */
export function GET(request: Request) {
  return Response.json({ country: request.headers.get('x-vercel-ip-country') ?? '' }, { headers: { 'Cache-Control': 'private, no-store' } });
}
