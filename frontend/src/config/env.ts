function readApiBaseUrl(): string {
  const value = process.env.NEXT_PUBLIC_API_BASE_URL?.trim();
  if (!value) {
    throw new Error("Missing environment variable: NEXT_PUBLIC_API_BASE_URL");
  }

  const url = URL.canParse(value) ? new URL(value) : null;
  if (
    !url ||
    !["http:", "https:"].includes(url.protocol) ||
    url.username ||
    url.password ||
    url.search ||
    url.hash
  ) {
    throw new Error(
      "NEXT_PUBLIC_API_BASE_URL must be an HTTP or HTTPS URL without credentials, query parameters or fragments.",
    );
  }

  return url.href.replace(/\/+$/, "");
}

const config = Object.freeze({
  NEXT_PUBLIC_API_BASE_URL: readApiBaseUrl(),
});

export default config;
