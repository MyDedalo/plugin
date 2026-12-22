// A draft. `dedalo.query` exists for modules with code; `dedalo.send` does not exist yet.
const list = document.getElementById("tasks");
const note = document.getElementById("note");

async function send(task) {
  try {
    // The name of a place in plugin.json, never an address. The key is added by MyDedalo: this code never sees it.
    await dedalo.send("lists", { method: "POST", path: "items", body: { text: task.title } });
    note.textContent = `Sent: ${task.title}`;
  } catch {
    note.textContent = "Not sent. Try again.";
  }
}

async function start() {
  const tasks = await dedalo.query({ from: "task", where: { done_at: null }, limit: 20 });
  list.replaceChildren(...tasks.map((task) => {
    const row = document.createElement("li");
    const button = document.createElement("button");
    button.textContent = `Send "${task.title}"`;
    button.addEventListener("click", () => send(task));
    row.append(button);
    return row;
  }));
}

start().catch(() => { note.textContent = "Your tasks could not be read."; });
