import { useState } from "react";
import Home from "./pages/Home";
import LeaveItHere from "./pages/LeaveItHere";
import Letters from "./pages/Letters";
import BottomNav from "./components/Bottomnav";
import Breathe from "./pages/Breathe";
import "./index.css";

function App() {
  const [screen, setScreen] = useState("home");

  return (
    <div className="app-wrapper">
      <div className="app">
        {screen === "home" && <Home />}
        {screen === "leave" && <LeaveItHere />}
        {screen === "letters" && <Letters />}
        {screen === "breathe" && <Breathe />}
      
      <BottomNav setScreen={setScreen} current={screen} /> 
      </div>
    </div>
  );
}

export default App;
