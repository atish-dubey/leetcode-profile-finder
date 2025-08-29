import { useTheme } from './hooks/useTheme';
import { useSearch } from './hooks/useSearch';
import ThemeToggle from './components/ThemeToggle';
import SearchBox from './components/SearchBox';
import UserCard from './components/UserCard';
import RecentSearches from './components/RecentSearches';

function App() {
  useTheme(); // Initialize theme
  
  const {
    query,
    setQuery,
    suggestions,
    selectedUser,
    recentSearches,
    error,
    selectUser,
    clearSearch,
    selectFromRecent
  } = useSearch();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 transition-colors duration-300">
      <ThemeToggle />
      
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 bg-clip-text text-transparent mb-4">
            LeetCode Account Finder
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Discover and explore LeetCode profiles with ease. Search for usernames and view profile information instantly.
          </p>
        </div>

        <SearchBox
          query={query}
          setQuery={setQuery}
          suggestions={suggestions}
          onSelectUser={selectUser}
          onClear={clearSearch}
          error={error}
        />

        <UserCard user={selectedUser} />

        <RecentSearches
          recentSearches={recentSearches}
          onSelectRecent={selectFromRecent}
        />

        <footer className="text-center mt-16 text-gray-500 dark:text-gray-400">
          <p className="text-sm">
            Built with React + Vite + Tailwind CSS
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;
