'use client';

import { useState, useEffect, useCallback, useRef } from 'react';

const MAX_RETRIES = 5;
const BASE_DELAY = 1000;

/**
 * A resumable hook to fetch all pages from a paginated API endpoint.
 * Handles Rate Limiting (429) and Intermittent Failures (500/503) with exponential backoff.
 */
export function useFetchAllPages(endpoint: string, sessionKey: string) {
  const [data, setData] = useState<any[]>([]);
  const [isComplete, setIsComplete] = useState(false);
  const [isFetching, setIsFetching] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Use a ref to track if a fetch is currently in progress to avoid double-triggers
  const isFetchingRef = useRef(false);

  /**
   * Fetches a single batch (page) with exponential backoff and 429 handling.

   */
  const fetchSingleBatch = useCallback(
    async (pageNumber: number, attempt = 0): Promise<any> => {
      try {
        const res = await fetch(`${endpoint}?page=${pageNumber}`);

        if (res.status === 429) {
          const delay = BASE_DELAY * Math.pow(2, attempt) + 2000;
          console.warn(`Rate limited (429) on page ${pageNumber}. Retrying in ${delay}ms...`);
          await new Promise((resolve) => setTimeout(resolve, delay));
          return fetchSingleBatch(pageNumber, attempt + 1);
        }

        if (!res.ok) {
          if (attempt < MAX_RETRIES && (res.status >= 500 || res.status === 503)) {
            const delay = BASE_DELAY * Math.pow(2, attempt);
            console.warn(
              `Server error (${res.status}) on page ${pageNumber}. Attempt ${attempt + 1}/${MAX_RETRIES}. Retrying in ${delay}ms...`
            );
            await new Promise((resolve) => setTimeout(resolve, delay));
            return fetchSingleBatch(pageNumber, attempt + 1);
          }
          throw new Error(`API failed with status: ${res.status}`);
        }

        return await res.json();
      } catch (e) {
        if (attempt < MAX_RETRIES) {
          const delay = BASE_DELAY * Math.pow(2, attempt);
          await new Promise((resolve) => setTimeout(resolve, delay));
          return fetchSingleBatch(pageNumber, attempt + 1);
        }
        throw e;
      }
    },
    [endpoint]
  );

  /**
   * The main loop that fetches pages until no more are available.
   */
  const startRecursiveFetch = useCallback(
    async (startPage: number, initialData: any[]) => {
      if (isFetchingRef.current) return;
      isFetchingRef.current = true;

      setIsFetching(true);
      let accumulatedData = [...initialData];
      let currentPage = startPage;
      let hasMoreBatches = true;

      try {
        while (hasMoreBatches) {
          const result = await fetchSingleBatch(currentPage);

          const newRecords = Array.isArray(result.data)
            ? result.data
            : Array.isArray(result.patients)
              ? result.patients
              : Array.isArray(result)
                ? result
                : [];

          if (newRecords.length > 0) {
            accumulatedData = [...accumulatedData, ...newRecords];
            setData([...accumulatedData]);
          }

          const pagination = result.pagination || {};
          hasMoreBatches = pagination.hasNext || (pagination.totalPages && currentPage < pagination.totalPages);

          sessionStorage.setItem(
            sessionKey,
            JSON.stringify({
              data: accumulatedData,
              isComplete: !hasMoreBatches,
              lastPage: currentPage,
            })
          );

          if (hasMoreBatches) {
            currentPage++;
            await new Promise((resolve) => setTimeout(resolve, 300));
          }
        }
        setIsComplete(true);
        setError(null);
      } catch (err: any) {
        console.error('Fetch loop failed:', err);
        setError('Connection issues detected. Please check your network or refresh to resume.');
      } finally {
        setIsFetching(false);
        isFetchingRef.current = false;
      }
    },
    [fetchSingleBatch, sessionKey]
  );

  const clearSession = useCallback(() => {
    sessionStorage.removeItem(sessionKey);
    setData([]);
    setIsComplete(false);
    setIsFetching(true);
    setError(null);
    isFetchingRef.current = false; // Reset the ref to allow a new fetch, a flag basically
    startRecursiveFetch(1, []);
  }, [sessionKey, startRecursiveFetch]);

  useEffect(() => {
    const cached = sessionStorage.getItem(sessionKey);
    if (cached) {
      const parsed = JSON.parse(cached);
      setData(parsed.data || []);
      setIsComplete(parsed.isComplete || false);

      if (parsed.isComplete) {
        setIsFetching(false);
      } else {
        const resumePage = (parsed.lastPage || 0) + 1;
        startRecursiveFetch(resumePage, parsed.data || []);
      }
    } else {
      startRecursiveFetch(1, []);
    }
  }, [startRecursiveFetch, sessionKey]);

  return {
    data,
    isComplete,
    isFetching,
    error,
    clearSession,
  };
}
