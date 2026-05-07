import fs from "fs";
import { redirectOutput } from "../utils/output";
import type { RedirectArg } from "../models/type";

export default async function echo(args: string[]) {
  const redirectArg: RedirectArg | null = await redirectOutput(args);

  if (redirectArg) {
    await fs.promises.writeFile(
      redirectArg.filePath,
      redirectArg.input.join(" "),
    );
  } else {
    console.log(args.join(" "));
  }
}
