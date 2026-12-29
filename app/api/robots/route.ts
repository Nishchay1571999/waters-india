// app/api/robots/route.ts
export async function GET(): Promise<Response> {
    const robotsTxt = `
      User-agent: *
      Disallow: /private
      Allow: /
  
      Sitemap: https://waters-india.vercel.app/sitemap.xml
    `;
  
    return new Response(robotsTxt, {
      status: 200,
      headers: {
        'Content-Type': 'text/plain',
      },
    });
  }
  