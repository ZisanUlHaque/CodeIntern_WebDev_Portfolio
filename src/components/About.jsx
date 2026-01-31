import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { FaCode, FaLaptopCode, FaGamepad, FaMusic, FaArtstation } from 'react-icons/fa';


const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const highlights = [
    { icon: <FaCode />, title: '3+ Years', subtitle: 'Coding Experience' },
    { icon: <FaLaptopCode />, title: '20+', subtitle: 'Projects Completed' },
    { icon: <FaArtstation />, title: 'Art', subtitle: 'Hobby' },
    { icon: <FaMusic />, title: 'Music', subtitle: 'Passion' },
  ];

  return (
    <section id="about" className="py-20 px-4 bg-theme-section" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="section-title"
        >
          About <span className="gradient-text">Me</span>
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl blur opacity-20 dark:opacity-30" />
            <img
              src='https://i.ibb.co.com/wZHMPh0V/secret-study-tips-768x432.jpg'
              alt="About Me"
              className="relative rounded-2xl w-full max-w-md mx-auto shadow-xl"
            />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h3 className="text-2xl font-bold mb-4 text-cyan-600 dark:text-cyan-400">
              A Passionate Developer Who Loves to Create
            </h3>

            <div className="space-y-4 text-theme-secondary leading-relaxed">
              <p>
                <span className="text-theme font-semibold">My Programming Journey:</span> I started my coding journey 3 years ago with HTML and CSS,
                fascinated by how lines of code could create beautiful websites.
              </p>

              <p>
                <span className="text-theme font-semibold">What I Love Doing:</span> I'm passionate about building responsive, user-friendly web applications
                that solve real-world problems.
              </p>

              <p>
                <span className="text-theme font-semibold">Beyond Coding:</span> When I'm not coding, you'll find me playing video games,
                listening to music, or exploring new technologies.
              </p>

              <p>
                <span className="text-theme font-semibold">My Personality:</span> I'm a curious, detail-oriented person who loves solving puzzles.
                I'm a team player who values collaboration.
              </p>
            </div>

            {/* Highlights */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8">
              {highlights.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="card p-4 text-center"
                >
                  <div className="text-cyan-500 text-2xl mb-2 flex justify-center">
                    {item.icon}
                  </div>
                  <h4 className="text-theme font-bold">{item.title}</h4>
                  <p className="text-theme-secondary text-sm">{item.subtitle}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;