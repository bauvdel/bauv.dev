import { personalInfo } from '../data/config';
import { GitHubIcon, TwitchIcon, YouTubeIcon, TwitterIcon } from './icons/SocialIcons';

export default function Footer() {
  return (
    <footer className="py-16 px-4 border-t border-gray-800/50 relative">
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-t from-purple-900/5 to-transparent pointer-events-none"></div>

      <div className="max-w-6xl mx-auto relative">
        <div className="grid md:grid-cols-3 gap-10 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/logo.png"
                alt="bauvdel logo"
                className="w-10 h-10 object-contain"
              />
              <h3 className="text-2xl font-bold text-gradient">{personalInfo.name}</h3>
            </div>
            <p className="text-gray-400 mb-3 leading-relaxed">
              {personalInfo.tagline}
            </p>
            <p className="text-gray-500 text-sm flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {personalInfo.location}
            </p>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4 text-gradient">Connect</h4>
            <div className="space-y-3">
              <a
                href={personalInfo.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors group"
              >
                <GitHubIcon className="w-5 h-5 group-hover:text-purple-400 transition-colors" />
                <span>GitHub</span>
              </a>
              <a
                href={personalInfo.social.twitch}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors group"
              >
                <TwitchIcon className="w-5 h-5 group-hover:text-purple-400 transition-colors" />
                <span>Twitch</span>
              </a>
              <a
                href={personalInfo.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors group"
              >
                <YouTubeIcon className="w-5 h-5 group-hover:text-red-400 transition-colors" />
                <span>YouTube</span>
              </a>
              <a
                href={personalInfo.social.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors group"
              >
                <TwitterIcon className="w-5 h-5 group-hover:text-blue-400 transition-colors" />
                <span>Twitter</span>
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4 text-gradient">Affiliations</h4>
            <div className="space-y-3">
              {personalInfo.affiliations.map((affiliation, index) => (
                <a
                  key={index}
                  href={affiliation.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors group"
                >
                  <svg className="w-4 h-4 group-hover:text-purple-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  <span>{affiliation.name}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-800/50 text-center">
          <p className="text-gray-400 mb-2">
            © {new Date().getFullYear()} <span className="text-gradient font-semibold">{personalInfo.name}</span>
          </p>
          <p className="text-gray-500 text-sm">
            Built with <span className="text-purple-400">React</span> + <span className="text-purple-400">Vite</span> + <span className="text-purple-400">Tailwind CSS</span> • Hosted on <span className="text-orange-400">Cloudflare Pages</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
