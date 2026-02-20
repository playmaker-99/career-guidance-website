// ==================== CAREER SEARCH ENGINE ====================
function searchCareer() {
    let input = document.getElementById("careerInput").value.toLowerCase();
    let result = document.getElementById("quizResult");

    if (input.includes("code") || input.includes("computer") || input.includes("technology") || input.includes("software")) {
        result.innerHTML = `
        <h3>🔵 Technology Careers</h3>
        <img src="images/tech.jpg" width="100%" style="border-radius:10px; margin:10px 0;">
        <p>Software Developer</p>
        <p>Cybersecurity Analyst</p>
        <p>Data Scientist</p>
        <p>AI Engineer</p>
        `;
    }
    else if (input.includes("help") || input.includes("doctor") || input.includes("medicine") || input.includes("nurse") || input.includes("sick")) {
        result.innerHTML = `
        <h3>🔴 Medical Careers</h3>
        <img src="images/medicine.jpg" width="100%" style="border-radius:10px; margin:10px 0;">
        <p>Doctor</p>
        <p>Nurse</p>
        <p>Pharmacist</p>
        <p>Medical Laboratory Scientist</p>
        `;
    }
    else if (input.includes("business") || input.includes("money") || input.includes("manage") || input.includes("leader") || input.includes("entrepreneur")) {
        result.innerHTML = `
        <h3>🟢 Business Careers</h3>
        <img src="images/business.jpg" width="100%" style="border-radius:10px; margin:10px 0;">
        <p>Entrepreneur</p>
        <p>Accountant</p>
        <p>Marketing Manager</p>
        <p>Financial Analyst</p>
        `;
    }
    else if (input.includes("draw") || input.includes("design") || input.includes("art") || input.includes("creative")) {
        result.innerHTML = `
        <h3>🟣 Creative Careers</h3>
        <img src="images/tech.jpg" width="100%" style="border-radius:10px; margin:10px 0;">
        <p>Graphic Designer</p>
        <p>Animator</p>
        <p>Content Creator</p>
        <p>UX/UI Designer</p>
        `;
    }
    else if (input.includes("math") || input.includes("build") || input.includes("engineer") || input.includes("construction")) {
        result.innerHTML = `
        <h3>🟠 Engineering Careers</h3>
        <img src="images/tech.jpg" width="100%" style="border-radius:10px; margin:10px 0;">
        <p>Civil Engineer</p>
        <p>Mechanical Engineer</p>
        <p>Electrical Engineer</p>
        <p>Software Engineer</p>
        `;
    }
    else {
        result.innerHTML = `
        <h3>⚪ General Advice</h3>
        <p>Try describing your interests like:</p>
        <p>• "I love coding"</p>
        <p>• "I want to help people"</p>
        <p>• "I enjoy managing business"</p>
        `;
    }
}

// ==================== AI CHATBOT ====================
function sendMessage() {
    let input = document.getElementById("userMessage");
    let message = input.value.trim();
    if (message === "") return;

    let chatbox = document.getElementById("chatbox");

    // Display user message
    chatbox.innerHTML += `<div class="user-message">You: ${message}</div>`;

    // Generate bot reply based on keywords
    let reply = "";
    let lowerMsg = message.toLowerCase();

    if (lowerMsg.includes("code") || lowerMsg.includes("software") || lowerMsg.includes("program")) {
        reply = "You might enjoy Software Development, Data Science, or Cybersecurity!";
    } else if (lowerMsg.includes("doctor") || lowerMsg.includes("medicine") || lowerMsg.includes("health")) {
        reply = "Consider careers in Medicine, Nursing, or Public Health.";
    } else if (lowerMsg.includes("business") || lowerMsg.includes("startup") || lowerMsg.includes("money")) {
        reply = "Business, Entrepreneurship, or Marketing could be your path.";
    } else if (lowerMsg.includes("design") || lowerMsg.includes("art") || lowerMsg.includes("draw")) {
        reply = "Creative fields like Graphic Design, Animation, or Architecture are great!";
    } else if (lowerMsg.includes("engineer") || lowerMsg.includes("build") || lowerMsg.includes("machine")) {
        reply = "Engineering (Civil, Mechanical, Electrical) might suit you.";
    } else {
        reply = "Tell me more about your interests, skills, or favorite subjects!";
    }

    // Simulate typing delay
    setTimeout(() => {
        chatbox.innerHTML += `<div class="bot-message">🤖 CareerBot: ${reply}</div>`;
        chatbox.scrollTop = chatbox.scrollHeight; // auto-scroll
    }, 500);

    input.value = "";
}

// ==================== ACCOUNT SYSTEM (localStorage) ====================

// Register new user
function register() {
    let username = document.getElementById("newUser").value.trim();
    let password = document.getElementById("newPass").value.trim();

    if (!username || !password) {
        alert("Please fill in all fields.");
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    // Check if username already exists
    if (users.find(u => u.username === username)) {
        alert("Username already taken. Choose another.");
        return;
    }

    users.push({ username, password });
    localStorage.setItem("users", JSON.stringify(users));

    alert("Account created successfully! You can now log in.");
    window.location.href = "login.html";
}

// Login user
function login() {
    let username = document.getElementById("username").value.trim();
    let password = document.getElementById("password").value.trim();

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let validUser = users.find(u => u.username === username && u.password === password);

    if (validUser) {
        localStorage.setItem("currentUser", username);
        window.location.href = "dashboard.html";
    } else {
        alert("Invalid username or password.");
    }
}

// Display welcome message on dashboard
window.onload = function() {
    let currentUser = localStorage.getItem("currentUser");
    let welcomeEl = document.getElementById("welcomeUser");
    if (welcomeEl && currentUser) {
        welcomeEl.innerText = `Welcome, ${currentUser}!`;
    } else if (welcomeEl && !currentUser) {
        // If on dashboard but not logged in, redirect to login
        window.location.href = "login.html";
    }
};

// Logout
function logout() {
    localStorage.removeItem("currentUser");
    window.location.href = "index.html";
}
// On dashboard load, display history
if (window.location.pathname.includes("dashboard.html")) {
    let history = JSON.parse(localStorage.getItem("quizHistory")) || [];
    let historyDiv = document.getElementById("historyList");
    if (historyDiv) {
        if (history.length === 0) {
            historyDiv.innerHTML = "<p>No searches yet. Try the Career Quiz!</p>";
        } else {
            let html = "<ul style='text-align:left;'>";
            history.forEach(item => {
                html += `<li><strong>${item.category}</strong>: "${item.query}" <small>(${item.timestamp})</small></li>`;
            });
            html += "</ul>";
            historyDiv.innerHTML = html;
        }
    }
}
async function askAI(question) {
    const API_KEY = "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"; // Replace with your key
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${API_KEY}`;

    const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            contents: [{
                parts: [{ text: question }]
            }]
        })
    });

    const data = await response.json();
    return data.candidates[0].content.parts[0].text;
}

// Modify sendMessage to use AI
async function sendMessage() {
    let input = document.getElementById("userMessage");
    let message = input.value.trim();
    if (message === "") return;

    let chatbox = document.getElementById("chatbox");
    chatbox.innerHTML += `<div class="user-message">You: ${message}</div>`;

    // Show typing indicator
    chatbox.innerHTML += `<div class="bot-message" id="typing">🤖 CareerBot: Typing...</div>`;
    chatbox.scrollTop = chatbox.scrollHeight;

    try {
        const aiReply = await askAI(`Act as a career guidance expert. The user says: "${message}". Provide friendly, helpful career advice based on their interests. Keep it concise.`);
        document.getElementById("typing")?.remove();
        chatbox.innerHTML += `<div class="bot-message">🤖 CareerBot: ${aiReply}</div>`;
    } catch (error) {
        document.getElementById("typing")?.remove();
        chatbox.innerHTML += `<div class="bot-message">🤖 CareerBot: Sorry, I'm having trouble connecting. Please try again later.</div>`;
    }

    input.value = "";
    chatbox.scrollTop = chatbox.scrollHeight;
}