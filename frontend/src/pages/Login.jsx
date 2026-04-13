import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';

export default function Login() {
  const navigate = useNavigate();
  const setToken = useAppStore(state => state.setToken);
  const setUser = useAppStore(state => state.setUser);
  const [isLogin, setIsLogin] = useState(true);

  // Form State
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [zodiacSign, setZodiacSign] = useState('Aries');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Quick local mock authentication for UI display
    setTimeout(() => {
        setToken('mock-token');
        setUser({ email, zodiacSign });
        setLoading(false);
        navigate('/dashboard');
    }, 1000);
  };

  return (
    <div className="w-full h-screen bg-surface flex flex-col items-center justify-center relative p-6">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-card w-full max-w-md p-8 z-10"
      >
        <h2 className="text-2xl font-serif text-center mb-6 glow-text">
          {isLogin ? 'Welcome Back' : 'Join the Cosmos'}
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col space-y-4">
          <input 
            type="email" 
            placeholder="Email Address" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-surface-low border-b border-outline-variant/30 text-on-surface p-3 outline-none focus:border-primary transition-colors"
            required
          />
          <input 
            type="password" 
            placeholder="Password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-surface-low border-b border-outline-variant/30 text-on-surface p-3 outline-none focus:border-primary transition-colors"
            required
          />

          {!isLogin && (
            <select 
              value={zodiacSign}
              onChange={(e) => setZodiacSign(e.target.value)}
              className="w-full bg-surface-low border-b border-outline-variant/30 text-on-surface p-3 outline-none focus:border-primary transition-colors"
            >
              {['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'].map(sign => (
                <option key={sign} value={sign}>{sign}</option>
              ))}
            </select>
          )}

          <button 
            type="submit" 
            disabled={loading}
            className="w-full mt-4 py-3 rounded-md bg-gradient-to-r from-primary to-primary-container text-on-primary font-bold shadow-[0_0_10px_rgba(233,195,73,0.3)] hover:brightness-110 active:scale-95 disabled:opacity-50"
          >
            {loading ? 'Aligning Stars...' : (isLogin ? 'Sign In' : 'Create Account')}
          </button>
        </form>

        <p className="text-center mt-6 text-on-surface-variant text-sm">
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <button 
            onClick={() => setIsLogin(!isLogin)} 
            className="text-primary hover:underline ml-1"
          >
            {isLogin ? 'Sign Up' : 'Sign In'}
          </button>
        </p>
      </motion.div>
    </div>
  );
}
