import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface Seat {
  id: string;
  row: string;
  number: number;
  status: 'available' | 'booked' | 'selected';
  price: number;
}

export function SeatSelection() {
  const location = useLocation();
  const navigate = useNavigate();
  const { movie, format, date, time, venue } = location.state || {};

  const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'];
  const seatsPerRow = 14;

  // Generate seats with mock data
  const generateSeats = (): Seat[] => {
    const seats: Seat[] = [];
    const bookedSeats = ['B5', 'B6', 'D8', 'D9', 'F3', 'H10', 'H11', 'H12'];
    
    rows.forEach((row) => {
      for (let i = 1; i <= seatsPerRow; i++) {
        const seatId = `${row}${i}`;
        let price = 250;
        
        // Premium pricing for middle rows
        if (['E', 'F', 'G', 'H'].includes(row)) {
          price = 350;
        }
        
        // VIP pricing for back rows
        if (['I', 'J'].includes(row)) {
          price = 450;
        }

        seats.push({
          id: seatId,
          row,
          number: i,
          status: bookedSeats.includes(seatId) ? 'booked' : 'available',
          price,
        });
      }
    });
    
    return seats;
  };

  const [seats, setSeats] = useState<Seat[]>(generateSeats());
  const selectedSeats = seats.filter((s) => s.status === 'selected');
  const totalAmount = selectedSeats.reduce((sum, seat) => sum + seat.price, 0);

  const toggleSeat = (seatId: string) => {
    setSeats(seats.map((seat) => {
      if (seat.id === seatId && seat.status !== 'booked') {
        return {
          ...seat,
          status: seat.status === 'selected' ? 'available' : 'selected',
        };
      }
      return seat;
    }));
  };

  const handleProceed = () => {
    if (selectedSeats.length === 0) return;
    
    navigate('/checkout', {
      state: {
        type: 'movie',
        movie,
        format,
        date,
        time,
        venue,
        seats: selectedSeats.map((s) => s.id),
        amount: totalAmount,
      },
    });
  };

  if (!movie) {
    navigate('/');
    return null;
  }

  return (
    <div className="min-h-screen bg-zinc-950 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-zinc-400 hover:text-white mb-4 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
            Back
          </button>
          <h1 className="text-3xl font-bold text-white mb-2">{movie.title}</h1>
          <p className="text-zinc-400">
            {date} • {time} • {venue}
          </p>
        </div>

        {/* Screen */}
        <div className="mb-12">
          <div className="max-w-4xl mx-auto">
            <div className="h-2 bg-gradient-to-r from-transparent via-zinc-700 to-transparent rounded-full mb-2" />
            <p className="text-center text-zinc-500 text-sm">SCREEN</p>
          </div>
        </div>

        {/* Seats Grid */}
        <div className="max-w-5xl mx-auto mb-8">
          <div className="overflow-x-auto">
            <div className="inline-block min-w-full">
              {rows.map((row) => (
                <motion.div
                  key={row}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: rows.indexOf(row) * 0.05 }}
                  className="flex items-center gap-2 mb-2"
                >
                  <div className="w-8 text-zinc-500 font-semibold text-sm">{row}</div>
                  <div className="flex gap-1 flex-1">
                    {seats
                      .filter((seat) => seat.row === row)
                      .map((seat) => (
                        <button
                          key={seat.id}
                          onClick={() => toggleSeat(seat.id)}
                          disabled={seat.status === 'booked'}
                          className={`w-8 h-8 rounded-t-lg text-xs font-semibold transition-all ${
                            seat.status === 'booked'
                              ? 'bg-zinc-800 text-zinc-600 cursor-not-allowed'
                              : seat.status === 'selected'
                              ? 'bg-red-500 text-white scale-110'
                              : 'bg-zinc-700 text-zinc-300 hover:bg-zinc-600 hover:scale-105'
                          }`}
                          title={`${seat.id} - ₹${seat.price}`}
                        >
                          {seat.number}
                        </button>
                      ))}
                  </div>
                  <div className="w-8 text-zinc-500 font-semibold text-sm text-right">{row}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap justify-center gap-8 mb-8 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-zinc-700 rounded-t-lg" />
            <span className="text-zinc-400">Available</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-red-500 rounded-t-lg" />
            <span className="text-zinc-400">Selected</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-zinc-800 rounded-t-lg" />
            <span className="text-zinc-400">Booked</span>
          </div>
        </div>

        {/* Pricing Info */}
        <div className="flex flex-wrap justify-center gap-6 mb-8 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-blue-500 rounded-full" />
            <span className="text-zinc-400">Classic - ₹250</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-green-500 rounded-full" />
            <span className="text-zinc-400">Premium - ₹350</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-yellow-500 rounded-full" />
            <span className="text-zinc-400">VIP - ₹450</span>
          </div>
        </div>

        {/* Booking Summary */}
        {selectedSeats.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="fixed bottom-0 left-0 right-0 bg-zinc-900 border-t border-zinc-800 p-4 shadow-2xl"
          >
            <div className="container mx-auto max-w-5xl">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <p className="text-zinc-400 text-sm mb-1">
                    {selectedSeats.length} Seat{selectedSeats.length > 1 ? 's' : ''} Selected
                  </p>
                  <p className="text-white font-semibold">
                    {selectedSeats.map((s) => s.id).join(', ')}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-zinc-400 text-sm">Total Amount</p>
                    <p className="text-white text-2xl font-bold">₹{totalAmount}</p>
                  </div>
                  <button
                    onClick={handleProceed}
                    className="bg-red-500 hover:bg-red-600 text-white px-8 py-3 rounded-lg font-semibold flex items-center gap-2 transition-colors"
                  >
                    Proceed
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
