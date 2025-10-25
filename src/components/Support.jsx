import { personalInfo } from '../data/config';
import { KofiIcon } from './icons/SocialIcons';

export default function Support() {
  return (
    <section className="py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-gradient-to-br from-blue-900/30 to-cyan-900/30 backdrop-blur-sm rounded-2xl p-8 md:p-12 border-2 border-blue-500/40 card-hover">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <div className="p-5 bg-blue-600/20 rounded-full border border-blue-500/30 glow">
                <KofiIcon className="w-12 h-12 text-blue-400" />
              </div>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient">Support My Work</h2>
            <p className="text-gray-200 text-lg leading-relaxed max-w-2xl mx-auto mb-10">
              If you enjoy my content, streams, or projects, consider supporting me on Ko-fi.
              Your support helps me continue creating and improving!
            </p>
            <a
              href={personalInfo.social.kofi}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block py-4 px-10 bg-blue-600 hover:bg-blue-700 rounded-xl font-bold text-lg text-center transition-all hover:scale-105 glow"
            >
              Support on Ko-fi
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
