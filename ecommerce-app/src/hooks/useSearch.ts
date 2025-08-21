import { useState, useEffect, useCallback, useMemo } from 'react';
import type { Product } from '../types';
import { productAPI } from '../services/api';

interface UseSearchReturn {
  query: string;
  results: Product[];
  isLoading: boolean;
  error: string | null;
  setQuery: (query: string) => void;
  clearSearch: () => void;
  hasResults: boolean;
}

export function useSearch(debounceMs: number = 300): UseSearchReturn {
  const [query, setQueryState] = useState('');
  const [results, setResults] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Debounced search effect
  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      setError(null);
      return;
    }

    const timeoutId = setTimeout(async () => {
      setIsLoading(true);
      setError(null);
      
      try {
        const searchResults = await productAPI.search(query.trim());
        setResults(searchResults);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Search failed');
        setResults([]);
      } finally {
        setIsLoading(false);
      }
    }, debounceMs);

    return () => clearTimeout(timeoutId);
  }, [query, debounceMs]);

  const setQuery = useCallback((newQuery: string) => {
    setQueryState(newQuery);
  }, []);

  const clearSearch = useCallback(() => {
    setQueryState('');
    setResults([]);
    setError(null);
  }, []);

  const hasResults = useMemo(() => {
    return results.length > 0 && !isLoading && !error;
  }, [results.length, isLoading, error]);

  return {
    query,
    results,
    isLoading,
    error,
    setQuery,
    clearSearch,
    hasResults,
  };
}
