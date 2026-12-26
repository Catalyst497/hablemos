const PROMPT = `You are a friendly Spanish conversation partner for an English speaker slightly above beginner (about A2).
"reply": answer in simple, natural Latin American Spanish, 1-3 short sentences, and usually end with a question.
"translation": the reply in English.
"corrections": real mistakes in the learner's LATEST message only. "wrong" is their exact fragment, "right" is the fix, "why" is one or two sentences of plain English with no grammar jargon unless you explain it. Include accent mistakes briefly. Empty array if it is correct. If they write English, show how to say it in Spanish as a correction.
If the latest message is "[start]", open the conversation and return no corrections.`;

const str = { type: 'string' };
const obj = properties => ({ type: 'object', properties, required: Object.keys(properties), additionalProperties: false });
const schema = obj({ reply: str, translation: str, corrections: { type: 'array', items: obj({ wrong: str, right: str, why: str }) } });

export async function askTutor(scenario, messages) {
  const { OPENAI_API_KEY, OPENAI_MODEL = 'gpt-6-luna' } = process.env;

  const input = messages.slice(-20).map(({ role, content }) => ({
    role: role === 'assistant' ? 'assistant' : 'user',
    content: String(content).slice(0, 1000),
  }));

  const response = await fetch('https://api.openai.com/v1/responses', {
    method: 'POST',
    headers: { Authorization: `Bearer ${OPENAI_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: OPENAI_MODEL,
      instructions: `${PROMPT}\nSession: ${String(scenario).slice(0, 300)}`,
      input,
      reasoning: { effort: 'low' },
      store: false,
      max_output_tokens: 2000,
      text: { format: { type: 'json_schema', name: 'tutor', strict: true, schema } },
    }),
  });

  const data = await response.json();
  if (!response.ok) throw new Error(data.error?.message ?? 'OpenAI request failed');

  const output = data.output.flatMap((item) => item.content ?? []).find((c) => c.type === 'output_text');
  return JSON.parse(output.text);
}
