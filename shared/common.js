'use strict';

// Utility function for formatting dates
const formatDate = (date) => {
    return date.toISOString().slice(0, 19).replace('T', ' ');
};

// Utility function for getting the current time
const getCurrentTime = () => {
    return formatDate(new Date());
};

// Example API helper function for fetching data
const fetchData = async (url) => {
    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error('Network response was not ok');
        return await response.json();
    } catch (error) {
        console.error('Fetch error:', error);
        throw error;
    }
};

module.exports = { formatDate, getCurrentTime, fetchData };