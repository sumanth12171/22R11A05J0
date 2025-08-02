

const AUTH_URL = 'http://20.244.56.144/evaluation-service/auth';
const LOG_URL = 'http://20.244.56.144/evaluation-service/logs';


const REGISTRATION_DETAILS = {
    "email": "22r11a05j0@gcet.edu.in",
    "name": "thota sumanth",
    "rollNo": "22r11a05j0",
    "mobileNo": "9063616040",
    "accessCode": "zfTqvg",
    "clientID": "c2292a96-6f44-4cdb-b1b2-b6d6f4f767af",
    "clientSecret": "aZYZvhZDWsYqgyfW"
};

let authToken = null;
let tokenExpiry = 0;



async function getAuthToken() {
    const requestBody = { ...REGISTRATION_DETAILS };
    requestBody.clientID = REGISTRATION_DETAILS.clientID;
    requestBody.clientSecret = REGISTRATION_DETAILS.clientSecret;

    try {
        const response = await fetch(AUTH_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(requestBody),
        });

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`Authentication failed with status: ${response.status}. Message: ${errorText}`);
        }

        const data = await response.json();
        console.log('Successfully fetched new authentication token.');
        authToken = data.access_token;
        tokenExpiry = Date.now() + (data.expires_in * 1000) - 60000;
        return authToken;
    } catch (error) {
        console.error('Error fetching authentication token:', error.message);
        throw error;
    }
}

/**
 * Logs a message to the test server using the specified parameters.
 * @param {string} stack - The stack where the log originated (e.g., 'backend', 'frontend').
 * @param {string} level - The log level (e.g., 'info', 'error', 'fatal').
 * @param {string} package - The package name (e.g., 'handler', 'db').
 * @param {string} message - The log message.
 */
async function Log(stack, level, package, message) {
    try {
        if (!authToken || Date.now() > tokenExpiry) {
            console.log('Token expired or not available, fetching a new one...');
            await getAuthToken();
        }

        const requestBody = { stack, level, package, message };

        const response = await fetch(LOG_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${authToken}`
            },
            body: JSON.stringify(requestBody),
        });

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`Log API call failed with status: ${response.status}. Message: ${errorText}`);
        }

        const data = await response.json();
        console.log('Log created successfully:', data);

    } catch (error) {
        console.error('Error in Log function:', error.message);
    }
}


module.exports = { Log };