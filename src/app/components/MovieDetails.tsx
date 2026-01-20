import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Star, Clock, Calendar, MapPin, ChevronRight } from 'lucide-react';
import { movies } from '../data/mockData';

export function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const movie = movies.find((m) => m.id === id);
  
  const [selectedFormat, setSelectedFormat] = useState('2D');
  const [selectedDate, setSelectedDate] = useState('Dec 20');
  const [selectedTime, setSelectedTime] = useState('7:30 PM');
  const [selectedVenue, setSelectedVenue] = useState('PVR Cinemas, Phoenix Mall');

  if (!movie) {
    return <div className="text-white p-8">Movie not found</div>;
  }

  const dates = ['Dec 20', 'Dec 21', 'Dec 22', 'Dec 23', 'Dec 24'];
  const times = ['10:00 AM', '1:30 PM', '4:45 PM', '7:30 PM', '10:15 PM'];
  const venues = [
    'PVR Cinemas, Phoenix Mall',
    'INOX, Forum Mall',
    'Cinepolis, Central Square',
    'AMB Cinemas, City Center',
  ];

  const handleBooking = () => {
    navigate(`/movie/${id}/seats`, {
      state: {
        movie,
        format: selectedFormat,
        date: selectedDate,
        time: selectedTime,
        venue: selectedVenue,
      },
    });
  };

  return (
    <div className="min-h-screen bg-zinc-950">
      {/* Hero Section */}
      <div className="relative h-[500px] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={movie.image}
            alt={movie.title}
            className="w-full h-full object-cover scale-110 blur-xl opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-zinc-950/40" />
        </div>

        <div className="relative container mx-auto px-4 h-full flex items-end pb-8">
          <div className="flex flex-col md:flex-row gap-8 w-full">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="w-full md:w-64 aspect-[2/3] rounded-xl overflow-hidden shadow-2xl flex-shrink-0"
            >
              <img
                src={movie.image}
                alt={movie.title}
                className="w-full h-full object-cover"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="flex-1"
            >
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
                {movie.title}
              </h1>
              <div className="flex items-center gap-4 text-zinc-300 mb-4">
                <div className="flex items-center gap-1">
                  <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                  <span className="font-semibold">{movie.rating}</span>
                </div>
                <span>•</span>
                <span>{movie.genre}</span>
                <span>•</span>
                <span>{movie.duration}</span>
              </div>
              <p className="text-zinc-400 mb-6 max-w-2xl">
                {movie.description}
              </p>
              <div className="flex flex-wrap gap-4 text-sm">
                <div className="flex items-center gap-2 bg-zinc-900 px-3 py-2 rounded-lg">
                  <Calendar className="w-4 h-4 text-red-500" />
                  <span className="text-white">{movie.releaseDate}</span>
                </div>
                <div className="flex items-center gap-2 bg-zinc-900 px-3 py-2 rounded-lg">
                  <span className="text-zinc-400">Language:</span>
                  <span className="text-white">{movie.language}</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Booking Section */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-white mb-6">Book Your Tickets</h2>

          {/* Format Selection */}
          <div className="mb-8">
            <h3 className="text-white mb-3">Select Format</h3>
            <div className="flex flex-wrap gap-3">
              {movie.formats.map((format) => (
                <button
                  key={format}
                  onClick={() => setSelectedFormat(format)}
                  className={`px-6 py-3 rounded-lg border-2 transition-all ${
                    selectedFormat === format
                      ? 'bg-red-500 border-red-500 text-white'
                      : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-red-500'
                  }`}
                >
                  {format}
                </button>
              ))}
            </div>
          </div>

          {/* Date Selection */}
          <div className="mb-8">
            <h3 className="text-white mb-3">Select Date</h3>
            <div className="flex flex-wrap gap-3">
              {dates.map((date) => (
                <button
                  key={date}
                  onClick={() => setSelectedDate(date)}
                  className={`px-6 py-3 rounded-lg border-2 transition-all ${
                    selectedDate === date
                      ? 'bg-red-500 border-red-500 text-white'
                      : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-red-500'
                  }`}
                >
                  {date}
                </button>
              ))}
            </div>
          </div>

          {/* Venue Selection */}
          <div className="mb-8">
            <h3 className="text-white mb-3">Select Venue</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {venues.map((venue) => (
                <button
                  key={venue}
                  onClick={() => setSelectedVenue(venue)}
                  className={`p-4 rounded-lg border-2 text-left transition-all ${
                    selectedVenue === venue
                      ? 'bg-red-500/10 border-red-500 text-white'
                      : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-red-500'
                  }`}
                >
                  <div className="flex items-start gap-2">
                    <MapPin className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                    <span>{venue}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Time Selection */}
          <div className="mb-8">
            <h3 className="text-white mb-3">Select Show Time</h3>
            <div className="flex flex-wrap gap-3">
              {times.map((time) => (
                <button
                  key={time}
                  onClick={() => setSelectedTime(time)}
                  className={`px-6 py-3 rounded-lg border-2 transition-all ${
                    selectedTime === time
                      ? 'bg-red-500 border-red-500 text-white'
                      : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-red-500'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    {time}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Booking Summary */}
          <div className="bg-zinc-900 rounded-xl p-6 border border-zinc-800">
            <h3 className="text-white font-semibold mb-4">Booking Summary</h3>
            <div className="space-y-2 text-sm mb-6">
              <div className="flex justify-between">
                <span className="text-zinc-400">Movie:</span>
                <span className="text-white">{movie.title}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">Format:</span>
                <span className="text-white">{selectedFormat}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">Date & Time:</span>
                <span className="text-white">{selectedDate} - {selectedTime}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">Venue:</span>
                <span className="text-white text-right">{selectedVenue}</span>
              </div>
            </div>
            <button
              onClick={handleBooking}
              className="w-full bg-red-500 hover:bg-red-600 text-white py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition-colors"
            >
              Select Seats
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
