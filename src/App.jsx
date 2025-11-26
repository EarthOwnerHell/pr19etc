import {} from "react";
import "./App.css";
import RoadMap from "./components/RoadMap";
import ProgressHeader from "./components/ProgressHeader";

function App() {
  return (
    <main className="App">
      <div className="wrapper">
        <RoadMap />
        <ProgressHeader />
      </div>
    </main>
  );
}

export default App;
