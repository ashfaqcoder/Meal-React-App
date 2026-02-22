import "./App.css";
import HeroSection from "./Components/Hero-section";
import Login from "./Components/login";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  
  return (
    <>
    <Router>
      <Routes>
        <Route path="/" element={<HeroSection />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </Router>
       <div className="meals-list">
      <h3>Latest Meals</h3>
      <div className="meals-image">
        <img
          src="https://www.themealdb.com/images/media/meals/ip5xtp1769779958.jpg"
          alt="meal-image"
        />
        <img
          src="https://www.themealdb.com/images/media/meals/oaqz9f1766593912.jpg"
          alt="meal-image"
        />
        <img
          src="https://www.themealdb.com/images/media/meals/8cvkcz1766596315.jpg"
          alt="meal-image"
        />
        <img
          src="https://www.themealdb.com/images/media/meals/arzs741766434335.jpg"
          alt="meal-img"
        />
        <img
          src="https://www.themealdb.com/images/media/meals/9nh4dl1766435484.jpg"
          alt="meal-img"
        />
        <img
          src="https://www.themealdb.com/images/media/meals/93iok31766436070.jpg"
          alt="meal-img"
        />
        <img
          src="https://www.themealdb.com/images/media/meals/c0gmo31766594751.jpg"
          alt="meal-img"
        />
        <img
          src="https://www.themealdb.com/images/media/meals/rw64di1766595573.jpg"
          alt="meal-img"
        />
      </div>
    </div>
   </>
  );
}

export default App;
