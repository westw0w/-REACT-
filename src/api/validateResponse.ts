export async function validateResponse(response: Response): Promise<Response> {
  if (!response.ok) {
    const errorText = await response.text();
    const errorMessage = errorText || `HTTP error! status: ${response.status}`;
    throw new Error(errorMessage);
  }

  return response;
}
