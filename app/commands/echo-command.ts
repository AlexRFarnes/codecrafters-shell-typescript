import fs from "fs";
import { redirectOutput } from "../utils/output";
import type { RedirectArg } from "../models/type";
import { createDirectory } from "../utils/paths";

export default async function echo(args: string[]) {
  const redirectArg: RedirectArg | null = await redirectOutput(args);

  if (redirectArg?.op === ">" || redirectArg?.op === "1>") {
    await createDirectory(redirectArg?.filePath);
    await fs.promises.writeFile(
      redirectArg?.filePath,
      redirectArg?.input.join(" ") + "\n",
    );
  } else if (redirectArg?.op === ">>" || redirectArg?.op === "1>>") {
    await createDirectory(redirectArg?.filePath);
    await fs.promises.appendFile(
      redirectArg?.filePath,
      redirectArg?.input.join(" ") + "\n",
    );
  } else if (redirectArg?.op === "2>" || redirectArg?.op === "2>>") {
    await createDirectory(redirectArg?.filePath);
    await fs.promises.writeFile(redirectArg?.filePath, "");
    console.log(redirectArg?.input.join(" "));
  } else if (redirectArg) {
    console.log(redirectArg?.input.join(" "));
  } else {
    console.log(args.join(" "));
  }
}
