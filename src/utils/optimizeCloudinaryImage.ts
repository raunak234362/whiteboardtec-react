export function optimizeCloudinaryImage(url: string, width: number): string {
  if (!url) return url;

  try {
    const imageUrl = new URL(url);
    const uploadPath = "/image/upload/";
    const uploadIndex = imageUrl.pathname.indexOf(uploadPath);

    if (uploadIndex === -1) return url;

    const transformationsStart = uploadIndex + uploadPath.length;
    const firstPathSegment = imageUrl.pathname
      .slice(transformationsStart)
      .split("/")[0];

    if (/^(?:f_|q_|w_|c_|e_|g_|ar_|dpr_)/.test(firstPathSegment)) {
      return url;
    }

    imageUrl.pathname = `${imageUrl.pathname.slice(
      0,
      transformationsStart
    )}f_auto,q_auto,w_${width},c_limit/${imageUrl.pathname.slice(
      transformationsStart
    )}`;

    return imageUrl.toString();
  } catch {
    return url;
  }
}
