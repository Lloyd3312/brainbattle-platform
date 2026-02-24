"use client";

import { useState } from "react";
import axios from "axios";

export default function Home() {
  const [question, setQuestion] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  const generateQuestion = async () => {
    try {
      setLoading(true);

      const response = await axios.post(
        "https://super-duper-adventure-v6wg5rjxrx9jcw5jw-5000.app.github.dev/generate-question"
,
        {
          age: "7",
          level: "beginner",
          subject: "math",
        }
      );

      setQuestion(response.data);
    } catch (error) {
      console.error("Error calling backend:", error);
      setQuestion("Error generating question.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold">BrainBattle Arena 🚀</h1>

      <button
        onClick={generateQuestion}
        className="mt-5 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
      >
        Generate Question
      </button>

      {loading && <p className="mt-4">Generating question...</p>}

      {question && (
        <pre className="mt-6 bg-gray-100 p-4 rounded-lg whitespace-pre-wrap">
          {question}
        </pre>
      )}
    </div>
  );
}
