import { BrowserRouter, Routes, Route } from "react-router-dom";

import LoginForm from "./LoginForm";
import Home from "./Home";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<LoginForm />}
        />

        <Route
          path="/home"
          element={<Home />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;