import { createInterface } from "readline";
import echo from "./commands/echo-command";
import type from "./commands/type-command";

const rl = createInterface({
  input: process.stdin,
  output: process.stdout,
  prompt: "$ ",
});

rl.prompt();

rl.on("line", (line: string) => {
  line = line.trim();
  const [command, ...args] = line.split(" ");

  switch (command) {
    case "echo":
      echo(args);
      break;
    case "type":
      type(args);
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
