export async function generateResponse(userMessage) {
    const apiKey = import.meta.env.VITE_OPENAI_KEY; // Vite ke liye
    const url = "https://api.openai.com/v1/chat/completions";
  
    const body = {
      model: "gpt-4o-mini",
      messages: [
        { role: "user", content: userMessage }
      ]
    };
  
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`
        },
        body: JSON.stringify(body)
      });
  
      const data = await res.json();
      return data.choices[0].message.content;
    } catch (error) {
      return "Error: " + error.message;
    }
  }
  