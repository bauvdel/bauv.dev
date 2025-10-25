import { personalInfo } from '../data/config';
import { StJudeLogo } from './icons/SocialIcons';

export default function StJude() {
  const charity = personalInfo.charity;
  const totalRaised = charity.totalRaised;

  return (
    <section className="py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-gradient-to-br from-red-900/30 to-pink-900/30 backdrop-blur-sm rounded-2xl p-8 md:p-12 border-2 border-red-500/40 card-hover">
          <div className="text-center mb-8">
            <div className="inline-block mb-6">
              <StJudeLogo className="h-16 md:h-20" />
            </div>
            <p className="text-2xl text-red-300 font-semibold">{charity.role}</p>
          </div>

          <div className="text-center mb-10">
            <p className="text-3xl font-bold text-red-300 mb-6">
              {charity.mission}
            </p>
            <p className="text-gray-200 text-lg leading-relaxed max-w-2xl mx-auto">
              Supporting children and families in their fight against pediatric cancer and other life-threatening diseases.
              Every donation helps fund groundbreaking research and provide free treatment.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
            <a
              href={charity.donationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="py-4 px-10 bg-red-600 hover:bg-red-700 rounded-xl font-bold text-lg text-center transition-all hover:scale-105 glow"
            >
              Donate Now
            </a>
            <a
              href="https://www.stjude.org"
              target="_blank"
              rel="noopener noreferrer"
              className="py-4 px-10 bg-gray-800/70 hover:bg-gray-700/70 backdrop-blur-sm rounded-xl font-bold text-lg text-center transition-all hover:scale-105 border border-gray-600"
            >
              Learn More
            </a>
          </div>

          {totalRaised > 0 && (
            <div className="mb-10 text-center">
              <div className="inline-block p-6 bg-red-600/20 rounded-2xl border-2 border-red-500/40">
                <div className="text-5xl md:text-6xl font-bold text-red-300 mb-2">
                  ${totalRaised.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </div>
                <div className="text-lg text-gray-300 font-semibold">Total Raised for St. Jude</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
