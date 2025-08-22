import About from "./components/About";
import Header from "./components/Header";
import Projects from "./components/Projects";
import Testimonails from "./components/Testimonails";
import { Routes, Route } from "react-router-dom";
import PageNotFound from "./pages/PageNotFound";
import Signup from "./pages/Signup";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Details from "./pages/Details";
import AdminDashboard from "./pages/Admin/AdminDashboard";
import MyProfile from "./pages/MyProfile";
import WishlistPage from "./pages/WishlistPage";
import { Toaster } from "react-hot-toast"
const App = () => {
  return (
    <div className="w-full overflow-hidden">
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Header />
              <About />
              <Projects />
              <Testimonails />
              <Contact />
              <Footer />
            </>
          }
        />
        <Route path="/signup" element={<Signup />} />
        <Route path="/project/:id" element={<Details />} />
        <Route path="/profile" element={<MyProfile />} />
        <Route path="/wishlist" element={<WishlistPage />} />
        <Route path="/dashboard" element={<AdminDashboard />} />
        <Route path="/*" element={<PageNotFound />} />
      </Routes>
      <Toaster/>
    </div>
  );
};

export default App;
