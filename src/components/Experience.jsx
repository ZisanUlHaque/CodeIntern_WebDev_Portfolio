import { FaBriefcase } from 'react-icons/fa';

const Experience = () => {
  const experiences = [
    {
      title: "Frontend / MERN Stack Developer — Academic & Personal Projects",
      company: "Laa Tech",
      location: "Dhaka, Bangladesh",
      period: "Aug 2025 - Present",
      type: "Full-time",
      responsibilities: [
        "Developed and maintained responsive web applications using React and Tailwind CSS",
        "Collaborated with UI/UX designers to implement pixel-perfect designs",
        "Optimized application performance resulting in 40% faster load times",
        "Participated in code reviews and mentored junior developers"
      ]
    },
    {
      title: "Web Development Intern",
      company: "Tech Solutions",
      location: "Remote",
      period: "Jan 2024 - Jul 2025",
      type: "Internship",
      responsibilities: [
        "Built reusable React components for the company's design system",
        "Integrated RESTful APIs with frontend applications",
        "Learned and implemented best practices for version control using Git",
        "Assisted in debugging and fixing issues in production"
      ]
    }
  ];

  return (
    <section id="experience" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="section-title">
          Work <span className="gradient-text">Experience</span>
        </h2>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="bg-secondary/50 p-6 md:p-8 rounded-xl border border-gray-700 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-cyan-500/20 rounded-xl flex items-center justify-center text-cyan-400 flex-shrink-0">
                    <FaBriefcase size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">{exp.title}</h3>
                    <p className="text-cyan-400">{exp.company}</p>
                    <p className="text-gray-400 text-sm">{exp.location}</p>
                  </div>
                </div>
                <div className="mt-4 md:mt-0 text-right">
                  <span className="bg-cyan-500/10 text-cyan-400 px-4 py-1 rounded-full text-sm">
                    {exp.type}
                  </span>
                  <p className="text-gray-400 text-sm mt-2">{exp.period}</p>
                </div>
              </div>

              <ul className="space-y-2 ml-16">
                {exp.responsibilities.map((resp, i) => (
                  <li key={i} className="text-gray-300 flex items-start gap-2">
                    <span className="text-cyan-400 mt-1">▹</span>
                    {resp}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* No Experience Message (Alternative) */}
        {experiences.length === 0 && (
          <div className="text-center py-12">
            <FaBriefcase className="text-6xl text-gray-600 mx-auto mb-4" />
            <p className="text-gray-400 text-lg">
              Currently seeking my first professional opportunity. 
              <br />Check out my projects below to see what I can do!
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Experience;