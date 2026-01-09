/**
 * Generic fetcher function for making API calls
 * @param {string} url - The API endpoint URL
 * @param {object} options - Fetch options (method, headers, etc.)
 * @returns {Promise} - Returns the parsed JSON data
 */
export const restaurantfetcher = async (url, options = {}) => {
    try {
        const response = await fetch(url, {
            headers: {
                'Content-Type': 'application/json',
                ...options.headers,
            },
            ...options,
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Fetch error:', error);
        throw error;
    }
};
