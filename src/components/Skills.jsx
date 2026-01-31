import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaGitAlt, FaGithub, FaFigma
} from 'react-icons/fa';
import {
  SiTailwindcss, SiMongodb, SiExpress, SiTypescript, SiNextdotjs,
  SiFirebase, SiPostman
} from 'react-icons/si';

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const skillCategories = [
    {
      title: 'Frontend',
      skills: [
        { name: 'HTML5', icon: <FaHtml5 />, level: 95, color: '#E34F26' },
        { name: 'CSS3', icon: <FaCss3Alt />, level: 90, color: '#1572B6' },
        { name: 'JavaScript', icon: <FaJs />, level: 85, color: '#F7DF1E' },
        { name: 'React', icon: <FaReact />, level: 88, color: '#61DAFB' },
        { name: 'Tailwind', icon: <SiTailwindcss />, level: 92, color: '#06B6D4' },
        { name: 'TypeScript', icon: <SiTypescript />, level: 75, color: '#3178C6' },
        { name: 'Next.js', icon: <SiNextdotjs />, level: 70, color: '#000000' },
      ],
    },
    {
      title: 'Backend',
      skills: [
        { name: 'Node.js', icon: <FaNodeJs />, level: 80, color: '#339933' },
        { name: 'Express.js', icon: <SiExpress />, level: 78, color: '#000000' },
        { name: 'MongoDB', icon: <SiMongodb />, level: 82, color: '#47A248' },
        { name: 'Firebase', icon: <SiFirebase />, level: 75, color: '#FFCA28' },
      ],
    },
    {
      title: 'Tools & Others',
      skills: [
        { name: 'Git', icon: <FaGitAlt />, level: 85, color: '#F05032' },
        { name: 'GitHub', icon: <FaGithub />, level: 88, color: '#181717' },
        { name: 'Figma', icon: <FaFigma />, level: 70, color: '#F24E1E' },
        { name: 'Postman', icon: <SiPostman />, level: 80, color: '#FF6C37' },
      ],
    },
  ];

  return (
    <section id="skills" className="py-20 px-4" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="section-title"
        >
          My <span className="gradient-text">Skills</span>
        </motion.h2>

        <div className="space-y-12">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={catIndex}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: catIndex * 0.2 }}
            >
              <h3 className="text-2xl font-bold text-cyan-600 dark:text-cyan-400 mb-6 text-center md:text-left">
                {category.title}
              </h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {category.skills.map((skill, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.3, delay: catIndex * 0.1 + index * 0.05 }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="card-hover p-6"
                  >
                    <div className="flex items-center gap-4 mb-4">
                      <motion.div
                        className="text-3xl"
                        style={{ color: skill.color }}
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.5 }}
                      >
                        {skill.icon}
                      </motion.div>
                      <div>
                        <h4 className="font-semibold text-theme">{skill.name}</h4>
                        <p className="text-theme-secondary text-sm">{skill.level}%</p>
                      </div>
                    </div>
                    {/* Skill Bar */}
                    <div className="skill-bar-bg">
                      <motion.div
                        className="h-full rounded-full"
                        initial={{ width: 0 }}
                        animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
                        transition={{ duration: 1, delay: catIndex * 0.1 + index * 0.05 + 0.3 }}
                        style={{
                          background: `linear-gradient(90deg, ${skill.color}, #0ea5e9)`,
                        }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
