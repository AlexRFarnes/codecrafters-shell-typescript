import fs from "fs";
import { execFile } from "node:child_process";
import { getFilePath } from "../utils/paths";
import { promisify } from "node:util";
import { errorMessage } from "../error/error";
import type { RedirectArg, ExecFileError } from "../models/type";
import { redirectOutput } from "../utils/output";

export default async function run(command: string, args: string[]) {
  const execFileAsync = promisify(execFile);

  const filePath = await getFilePath(command);

  if (!filePath) {
    console.log(`${command}: command not found`);
    return;
  }

  const redirectArg: RedirectArg | null = await redirectOutput(args);

  try {
    const { stdout, stderr } = await execFileAsync(
      command,
      redirectArg ? redirectArg.input : args,
    );

    if (stdout) {
      if (redirectArg) {
        await fs.promises.writeFile(redirectArg.filePath, stdout.trim());
      } else {
        console.log(stdout.trim());
      }
    }

    if (stderr) console.error(stderr);
  } catch (error: unknown) {
    if (error instanceof Error) {
      const execErr = error as ExecFileError;

      if (typeof execErr.stderr === "string" && execErr.stderr.length > 0) {
        console.error(execErr.stderr.trimEnd());
        if (redirectArg) {
          await fs.promises.writeFile(
            redirectArg.filePath,
            execErr.stdout?.trimEnd() || "",
          );
        }
        return;
      }

      // fallback if no stderr
      console.error(execErr.message);
      return;
    }

    console.error(String(error));
  }
}
