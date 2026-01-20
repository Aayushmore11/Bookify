import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { MovieDetails } from './components/MovieDetails';
import { SeatSelection } from './components/SeatSelection';
import { ConcertDetails } from './components/ConcertDetails';
import { Checkout } from './components/Checkout';
import { UserProfile } from './components/UserProfile';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-zinc-950">
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/movie/:id" element={<MovieDetails />} />
          <Route path="/movie/:id/seats" element={<SeatSelection />} />
          <Route path="/concert/:id" element={<ConcertDetails />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/profile" element={<UserProfile />} />
        </Routes>
      </div>
    </Router>
  );
}
