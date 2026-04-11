// fragments microservice API to use, defaults to localhost:8080 if not set in env
const apiUrl = process.env.API_URL || 'http://localhost:8080';

/**
 * Get all fragments for the authenticated user
 */
export async function getUserFragments(user) {
  console.log('Requesting user fragments data...');

  try {
    const fragmentsUrl = new URL('/v1/fragments', apiUrl);

    const res = await fetch(fragmentsUrl, {
      headers: user.authorizationHeaders(),
    });

    if (!res.ok) {
      throw new Error(`${res.status} ${res.statusText}`);
    }

    const data = await res.json();
    console.log('Successfully got user fragments data', { data });
    return data;
  } catch (err) {
    console.error('Unable to call GET /v1/fragments', { err });
    throw err;
  }
}

/**
 * Create a new text fragment for the authenticated user
 */
export async function createFragment(user, text, type = 'text/plain') {
  console.log('Creating new fragment...');

  try {
    const fragmentsUrl = new URL('/v1/fragments', apiUrl);

    const res = await fetch(fragmentsUrl, {
      method: 'POST',
      headers: user.authorizationHeaders(type),
      body: text,
    });

    if (!res.ok) {
      throw new Error(`${res.status} ${res.statusText}`);
    }

    const data = await res.json();
    console.log('Successfully created fragment', { data });
    return data;
  } catch (err) {
    console.error('Unable to call POST /v1/fragments', { err });
    throw err;
  }
}