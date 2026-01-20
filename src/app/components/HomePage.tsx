import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Calendar, Clock, Star, ChevronRight } from 'lucide-react';
import { movies, concerts } from '../data/mockData';

export function HomePage() {
  return (
    <div className="min-h-screen bg-zinc-950">
      {/* Hero Section */}
      <section className="relative h-[500px] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1620146095812-813e2de733b1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1920"
            alt="Theater"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-transparent" />
        </div>
        
        <div className="relative container mx-auto px-4 h-full flex flex-col justify-end pb-16">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-bold text-white mb-4"
          >
            Your Entertainment,
            <br />
            <span className="text-red-500">One Platform</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-zinc-300 max-w-2xl"
          >
            Book tickets for the latest movies and hottest concerts in your city
          </motion.p>
        </div>
      </section>

      {/* Trending Movies */}
      <section className="container mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold text-white">Trending Movies</h2>
          <Link to="/movies" className="flex items-center gap-2 text-red-500 hover:text-red-400 transition-colors">
            View All <ChevronRight className="w-5 h-5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {movies.map((movie, index) => (
            <motion.div
              key={movie.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Link to={`/movie/${movie.id}`} className="group block">
                <div className="relative aspect-[2/3] rounded-xl overflow-hidden bg-zinc-900 mb-3">
                  <img
                    src={movie.image}
                    alt={movie.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {/* Rating Badge */}
                  <div className="absolute top-3 right-3 flex items-center gap-1 bg-black/70 backdrop-blur-sm px-2 py-1 rounded-lg">
                    <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                    <span className="text-white text-sm font-semibold">{movie.rating.split('/')[0]}</span>
                  </div>

                  {/* Book Now Button */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <button className="w-full bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg font-semibold">
                      Book Now
                    </button>
                  </div>
                </div>
                
                <h3 className="text-white font-semibold mb-1 group-hover:text-red-500 transition-colors">
                  {movie.title}
                </h3>
                <p className="text-sm text-zinc-400">{movie.genre}</p>
                <p className="text-sm text-zinc-500 mt-1">{movie.duration}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Trending Concerts */}
      <section className="container mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold text-white">Live Events & Concerts</h2>
          <Link to="/concerts" className="flex items-center gap-2 text-red-500 hover:text-red-400 transition-colors">
            View All <ChevronRight className="w-5 h-5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {concerts.map((concert, index) => (
            <motion.div
              key={concert.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Link to={`/concert/${concert.id}`} className="group block">
                <div className="relative aspect-video rounded-xl overflow-hidden bg-zinc-900 mb-3">
                  <img
                    src={concert.image}
                    alt={concert.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <h3 className="text-white font-bold text-lg mb-1">{concert.title}</h3>
                    <p className="text-sm text-zinc-300">{concert.artist}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-sm text-zinc-400">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    <span>{concert.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{concert.time}</span>
                  </div>
                </div>
                <p className="text-sm text-zinc-500 mt-1">{concert.venue}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="container mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-white mb-6">Browse by Category</h2>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { name: 'Action', gradient: 'from-red-500 to-orange-500' },
            { name: 'Comedy', gradient: 'from-yellow-500 to-amber-500' },
            { name: 'Drama', gradient: 'from-purple-500 to-pink-500' },
            { name: 'Thriller', gradient: 'from-blue-500 to-cyan-500' },
          ].map((category) => (
            <button
              key={category.name}
              className={`relative h-24 rounded-xl overflow-hidden group bg-gradient-to-br ${category.gradient}`}
            >
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" />
              <div className="relative h-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">{category.name}</span>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
