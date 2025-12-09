import logo from './logo.svg';
import './App.css';
import Home from './home/Home';
import Pages from './Pages/Pages';
import Signup from './SignUp/SignUp';
import Tours from './Tours/Tours';
import Login from './Login/Login';
import { Routes, Route, BrowserRouter } from "react-router-dom";
import GalleryFull from './GalleryFull/GalleryFull';
import Destination from './Destination/Destination';
import TourPackage from './TourPackage/TourPackage';
import SingleTour from './SingleTour/SingleTour';
import Blog from './Blog/Blog';
function App() {
  return (
   <BrowserRouter>
    <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Pages" element={<Pages />} />
        <Route path="/Tours" element={<Tours />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/Signup" element={<Signup />} />
        <Route path="/Blog" element={<Blog />} />


        <Route path="/Pages/GalleryFull" element={<GalleryFull/>} />
        <Route path="/Pages/Destination" element={<Destination />} />
        <Route path="/Tours/TourPackage" element={<TourPackage />} />
        <Route path="/Tours/SingleTour" element={<SingleTour />} />
</Routes>
</BrowserRouter>
  );
}

export default App;
