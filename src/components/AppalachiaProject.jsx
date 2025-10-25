import { personalInfo } from '../data/config';
import { GitHubIcon, DiscordIcon } from './icons/SocialIcons';

export default function AppalachiaProject() {
  const project = personalInfo.featuredProject;

  return (
    <section className="py-8 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <div className="bg-gradient-to-br from-green-900/20 to-emerald-900/20 backdrop-blur-sm rounded-2xl overflow-hidden border border-green-500/30 card-hover">
          <div className="p-8 md:p-12">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-20 h-20">
                <img
                  src="/appalachia/logo.png"
                  alt="Appalachia Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <h2 className="text-4xl md:text-5xl font-bold text-gradient mb-2">{project.name}</h2>
                <p className="text-gray-300 italic text-lg">{project.tagline}</p>
              </div>
            </div>

            <p className="text-lg text-gray-300 mb-10 leading-relaxed">
              {project.description}
            </p>

            <div className="grid md:grid-cols-2 gap-8 mb-10">
              <div>
                <h3 className="text-2xl font-bold mb-4 text-green-400">Features</h3>
                <ul className="space-y-3">
                  {project.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="mt-1">
                        <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <span className="text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-2xl font-bold mb-4 text-green-400">Links</h3>
                <div className="space-y-3">
                  <a
                    href={project.links.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 bg-gray-800/50 hover:bg-gray-700/50 rounded-lg transition-all group border border-gray-700 hover:border-green-500/50"
                  >
                    <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                    </svg>
                    <span className="text-gray-200 group-hover:text-white transition-colors">Official Website</span>
                  </a>
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 bg-gray-800/50 hover:bg-gray-700/50 rounded-lg transition-all group border border-gray-700 hover:border-green-500/50"
                  >
                    <GitHubIcon className="w-5 h-5 text-green-400" />
                    <span className="text-gray-200 group-hover:text-white transition-colors">GitHub Repository</span>
                  </a>
                  <a
                    href={project.links.discord}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 bg-gray-800/50 hover:bg-gray-700/50 rounded-lg transition-all group border border-gray-700 hover:border-green-500/50"
                  >
                    <DiscordIcon className="w-5 h-5 text-green-400" />
                    <span className="text-gray-200 group-hover:text-white transition-colors">Discord Community</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="mb-10">
              <h3 className="text-2xl font-bold mb-6 text-green-400">Screenshots</h3>
              <div className="grid md:grid-cols-3 gap-4">
                {project.screenshots.map((screenshot, index) => (
                  <div
                    key={index}
                    className="group relative overflow-hidden rounded-xl border border-green-500/30 hover:border-green-500/60 transition-all"
                  >
                    <img
                      src={screenshot}
                      alt={`Appalachia Map Screenshot ${index + 1}`}
                      className="w-full h-64 object-cover transform group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-8 border-t border-green-500/20 text-center">
              <a
                href={project.links.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block py-4 px-8 bg-green-600 hover:bg-green-700 rounded-xl font-bold text-lg transition-all hover:scale-105 glow"
              >
                Explore Appalachia
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
