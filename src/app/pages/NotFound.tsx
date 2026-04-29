import { Link } from 'react-router';
import { motion } from 'motion/react';
import { FiArrowRight, FiHome } from 'react-icons/fi';
import { MdSolarPower } from 'react-icons/md';

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-6 py-20 relative z-10">
      <div className="text-center max-w-lg">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
        >
          {/* Big 404 */}
          <div
            className="font-tech text-9xl font-bold mb-4 select-none"
            style={{
              fontFamily: 'var(--font-orbitron)',
              background: 'linear-gradient(135deg, rgba(245,158,11,0.3), rgba(6,182,212,0.3))',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              textShadow: 'none',
            }}
          >
            404
          </div>

          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6"
            style={{ background: 'rgba(245,158,11,0.15)', border: '1px solid rgba(245,158,11,0.2)' }}
          >
            <MdSolarPower size={28} style={{ color: '#f59e0b' }} />
          </div>

          <h1 className="text-3xl font-bold text-white mb-3" style={{ fontFamily: 'var(--font-orbitron)' }}>
            Page Not Found
          </h1>
          <p className="text-white/50 text-base mb-8 leading-relaxed">
            The page you're looking for has gone off the grid. Let's get you back on track.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/"
              className="btn-solar flex items-center gap-2 px-6 py-3 rounded-2xl text-white font-semibold text-sm"
            >
              <FiHome size={16} />
              Back to Home
            </Link>
            <Link
              to="/contact"
              className="btn-outline-solar flex items-center gap-2 px-6 py-3 rounded-2xl font-semibold text-sm"
            >
              Contact Us <FiArrowRight size={14} />
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
