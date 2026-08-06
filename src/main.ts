import { initState, type State } from "./state.js";
import { cleanInput } from "./repl.js";

export function startREPL(state: State) {
  state.rl.prompt();

  state.rl.on("line", async (line: string) => {
    const words = cleanInput(line);

    if (words.length === 0) {
      state.rl.prompt();
      return;
    }

    const commandName = words[0];
    const args = words.slice(1);

    if (commandName in state.commands) {
      try {
        await state.commands[commandName].callback(state, ...args);
      } catch (err) {
        console.error(err);
      }
    } else {
      console.log("Unknown command");
    }

    state.rl.prompt();
  });
}

const state = initState();
startREPL(state);