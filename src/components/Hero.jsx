import { personalInfo } from '../data/config';
import { GitHubIcon, TwitchIcon, YouTubeIcon, TwitterIcon } from './icons/SocialIcons';
import { useTwitchStats } from '../hooks/useTwitchStats';
import { useYouTubeStats } from '../hooks/useYouTubeStats';
import { useState, useEffect } from 'react';

export default function Hero() {
  const { followers } = useTwitchStats();
  const { subscribers } = useYouTubeStats();
  const [showDev, setShowDev] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setShowDev((prev) => !prev);
    }, 3000); // Switch every 3 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="flex items-center justify-center px-4 py-16 relative overflow-hidden">
      {/* Animated background accent */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-48 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 -right-48 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10 fade-in">
        {/* Logo */}
        <div className="mb-8 flex justify-center">
          <img
            src="/logo.png"
            alt="bauvdel logo"
            className="w-32 h-32 object-contain glow rounded-2xl"
          />
        </div>

        <h1 className="text-6xl md:text-8xl font-bold mb-6">
          <span className="text-gradient">bauv</span><span className="relative inline-block w-fit">
            <span
              className={`text-gradient absolute left-0 top-0 transition-opacity duration-700 ${showDev ? 'opacity-0' : 'opacity-100'}`}
            >
              .del
            </span>
            <span
              className={`text-gradient transition-opacity duration-700 ${showDev ? 'opacity-100' : 'opacity-0'}`}
            >
              .dev
            </span>
          </span>
        </h1>

        <p className="text-2xl md:text-3xl text-gray-300 mb-4 font-light">
          {personalInfo.tagline}
        </p>

        <p className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed">
          {personalInfo.bio}
        </p>

        <div className="flex flex-wrap justify-center gap-4 mb-16">
          <a
            href={personalInfo.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group px-6 py-3 bg-gray-800/50 hover:bg-gray-700/50 backdrop-blur-sm rounded-xl transition-all flex items-center gap-2 border border-gray-700 hover:border-gray-600 card-hover"
          >
            <GitHubIcon className="w-5 h-5" />
            <span>GitHub</span>
          </a>
          <a
            href={personalInfo.social.twitch}
            target="_blank"
            rel="noopener noreferrer"
            className="group px-6 py-3 bg-purple-600/20 hover:bg-purple-600/30 backdrop-blur-sm rounded-xl transition-all flex items-center gap-2 border border-purple-500/30 hover:border-purple-500/50 card-hover"
          >
            <TwitchIcon className="w-5 h-5 text-purple-400" />
            <span>Twitch</span>
          </a>
          <a
            href={personalInfo.social.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="group px-6 py-3 bg-red-600/20 hover:bg-red-600/30 backdrop-blur-sm rounded-xl transition-all flex items-center gap-2 border border-red-500/30 hover:border-red-500/50 card-hover"
          >
            <YouTubeIcon className="w-5 h-5 text-red-400" />
            <span>YouTube</span>
          </a>
          <a
            href={personalInfo.social.twitter}
            target="_blank"
            rel="noopener noreferrer"
            className="group px-6 py-3 bg-blue-600/20 hover:bg-blue-600/30 backdrop-blur-sm rounded-xl transition-all flex items-center gap-2 border border-blue-500/30 hover:border-blue-500/50 card-hover"
          >
            <TwitterIcon className="w-5 h-5 text-blue-400" />
            <span>Twitter</span>
          </a>
        </div>

        <div className="grid grid-cols-3 gap-3 sm:gap-6 md:gap-8 max-w-xl mx-auto">
          <div className="p-3 sm:p-4 rounded-xl bg-purple-600/10 backdrop-blur-sm border border-purple-500/20">
            <div className="text-3xl sm:text-4xl font-bold text-gradient mb-1">
              {followers ?? personalInfo.stats.followers}
            </div>
            <div className="text-xs sm:text-sm text-gray-400">Followers</div>
          </div>
          <div className="p-3 sm:p-4 rounded-xl bg-red-600/10 backdrop-blur-sm border border-red-500/20">
            <div className="text-3xl sm:text-4xl font-bold text-gradient mb-1">
              {subscribers ?? personalInfo.stats.subscribers}
            </div>
            <div className="text-xs sm:text-sm text-gray-400">Subscribers</div>
          </div>
          <div className="p-3 sm:p-4 rounded-xl bg-yellow-600/10 backdrop-blur-sm border border-yellow-500/20">
            <div className="text-3xl sm:text-4xl font-bold text-gradient mb-1">{personalInfo.stats.pizza}</div>
            <div className="text-xs sm:text-sm text-gray-400">Pizza</div>
          </div>
        </div>
      </div>
    </section>
  );
}
