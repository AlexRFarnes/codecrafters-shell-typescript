import { execFile } from "node:child_process";
import { getFilePath } from "../utils/paths";
import { promisify } from "node:util";

export default async function run(command: string, args: string[]) {
  const execFileAsync = promisify(execFile);

  const filePath = await getFilePath(command);

  if (!filePath) {
    console.log(`${command}: command not found`);
    return;
  }

  try {
    const { stdout, stderr } = await execFileAsync(filePath, args);

    if (stderr) console.error(stderr);

    if (stdout) console.log(stdout.trim());
  } catch (error: unknown) {
    if (error instanceof Error) {
      console.error(`${command}: ${error.message}`);
    } else {
      console.error(`${command}: unknown error`);
    }
  }
}
