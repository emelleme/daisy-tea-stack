export async function onRequest(context) {
  try {
    const request = context.request;
    const formData = await request.formData();
    const file = formData.get('file');

    if (!file) {
      return new Response(JSON.stringify({ success: false, message: 'No file uploaded.' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // In a real scenario, you would forward this to your backend service.
    // For now, we'll just return a success message.
    //
    // const backendUrl = 'YOUR_BACKEND_URL';
    // const backendResponse = await fetch(backendUrl, {
    //   method: 'POST',
    //   body: formData,
    // });
    // const result = await backendResponse.json();

    const mockResult = {
      success: true,
      message: 'File uploaded and processed successfully.',
      data: {
        filename: file.name,
        size: file.size,
        type: file.type,
      },
    };

    return new Response(JSON.stringify(mockResult), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    return new Response(JSON.stringify({ success: false, message: 'An error occurred.', data: error.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
