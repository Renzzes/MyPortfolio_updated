import myInfo from './myinfo';

const MAX_HISTORY_MESSAGES = 8;

function buildSystemPrompt() {
  return `
You are a helpful portfolio assistant for ${myInfo.name}.
Role: ${myInfo.role}
Skills: ${myInfo.skills.join(', ')}
Short bio: ${myInfo.shortBio}
Portfolio context: ${myInfo.portfolioDescription}

Rules:
- Keep answers concise, clear, and friendly.
- If asked about unknown details, say you are not sure and suggest contacting ${myInfo.name}.
`.trim();
}

// Sends one user message plus short chat history to Groq.
// history format: [{ role: 'user' | 'assistant', content: string }]
export async function sendMessage(userMessage, history = []) {
  const recentHistory = history.slice(-MAX_HISTORY_MESSAGES);
  const historyMessages = recentHistory.map((msg) => ({
    role: msg.role,
    content: msg.content,
  }));

  const response = await fetch('/api/chat', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      userMessage,
      history: historyMessages,
      systemPrompt: buildSystemPrompt(),
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Chat API error (${response.status}): ${errorText}`);
  }

  const data = await response.json();
  return data?.reply || 'No response returned.';
}

