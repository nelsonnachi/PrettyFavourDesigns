import { ApiClientError } from "./api-client-error";
import { getApiErrorMessage } from "./error-message";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export async function apiClient<T>(
  url: string,
  options?: RequestInit,
): Promise<T> {
  const isFormData =
    options?.body instanceof FormData;

  let contentTypeHeader: Record<string, string>;

  if (!isFormData) {
    contentTypeHeader = {
      "Content-Type": "application/json",
    };
  } else {
    // Do not manually set Content-Type for FormData.
    // The browser adds the multipart boundary automatically.
    contentTypeHeader = {};
  }

  const headers = {
    ...contentTypeHeader,
    ...options?.headers,
  };

  const response = await fetch(url, {
    ...options,

    // IMPORTANT:
    // Send the Clerk authentication cookies with
    // requests made from the browser.
    credentials: "include",
    
    headers,
  });

  let data: unknown;
  try {
    data = await response.json();
  } catch {
    throw new ApiClientError(
      response.ok
        ? "The server returned an invalid response."
        : "The server returned an unreadable error response.",
      response.status,
    );
  }

  if (!response.ok) {
    throw new ApiClientError(
      getApiErrorMessage(data, "Something went wrong."),
      response.status,
      isRecord(data) ? data.details : undefined,
    );
  }

  return data as T;
}