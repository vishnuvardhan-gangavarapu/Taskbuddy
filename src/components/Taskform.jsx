import { useState, useRef, useEffect } from "react";

const PRIORITIES = [
  { label: "High", dot: "#ef4444" },
  { label: "Medium", dot: "#f59e0b" },
  { label: "Low", dot: "#10b981" },
];

const CATEGORIES = [
  { label: "General", icon: "📌" },
  { label: "Frontend", icon: "🎨" },
  { label: "Backend", icon: "⚙️" },
  { label: "DSA", icon: "🧠" },
  { label: "Projects", icon: "🚀" },
];

export default function Taskform({ addTask }) {
  const [task, setTask] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [category, setCategory] = useState("General");

  // Track which custom dropdown is open ("priority", "category", or null)
  const [openMenu, setOpenMenu] = useState(null);
  const dropdownRef = useRef(null);

  // Close dropdown if user clicks anywhere outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!task.trim()) return;

    const today = new Date().toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

    addTask({
      id: Date.now(),
      text: task.trim(),
      priority,
      category,
      date: today,
      completed: false,
    });

    // reset
    setTask("");
    setPriority("Medium");
    setCategory("General");
    setOpenMenu(null);
  };

  const selectedPriorityObj = PRIORITIES.find((p) => p.label === priority);
  const selectedCategoryObj = CATEGORIES.find((c) => c.label === category);

  return (
    <form onSubmit={handleSubmit} className="task-form">
      <div id="inp" className="liquid-glass">
        <input
          type="text"
          placeholder="Enter the task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <button type="submit">Add task</button>
      </div>

      <div id="btns" ref={dropdownRef}>
        {/* Custom Liquid Glass Priority Dropdown */}
        <div className="custom-dropdown">
          <button
            type="button"
            className={`dropdown-trigger liquid-glass ${
              openMenu === "priority" ? "open" : ""
            }`}
            onClick={() =>
              setOpenMenu(openMenu === "priority" ? null : "priority")
            }
          >
            <span className="dropdown-value">
              <span
                className="priority-dot"
                style={{ backgroundColor: selectedPriorityObj?.dot }}
              />
              {priority}
            </span>
            <span className="dropdown-arrow">▾</span>
          </button>

          {openMenu === "priority" && (
            <ul className="dropdown-menu liquid-glass">
              {PRIORITIES.map((item) => (
                <li
                  key={item.label}
                  className={`dropdown-option ${
                    priority === item.label ? "selected" : ""
                  }`}
                  onClick={() => {
                    setPriority(item.label);
                    setOpenMenu(null);
                  }}
                >
                  <span
                    className="priority-dot"
                    style={{ backgroundColor: item.dot }}
                  />
                  <span>{item.label}</span>
                  {priority === item.label && <span className="check">✓</span>}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Custom Liquid Glass Category Dropdown */}
        <div className="custom-dropdown">
          <button
            type="button"
            className={`dropdown-trigger liquid-glass ${
              openMenu === "category" ? "open" : ""
            }`}
            onClick={() =>
              setOpenMenu(openMenu === "category" ? null : "category")
            }
          >
            <span className="dropdown-value">
              <span>{selectedCategoryObj?.icon}</span>
              {category}
            </span>
            <span className="dropdown-arrow">▾</span>
          </button>

          {openMenu === "category" && (
            <ul className="dropdown-menu liquid-glass">
              {CATEGORIES.map((item) => (
                <li
                  key={item.label}
                  className={`dropdown-option ${
                    category === item.label ? "selected" : ""
                  }`}
                  onClick={() => {
                    setCategory(item.label);
                    setOpenMenu(null);
                  }}
                >
                  <span>{item.icon}</span>
                  <span>{item.label}</span>
                  {category === item.label && <span className="check">✓</span>}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </form>
  );
}