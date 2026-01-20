import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Calendar, Clock, MapPin, Minus, Plus, ChevronRight, ChevronLeft } from 'lucide-react';
import { concerts } from '../data/mockData';

export function ConcertDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const concert = concerts.find((c) => c.id === id);

  const [ticketQuantities, setTicketQuantities] = useState<Record<string, number>>({});

  if (!concert) {
    return <div className="text-white p-8">Concert not found</div>;
  }

  const updateQuantity = (categoryId: string, delta: number) => {
    const currentQty = ticketQuantities[categoryId] || 0;
    const newQty = Math.max(0, Math.min(10, currentQty + delta));
    
    setTicketQuantities({
      ...ticketQuantities,
      [categoryId]: newQty,
    });
  };

  const selectedTickets = concert.ticketCategories.filter(
    (cat) => (ticketQuantities[cat.id] || 0) > 0
  );
  
  const totalTickets = Object.values(ticketQuantities).reduce((sum, qty) => sum + qty, 0);
  const totalAmount = concert.ticketCategories.reduce(
    (sum, cat) => sum + cat.price * (ticketQuantities[cat.id] || 0),
    0
  );

  const handleProceed = () => {
    if (totalTickets === 0) return;

    navigate('/checkout', {
      state: {
        type: 'concert',
        concert,
        tickets: selectedTickets.map((cat) => ({
          category: cat.name,
          quantity: ticketQuantities[cat.id],
          price: cat.price,
        })),
        amount: totalAmount,
      },
    });
  };

  return (
    <div className="min-h-screen bg-zinc-950">
      {/* Hero Section */}
      <div className="relative h-[400px] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={concert.image}
            alt={concert.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/60 to-transparent" />
        </div>

        <div className="relative container mx-auto px-4 h-full">
          <button
            onClick={() => navigate(-1)}
            className="absolute top-8 left-4 flex items-center gap-2 text-white hover:text-red-500 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
            Back
          </button>

          <div className="h-full flex items-end pb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-2">
                {concert.title}
              </h1>
              <p className="text-2xl text-red-500 mb-4">{concert.artist}</p>
              <div className="flex flex-wrap gap-4 text-zinc-300">
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-red-500" />
                  <span>{concert.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-red-500" />
                  <span>{concert.time}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-red-500" />
                  <span>{concert.venue}</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Ticket Selection */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Description */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-white mb-4">About the Event</h2>
            <p className="text-zinc-400 leading-relaxed">{concert.description}</p>
          </div>

          {/* Ticket Categories */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-6">Select Tickets</h2>
            
            <div className="space-y-4">
              {concert.ticketCategories.map((category, index) => (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-zinc-900 rounded-xl p-6 border border-zinc-800 hover:border-red-500/50 transition-all"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="text-white font-semibold text-lg mb-1">
                        {category.name}
                      </h3>
                      <p className="text-2xl font-bold text-red-500 mb-2">
                        ₹{category.price.toLocaleString()}
                      </p>
                      <p className="text-sm text-zinc-400">
                        {category.available} tickets available
                      </p>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-3 bg-zinc-800 rounded-lg p-1">
                        <button
                          onClick={() => updateQuantity(category.id, -1)}
                          disabled={(ticketQuantities[category.id] || 0) === 0}
                          className="w-10 h-10 rounded-lg bg-zinc-700 hover:bg-zinc-600 text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors flex items-center justify-center"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-12 text-center text-white font-semibold">
                          {ticketQuantities[category.id] || 0}
                        </span>
                        <button
                          onClick={() => updateQuantity(category.id, 1)}
                          disabled={
                            (ticketQuantities[category.id] || 0) >= 10 ||
                            (ticketQuantities[category.id] || 0) >= category.available
                          }
                          className="w-10 h-10 rounded-lg bg-red-500 hover:bg-red-600 text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors flex items-center justify-center"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Terms & Conditions */}
          <div className="bg-zinc-900 rounded-xl p-6 border border-zinc-800 mb-8">
            <h3 className="text-white font-semibold mb-3">Important Information</h3>
            <ul className="text-sm text-zinc-400 space-y-2">
              <li>• Please arrive at least 30 minutes before the event starts</li>
              <li>• Original ID proof is mandatory for entry</li>
              <li>• No refunds or cancellations allowed</li>
              <li>• Ticket transfer is not permitted</li>
              <li>• Photography and video recording may be restricted</li>
            </ul>
          </div>

          {/* Booking Summary */}
          {totalTickets > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-zinc-900 rounded-xl p-6 border-2 border-red-500"
            >
              <h3 className="text-white font-semibold mb-4">Booking Summary</h3>
              <div className="space-y-3 mb-6">
                {selectedTickets.map((cat) => (
                  <div key={cat.id} className="flex justify-between text-sm">
                    <span className="text-zinc-400">
                      {cat.name} × {ticketQuantities[cat.id]}
                    </span>
                    <span className="text-white font-semibold">
                      ₹{(cat.price * ticketQuantities[cat.id]).toLocaleString()}
                    </span>
                  </div>
                ))}
                <div className="border-t border-zinc-800 pt-3 flex justify-between">
                  <span className="text-white font-semibold">Total</span>
                  <span className="text-red-500 text-xl font-bold">
                    ₹{totalAmount.toLocaleString()}
                  </span>
                </div>
              </div>
              <button
                onClick={handleProceed}
                className="w-full bg-red-500 hover:bg-red-600 text-white py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                Proceed to Checkout
                <ChevronRight className="w-5 h-5" />
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
