import { createInterface } from "readline";
import echo from "./commands/echo-command";
import type from "./commands/type-command";
import run from "./commands/run-command";
import pwd from "./commands/pwd-command";
import cd from "./commands/cd-command";
const quote = require("shell-quote/quote");
const parse = require("shell-quote/parse");

const rl = createInterface({
  input: process.stdin,
  output: process.stdout,
  prompt: "$ ",
});

rl.prompt();

rl.on("line", async (line: string) => {
  const xs = parse(line);
  const [command, ...args] = xs;

  switch (command) {
    case "echo":
      await echo(args);
      break;
    case "type":
      await type(args);
      break;
    case "pwd":
      await pwd(args);
      break;
    case "cd":
      await cd(args);
      break;
    case "exit":
      rl.close();
      return;
    default:
      await run(command, args);
      // console.log(`${command}: command not found`);
      break;
  }

  rl.prompt();
});
