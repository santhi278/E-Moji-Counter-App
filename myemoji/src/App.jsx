import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);
  const [darkMode, setDarkMode] = useState(false);
  const [emoji, setEmoji] = useState("😊");

  // Sound effects
  const playSound = (type) => {
    const audio = new Audio(
      type === "plus"
        ? "https://assets.mixkit.co/sfx/preview/mixkit-arcade-mechanical-bling-210.wav"
        : "https://assets.mixkit.co/sfx/preview/mixkit-player-jumping-in-a-video-game-2043.wav"
    );
    audio.play();
  };

  // Change emoji based on count
  useEffect(() => {
    if (count < 5) setEmoji("😊");
    else if (count < 10) setEmoji("😁");
    else if (count < 15) setEmoji("🤩");
    else setEmoji("🔥");
  }, [count]);

  return (
    <div className={`app ${darkMode ? "dark" : ""}`}>
      <h1>😊Emoji-Counter</h1>

      {/* Emoji Animation */}
      <motion.div
        className="emoji"
        key={emoji}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.4 }}
      >
        {emoji}
      </motion.div>

      {/* Counter Display */}
      <motion.h2
        key={count}
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        {count}
      </motion.h2>

      {/* Buttons */}
      <div className="buttons">
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => {
            setCount(count + 1);
            playSound("plus");
          }}
        >
          ➕
        </motion.button>

        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => {
            if (count > 0) {
              setCount(count - 1);
              playSound("minus");
            }
          }}
        >
          ➖
        </motion.button>

        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => {
            setCount(0);
            playSound("minus");
          }}
        >
          🔄 Reset
        </motion.button>
      </div>

      {/* Dark Mode Toggle */}
      <motion.button
        whileTap={{ scale: 0.9 }}
        className="dark-mode-btn"
        onClick={() => setDarkMode(!darkMode)}
      >
        {darkMode ? "☀ Light Mode" : "🌙 Dark Mode"}
      </motion.button>
    </div>
  );
}

export default App;
