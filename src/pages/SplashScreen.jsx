import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

export function SplashScreen() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/home', { replace: true });
    }, 1600);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="relative h-full min-h-[680px] flex flex-col items-center justify-between px-6 py-12 text-center overflow-hidden bg-[#EFF6FC]">
      {/* Subtle Real Estate Background Photo */}
      <img
        src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80"
        alt="Modern real estate home"
        className="absolute inset-0 h-full w-full object-cover object-center opacity-30"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(248,250,252,0.82) 0%, rgba(239,246,252,0.75) 50%, rgba(226,238,249,0.92) 100%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10" />

      {/* Center Brand Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        className="relative z-10 flex flex-col items-center space-y-5"
      >
        <motion.div
          animate={{ y: [0, -5, 0] }}
          transition={{ repeat: Infinity, duration: 2.6, ease: 'easeInOut' }}
          className="relative overflow-hidden flex items-center justify-center rounded-3xl bg-white/95 backdrop-blur-md border-2 border-black px-7 py-5 shadow-[0_14px_34px_rgba(11,74,143,0.16)]"
        >
          <motion.span
            aria-hidden="true"
            initial={{ x: '-140%' }}
            animate={{ x: '240%' }}
            transition={{
              repeat: Infinity,
              repeatDelay: 1.2,
              duration: 1.0,
              ease: 'easeInOut',
            }}
            className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-[#FF385C]/15 to-transparent"
          />
          <img
            src="https://www.zillowstatic.com/s3/pfs/static/z-logo-default.svg"
            alt="Zillow"
            className="relative h-9 w-auto"
          />
        </motion.div>

        <div className="space-y-1">
          <h1 className="text-xl font-bold tracking-tight text-slate-900">
            Homes. Rentals. Agents.
          </h1>
          <p className="text-xs font-medium text-slate-600">
            Tampa Bay &amp; Pinellas County Marketplace
          </p>
        </div>

        {/* Smooth Progress Indicator */}
        <div className="w-40 h-1.5 overflow-hidden rounded-full bg-[#FF385C]/15 mt-2">
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: '100%' }}
            transition={{ repeat: Infinity, duration: 1.0, ease: 'easeInOut' }}
            className="h-full w-1/2 rounded-full bg-[#FF385C]"
          />
        </div>
      </motion.div>

      <motion.button
        type="button"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        onClick={() => navigate('/home', { replace: true })}
        className="relative z-10 text-xs font-semibold text-[#FF385C] hover:underline"
      >
        Tap to enter &rarr;
      </motion.button>
    </div>
  );
}
