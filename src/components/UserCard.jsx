const UserCard = ({ user }) => {
  if (!user) return null;

  const handleVisitProfile = () => {
    window.open(user.profileUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="w-full max-w-md mx-auto mt-8 bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 overflow-hidden transform hover:scale-105 transition-transform duration-200">
      <div className="p-6">
        <div className="flex flex-col items-center text-center">
          <img
            src={user.avatar}
            alt={`${user.username}'s avatar`}
            className="w-24 h-24 rounded-full border-4 border-blue-500 dark:border-blue-400 mb-4"
            onError={(e) => {
              e.target.src = `https://ui-avatars.com/api/?name=${user.username}&background=6366f1&color=fff&size=128`;
            }}
          />
          
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            {user.username}
          </h2>
          
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            LeetCode Profile
          </p>
          
          <div className="flex space-x-3 w-full">
            <button
              onClick={handleVisitProfile}
              className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-4 rounded-xl transition-colors duration-200 flex items-center justify-center space-x-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
              <span>Visit Profile</span>
            </button>
          </div>
          
          <div className="mt-4 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg w-full">
            <p className="text-sm text-gray-600 dark:text-gray-400 break-all">
              {user.profileUrl}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserCard;
