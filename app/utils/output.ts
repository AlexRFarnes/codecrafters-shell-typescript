import { getAbsolutePath } from "./paths";
import type { Arg, RedirectArg } from "../models/type";

export async function redirectOutput(args: Arg[]): Promise<RedirectArg | null> {
  console.log(args);
  const operation = args.find(
    (arg: Arg) =>
      typeof arg === "object" &&
      "op" in arg &&
      (arg.op === ">" || arg.op === "1>"),
  ) as { op: ">" | "1>" } | undefined;

  if (operation) {
    const input = args.slice(0, args.indexOf(operation)) as string[];
    const filename = args[args.indexOf(operation) + 1];
    const filePath = await getAbsolutePath(filename as string);
    return { input, op: operation.op, filePath };
  }
  return null;
}
