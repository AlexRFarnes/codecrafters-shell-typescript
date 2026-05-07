import fs from "fs";
import { execFile } from "node:child_process";
import { getFilePath } from "../utils/paths";
import { promisify } from "node:util";
import { errorMessage } from "../error/error";
import type { RedirectArg } from "../models/type";
import { redirectOutput } from "../utils/output";

export default async function run(command: string, args: string[]) {
  const execFileAsync = promisify(execFile);

  const filePath = await getFilePath(command);

  if (!filePath) {
    console.log(`${command}: command not found`);
    return;
  }

  try {
    const redirectArg: RedirectArg | null = await redirectOutput(args);

    const { stdout, stderr } = await execFileAsync(
      command,
      redirectArg ? redirectArg.input : args,
    );

    if (stderr) console.error(stderr);

    if (stdout) {
      if (redirectArg) {
        await fs.promises.writeFile(redirectArg.filePath, stdout.trim());
      } else {
        console.log(stdout.trim());
      }
    }
  } catch (error) {
    console.error(`${command}: ${errorMessage(error)}`);
  }
}
