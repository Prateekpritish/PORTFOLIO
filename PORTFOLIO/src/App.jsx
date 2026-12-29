import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Editing from "./components/Editing";
import Agentchat from "./components/Agentchat";

function App() {
  const [isEditingOpen, setIsEditingOpen] = useState(false);

  return (
    <div className="min-h-screen md:h-screen md:overflow-hidden bg-gray-900">
      <div className="relative z-30">
        <Navbar
          isEditingOpen={isEditingOpen}
          onToggleEditing={() => setIsEditingOpen((prev) => !prev)}
        />
      </div>
      <div className="relative overflow-hidden">
        <div
          className={`absolute inset-x-0 top-0 z-20 transition-transform duration-500 ease-in-out ${
            isEditingOpen ? "translate-y-0" : "-translate-y-full"
          }`}
        >
          <Editing
            isEditingOpen={isEditingOpen}
            onClose={() => setIsEditingOpen(false)}
          />
        </div>
        <Hero />
      </div>
      <Agentchat />
    </div>
  );
}

export default App;
