
const https = require('https');

const apiKey = "AIzaSyC_URHhLfXoV-_FilfpTOBfu5Z5q0SYDrE";
const model = "gemini-2.0-flash";

const data = JSON.stringify({
    contents: [{ parts: [{ text: "Hello, are you working?" }] }]
});

const options = {
    hostname: 'generativelanguage.googleapis.com',
    path: `/v1beta/models/${model}:generateContent?key=${apiKey}`,
    method: 'POST',
    headers: {
        'Content-Type': 'application/json'
    }
};

const req = https.request(options, (res) => {
    let body = '';
    res.on('data', (chunk) => body += chunk);
    res.on('end', () => {
        console.log(`Status Code: ${res.statusCode}`);
        console.log(`Body: ${body}`);
    });
});

req.on('error', (error) => {
    console.error(error);
});

req.write(data);
req.end();
