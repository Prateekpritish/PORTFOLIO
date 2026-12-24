import Navbar from "./components/Navbar";
import Hero from "./components/Hero";

function App() {
  return (
    <div
      /*className="min-h-screen bg-gray-800 text-white"*/ className="h-screen overflow-hidden bg-gray-900"
    >
      <Navbar />
      <Hero />
    </div>
  );
}

export default App;
