const builtinCommands = ["echo", "type", "exit"];

export default function type(args: string[]) {
  if (builtinCommands.includes(args[0])) {
    console.log(`${args[0]} is a shell builtin`);
    return;
  }
  console.log(`${args[0]}: not found`);
}
