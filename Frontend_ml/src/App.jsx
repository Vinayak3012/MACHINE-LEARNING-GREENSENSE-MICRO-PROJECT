import { useState } from "react";
import Form from "./components/form";
import Prediction from "./components/Prediction";
import Home from "./components/Home";

function App() {
  const [crops, setCrops] = useState([]);
  const [stage, setStage] = useState("home");

  function handleFormSubmit(values) {
    setCrops(values);
    setStage("prediction");
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-100 to-green-300 p-6">
      {stage === "home" && <Home onFront={() => setStage("form")} />}

      {stage === "form" && (
        <Form
          getValues={handleFormSubmit}
        />
      )}

      {stage === "prediction" && (
        <Prediction crops={crops} onBack={() => setStage("form")} />
      )}
    </div>
  );
}

export default App;
