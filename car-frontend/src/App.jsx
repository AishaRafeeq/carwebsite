import { BrowserRouter, Routes, Route } from "react-router-dom";
import CarList from "./pages/CarList";
import CarDetailPage from "./components/CarDetail"; // Adjust path if needed

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<CarList />} />
        <Route path="/cars/:id" element={<CarDetailPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
