import { getAbsolutePath } from "./paths";
import type { Arg, RedirectArg } from "../models/type";

export async function redirectOutput(args: Arg[]): Promise<RedirectArg | null> {
  const opIndex = args.findIndex(
    arg =>
      typeof arg === "object" &&
      "op" in arg &&
      (arg.op === ">" || arg.op === "1>" || arg.op === "2>"),
  );

  if (opIndex === -1) return null;

  const opToken = args[opIndex] as { op: ">" | "1>" | "2>" };
  const has1Prefixed = opToken.op === ">" && args[opIndex - 1] === "1";

  const inputEnd = has1Prefixed ? opIndex - 1 : opIndex; // remove the 1 from the input when operation is 1>
  const input = args.slice(0, inputEnd) as string[];
  const filename = args[opIndex + 1] as string;
  const filePath = await getAbsolutePath(filename as string);

  return {
    input,
    op: opToken.op === "2>" ? "2>" : has1Prefixed ? "1>" : ">",
    filePath,
  };
}
