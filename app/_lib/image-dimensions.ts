import { readFile } from "fs/promises";

type ImageDimensions = {
  width: number;
  height: number;
};

function readJpegDimensions(buffer: Buffer): ImageDimensions | null {
  let offset = 2;

  while (offset < buffer.length) {
    if (buffer[offset] !== 0xff) {
      return null;
    }

    const marker = buffer[offset + 1];
    const length = buffer.readUInt16BE(offset + 2);

    if (
      marker === 0xc0 ||
      marker === 0xc1 ||
      marker === 0xc2 ||
      marker === 0xc3
    ) {
      return {
        height: buffer.readUInt16BE(offset + 5),
        width: buffer.readUInt16BE(offset + 7),
      };
    }

    offset += 2 + length;
  }

  return null;
}

function readPngDimensions(buffer: Buffer): ImageDimensions | null {
  if (buffer.toString("ascii", 1, 4) !== "PNG") {
    return null;
  }

  return {
    width: buffer.readUInt32BE(16),
    height: buffer.readUInt32BE(20),
  };
}

export async function getImageDimensions(
  filePath: string,
): Promise<ImageDimensions> {
  const buffer = await readFile(filePath);
  const dimensions = readPngDimensions(buffer) ?? readJpegDimensions(buffer);

  if (!dimensions) {
    return {
      width: 1600,
      height: 1200,
    };
  }

  return dimensions;
}
