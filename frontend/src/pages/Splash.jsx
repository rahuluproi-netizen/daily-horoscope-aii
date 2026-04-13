import { motion } from 'framer-motion';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Splash() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/onboarding');
    }, 2500);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="w-full h-screen bg-surface flex items-center justify-center relative overflow-hidden bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-surface-low via-surface to-black">
      {/* Nebula elements */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-secondary/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="z-10 flex flex-col items-center"
      >
        {/* Constellation Logo placeholder */}
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="w-32 h-32 rounded-full border border-primary/30 flex items-center justify-center relative shadow-[0_0_40px_rgba(233,195,73,0.2)]"
        >
          <div className="absolute w-20 h-20 border-t border-r border-primary/50 rotate-45"></div>
          <div className="absolute w-2 h-2 bg-primary rounded-full top-4 left-10 shadow-[0_0_10px_#e9c349]"></div>
          <div className="absolute w-3 h-3 bg-primary rounded-full bottom-8 right-6 shadow-[0_0_15px_#e9c349]"></div>
          <div className="absolute w-2 h-2 bg-primary rounded-full top-16 left-6 shadow-[0_0_10px_#e9c349]"></div>
          {/* Path connecting stars */}
          <svg className="absolute inset-0 w-full h-full p-6" viewBox="0 0 100 100">
            <path d="M 40,10 L 70,60 L 20,50 Z" fill="none" stroke="rgba(233, 195, 73, 0.4)" strokeWidth="1" />
          </svg>
        </motion.div>
      </motion.div>
    </div>
  );
}
