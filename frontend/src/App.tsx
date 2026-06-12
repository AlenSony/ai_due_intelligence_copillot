import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { HeroSection } from './components/HeroSection';
import ChatWorkspace from './pages/ChatWorkspace';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HeroSection />} />
        <Route path="/workspace" element={<ChatWorkspace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
