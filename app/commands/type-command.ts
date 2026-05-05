import { getFilePath } from "../utils/paths";

const builtinCommands = ["echo", "type", "exit", "pwd"];

export default async function type(args: string[]) {
  if (builtinCommands.includes(args[0])) {
    console.log(`${args[0]} is a shell builtin`);
    return;
  }
  const filePath = await getFilePath(args[0]);

  if (filePath) {
    console.log(`${args[0]} is ${filePath}`);
    return;
  }

  console.log(`${args[0]}: not found`);
  return;
}
