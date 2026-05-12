import { access, constants, stat, mkdir } from "node:fs/promises";
import path, { dirname, resolve } from "node:path";

function getPaths() {
  return Bun.env.PATH?.split(path.delimiter) || [];
}

export function getAbsolutePath(filePath: string): string {
  return resolve(filePath);
}

function isDirectlyInDirectory(filePath: string, dir: string): boolean {
  return dirname(resolve(filePath)) === resolve(dir);
}

export async function getFilePath(fileName: string): Promise<string | null> {
  const paths = getPaths();

  for (const _path of paths) {
    const filePath = path.join(_path, fileName);
    if (
      isDirectlyInDirectory(filePath, _path) &&
      (await isExecutable(filePath))
    ) {
      return filePath;
    }
  }
  return null;
}

async function isExecutable(filePath: string): Promise<boolean> {
  try {
    await access(filePath, constants.X_OK);
    return true;
  } catch {
    return false;
  }
}

export async function directoryExists(filePath: string): Promise<boolean> {
  try {
    const stats = await stat(filePath);
    return stats.isDirectory();
  } catch {
    return false;
  }
}

export async function isFile(filePath: string): Promise<boolean> {
  try {
    const stats = await stat(filePath);
    return stats.isFile();
  } catch {
    return false;
  }
}

export async function createDirectory(filePath: string): Promise<void> {
  const dirPath = dirname(filePath);
  if (!(await directoryExists(dirPath))) {
    await mkdir(dirPath, { recursive: true });
  }
}
