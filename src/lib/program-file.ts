export const MAX_PROGRAM_FILE_BYTES = 10 * 1024 * 1024;
export const MAX_PROGRAM_BATCH_BYTES = 30 * 1024 * 1024;
export const MAX_PROGRAM_FILES = 10;

const acceptedTypes: Record<string, { extension: string; extensions: string[] }> = {
  "application/pdf": { extension: "pdf", extensions: [".pdf"] },
  "image/jpeg": { extension: "jpg", extensions: [".jpg", ".jpeg"] },
  "image/png": { extension: "png", extensions: [".png"] },
  "image/webp": { extension: "webp", extensions: [".webp"] },
};

export type ProgramFileType = keyof typeof acceptedTypes;

export function getProgramFileExtension(mimeType: string): string | null {
  return acceptedTypes[mimeType]?.extension ?? null;
}

export function isSupportedProgramFile(name: string, mimeType: string, bytes: Uint8Array): mimeType is ProgramFileType {
  const type = acceptedTypes[mimeType];
  if (!type || !type.extensions.includes(name.slice(name.lastIndexOf(".")).toLowerCase())) return false;

  if (mimeType === "application/pdf") return new TextDecoder().decode(bytes.subarray(0, 5)) === "%PDF-";
  if (mimeType === "image/jpeg") return bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  if (mimeType === "image/png") return [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a].every((value, index) => bytes[index] === value);
  return bytes.length >= 12 && new TextDecoder().decode(bytes.subarray(0, 4)) === "RIFF" && new TextDecoder().decode(bytes.subarray(8, 12)) === "WEBP";
}
