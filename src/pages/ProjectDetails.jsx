import { useParams, Link } from 'react-router';
import { projectsData } from '../data/projectsData';
import { FaArrowLeft, FaExternalLinkAlt, FaGithub, FaCheckCircle, FaLightbulb } from 'react-icons/fa';

const ProjectDetails = () => {
  const { id } = useParams();
  const project = projectsData.find((p) => p.id === parseInt(id));

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Project Not Found</h1>
          <Link to="/" className="btn-primary">
            Go Back Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <section className="min-h-screen py-24 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <Link
          to="/#projects"
          className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 mb-8 transition-colors"
        >
          <FaArrowLeft />
          Back to Projects
        </Link>

        {/* Project Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
            {project.name}
          </h1>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech, index) => (
              <span
                key={index}
                className="bg-cyan-500/20 text-cyan-400 px-4 py-2 rounded-full text-sm font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Project Image */}
        <div className="mb-8 rounded-xl overflow-hidden border border-gray-700">
          <img
            src={project.image}
            alt={project.name}
            className="w-full h-64 md:h-96 object-cover"
          />
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-4 mb-8">
          <a
            href={project.liveLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-flex items-center gap-2"
          >
            <FaExternalLinkAlt />
            Live Demo
          </a>
          <a
            href={project.githubLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary inline-flex items-center gap-2"
          >
            <FaGithub />
            GitHub Repository
          </a>
        </div>

        {/* Description */}
        <div className="bg-secondary/50 p-6 md:p-8 rounded-xl mb-8 border border-gray-700">
          <h2 className="text-2xl font-bold text-white mb-4">About This Project</h2>
          <p className="text-gray-300 leading-relaxed">{project.fullDescription}</p>
        </div>

        {/* Challenges */}
        <div className="bg-secondary/50 p-6 md:p-8 rounded-xl mb-8 border border-gray-700">
          <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
            <FaCheckCircle className="text-cyan-400" />
            Challenges Faced
          </h2>
          <ul className="space-y-3">
            {project.challenges.map((challenge, index) => (
              <li key={index} className="flex items-start gap-3 text-gray-300">
                <span className="text-cyan-400 mt-1">▹</span>
                {challenge}
              </li>
            ))}
          </ul>
        </div>

        {/* Improvements */}
        <div className="bg-secondary/50 p-6 md:p-8 rounded-xl border border-gray-700">
          <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
            <FaLightbulb className="text-yellow-400" />
            Future Improvements
          </h2>
          <ul className="space-y-3">
            {project.improvements.map((improvement, index) => (
              <li key={index} className="flex items-start gap-3 text-gray-300">
                <span className="text-yellow-400 mt-1">▹</span>
                {improvement}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default ProjectDetails;