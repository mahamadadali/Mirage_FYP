import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Dashboard from "./pages/Dashboard";
import SignUp from "./pages/SignUp";
import LogIn from "./pages/LogIn";
import Header from "./components/Header";
import FooterCom from "./components/Footer";
import Explore from "./pages/Explore";
import CreatePrompt from "./pages/CreatePrompt";
// import
import Prompts from "./pages/Prompts";
import Help from "./pages/Help";
import GenrePage from "./pages/GenrePage";
import CreatePoem from "./pages/CreatePoem";
import UpdatePoem from "./pages/UpdatePoem";
import PoemPage from "./pages/PoemPage";
import UpdateDocument from "./pages/UpdateDocument";
import DocumentPage from "./pages/DocumentPage";
import ScrollToTop from "./components/ScrollToTop";
import SettingsPage from "./pages/SettingsPage";
import DocumentEditor from "./pages/DocumentEditor"
import Search from "./pages/Search";

const App = () => {
  return (
  <BrowserRouter>
  <ScrollToTop />
  <Header />
  <Routes>
    <Route path = "/" element ={<Home />} /> 
    <Route path = "/about" element ={<About />} />  
    <Route path = "/dashboard" element ={<Dashboard />} /> 
    <Route path = "/sign-up" element ={<SignUp />} />
    <Route path = "/log-in" element ={<LogIn />} />
    <Route path="/search" element={<Search />}/>
    <Route path="/settings/:documentId" element ={<SettingsPage />} />
   
    {/* <Route path="/mydocuments" element ={<MyDocuments />} /> */}
    <Route path="/prompts" element ={<Prompts />} />
    <Route path="/help" element ={<Help />} />
    <Route path = "/explore" element ={<Explore />}/>  
    {/* Dynamic route for each genre page */}
    <Route path="/genre/:genreName" element={<GenrePage />} />
    <Route path="/create-poem" element ={<CreatePoem />} />
    <Route path="/create-prompt" element ={<CreatePrompt />} />
    <Route path="/update-poem/:poemId" element = {<UpdatePoem />} />
    <Route path="/poem/:poemSlug" element = {<PoemPage />} />
    <Route path="/update-document/:documentId" element = {<UpdateDocument />} />
    <Route path="/document/:documentSlug" element = {<DocumentPage />} />
  </Routes>
<FooterCom />
  </BrowserRouter>
  )
}

export default App