// Netlify Function: Global Pricing Sync (reads & updates public/pricing-config.json in GitHub)
const REPO_OWNER = process.env.GITHUB_REPO_OWNER || 'viswaas08';
const REPO_NAME = process.env.GITHUB_REPO_NAME || 'MY-BUSINESS';
const FILE_PATH = 'public/pricing-config.json';
const BRANCH = process.env.GITHUB_BRANCH || 'main';

const jsonHeaders = {
  'Content-Type': 'application/json; charset=utf-8',
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Cache-Control': 'no-store',
};

export async function handler(event) {
  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 204, headers: jsonHeaders, body: '' };
  }

  const token = process.env.GITHUB_TOKEN;
  const apiUrl = `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/contents/${FILE_PATH}?ref=${BRANCH}`;

  if (event.httpMethod === 'GET') {
    try {
      const headers = {
        Accept: 'application/vnd.github+json',
        'User-Agent': 'Wobbles-WebStudio-Netlify-Function',
      };
      if (token) headers.Authorization = `Bearer ${token}`;

      const res = await fetch(apiUrl, { headers });
      if (!res.ok) {
        return {
          statusCode: res.status,
          headers: jsonHeaders,
          body: JSON.stringify({ error: 'Unable to fetch global pricing config from GitHub.' }),
        };
      }

      const data = await res.json();
      const decoded = Buffer.from(data.content, 'base64').toString('utf8');
      return {
        statusCode: 200,
        headers: jsonHeaders,
        body: decoded,
      };
    } catch (err) {
      return {
        statusCode: 500,
        headers: jsonHeaders,
        body: JSON.stringify({ error: err.message || 'Server error fetching pricing' }),
      };
    }
  }

  if (event.httpMethod === 'POST') {
    if (!token) {
      return {
        statusCode: 503,
        headers: jsonHeaders,
        body: JSON.stringify({
          savedLocallyOnly: true,
          error: 'GITHUB_TOKEN is not configured in Netlify Environment Variables. Prices were saved in this browser only.',
        }),
      };
    }

    try {
      const payload = JSON.parse(event.body || '{}');
      if (!Array.isArray(payload.tiers) || !Array.isArray(payload.maintenancePlans)) {
        return {
          statusCode: 400,
          headers: jsonHeaders,
          body: JSON.stringify({ error: 'Invalid payload: tiers and maintenancePlans arrays are required.' }),
        };
      }

      // 1. Get current file SHA from GitHub
      const getRes = await fetch(apiUrl, {
        headers: {
          Accept: 'application/vnd.github+json',
          Authorization: `Bearer ${token}`,
          'User-Agent': 'Wobbles-WebStudio-Netlify-Function',
        },
      });

      let sha;
      if (getRes.ok) {
        const existing = await getRes.json();
        sha = existing.sha;
      }

      // 2. Commit updated pricing-config.json to GitHub
      const nextContent = JSON.stringify(
        {
          updatedAt: new Date().toISOString(),
          tiers: payload.tiers,
          maintenancePlans: payload.maintenancePlans,
        },
        null,
        2
      );

      const putUrl = `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/contents/${FILE_PATH}`;
      const putRes = await fetch(putUrl, {
        method: 'PUT',
        headers: {
          Accept: 'application/vnd.github+json',
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
          'User-Agent': 'Wobbles-WebStudio-Netlify-Function',
        },
        body: JSON.stringify({
          message: 'chore(pricing): update global pricing from Admin Panel',
          content: Buffer.from(nextContent, 'utf8').toString('base64'),
          branch: BRANCH,
          ...(sha ? { sha } : {}),
        }),
      });

      if (!putRes.ok) {
        const errText = await putRes.text();
        return {
          statusCode: putRes.status,
          headers: jsonHeaders,
          body: JSON.stringify({ error: `GitHub API error: ${errText}` }),
        };
      }

      return {
        statusCode: 200,
        headers: jsonHeaders,
        body: JSON.stringify({
          published: true,
          updatedAt: new Date().toISOString(),
        }),
      };
    } catch (err) {
      return {
        statusCode: 500,
        headers: jsonHeaders,
        body: JSON.stringify({ error: err.message || 'Server error publishing pricing' }),
      };
    }
  }

  return {
    statusCode: 405,
    headers: jsonHeaders,
    body: JSON.stringify({ error: 'Method not allowed' }),
  };
}
