// Identical Render URLs and HTTP methods to the original frontend.
export async function readResponse(response) {
  const data = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(
      data?.msg ||
        data?.message ||
        data?.mess ||
        "The request failed. Please try again.",
    );
  }
  if (data == null)
    throw new Error("The server returned an unexpected response.");
  return data;
}

export function friendlyError(error) {
  return error instanceof TypeError
    ? "The server is unavailable. Please try again in a moment."
    : error.message;
}

export function postJSON(form) {
  return {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(form),
  };
}
