import React from "react";
import ReactMarkdown from "react-markdown";
import Loader from "./Loader";

const ChatWindow = ({ history, loading }) => {
  return (
    <div className="flex-1 p-6 overflow-y-auto bg-gray-100 dark:bg-gray-800">
      {history.map((item, i) => (
        <div key={i} className="mb-6">
          {/* User */}
          <div className="bg-blue-200 dark:bg-blue-800 p-3 rounded-lg max-w-xl">
            <b>You:</b>
            <p>{item.question}</p>
          </div>

          {/* AI */}
          <div className="bg-green-200 dark:bg-green-800 mt-2 p-3 rounded-lg max-w-xl">
            <b>AI:</b>
            <ReactMarkdown>{item.answer}</ReactMarkdown>
          </div>
        </div>
      ))}

      {loading && <Loader />}
    </div>
  );
};

export default ChatWindow;
