import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Insta from "./pages/Media";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path ="/Media" element={<Insta />} />
        </Routes>
      </main>


    </>
  );
}

export default App;