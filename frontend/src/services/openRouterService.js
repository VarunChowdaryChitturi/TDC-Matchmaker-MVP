import OpenAI from "openai";

const client = new OpenAI({
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: import.meta.env.VITE_OPENROUTER_API_KEY,
  dangerouslyAllowBrowser: true,
});

export async function generateIntro(
  customer,
  match
) {
  try {
    const completion =
      await client.chat.completions.create({
        model: "deepseek/deepseek-chat-v3-0324",
        messages: [
          {
            role: "user",
            content: `
Generate a warm matchmaking introduction.

Customer:
${customer.firstName}
Age: ${customer.age}
City: ${customer.city}

Match:
${match.firstName}
Age: ${match.age}
City: ${match.city}Generate a professional matchmaking introduction.

Requirements:
- 2 to 3 sentences only
- No markdown
- No asterisks
- No word count
- use good lovely light weight emoji
- Professional tone
- Output only the introduction text
-dont keep that inverted commas
Generate a professional matchmaking introduction
`,
          },
        ],
      });

    return completion.choices[0].message.content;

  } catch (error) {
    console.error(error);

    return "Unable to generate introduction.";
  }
}