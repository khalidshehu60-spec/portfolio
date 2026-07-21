import { Routes, Route } from 'react-router-dom';
import './App.css';
import Home2 from './pages/Home2.jsx';
import Services from './pages/Services.jsx';
import Servicedetails from './pages/Servicedetails.jsx';
import About from './pages/About.jsx';
import Project from './pages/Project.jsx';

function App() {
  return (
    <Routes>
      <Route path='/' element={<Home2 />} />
      <Route path='*' element={<Home2 />} />
      <Route path='/Services' element={<Services />} />
      <Route path='/servicedetails' element={<Servicedetails />} />
      <Route path='/About' element={<About />} />
      <Route path='/Project' element={<Project />} />
    </Routes>
  );
}

export default App;
