import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAppStore } from '../store/useAppStore';
import { Sparkles, Heart, Briefcase, Activity, Target } from 'lucide-react';
import axios from 'axios';

export default function Dashboard() {
  const user = useAppStore(state => state.user);
  const [horoscope, setHoroscope] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHoroscope = async () => {
      try {
        const sign = user?.zodiacSign || 'Aries';
        const res = await axios.get(`https://daily-horoscope-aii.onrender.com/api/horoscope/daily/${sign}`);
        setHoroscope(res.data);
      } catch (err) {
        console.error(err);
        // Fallback if backend is not running yet
        setHoroscope({
            overall: "The stars align for you today. A moment of clarity will help you resolve a long-standing issue.",
            love: "Open communication is vital today.",
            career: "A project may require extra attention detail.",
            health: "Remember to breathe and stretch.",
            luckyNumber: 4,
            luckyColor: "Deep Purple"
        });
      } finally {
        setLoading(false);
      }
    };

    fetchHoroscope();
  }, [user]);

  if (loading) {
    return (
      <div className="w-full h-screen bg-surface flex items-center justify-center text-primary font-serif">
         <motion.div animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity }} className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full"/>
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-surface overflow-y-auto pb-24 p-6 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-surface-high/50 via-surface to-surface-low -z-10"></div>
      
      <header className="mb-8 pt-4">
        <h1 className="text-sm uppercase tracking-widest text-primary mb-1">Daily Reading</h1>
        <h2 className="text-4xl font-serif text-on-surface capitalize">{user?.zodiacSign || 'Aries'}</h2>
        <p className="text-on-surface-variant text-sm">{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</p>
      </header>

      {/* Main Overall Card */}
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="glass-card p-6 mb-6 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 p-4 text-primary/20"><Sparkles size={48} /></div>
        <h3 className="text-xl font-serif text-primary mb-3">Cosmic Overview</h3>
        <p className="text-on-surface leading-relaxed text-lg">
          {horoscope?.overall}
        </p>
      </motion.div>

      {/* Grid for areas */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <AreaCard delay={0.1} icon={<Heart/>} title="Love" content={horoscope?.love} />
        <AreaCard delay={0.2} icon={<Briefcase/>} title="Career" content={horoscope?.career} />
        <AreaCard delay={0.3} icon={<Activity/>} title="Health" content={horoscope?.health} />
        <div className="glass-card p-4 flex flex-col justify-center items-center text-center">
            <span className="text-xs uppercase tracking-widest mb-2 text-on-surface-variant">Lucky Num</span>
            <span className="text-4xl font-serif glow-text">{horoscope?.luckyNumber}</span>
        </div>
      </div>

    </div>
  );
}

function AreaCard({ icon, title, content, delay }) {
  return (
    <motion.div 
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay }}
      className="glass-card p-4 flex flex-col"
    >
      <div className="text-primary mb-2 flex items-center space-x-2">
         {icon} 
         <span className="font-serif font-semibold">{title}</span>
      </div>
      <p className="text-sm text-on-surface-variant">{content}</p>
    </motion.div>
  );
}
