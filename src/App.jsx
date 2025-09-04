import React, { useEffect } from "react";
import { createRoot } from "react-dom/client";
import { sdk } from "@farcaster/miniapp-sdk";

function App() {
  useEffect(() => {
    async function init() {
      console.log("🚀 Farcaster Mini App initializing...");
      await sdk.actions.ready();
    }
    init();
  }, []);

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-b from-purple-50 to-white text-center">
      <img src="/icon.png" alt="logo" className="w-24 h-24 mb-4 rounded-xl shadow" />
      <h1 className="text-3xl font-bold text-purple-700">✨ My Farcaster Mini App</h1>
      <p className="mt-2 text-gray-600">Built with Farcaster MiniApp SDK</p>

      <button
        onClick={() => sdk.actions.openUrl("https://github.com/")}
        className="mt-6 px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-2xl shadow-lg transition"
      >
        🔗 Visit GitHub
      </button>
    </div>
  );
}

const root = createRoot(document.getElementById("root"));
root.render(<App />);