function firstForwardedValue(value: string | null) {
  return value?.split(",")[0]?.trim() || "";
}

export function isSecureRequest(request: Request) {
  const forwardedProto = firstForwardedValue(
    request.headers.get("x-forwarded-proto")
  );

  if (forwardedProto) {
    return forwardedProto === "https";
  }

  return new URL(request.url).protocol === "https:";
}

export function buildExternalUrl(request: Request, pathname: string) {
  const forwardedHost = firstForwardedValue(
    request.headers.get("x-forwarded-host")
  );
  const forwardedProto = firstForwardedValue(
    request.headers.get("x-forwarded-proto")
  );

  if (forwardedHost) {
    const protocol = forwardedProto || new URL(request.url).protocol.replace(":", "");
    return new URL(pathname, `${protocol}://${forwardedHost}`);
  }

  return new URL(pathname, request.url);
}
