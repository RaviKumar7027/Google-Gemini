import React from "react";

const Sidebar = ({ history, clearHistory }) => {
  return (
    <div className="bg-gray-900 text-white w-64 p-5 flex flex-col">
      <h2 className="text-xl font-bold mb-3">🧠 Chat History</h2>

      <div className="flex-1 overflow-y-auto">
        {history.length === 0 ? (
          <p className="text-gray-400">No chats yet...</p>
        ) : (
          history.map((item, i) => (
            <div
              key={i}
              className="bg-gray-800 p-3 my-2 rounded"
            >
              {item.question}
            </div>
          ))
        )}
      </div>

      <button
        onClick={clearHistory}
        className="mt-4 bg-red-500 p-2 rounded"
      >
        Clear History
      </button>
    </div>
  );
};

export default Sidebar;
