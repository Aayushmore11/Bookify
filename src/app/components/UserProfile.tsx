import { useState } from 'react';
import { motion } from 'motion/react';
import { User, Ticket, Heart, Settings, MapPin, Calendar, Clock, CheckCircle, XCircle } from 'lucide-react';
import { mockBookings } from '../data/mockData';

export function UserProfile() {
  const [activeTab, setActiveTab] = useState<'bookings' | 'favorites' | 'settings'>('bookings');

  return (
    <div className="min-h-screen bg-zinc-950 py-8">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Profile Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-r from-red-500 to-red-700 rounded-2xl p-8 mb-8"
          >
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <div className="w-24 h-24 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <User className="w-12 h-12 text-white" />
              </div>
              <div className="text-center sm:text-left">
                <h1 className="text-3xl font-bold text-white mb-2">John Doe</h1>
                <p className="text-red-100 mb-1">john.doe@email.com</p>
                <p className="text-red-100 text-sm">Member since Dec 2024</p>
              </div>
            </div>
          </motion.div>

          {/* Tabs */}
          <div className="flex gap-4 mb-8 border-b border-zinc-800">
            <button
              onClick={() => setActiveTab('bookings')}
              className={`flex items-center gap-2 px-4 py-3 border-b-2 transition-colors ${
                activeTab === 'bookings'
                  ? 'border-red-500 text-white'
                  : 'border-transparent text-zinc-400 hover:text-white'
              }`}
            >
              <Ticket className="w-5 h-5" />
              <span className="font-semibold">My Bookings</span>
            </button>
            <button
              onClick={() => setActiveTab('favorites')}
              className={`flex items-center gap-2 px-4 py-3 border-b-2 transition-colors ${
                activeTab === 'favorites'
                  ? 'border-red-500 text-white'
                  : 'border-transparent text-zinc-400 hover:text-white'
              }`}
            >
              <Heart className="w-5 h-5" />
              <span className="font-semibold">Favorites</span>
            </button>
            <button
              onClick={() => setActiveTab('settings')}
              className={`flex items-center gap-2 px-4 py-3 border-b-2 transition-colors ${
                activeTab === 'settings'
                  ? 'border-red-500 text-white'
                  : 'border-transparent text-zinc-400 hover:text-white'
              }`}
            >
              <Settings className="w-5 h-5" />
              <span className="font-semibold">Settings</span>
            </button>
          </div>

          {/* Tab Content */}
          {activeTab === 'bookings' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              {mockBookings.map((booking, index) => (
                <motion.div
                  key={booking.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-zinc-900 rounded-xl border border-zinc-800 overflow-hidden hover:border-red-500/50 transition-all"
                >
                  <div className="p-6">
                    <div className="flex flex-col sm:flex-row justify-between gap-4 mb-4">
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-xl font-bold text-white">{booking.title}</h3>
                          {booking.status === 'confirmed' ? (
                            <span className="flex items-center gap-1 text-xs bg-green-500/20 text-green-500 px-2 py-1 rounded-full">
                              <CheckCircle className="w-3 h-3" />
                              Confirmed
                            </span>
                          ) : (
                            <span className="flex items-center gap-1 text-xs bg-red-500/20 text-red-500 px-2 py-1 rounded-full">
                              <XCircle className="w-3 h-3" />
                              Cancelled
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-zinc-400 capitalize mb-1">
                          {booking.type === 'movie' ? 'Movie Ticket' : 'Concert Ticket'}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-zinc-400 mb-1">Booking ID</p>
                        <p className="text-white font-mono font-semibold">{booking.id}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                      <div className="flex items-center gap-2 text-sm text-zinc-400">
                        <Calendar className="w-4 h-4 text-red-500" />
                        <span>{booking.date}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-zinc-400">
                        <Clock className="w-4 h-4 text-red-500" />
                        <span>{booking.time}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-zinc-400 sm:col-span-2">
                        <MapPin className="w-4 h-4 text-red-500" />
                        <span>{booking.venue}</span>
                      </div>
                    </div>

                    {booking.seats && (
                      <div className="mb-4">
                        <p className="text-sm text-zinc-400 mb-2">Seats</p>
                        <div className="flex flex-wrap gap-2">
                          {booking.seats.map((seat) => (
                            <span
                              key={seat}
                              className="bg-zinc-800 text-white px-3 py-1 rounded-lg text-sm font-semibold"
                            >
                              {seat}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {booking.category && (
                      <div className="mb-4">
                        <p className="text-sm text-zinc-400 mb-2">Ticket Category</p>
                        <p className="text-white">
                          {booking.category} × {booking.quantity}
                        </p>
                      </div>
                    )}

                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pt-4 border-t border-zinc-800">
                      <div>
                        <p className="text-sm text-zinc-400 mb-1">Total Amount</p>
                        <p className="text-2xl font-bold text-red-500">₹{booking.amount}</p>
                      </div>
                      <div className="flex gap-2">
                        <button className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg text-sm transition-colors">
                          Download Ticket
                        </button>
                        {booking.status === 'confirmed' && (
                          <button className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg text-sm transition-colors">
                            View Details
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {activeTab === 'favorites' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-zinc-900 rounded-xl p-12 text-center border border-zinc-800"
            >
              <Heart className="w-16 h-16 text-zinc-700 mx-auto mb-4" />
              <p className="text-zinc-400">No favorites yet</p>
              <p className="text-sm text-zinc-500 mt-2">
                Start adding movies and events to your favorites
              </p>
            </motion.div>
          )}

          {activeTab === 'settings' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div className="bg-zinc-900 rounded-xl p-6 border border-zinc-800">
                <h3 className="text-white font-semibold mb-4">Personal Information</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-zinc-400 mb-2">Full Name</label>
                    <input
                      type="text"
                      defaultValue="John Doe"
                      className="w-full bg-zinc-800 text-white px-4 py-3 rounded-lg border border-zinc-700 focus:outline-none focus:border-red-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-zinc-400 mb-2">Email</label>
                    <input
                      type="email"
                      defaultValue="john.doe@email.com"
                      className="w-full bg-zinc-800 text-white px-4 py-3 rounded-lg border border-zinc-700 focus:outline-none focus:border-red-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-zinc-400 mb-2">Phone</label>
                    <input
                      type="tel"
                      defaultValue="+91 98765 43210"
                      className="w-full bg-zinc-800 text-white px-4 py-3 rounded-lg border border-zinc-700 focus:outline-none focus:border-red-500"
                    />
                  </div>
                </div>
              </div>

              <div className="bg-zinc-900 rounded-xl p-6 border border-zinc-800">
                <h3 className="text-white font-semibold mb-4">Notification Preferences</h3>
                <div className="space-y-3">
                  {['Email Notifications', 'SMS Alerts', 'Push Notifications'].map((pref) => (
                    <label key={pref} className="flex items-center justify-between">
                      <span className="text-zinc-300">{pref}</span>
                      <input
                        type="checkbox"
                        defaultChecked
                        className="w-5 h-5 rounded bg-zinc-800 border-zinc-700 text-red-500 focus:ring-red-500"
                      />
                    </label>
                  ))}
                </div>
              </div>

              <button className="w-full bg-red-500 hover:bg-red-600 text-white py-3 rounded-lg font-semibold transition-colors">
                Save Changes
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
