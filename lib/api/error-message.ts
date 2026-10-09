type ErrorPayload = {
  error?: unknown;
  message?: unknown;
  details?: unknown;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function getValidationDetails(details: unknown): string | null {
  if (!Array.isArray(details)) {
    return null;
  }

  const messages = details.flatMap((detail) => {
    if (!isRecord(detail) || typeof detail.message !== "string") {
      return [];
    }

    const path = Array.isArray(detail.path)
      ? detail.path.filter(
          (part): part is string | number =>
            typeof part === "string" || typeof part === "number",
        )
      : [];
    const field = path.join(".");

    return [field ? `${field}: ${detail.message}` : detail.message];
  });

  return messages.length > 0 ? messages.join("; ") : null;
}

export function getApiErrorMessage(
  payload: unknown,
  fallback: string,
): string {
  if (!isRecord(payload)) {
    return fallback;
  }

  const body = payload as ErrorPayload;
  const message =
    typeof body.error === "string" && body.error.trim()
      ? body.error.trim()
      : typeof body.message === "string" && body.message.trim()
        ? body.message.trim()
        : null;
  const validationDetails = getValidationDetails(body.details);

  if (message && validationDetails && /validation/i.test(message)) {
    return `${message}: ${validationDetails}`;
  }

  return message ?? fallback;
}

export async function readApiError(
  response: Response,
  fallback: string,
): Promise<string> {
  try {
    return getApiErrorMessage(await response.json(), fallback);
  } catch {
    return fallback;
  }
}

export async function readApiResponse<T>(
  response: Response,
  fallback: string,
): Promise<T> {
  try {
    return (await response.json()) as T;
  } catch {
    throw new Error(fallback);
  }
}
