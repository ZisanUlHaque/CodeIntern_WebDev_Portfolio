import { motion } from 'framer-motion';
import { FaSun, FaMoon } from 'react-icons/fa';
import { useTheme } from '../context/ThemeContext';

const ThemeToggle = () => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <motion.button
      onClick={toggleTheme}
      className="relative w-14 h-7 bg-secondary dark:bg-gray-700 light:bg-gray-300 rounded-full p-1 transition-colors duration-300"
      whileTap={{ scale: 0.95 }}
    >
      <motion.div
        className="w-5 h-5 rounded-full bg-cyan-500 flex items-center justify-center"
        animate={{
          x: isDark ? 0 : 28,
        }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
      >
        {isDark ? (
          <FaMoon size={12} className="text-white" />
        ) : (
          <FaSun size={12} className="text-white" />
        )}
      </motion.div>
    </motion.button>
  );
};

export default ThemeToggle;