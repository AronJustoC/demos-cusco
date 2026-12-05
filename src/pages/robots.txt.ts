export const GET = () =>
  new Response(process.env.INDEX === '1' ? 'User-agent: *\nAllow: /\n' : 'User-agent: *\nDisallow: /\n');
