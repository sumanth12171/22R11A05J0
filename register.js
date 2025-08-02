

const REGISTER_URL = 'http://20.244.56.144/evaluation-service/register';
const registrationDetails = {
    "email": "22r11a05j0@gcet.edu.in", 
    "mobileNo": "9063616040",
    "name": "Thota Sumanth",             
    "rollNo": "22R11A05J0",              
    "githubUsername": "sumanth12171", 
    "accessCode": "zfTqvg"
};

async function register() {
    try {
        const response = await fetch(REGISTER_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(registrationDetails),
        });

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`Registration failed with status: ${response.status}. Message: ${errorText}`);
        }

        const data = await response.json();
        console.log('Registration successful!');
        console.log('Please save your clientID and clientSecret. You cannot retrieve them again.');
        console.log(data);

    } catch (error) {
        console.error('Error during registration:', error.message);
    }
}


register();