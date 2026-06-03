import { Routes, Route } from 'react-router-dom';
import WM2026 from './pages/WM2026';

export default function App() {
  return (
    <Routes>
      <Route path="/*" element={<WM2026 />} />
    </Routes>
  );
}
