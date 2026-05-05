import { createInterface } from "readline";
import echo from "./commands/echo-command";
import type from "./commands/type-command";

const rl = createInterface({
  input: process.stdin,
  output: process.stdout,
  prompt: "$ ",
});

rl.prompt();

rl.on("line", async (line: string) => {
  line = line.trim();
  const [command, ...args] = line.split(" ");

  switch (command) {
    case "echo":
      await echo(args);
      break;
    case "type":
      await type(args);
      break;
    case "exit":
      rl.close();
      return;
    default:
      console.log(`${command}: command not found`);
      break;
  }

  rl.prompt();
});
