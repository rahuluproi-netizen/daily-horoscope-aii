import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

export default function Onboarding() {
  const navigate = useNavigate();

  return (
    <div className="w-full h-screen bg-surface flex items-center justify-center relative overflow-hidden bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-surface-low via-surface to-black p-6">
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
      
      <motion.div 
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="glass-card w-full max-w-md p-8 flex flex-col items-center text-center z-10"
      >
        <div className="w-16 h-16 rounded-full border border-primary/30 flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(233,195,73,0.1)]">
           <div className="w-6 h-6 border-t border-r border-primary/50 rotate-45"></div>
        </div>

        <h1 className="text-3xl font-serif glow-text mb-4">Discover Your Cosmic Path</h1>
        <p className="text-on-surface-variant font-sans mb-8">
          Personalized daily horoscopes driven by AI. Uncover insights into love, career, and your spiritual journey.
        </p>

        <button 
          onClick={() => navigate('/login')}
          className="w-full py-4 rounded-md bg-gradient-to-r from-primary to-primary-container text-on-primary font-bold shadow-[0_0_15px_rgba(233,195,73,0.3)] transition-all hover:scale-105 active:scale-95"
        >
          Get Started
        </button>

        <button 
          onClick={() => navigate('/login')}
          className="mt-4 text-primary text-sm font-semibold hover:underline"
        >
          I already have an account
        </button>
      </motion.div>
    </div>
  );
}
