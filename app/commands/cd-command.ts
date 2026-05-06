import { directoryExists, getAbsolutePath, isFile } from "../utils/paths";

export default async function changeDirectory(args: string[]) {
  const path = getAbsolutePath(args[0]);

  if (!path) {
    console.error("cd: no argument provided");
    return;
  }

  if (await isFile(path)) {
    console.error(`cd: ${path}: Not a directory`);
    return;
  }

  if (!(await directoryExists(path))) {
    console.error(`cd: ${path}: No such file or directory`);
    return;
  }
  process.chdir(path);
}
