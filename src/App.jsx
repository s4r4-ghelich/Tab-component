import { useState } from "react";
import "./App.css";
const tabData = [
  {
    id: 1,
    title: "ITEM 1",
    content: "Authorize the user data ✅",
  },
  {
    id: 2,
    title: "ITEM 2",
    content: "Redirect user to cart page 🛒",
  },
  {
    id: 3,
    title: "ITEM 3",
    content: "Create new payment for the user 💰",
  },
];

function App() {
  const [activeTab, setActiveTab] = useState(2);
  let [isOpen, setIsOpen] = useState(false);
  const [count, setCount] = useState(0);
  const handlerActiveTab = (id) => {
    setActiveTab(id);
    setCount((c) => c + 1);
    setCount((c) => c + 1);
  };

  return (
    <div>
      <button type="button" onClick={() => setIsOpen(!isOpen)}>
        confirm ✅
      </button>
      {isOpen ? (
        <div className="tab">
          <div className="tab__header">
            {tabData.map((t) => (
              <button
                onClick={() => {
                  handlerActiveTab(t.id);
                }}
                key={t.id}
                className={t.id === activeTab ? "active" : ""}
              >
                <span>{t.title}</span>
                <span className="tab-indicator"></span>
              </button>
            ))}
          </div>
          <div className="tab__content">
            {tabData[activeTab - 1].content} - {count}
          </div>
        </div>
      ) : (
        <p>closed</p>
      )}
    </div>
  );
}

export default App;
