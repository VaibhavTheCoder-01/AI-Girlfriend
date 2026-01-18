
const https = require('https');
const fs = require('fs');

const apiKey = "AIzaSyC_URHhLfXoV-_FilfpTOBfu5Z5q0SYDrE";

const options = {
    hostname: 'generativelanguage.googleapis.com',
    path: `/v1beta/models?key=${apiKey}`,
    method: 'GET',
    headers: {
        'Content-Type': 'application/json'
    }
};

const req = https.request(options, (res) => {
    let body = '';
    res.on('data', (chunk) => body += chunk);
    res.on('end', () => {
        try {
            const json = JSON.parse(body);
            if (json.models) {
                let output = "Available Models:\n";
                json.models.forEach(m => {
                    if (m.supportedGenerationMethods && m.supportedGenerationMethods.includes("generateContent")) {
                        output += `- ${m.name}\n`;
                    }
                });
                fs.writeFileSync('models_list.txt', output);
                console.log("Written to models_list.txt");
            } else {
                fs.writeFileSync('models_list.txt', "No models found: " + JSON.stringify(json));
            }
        } catch (e) {
            fs.writeFileSync('models_list.txt', "Error parsing: " + e.message + "\nBody: " + body);
        }
    });
});

req.on('error', (error) => {
    fs.writeFileSync('models_list.txt', "Request error: " + error.message);
});

req.end();
