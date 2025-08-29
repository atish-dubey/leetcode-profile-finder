import { useState, useEffect } from 'react';

// Mock LeetCode usernames for autocomplete
const mockUsers = [
  'leetcode', 'algorithm_master', 'coding_ninja', 'data_structures_pro', 'dynamic_programming',
  'graph_theory', 'binary_search_expert', 'tree_traversal', 'sorting_algorithms', 'hash_table_hero',
  'recursion_master', 'greedy_algorithms', 'backtracking_pro', 'sliding_window', 'two_pointers',
  'stack_queue_expert', 'linked_list_pro', 'array_manipulation', 'string_processing', 'bit_manipulation'
];

export const useSearch = () => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [recentSearches, setRecentSearches] = useState(() => {
    const saved = localStorage.getItem('leetcode-recent-searches');
    return saved ? JSON.parse(saved) : [];
  });
  const [error, setError] = useState('');

  useEffect(() => {
    if (query.length > 0) {
      const filtered = mockUsers.filter(user => 
        user.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 5);
      setSuggestions(filtered);
    } else {
      setSuggestions([]);
    }
  }, [query]);

  const selectUser = (username) => {
    if (!username.trim()) {
      setError('Please enter a valid username');
      return;
    }

    setError('');
    setQuery(username);
    setSuggestions([]);
    
    // Create user object with basic data only
    const user = {
      username: username,
      avatar: `https://ui-avatars.com/api/?name=${username}&background=random&size=128`,
      profileUrl: `https://leetcode.com/${username}`,
      timestamp: Date.now()
    };
    
    setSelectedUser(user);
    
    // Update recent searches
    const updatedRecent = [username, ...recentSearches.filter(u => u !== username)].slice(0, 5);
    setRecentSearches(updatedRecent);
    localStorage.setItem('leetcode-recent-searches', JSON.stringify(updatedRecent));
  };

  const clearSearch = () => {
    setQuery('');
    setSuggestions([]);
    setSelectedUser(null);
    setError('');
  };

  const selectFromRecent = (username) => {
    selectUser(username);
  };

  return {
    query,
    setQuery,
    suggestions,
    selectedUser,
    recentSearches,
    error,
    selectUser,
    clearSearch,
    selectFromRecent
  };
};
