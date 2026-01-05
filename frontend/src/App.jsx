import { BrowserRouter,Routes,Route } from "react-router-dom";
import Navbar from "../components/Navbar";
import Login from "../pages/Login";
import RegisterPage from "../pages/Register";
import Home from "../pages/Home";
import BlogDetails from "../pages/BlogDetails";
import CreatePost from "../pages/CreateBlog.jsx";
import ProtectedRoute from "../components/ProtectedRoute";

import "./App.css";
import EditBlog from "../pages/EditBlog.jsx";
export default function App() {
  return(
    <BrowserRouter>
    <Navbar/>
    <Routes>
      {/*Define your routes here */}
      <Route path ="/login" element={<Login/>}/>
      <Route path ="/register" element={<RegisterPage/>}/>
      <Route path="/" element={<Home/>}/>
      <Route path ="/blog/:id" element={<BlogDetails/>}/>

      {/* protected route */}
            <Route path ="/create-post" element={<ProtectedRoute>
              <CreatePost/></ProtectedRoute>}/>
               <Route path ="/edit/:id" element={<ProtectedRoute>
              <EditBlog/></ProtectedRoute>}/>


      </Routes>
      </BrowserRouter>
  )
}