const chatMessages = document.getElementById("chat-messages");

// ⚠️ WARNING: Replace with your API key (safe only for local testing!)
const OPENAI_API_KEY = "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";

function openSection(section) {
  document.getElementById("current").style.display = "none";
  document.getElementById("ai").style.display = "none";
  document.getElementById(section).style.display = "block";
}

function addMessage(text, sender) {
  const msg = document.createElement("div");
  msg.classList.add("message", sender);
  msg.textContent = text;
  chatMessages.appendChild(msg);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

async function sendMessage() {
  const input = document.getElementById("user-input");
  const text = input.value.trim();
  if (!text) return;

  addMessage(text, "user");
  input.value = "";

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini", // You can also use "gpt-3.5-turbo"
        messages: [{ role: "user", content: text }],
      }),
    });

    const data = await response.json();
    const reply = data.choices?.[0]?.message?.content || "⚠️ No reply from AI.";
    addMessage(reply, "bot");
  } catch (err) {
    addMessage("⚠️ Error connecting to OpenAI API.", "bot");
  }
}
