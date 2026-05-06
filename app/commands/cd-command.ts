import os from "node:os";
import path from "node:path";
import { directoryExists, getAbsolutePath, isFile } from "../utils/paths";
import { errorMessage } from "../error/error";

export default async function changeDirectory(args: string[]) {
  const first = args[0]?.trim() ?? "";

  if (args.length === 0 || first === "~" || first === "") {
    try {
      process.chdir(os.homedir());
    } catch (error) {
      console.error(`cd: ${errorMessage(error)}`);
    }
    return;
  }

  let logicalPath: string;

  if (first.startsWith("~/")) {
    logicalPath = path.join(os.homedir(), first.slice(2));
  } else if (first.startsWith("~")) {
    console.error(`cd: ${first}: unsupported tilde expansion`);
    return;
  } else {
    logicalPath = first;
  }

  const resolvedPath = getAbsolutePath(logicalPath);

  if (await isFile(resolvedPath)) {
    console.error(`cd: ${resolvedPath}: Not a directory`);
    return;
  }

  if (!(await directoryExists(resolvedPath))) {
    console.error(`cd: ${resolvedPath}: No such file or directory`);
    return;
  }
  try {
    process.chdir(resolvedPath);
  } catch (error) {
    console.error(`cd: ${resolvedPath}: ${errorMessage(error)}`);
    return;
  }
}
