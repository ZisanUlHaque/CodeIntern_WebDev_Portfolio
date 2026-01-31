import { FaGraduationCap, FaUniversity, FaSchool } from 'react-icons/fa';

const Education = () => {
  const educationData = [
    {
      icon: <FaGraduationCap />,
      degree: "Bachelor of Science in Computer Science",
      institution: "Pundra University of Science & Technology (PUB)",
      year: "2024 - Present",
      description: "Specialized in Software Engineering with focus on web technologies. Maintained CGPA of 3.8/4.0. Active member of programming club.",
      achievements: ["Dean's List", "Best Project Award", "Hackathon Winner"]
    },
    {
      icon: <FaUniversity />,
      degree: "Higher Secondary Certificate (HSC)",
      institution: "Police Lines school & College Bogura",
      year: "2019 - 2021",
      description: "Science group with focus on Mathematics and Physics. Achieved GPA 5.0/5.0.",
      achievements: ["Board Merit Scholarship", "Science Fair Champion"]
    },
    {
      icon: <FaSchool />,
      degree: "Secondary School Certificate (SSC)",
      institution: "Subil High School",
      year: "2019",
      description: "Science group. Achieved GPA 5.0/5.0.",
      achievements: ["School Topper", "Math Olympiad Bronze"]
    }
  ];

  return (
    <section id="education" className="py-20 px-4 bg-secondary/30">
      <div className="max-w-4xl mx-auto">
        <h2 className="section-title">
          <span className="gradient-text">Education</span>
        </h2>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 w-1 h-full bg-gradient-to-b from-cyan-500 to-blue-500 rounded-full"></div>

          {educationData.map((edu, index) => (
            <div
              key={index}
              className={`relative flex flex-col md:flex-row gap-8 mb-12 ${
                index % 2 === 0 ? 'md:flex-row-reverse' : ''
              }`}
            >
              {/* Timeline Dot */}
              <div className="absolute left-0 md:left-1/2 transform -translate-x-1/2 w-12 h-12 bg-dark border-4 border-cyan-500 rounded-full flex items-center justify-center text-cyan-400 z-10">
                {edu.icon}
              </div>

              {/* Content Card */}
              <div className={`ml-16 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pr-16' : 'md:pl-16'}`}>
                <div className="bg-dark/80 p-6 rounded-xl border border-gray-700 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10">
                  <span className="text-cyan-400 text-sm font-medium">{edu.year}</span>
                  <h3 className="text-xl font-bold text-white mt-2">{edu.degree}</h3>
                  <h4 className="text-gray-400 mb-3">{edu.institution}</h4>
                  <p className="text-gray-300 text-sm mb-4">{edu.description}</p>
                  
                  {/* Achievements */}
                  <div className="flex flex-wrap gap-2">
                    {edu.achievements.map((achievement, i) => (
                      <span
                        key={i}
                        className="bg-cyan-500/10 text-cyan-400 px-3 py-1 rounded-full text-xs"
                      >
                        {achievement}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;