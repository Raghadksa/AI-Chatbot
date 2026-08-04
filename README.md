# Voxa Voice Assistant

## 📖 About the Project

Voxa Voice Assistant is a browser-based AI voice assistant that allows users to communicate with an AI model using their voice.

The application converts speech into text using the browser's Speech Recognition API, sends the user's message to a secure PHP backend, receives a response from the Cohere API, and reads the response aloud using Text-to-Speech.

The website is deployed on InfinityFree, while the API key is stored securely on the server.

---

## 🌐 Live Demo

Try the application here:

https://voxa.ifree.page/

> For the best experience, open the website using Google Chrome or Microsoft Edge on a desktop computer. Voice recognition behavior may vary on mobile devices.

---

## ✨ Features

- 🎤 Voice input using Speech Recognition
- 🤖 AI-powered conversations using Cohere
- 🔊 Text-to-Speech responses
- 💬 Interactive chat interface
- 📱 Responsive design
- 🌐 Hosted on InfinityFree
- 🔒 API key handled securely through PHP

---

## 🛠 Technologies Used

- HTML5
- CSS3
- JavaScript
- PHP
- Cohere API
- Web Speech API
- InfinityFree Hosting
- GitHub

---

## 📂 Project Structure

```text
Voxa-Voice-Assistant/
│
├── index.html
├── style.css
├── voxa.js
├── .htaccess
├── README.md
├── output.png
│
└── api/
    └── assistant.php
```

The private `config.php` file is stored on the server and should not be uploaded publicly to GitHub because it contains the API key.

---

## ⚙️ How It Works

1. The user opens the website and allows microphone access.
2. The user presses the microphone button and starts speaking.
3. The browser converts the speech into text.
4. JavaScript sends the message to `api/assistant.php`.
5. The PHP backend securely sends the request to the Cohere API.
6. Cohere generates an AI response.
7. The response appears in the chat interface.
8. The browser reads the response aloud using Text-to-Speech.

---

## 🚧 Challenges I Faced

### ❌ Backend Communication Failure

The frontend could not communicate correctly with the PHP backend, which caused server connection errors.

**Solution:**  
I reviewed the request path, corrected the backend endpoint, and verified that JavaScript was sending requests to the correct PHP file.

---

### ❌ Server-Side PHP Errors

During testing, the PHP backend returned errors that prevented the application from responding correctly.

**Solution:**  
I reviewed the PHP code, corrected the configuration and syntax issues, and tested the backend until it returned the expected response.

---

### ❌ Invalid API Response

The AI service returned unexpected responses because of incorrect API configuration.

**Solution:**  
I updated the API settings, verified the JSON request format, and confirmed that the correct Cohere endpoint and model were being used.

---

### ❌ HTTP Method Validation

Opening the backend PHP file directly displayed a **Method Not Allowed** message.

**Solution:**  
I confirmed that the backend accepts only POST requests and tested it through the web application instead of opening the endpoint directly.

---

### ❌ Deployment Challenges

Deploying the project on InfinityFree introduced issues related to file organization, backend routing, and browser caching.

**Solution:**  
I reorganized the project files, updated the paths, replaced outdated files, cleared the browser cache, and tested the website after every deployment.

---

### ❌ Backend File Reference Issues

The JavaScript file referenced a different backend filename, which prevented the frontend from reaching the correct PHP endpoint.

**Solution:**  
I renamed the backend file to `assistant.php` and updated all related JavaScript references to use the correct path.

---

### ❌ Mobile Browser Compatibility

The application worked differently on mobile devices because browser support for speech recognition can vary.

**Solution:**  
I tested the website on different browsers and recommended using Chrome or Edge on a desktop computer for the best experience.

---

## 📸 Application Output

![Voxa Voice Assistant Output](output.png)

---

## 💡 What I Learned

This project helped me learn how to:

- Connect JavaScript with a PHP backend.
- Work with external REST APIs.
- Send and receive JSON data.
- Secure API keys on the server.
- Debug frontend and backend communication.
- Handle POST requests in PHP.
- Deploy a web application on InfinityFree.
- Troubleshoot browser caching and file path problems.
- Test voice recognition across different browsers.

---

## 🚀 Future Improvements

- Save conversation history.
- Support multiple languages.
- Improve mobile browser compatibility.
- Add Dark and Light modes.
- Add user authentication.
- Improve the assistant's personality.
- Allow users to select different voices.
- Add streaming AI responses.

---

## 📝 Final Thoughts

Building Voxa Voice Assistant provided practical experience in web development, API integration, server-side programming, and website deployment.

Solving each issue step by step improved my debugging skills and helped me understand how the frontend, backend, and external AI services communicate within a complete web application.
