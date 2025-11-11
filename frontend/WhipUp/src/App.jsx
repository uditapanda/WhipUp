// import React from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Home from "./pages/Home";
// import Results from "./pages/Results";

// export default function App() {
//   return (
//     <Router>
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/results" element={<Results />} />
//       </Routes>
//     </Router>
//   );
// }


import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Results from "./pages/Results";

export default function App() {
  const [recipes, setRecipes] = useState([]);

  return (
    <Routes>
      <Route path="/" element={<Home setRecipes={setRecipes} />} />
      <Route path="/results" element={<Results recipes={recipes} />} />
    </Routes>
  );
}
