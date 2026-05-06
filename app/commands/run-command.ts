import { execFile } from "node:child_process";
import { getFilePath } from "../utils/paths";
import { promisify } from "node:util";
import { errorMessage } from "../error/error";

export default async function run(command: string, args: string[]) {
  const execFileAsync = promisify(execFile);

  const filePath = await getFilePath(command);

  if (!filePath) {
    console.log(`${command}: command not found`);
    return;
  }

  try {
    const { stdout, stderr } = await execFileAsync(command, args);

    if (stderr) console.error(stderr);

    if (stdout) console.log(stdout.trim());
  } catch (error) {
    console.error(`${command}: ${errorMessage(error)}`);
  }
}
