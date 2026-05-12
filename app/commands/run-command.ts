import fs from "fs";
import { execFile } from "node:child_process";
import { createDirectory, getFilePath } from "../utils/paths";
import { promisify } from "node:util";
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
      redirectArg?.input || args,
    );

    if (stdout) {
      if (redirectArg?.op === "1>" || redirectArg?.op === ">") {
        await createDirectory(redirectArg?.filePath);
        await fs.promises.writeFile(redirectArg?.filePath, stdout.trimEnd());
      } else {
        console.log(stdout.trimEnd());
      }
    }

    if (stderr) {
      if (redirectArg?.op === "2>") {
        await createDirectory(redirectArg?.filePath);
        await fs.promises.writeFile(redirectArg?.filePath, stderr.trimEnd());
      } else {
        console.error(stderr.trimEnd());
      }
    }
  } catch (error: unknown) {
    if (error instanceof Error) {
      const execErr = error as ExecFileError;

      if (typeof execErr.stderr === "string" && execErr.stderr.length > 0) {
        if (redirectArg?.op === "1>" || redirectArg?.op === ">") {
          await createDirectory(redirectArg?.filePath);
          await fs.promises.writeFile(
            redirectArg?.filePath,
            execErr.stdout?.trimEnd() || "",
          );
        } else if (redirectArg?.op === "2>") {
          await createDirectory(redirectArg?.filePath);
          await fs.promises.writeFile(
            redirectArg?.filePath,
            `${command}: ${execErr.stderr?.trimEnd()}`,
          );
        }
      }

      // fallback if no stderr
      if (redirectArg?.op === "2>" && !execErr.stderr?.trimEnd()) {
        await fs.promises.writeFile(
          redirectArg?.filePath,
          `${command}: ${execErr.stderr?.trimEnd()}`,
        );
      } else {
        console.error(execErr.stderr?.trimEnd());
      }

      // output the stdout in case there was at least one successfull execution
      if (execErr.stdout) {
        console.log(execErr.stdout.trimEnd());
      }

      return;
    }

    console.error(String(error));

    return;
  }
}
