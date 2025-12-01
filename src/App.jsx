import { useState, useEffect } from "react";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import ChatWindow from "./components/ChatWindow";
import InputBox from "./components/InputBox";
//import { model } from "./services/gemini.js";
import { ThemeProvider } from "./context/ThemeContext";

import { askText, askImage } from "./services/gemini";

function App() {
  const [history, setHistory] = useState(
    JSON.parse(localStorage.getItem("history") || "[]")
  );
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    localStorage.setItem("history", JSON.stringify(history));
  }, [history]);

  const ask = async (text, imageFile) => {
    if (!text && !imageFile) return;

    setLoading(true);

    let answer = "";

    try {
      if (imageFile) {
        const buffer = await imageFile.arrayBuffer();
        const base64 = btoa(
          new Uint8Array(buffer).reduce(
            (data, byte) => data + String.fromCharCode(byte),
            ""
          )
        );

        answer = await askImage(text, base64);
      } else {
        answer = await askText(text);
      }
    } catch (err) {
      answer = "❌ Error: Could not contact AI server.";
    }

    setHistory((prev) => [...prev, { question: text, answer }]);

    setLoading(false);
  };

  const clearHistory = () => {
    setHistory([]);
  };

  return (
    <ThemeProvider>
      <div className="flex h-screen">
        <Sidebar history={history} clearHistory={clearHistory} />
        <div className="flex flex-col flex-1">
          <Navbar />
          <ChatWindow history={history} loading={loading} />
          <InputBox ask={ask} />
        </div>
      </div>
    </ThemeProvider>
  );
}
export default App;
