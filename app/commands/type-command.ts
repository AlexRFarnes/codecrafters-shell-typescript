export default function type(args: string[]) {
  switch (args[0]) {
    case "echo":
    case "type":
    case "exit":
      console.log(`${args[0]} is a shell builtin`);
      break;
    default:
      console.log(`${args[0]}: not found`);
      break;
  }
}
