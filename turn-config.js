const fallbackIceServers = [{ urls: 'stun:stun.l.google.com:19302' }];

export async function handleIceConfigRequest(request, response) {
  response.setHeader('content-type', 'application/json; charset=utf-8');
  response.setHeader('cache-control', 'no-store');

  if (request.method !== 'GET') {
    response.writeHead(405, { allow: 'GET' }).end(JSON.stringify({ error: 'Method not allowed' }));
    return;
  }

  const credentialsUrl = process.env.METERED_TURN_API_URL?.trim();
  if (!credentialsUrl) {
    response.writeHead(200).end(JSON.stringify({ iceServers: fallbackIceServers, turnConfigured: false }));
    return;
  }

  try {
    const url = new URL(credentialsUrl);
    if (url.protocol !== 'https:' || !url.hostname.endsWith('.metered.live')) {
      throw new Error('Metered credentials URL must use HTTPS on a metered.live host.');
    }
    const upstream = await fetch(url, { headers: { accept: 'application/json' } });
    if (!upstream.ok) throw new Error(`Metered returned HTTP ${upstream.status}.`);
    const iceServers = await upstream.json();
    if (!Array.isArray(iceServers) || !iceServers.some(server => server?.urls)) {
      throw new Error('Metered returned an invalid ICE server list.');
    }
    response.writeHead(200).end(JSON.stringify({ iceServers, turnConfigured: true }));
  } catch (error) {
    console.error('Could not load TURN credentials from Metered:', error?.name || 'request error');
    response.writeHead(200).end(JSON.stringify({ iceServers: fallbackIceServers, turnConfigured: false }));
  }
}
