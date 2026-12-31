/**
 * A small JPEG of a photo, made in the visitor's own browser. Uploads finish quickly
 * on a phone, and details hidden in the file, such as where it was taken, are left out.
 * Null when the browser can't read the file.
 */
export async function shrinkPhoto(file: File, side = 480): Promise<File | null> {
  try {
    const picture = await createImageBitmap(file);
    const square = Math.min(picture.width, picture.height);
    const size = Math.min(square, side);
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = size;

    const context = canvas.getContext("2d");
    if (!context) return null;
    // See-through parts of a PNG would turn black.
    context.fillStyle = "#ffffff";
    context.fillRect(0, 0, size, size);
    context.drawImage(
      picture,
      (picture.width - square) / 2,
      (picture.height - square) / 2,
      square,
      square,
      0,
      0,
      size,
      size,
    );
    picture.close();

    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.85));
    return blob && new File([blob], "photo.jpg", { type: "image/jpeg" });
  } catch {
    return null;
  }
}
