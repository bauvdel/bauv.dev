import { useGitHubRepos } from '../hooks/useGitHubRepos';
import { GitHubIcon } from './icons/SocialIcons';

function RepoCard({ repo }) {
  return (
    <a
      href={repo.html_url}
      target="_blank"
      rel="noopener noreferrer"
      className="block p-6 bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-700 hover:border-purple-500/50 card-hover group"
    >
      <div className="flex items-start justify-between mb-3">
        <h3 className="text-xl font-semibold text-white group-hover:text-gradient transition-all">
          {repo.name}
        </h3>
        {repo.stargazers_count > 0 && (
          <div className="flex items-center gap-1 text-yellow-400">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <span className="text-sm font-semibold">{repo.stargazers_count}</span>
          </div>
        )}
      </div>

      <p className="text-gray-400 text-sm mb-4 line-clamp-2 leading-relaxed">
        {repo.description || 'No description provided'}
      </p>

      <div className="flex items-center gap-4 text-xs text-gray-500">
        {repo.language && (
          <div className="flex items-center gap-1">
            <span className="w-3 h-3 rounded-full bg-gradient-to-br from-purple-500 to-indigo-500"></span>
            <span>{repo.language}</span>
          </div>
        )}
        {repo.forks_count > 0 && (
          <div className="flex items-center gap-1">
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 16 16">
              <path d="M5 5.372v.878c0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75v-.878a2.25 2.25 0 1 1 1.5 0v.878a2.25 2.25 0 0 1-2.25 2.25h-1.5v2.128a2.251 2.251 0 1 1-1.5 0V8.5h-1.5A2.25 2.25 0 0 1 3.5 6.25v-.878a2.25 2.25 0 1 1 1.5 0ZM5 3.25a.75.75 0 1 0-1.5 0 .75.75 0 0 0 1.5 0Zm6.75.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm-3 8.75a.75.75 0 1 0-1.5 0 .75.75 0 0 0 1.5 0Z" />
            </svg>
            <span>{repo.forks_count}</span>
          </div>
        )}
        <span className="text-gray-600">•</span>
        <span>Updated {new Date(repo.updated_at).toLocaleDateString()}</span>
      </div>
    </a>
  );
}

export default function Projects() {
  const { repos, loading, error } = useGitHubRepos('bauvdel');

  return (
    <section className="py-8 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold mb-4 text-gradient">Projects</h2>
          <p className="text-gray-400 text-lg">
            Open source projects and repositories
          </p>
        </div>

        {loading && (
          <div className="text-center py-12">
            <div className="inline-block w-8 h-8 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-gray-400 mt-4">Loading repositories...</p>
          </div>
        )}

        {error && (
          <div className="text-center py-12">
            <div className="inline-block p-4 bg-red-500/10 rounded-full mb-4">
              <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <p className="text-red-400">Error loading repositories: {error}</p>
          </div>
        )}

        {!loading && !error && repos.length > 0 && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {repos.map((repo) => (
              <RepoCard key={repo.id} repo={repo} />
            ))}
          </div>
        )}

        {!loading && !error && repos.length === 0 && (
          <div className="text-center py-12">
            <GitHubIcon className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <p className="text-gray-500">No repositories found</p>
          </div>
        )}
      </div>
    </section>
  );
}
