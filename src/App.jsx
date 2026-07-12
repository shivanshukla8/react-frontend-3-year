// App.jsx
import { Routes, Route } from "react-router-dom";
import About from "./features/About";
import Contact from "./features/Contact";
import Woods from "./features/Woods";
import WoodDetails from "./features/WoodDetail";
import Home from "./features/Home";
import Header from "./components/compound/Header";
import Footer from "./components/compound/Footer";
import CMS from "./routes/cms";
import Login from "./routes/login";

function App() {
  return (
    <>
      <Header />
      <hr />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/woods" element={<Woods />} />
        <Route path="/woods/:id" element={<WoodDetails />} />
        <Route path="/cms" element={<CMS />} />
        <Route path="/login" element={<Login />} />
      </Routes>
      <hr />
      <Footer />
    </>
  );
}

export default App;