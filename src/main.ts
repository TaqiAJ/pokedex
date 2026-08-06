import readline from "readline";
import { cleanInput } from "./repl.js";
import { getCommands } from "./command.js";

export function startREPL() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "Pokedex > ",
  });

  const commands = getCommands();

  rl.prompt();

  rl.on("line", (line: string) => {
    const words = cleanInput(line);

    if (words.length === 0) {
      rl.prompt();
      return;
    }

    const commandName = words[0];

    if (commandName in commands) {
      try {
        commands[commandName].callback(commands);
      } catch (err) {
        console.error(err);
      }
    } else {
      console.log("Unknown command");
    }

    rl.prompt();
  });
}

startREPL();