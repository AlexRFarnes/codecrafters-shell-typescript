import { readdir, access, constants } from "node:fs/promises";
import path, { dirname, resolve } from "node:path";

export function getPaths() {
  return Bun.env.PATH?.split(path.delimiter) || [];
}

async function isFileInDir(fileName: string, dir: string): Promise<boolean> {
  const entries = await readdir(dir);
  return entries.includes(fileName);
}

function isDirectlyInDirectory(filePath: string, dir: string): boolean {
  return dirname(resolve(filePath)) === resolve(dir);
}

export async function getFilePath(fileName: string): Promise<string | null> {
  const paths = getPaths();

  for (const p of paths) {
    const filePath = path.join(p, fileName);
    if (isDirectlyInDirectory(filePath, p) && (await isExecutable(filePath))) {
      return filePath;
    }
  }
  return null;
}

async function isExecutable(path: string): Promise<boolean> {
  try {
    await access(path, constants.X_OK);
    return true;
  } catch {
    return false;
  }
}
