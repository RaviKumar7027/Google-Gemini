import React from "react";

const ChatBox = ({ history }) => {
  return (
    <div className="flex flex-col w-full max-w-4xl space-y-4 overflow-y-auto flex-1 p-4 bg-white rounded-xl shadow-inner">
      {history.length === 0 ? (
        <p className="text-gray-500 text-center">
          Start by asking a question 👇
        </p>
      ) : (
        history.map((chat, index) => (
          <div key={index} className="flex justify-between items-start">
            {/* Question */}
            <div className="bg-blue-100 text-gray-800 p-3 rounded-xl max-w-[45%] text-left shadow">
              <p className="font-semibold">🧍‍♂️ You:</p>
              <p>{chat.question}</p>
            </div>

            {/* Answer */}
            <div className="bg-green-100 text-gray-800 p-3 rounded-xl max-w-[45%] text-left shadow">
              <p className="font-semibold">🤖 AI:</p>
              <p>{chat.answer}</p>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default ChatBox;
