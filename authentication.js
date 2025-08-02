// authentication.js

const AUTH_URL = 'http://20.244.56.144/evaluation-service/auth';

// Your authentication request body
const authDetails = {
    "email": "22r11a05j0@gcet.edu.in",
    "name": "thota sumanth",
    "rollNo": "22r11a05j0",
    "mobileNo": "9063616040", // Your mobile number
    "accessCode": "zfTqvg",
    "clientID": "c2292a96-6f44-4cdb-b1b2-b6d6f4f767af",
    "clientSecret": "aZYZvhZDWsYqgyfW"
};

async function authentication() {
    try {
        const response = await fetch(AUTH_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(authDetails),
        });

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`Authentication failed with status: ${response.status}. Message: ${errorText}`);
        }

        const data = await response.json();
        console.log('Successfully fetched authentication token:');
        console.log(data);

    } catch (error) {
        console.error('Error:', error.message);
    }
}

authentication();