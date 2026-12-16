const FALLBACK_GOOGLE_SHEET_URL =
  'https://script.google.com/macros/s/AKfycbxOnXRpLUnWJqbe1CL1Fkf7R-mFtnZgW7e8kv6bwBfMnRRzNSvUlK2Yfy_vrJsy4-jS/exec';

export async function submitToSheet(payload: Record<string, unknown>): Promise<void> {
  const endpoint =
    import.meta.env.VITE_GOOGLE_SHEET_URL?.trim() || FALLBACK_GOOGLE_SHEET_URL;

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'text/plain;charset=utf-8',
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`Sheet webhook responded with status ${response.status}`);
  }
}
