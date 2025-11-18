export async function onRequest(context) {
  const { env } = context;

  // TODO: Replace with actual backend URL from environment
  const backendUrl = 'http://localhost:3001/api/stats/dashboard'; // Assuming backend runs on 3001

  try {
    const response = await fetch(backendUrl);
    const data = await response.json();
    return new Response(JSON.stringify(data), {
      status: response.status,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    return new Response(JSON.stringify({
      success: false,
      message: 'Failed to fetch dashboard stats',
      error: error.message
    }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
