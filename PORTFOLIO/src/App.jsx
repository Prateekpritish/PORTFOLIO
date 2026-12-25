import Navbar from "./components/Navbar";
import Hero from "./components/Hero";

function App() {
  return (
    <div className="min-h-screen md:h-screen md:overflow-hidden bg-gray-900">
      <Navbar />
      <Hero />
    </div>
  );
}

export default App;
