import { BrowserRouter, Routes, Route } from 'react-router-dom';
import SearchPage from './SearchPage';
import MovieDetailPage from './MovieDetailPage';
import './App.css';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<SearchPage />} />
        <Route path="/movie/:id" element={<MovieDetailPage />} />
      </Routes>
    </BrowserRouter>
  );
}