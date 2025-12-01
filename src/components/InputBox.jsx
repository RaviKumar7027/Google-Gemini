import React, { useState } from "react";

const InputBox = ({ ask }) => {
  const [text, setText] = useState("");
  const [image, setImage] = useState(null);

  const send = () => {
    ask(text, image);
    setText("");
    setImage(null);
  };

  return (
    <div className="p-4 bg-white dark:bg-gray-900 flex gap-4">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="flex-1 p-3 border rounded-lg"
        placeholder="Ask anything..."
      />

      <input
        type="file"
        accept="image/*"
        onChange={(e) => setImage(e.target.files[0])}
      />

      <button
        onClick={send}
        className="px-6 py-3 bg-blue-600 text-white rounded-lg"
      >
        Send
      </button>
    </div>
  );
};

export default InputBox;
