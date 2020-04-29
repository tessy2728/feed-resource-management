import config from '../config/urlConfig';
import { getAccessToken } from '../utils/sessionHandler';

const fetchAPI = (path, options) => {
    const headers = getAccessToken() ? { Authorization: `Token ${getAccessToken()}` } : {};
    const requestOptions = {
        method: 'GET',
        headers: {
            'Content-type': 'application/json',
            ...headers,
        },
        ...options,
    };

    return fetch(`${config.API_BASE}${path}`, requestOptions)
        .then(async (response) => {
            const data = await response.json();

            // check for error response
            if (!response.ok) {
                // get error message from body or default to response statusText
                const error = (data && data.message) || response.statusText;
                return Promise.reject(error);
            }
            return Promise.resolve(data);
        })
        .catch((error) => {
            return Promise.reject(error);
        });
};

export const postRequestHandler = (body) => {
    return {
        method: 'POST',
        body: JSON.stringify(body),
    };
};

export default fetchAPI;
