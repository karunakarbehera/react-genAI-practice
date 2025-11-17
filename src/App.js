import { useState } from "react";
import { generateResponse } from "./OpenAIService";

function App() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  const handleAsk = async () => {
    const res = await generateResponse(input);
    setOutput(res);
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>GenAI Practice</h2>

      <input 
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Ask something..."
      />

      <button onClick={handleAsk}>Ask</button>

      <h3>Response:</h3>
      <p>{output}</p>
    </div>
  );
}

export default App;
