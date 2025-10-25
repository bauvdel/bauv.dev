import { personalInfo } from '../data/config';
import { TwitchIcon, YouTubeIcon } from './icons/SocialIcons';
import { useYouTubeStats } from '../hooks/useYouTubeStats';
import { useTwitchStats } from '../hooks/useTwitchStats';

export default function Content() {
  const { subscribers } = useYouTubeStats();
  const { followers } = useTwitchStats();

  return (
    <section className="py-8 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold mb-4 text-gradient">Content</h2>
          <p className="text-gray-400 text-lg">
            Streaming, videos, and community
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Twitch Section */}
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-8 border border-gray-700 hover:border-purple-500/50 card-hover">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-14 h-14 bg-purple-600/20 rounded-xl flex items-center justify-center border border-purple-500/30">
                <TwitchIcon className="w-7 h-7 text-purple-400" />
              </div>
              <h3 className="text-2xl font-bold text-gradient">Twitch</h3>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Live streaming gaming, development, and creative content. Join the community for interactive sessions and good vibes. SOON™
            </p>
            <div className="space-y-4">
              <a
                href={personalInfo.social.twitch}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full py-3 px-6 bg-purple-600 hover:bg-purple-700 rounded-lg text-center font-semibold transition-all hover:scale-105"
              >
                Watch Live
              </a>
              {followers && (
                <div className="text-sm text-gray-400 text-center py-2 bg-purple-600/10 rounded-lg border border-purple-500/20">
                  {followers.toLocaleString()} followers
                </div>
              )}
            </div>
          </div>

          {/* YouTube Section */}
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-8 border border-gray-700 hover:border-red-500/50 card-hover">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-14 h-14 bg-red-600/20 rounded-xl flex items-center justify-center border border-red-500/30">
                <YouTubeIcon className="w-7 h-7 text-red-400" />
              </div>
              <h3 className="text-2xl font-bold text-gradient">YouTube</h3>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Tutorials, and project showcases. Subscribe for updates on new development projects and more! SOON™
            </p>
            <div className="space-y-4">
              <a
                href={personalInfo.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full py-3 px-6 bg-red-600 hover:bg-red-700 rounded-lg text-center font-semibold transition-all hover:scale-105"
              >
                View Channel
              </a>
              {subscribers && (
                <div className="text-sm text-gray-400 text-center py-2 bg-red-600/10 rounded-lg border border-red-500/20">
                  {subscribers.toLocaleString()} subscribers
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
