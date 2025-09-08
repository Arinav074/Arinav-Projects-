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

    const data = await response.json()
    const reply = data.choices?.[0]?.message?.content || "⚠️ No reply from AI.";   
    addMessage(reply, "bot");  
  } catch (err) {
    addMessage("⚠️ Error connecting to OpenAI API.", "bot");
  }
}
 