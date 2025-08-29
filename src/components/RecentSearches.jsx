const RecentSearches = ({ recentSearches, onSelectRecent }) => {
  if (recentSearches.length === 0) return null;

  return (
    <div className="w-full max-w-md mx-auto mt-8">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 text-center">
        Recent Searches
      </h3>
      
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
        {recentSearches.map((username, index) => (
          <button
            key={index}
            onClick={() => onSelectRecent(username)}
            className="w-full px-4 py-3 text-left hover:bg-gray-50 dark:hover:bg-gray-700 border-b border-gray-100 dark:border-gray-700 last:border-b-0 transition-colors"
          >
            <div className="flex items-center space-x-3">
              <img
                src={`https://ui-avatars.com/api/?name=${username}&background=random&size=32`}
                alt={username}
                className="w-8 h-8 rounded-full"
              />
              <span className="text-gray-900 dark:text-white">{username}</span>
              <svg className="w-4 h-4 text-gray-400 ml-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default RecentSearches;
