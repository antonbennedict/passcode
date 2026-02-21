import { useState } from "react";
import "./App.css";

function App() {
  const [display, setDisplay] = useState("INPUT CODE");
  const [input, setInput] = useState("");
  const [pin, setPin] = useState("1234567890");
  const [mode, setMode] = useState("normal"); // normal or change
  const [step, setStep] = useState(0); // 0 = none, 1 = verify current, 2 = enter new

  // Handle number clicks
  const handleNumber = (num) => {
    setInput((prev) => prev + num);

    // Show typed digits on display
    if (
      display === "INPUT CODE" ||
      display === "ENTER CURRENT CODE" ||
      display === "ENTER NEW CODE" ||
      display === "INVALID CODE" ||
      display === "CODE SHOULD BE 8 DIGITS" ||
      display === "LOCKED" ||
      display === "OPEN" ||
      display === "CHANGE CODE SUCCESSFUL"
    ) {
      setDisplay(num);
    } else {
      setDisplay((prev) => prev + num);
    }
  };

  // Handle ENTER button
  const handleEnter = () => {
    // NORMAL MODE (Unlocking)
    if (mode === "normal") {
      if (input === pin) {
        setDisplay("OPEN");
      } else {
        setDisplay("LOCKED");
      }
      setInput("");
    }

    // CHANGE PIN MODE
    else if (mode === "change") {
      // Step 1: Verify current PIN
      if (step === 1) {
        if (input === pin) {
          setDisplay("ENTER NEW CODE");
          setStep(2);
        } else {
          setDisplay("INVALID CODE");
        }
        setInput("");
      }

      // Step 2: Enter new PIN
      else if (step === 2) {
        if (input.length >= 8) {
          setPin(input);
          setDisplay("CHANGE CODE SUCCESSFUL");
          setMode("normal");
          setStep(0);
        } else {
          setDisplay("CODE SHOULD BE 8 DIGITS");
        }
        setInput("");
      }
    }
  };

  // Handle RESET
  const handleReset = () => {
    setInput("");
    setDisplay("INPUT CODE");
    setMode("normal");
    setStep(0);
  };

  // Handle PIN button
  const handlePin = () => {
    setMode("change");
    setStep(1);
    setInput("");
    setDisplay("ENTER CURRENT CODE");
  };

  // Handle NAME button
  const handleName = () => {
    setDisplay("Anton Bennedict Lulu"); 
  };

  // Handle SUBJ button
  const handleSubj = () => {
    setDisplay("CPEITEL3");
  };

  return (
    <div className="container">
      <div className="display">{display}</div>

      <div className="keypad">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
          <button key={num} onClick={() => handleNumber(num.toString())}>
            {num}
          </button>
        ))}

        <button onClick={handlePin}>PIN</button>
        <button onClick={() => handleNumber("0")}>0</button>
        <button onClick={handleEnter}>ENTER</button>

        <button onClick={handleReset}>RESET</button>
        <button onClick={handleName}>NAME</button>
        <button onClick={handleSubj}>SUBJ</button>
      </div>
    </div>
  );
}

export default App;