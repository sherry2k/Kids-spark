import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import PrivacyPolicy from './pages/PrivacyPolicy';
import Games from './pages/Games';
import ForParents from './pages/ForParents';
import MeetSpark from './pages/MeetSpark';
import Canonical from './components/Canonical';

export default function App() {
  return (
    <BrowserRouter>
      <Canonical />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/games" element={<Games />} />
        <Route path="/for-parents" element={<ForParents />} />
        <Route path="/spark" element={<MeetSpark />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
      </Routes>
    </BrowserRouter>
  );
}
