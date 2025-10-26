const writer = document.getElementById("writer");
const promptBox = document.getElementById("promptBox");
const status = document.getElementById("status");

const prompts = [
  "Describe a moment you felt unstoppable.",
  "Invent a tool that solves a weird problem.",
  "Write a letter to your future self.",
  "What does silence feel like?",
  "Explain your favorite emotion as if it were a machine."
];

let flowLocked = false;

function generatePrompt() {
  const random = prompts[Math.floor(Math.random() * prompts.length)];
  promptBox.textContent = random;
}

function toggleFlowLock() {
  if (flowLocked) return;

  flowLocked = true;
  writer.setAttribute("readonly", true);
  status.textContent = "Flow Lock active for 5 minutes ⏳";

  setTimeout(() => {
    writer.removeAttribute("readonly");
    flowLocked = false;
    status.textContent = "Flow Lock ended. You can edit again.";
  }, 300000); // 5 minutes
}