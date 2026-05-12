import { getAbsolutePath } from "./paths";
import type { Arg, RedirectArg } from "../models/type";

export async function redirectOutput(args: Arg[]): Promise<RedirectArg | null> {
  console.log("args", args);
  const opIndex = args.findIndex(
    arg => typeof arg === "object" && "op" in arg && arg.op === ">",
  );

  if (opIndex === -1) return null;

  const opToken = args[opIndex] as { op: ">" };
  const hasOpPrefix =
    opToken.op === ">" &&
    (args[opIndex - 1] === "1" || args[opIndex - 1] === "2");
  const opPrefix = hasOpPrefix ? `${args[opIndex - 1]}>` : ">";

  const inputEnd = hasOpPrefix ? opIndex - 1 : opIndex; // remove the 1 or 2 from the input when operation is 1> or 2>
  const input = args.slice(0, inputEnd) as string[];
  const filename = args[opIndex + 1] as string;
  const filePath = await getAbsolutePath(filename as string);

  return {
    input,
    op: opPrefix as ">" | "1>" | "2>",
    filePath,
  };
}
