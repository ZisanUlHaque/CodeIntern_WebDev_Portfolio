import { motion } from 'framer-motion';

const Loader = () => {
  const containerVariants = {
    initial: { opacity: 1 },
    exit: {
      opacity: 0,
      transition: { duration: 0.5, ease: "easeInOut" }
    }
  };

  const letterVariants = {
    initial: { y: 0 },
    animate: {
      y: [-20, 0, -20],
      transition: {
        duration: 1.5,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  const letters = "LOADING".split("");

  return (
    <motion.div
      variants={containerVariants}
      initial="initial"
      exit="exit"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-dark"
    >
      <div className="relative">
        {/* Animated Background Circles */}
        <motion.div
          className="absolute -inset-20 flex items-center justify-center"
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        >
          <div className="w-40 h-40 border-4 border-cyan-500/30 border-t-cyan-500 rounded-full"></div>
        </motion.div>
        
        <motion.div
          className="absolute -inset-20 flex items-center justify-center"
          animate={{ rotate: -360 }}
          transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
        >
          <div className="w-32 h-32 border-4 border-blue-500/30 border-b-blue-500 rounded-full"></div>
        </motion.div>

        {/* Logo/Text */}
        <div className="relative z-10 text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, type: "spring" }}
            className="text-5xl font-bold gradient-text mb-4"
          >
            Portfolio
          </motion.div>
          
          {/* Loading Text Animation */}
          <div className="flex justify-center gap-1">
            {letters.map((letter, index) => (
              <motion.span
                key={index}
                variants={letterVariants}
                initial="initial"
                animate="animate"
                custom={index}
                style={{ animationDelay: `${index * 0.1}s` }}
                className="text-cyan-400 text-lg font-medium"
              >
                {letter}
              </motion.span>
            ))}
          </div>

          {/* Progress Dots */}
          <div className="flex justify-center gap-2 mt-6">
            {[0, 1, 2].map((dot) => (
              <motion.div
                key={dot}
                className="w-3 h-3 bg-cyan-500 rounded-full"
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 1,
                  repeat: Infinity,
                  delay: dot * 0.2,
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Loader;