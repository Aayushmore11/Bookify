import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { CreditCard, Smartphone, Wallet, ChevronLeft, CheckCircle } from 'lucide-react';

export function Checkout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { type, movie, concert, format, date, time, venue, seats, tickets, amount } =
    location.state || {};

  const [paymentMethod, setPaymentMethod] = useState<'card' | 'upi' | 'wallet'>('card');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handlePayment = async () => {
    setIsProcessing(true);
    
    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 2000));
    
    setIsProcessing(false);
    setIsSuccess(true);
    
    // Redirect to profile after success
    setTimeout(() => {
      navigate('/profile');
    }, 2000);
  };

  if (!amount) {
    navigate('/');
    return null;
  }

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-zinc-900 rounded-2xl p-8 max-w-md w-full text-center border border-zinc-800"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring' }}
          >
            <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-6" />
          </motion.div>
          <h2 className="text-2xl font-bold text-white mb-2">Booking Confirmed!</h2>
          <p className="text-zinc-400 mb-6">
            Your tickets have been booked successfully. Check your email for confirmation.
          </p>
          <button
            onClick={() => navigate('/profile')}
            className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
          >
            View My Bookings
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 py-8">
      <div className="container mx-auto px-4">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-zinc-400 hover:text-white mb-6 transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
          Back
        </button>

        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold text-white mb-8">Checkout</h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Booking Summary */}
            <div className="lg:col-span-2 space-y-6">
              {/* Order Details */}
              <div className="bg-zinc-900 rounded-xl p-6 border border-zinc-800">
                <h2 className="text-xl font-semibold text-white mb-4">Order Details</h2>
                <div className="space-y-3">
                  <div>
                    <p className="text-2xl font-bold text-white mb-1">
                      {type === 'movie' ? movie?.title : concert?.title}
                    </p>
                    {type === 'movie' && (
                      <>
                        <p className="text-zinc-400 text-sm">{format} • {venue}</p>
                        <p className="text-zinc-400 text-sm">{date} • {time}</p>
                        <p className="text-white mt-2">Seats: <span className="text-red-500 font-semibold">{seats?.join(', ')}</span></p>
                      </>
                    )}
                    {type === 'concert' && (
                      <>
                        <p className="text-zinc-400 text-sm">{concert?.venue}</p>
                        <p className="text-zinc-400 text-sm">{concert?.date} • {concert?.time}</p>
                        <div className="mt-3 space-y-1">
                          {tickets?.map((ticket: any, i: number) => (
                            <p key={i} className="text-white text-sm">
                              {ticket.category} × {ticket.quantity}
                            </p>
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div className="bg-zinc-900 rounded-xl p-6 border border-zinc-800">
                <h2 className="text-xl font-semibold text-white mb-4">Payment Method</h2>
                
                <div className="space-y-3">
                  <button
                    onClick={() => setPaymentMethod('card')}
                    className={`w-full p-4 rounded-lg border-2 transition-all flex items-center gap-3 ${
                      paymentMethod === 'card'
                        ? 'bg-red-500/10 border-red-500'
                        : 'bg-zinc-800 border-zinc-700 hover:border-red-500'
                    }`}
                  >
                    <CreditCard className="w-6 h-6 text-red-500" />
                    <div className="text-left">
                      <p className="text-white font-semibold">Credit / Debit Card</p>
                      <p className="text-xs text-zinc-400">Visa, Mastercard, Amex</p>
                    </div>
                  </button>

                  <button
                    onClick={() => setPaymentMethod('upi')}
                    className={`w-full p-4 rounded-lg border-2 transition-all flex items-center gap-3 ${
                      paymentMethod === 'upi'
                        ? 'bg-red-500/10 border-red-500'
                        : 'bg-zinc-800 border-zinc-700 hover:border-red-500'
                    }`}
                  >
                    <Smartphone className="w-6 h-6 text-red-500" />
                    <div className="text-left">
                      <p className="text-white font-semibold">UPI</p>
                      <p className="text-xs text-zinc-400">Google Pay, PhonePe, Paytm</p>
                    </div>
                  </button>

                  <button
                    onClick={() => setPaymentMethod('wallet')}
                    className={`w-full p-4 rounded-lg border-2 transition-all flex items-center gap-3 ${
                      paymentMethod === 'wallet'
                        ? 'bg-red-500/10 border-red-500'
                        : 'bg-zinc-800 border-zinc-700 hover:border-red-500'
                    }`}
                  >
                    <Wallet className="w-6 h-6 text-red-500" />
                    <div className="text-left">
                      <p className="text-white font-semibold">Wallet</p>
                      <p className="text-xs text-zinc-400">Paytm, Amazon Pay, Mobikwik</p>
                    </div>
                  </button>
                </div>

                {/* Payment Form */}
                {paymentMethod === 'card' && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="mt-6 space-y-4"
                  >
                    <input
                      type="text"
                      placeholder="Card Number"
                      className="w-full bg-zinc-800 text-white px-4 py-3 rounded-lg border border-zinc-700 focus:outline-none focus:border-red-500"
                    />
                    <div className="grid grid-cols-2 gap-4">
                      <input
                        type="text"
                        placeholder="MM/YY"
                        className="bg-zinc-800 text-white px-4 py-3 rounded-lg border border-zinc-700 focus:outline-none focus:border-red-500"
                      />
                      <input
                        type="text"
                        placeholder="CVV"
                        className="bg-zinc-800 text-white px-4 py-3 rounded-lg border border-zinc-700 focus:outline-none focus:border-red-500"
                      />
                    </div>
                  </motion.div>
                )}

                {paymentMethod === 'upi' && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="mt-6"
                  >
                    <input
                      type="text"
                      placeholder="Enter UPI ID"
                      className="w-full bg-zinc-800 text-white px-4 py-3 rounded-lg border border-zinc-700 focus:outline-none focus:border-red-500"
                    />
                  </motion.div>
                )}
              </div>
            </div>

            {/* Price Summary */}
            <div className="lg:col-span-1">
              <div className="bg-zinc-900 rounded-xl p-6 border border-zinc-800 sticky top-24">
                <h2 className="text-xl font-semibold text-white mb-4">Price Summary</h2>
                
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-zinc-400">Base Price</span>
                    <span className="text-white">₹{amount}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-zinc-400">Convenience Fee</span>
                    <span className="text-white">₹{Math.floor(amount * 0.05)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-zinc-400">GST (18%)</span>
                    <span className="text-white">₹{Math.floor((amount + amount * 0.05) * 0.18)}</span>
                  </div>
                  <div className="border-t border-zinc-800 pt-3 flex justify-between">
                    <span className="text-white font-semibold">Total Amount</span>
                    <span className="text-red-500 text-xl font-bold">
                      ₹{Math.floor(amount * 1.23 + amount * 0.05)}
                    </span>
                  </div>
                </div>

                <button
                  onClick={handlePayment}
                  disabled={isProcessing}
                  className="w-full bg-red-500 hover:bg-red-600 disabled:bg-red-500/50 text-white py-3 rounded-lg font-semibold transition-colors"
                >
                  {isProcessing ? 'Processing...' : 'Pay Now'}
                </button>

                <p className="text-xs text-zinc-500 text-center mt-4">
                  By proceeding, you agree to our Terms & Conditions
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
