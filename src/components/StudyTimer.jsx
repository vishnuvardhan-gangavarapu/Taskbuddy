import { useState, useEffect } from "react";

export default function StudyTimer() {
  const [totalMinutes, setTotalMinutes] = useState(25);
  const [customMinutes, setCustomMinutes] = useState("25");
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) return;

    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isRunning]);

  const applyMinutes = (mins) => {
    const validMins = Math.max(1, Math.min(180, Number(mins) || 1));
    setIsRunning(false);
    setTotalMinutes(validMins);
    setCustomMinutes(String(validMins));
    setSecondsLeft(validMins * 60);
  };

  const handleCustomSubmit = (e) => {
    e.preventDefault();
    applyMinutes(customMinutes);
  };

  const handleReset = () => {
    setIsRunning(false);
    setSecondsLeft(totalMinutes * 60);
  };

  const minutes = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const seconds = String(secondsLeft % 60).padStart(2, "0");

  // Calculate circular progress percentage (0 to 100)
  const totalSeconds = totalMinutes * 60;
  const progressPercent =
    totalSeconds > 0 ? ((totalSeconds - secondsLeft) / totalSeconds) * 100 : 0;

  return (
    <section className="study-timer liquid-glass">
      <div className="timer-info">
        <h2>Focus Timer</h2>
        <p>Set your study duration and stay consistent</p>

        {/* Quick Preset Pills */}
        <div className="timer-modes">
          {[25, 15, 5].map((mins) => (
            <button
              key={mins}
              type="button"
              className={totalMinutes === mins ? "active-mode" : ""}
              onClick={() => applyMinutes(mins)}
            >
              {mins}m
            </button>
          ))}
        </div>

        {/* Custom Minutes Input */}
        <form className="custom-time-form" onSubmit={handleCustomSubmit}>
          <input
            type="number"
            min="1"
            max="180"
            value={customMinutes}
            onChange={(e) => setCustomMinutes(e.target.value)}
            placeholder="Mins"
            aria-label="Set minutes"
          />
          <button type="submit">Set</button>
        </form>
      </div>

      {/* Round Clock Dial + Controls */}
      <div className="timer-clock-area">
        <div
          className="clock-ring"
          style={{ "--progress": `${progressPercent}%` }}
        >
          <div className="clock-inner liquid-glass">
            <span className="clock-digits">
              {minutes}:{seconds}
            </span>
            <span className="clock-status">
              {isRunning ? "Focusing" : secondsLeft === 0 ? "Done!" : "Ready"}
            </span>
          </div>
        </div>

        <div className="timer-actions">
          <button
            type="button"
            className="start-btn"
            onClick={() => setIsRunning(!isRunning)}
          >
            {isRunning ? "Pause" : "Start"}
          </button>
          <button
            type="button"
            className="reset-btn"
            onClick={handleReset}
          >
            Reset
          </button>
        </div>
      </div>
    </section>
  );
}