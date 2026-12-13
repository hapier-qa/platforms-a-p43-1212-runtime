const marker = 'platforms-a-p43-runtime-follow';

export function GET() {
    console.info(marker);
    return new Response(marker, { headers: { 'cache-control': 'no-store' } });
}
