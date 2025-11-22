/**
 * Convert image URL to File object
 * This function fetches the image from URL and converts it to a File
 */
export const generateFromUrlToImage = async (
  url: string,
): Promise<File | null> => {
  try {
    console.log("Attempting to convert URL to File:", url);

    // Handle relative URLs by making them absolute
    let absoluteUrl = url;
    if (url.startsWith("/")) {
      // If it's a relative URL, construct absolute URL
      const baseUrl = window.location.origin;
      absoluteUrl = `${baseUrl}${url}`;
    }

    if (!absoluteUrl.startsWith("http")) {
      console.warn("Invalid URL format:", url);
      return null;
    }

    console.log("Absolute URL:", absoluteUrl);

    // Extract filename from URL or generate a default one
    const urlParts = absoluteUrl.split("/");
    let filename = urlParts[urlParts.length - 1] || "image.jpg";

    // Remove query parameters and hash from filename
    filename = filename.split("?")[0].split("#")[0];

    // Ensure filename has proper extension
    if (!filename.includes(".")) {
      filename += ".jpg";
    }

    console.log("Filename:", filename);

    // Fetch the image with proper headers
    const response = await fetch(absoluteUrl, {
      method: "GET",
      headers: {
        Accept: "image/*",
      },
    });

    console.log("Response status:", response.status);

    if (!response.ok) {
      throw new Error(
        `Failed to fetch image: ${response.status} ${response.statusText}`,
      );
    }

    // Get image as blob
    const blob = await response.blob();
    console.log("Blob type:", blob.type, "Blob size:", blob.size);

    if (blob.size === 0) {
      throw new Error("Empty blob received");
    }

    // Determine file type from blob or default to image/jpeg
    const mimeType = blob.type || "image/jpeg";

    // Create File object from blob
    const file = new File([blob], filename, {
      type: mimeType,
      lastModified: Date.now(),
    });

    console.log("Created file:", {
      name: file.name,
      size: file.size,
      type: file.type,
    });

    return file;
  } catch (error) {
    console.error("Error converting URL to File:", error);
    return null;
  }
};

/**
 * Check if a string is a valid URL
 */
export const isValidImageUrl = (url: string): boolean => {
  try {
    // Check if it's a valid URL
    new URL(url);
    // Check if it starts with http or is a relative path starting with /
    return url.startsWith("http") || url.startsWith("/");
  } catch {
    return false;
  }
};
