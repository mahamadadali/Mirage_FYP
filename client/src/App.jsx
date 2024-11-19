import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Dashboard from "./pages/Dashboard";
import SignUp from "./pages/SignUp";
import LogIn from "./pages/LogIn";
import Header from "./components/Header";
import FooterCom from "./components/Footer";
import Explore from "./pages/Explore";



const App = () => {
  return (
  <BrowserRouter>
  <Header />
  <Routes>
    <Route path = "/" element ={<Home />} /> 
    <Route path = "/about" element ={<About />} />  
    <Route path = "/dashboard" element ={<Dashboard />} /> 
    <Route path = "/sign-up" element ={<SignUp />} />
    <Route path = "/log-in" element ={<LogIn />} />
    <Route path = "/explore" element ={<Explore />}
     />  
  </Routes>
<FooterCom />
  </BrowserRouter>
  )
}

export default App