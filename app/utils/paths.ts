import { access, constants } from "node:fs/promises";
import path, { dirname, resolve } from "node:path";

function getPaths() {
  return Bun.env.PATH?.split(path.delimiter) || [];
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

async function isExecutable(path: string): Promise<boolean> {
  try {
    await access(path, constants.X_OK);
    return true;
  } catch {
    return false;
  }
}
