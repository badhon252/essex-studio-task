import { useState, useEffect } from 'react';
import { restaurantfetcher } from '../services/restaurant.js';

/**
 * Simple hook for fetching data (GET only).
 * @param {string} url - The URL to fetch.
 * @param {object} options - Fetch options.
 */
export const useFetch = (url, options = {}) => {
    const [data, setData] = useState(null);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            if (!url) return;

            setLoading(true);
            try {
                const result = await restaurantfetcher(url, options);
                setData(result);
                setError(null);
            } catch (err) {
                setError(err);
            } finally {
                setLoading(false);
            }
        };

        fetchData();

    }, [url]);

    return { data, error, loading };
};
