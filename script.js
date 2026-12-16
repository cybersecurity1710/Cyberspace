/* CYBERSAFE - JAVASCRIPT */

// Welcome message
window.addEventListener("load", function () {
  console.log("Welcome to CyberSafe!");
});

// CYBERSAFE QUIZ SYSTEM

const quizQuestions = [
  {
    question: "What is phishing?",
    answers: ["Playing games", "Fake messages", "Watching movies"],
    correct: 1
  },
  {
    question: "What does HTTPS help provide?",
    answers: ["Encrypted connection", "Free internet", "Unlimited storage"],
    correct: 0
  },
  {
    question: "What should you do with a suspicious link?",
    answers: ["Click immediately", "Share it", "Avoid opening it"],
    correct: 2
  },
  {
    question: "What is two-factor authentication?",
    answers: [
      "An extra login security step",
      "A computer game",
      "A web browser"
    ],
    correct: 0
  }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

function showQuestion() {
  answered = false;

  const q = quizQuestions[currentQuestion];

  document.getElementById("question").textContent = q.question;

  const answers = document.getElementById("answers");

  answers.innerHTML = "";

  q.answers.forEach((answer, index) => {
    const button = document.createElement("button");

    button.textContent = answer;
button.onclick = function () {
      checkAnswer(index);
    };

    answers.appendChild(button);
  });

  document.getElementById("quizResult").textContent = "";

  document.getElementById("nextQuestion").style.display = "none";

  document.getElementById("quizScore").textContent = "Score: " + score;
}

function checkAnswer(selected) {
  if (answered) return;

  answered = true;

  const correct = quizQuestions[currentQuestion].correct;

  const result = document.getElementById("quizResult");

  if (selected === correct) {
    score++;

    result.textContent = "Correct answer! 🎉";
  } else {
    result.textContent =
      "Incorrect! Correct answer: " +
      quizQuestions[currentQuestion].answers[correct];
  }

  document.getElementById("quizScore").textContent = "Score: " + score;

  document.getElementById("nextQuestion").style.display = "inline-block";
}

function nextQuestion() {
  currentQuestion++;

  if (currentQuestion < quizQuestions.length) {
    showQuestion();
  } else {
    document.getElementById("question").textContent = "Quiz Completed! 🏆";
document.getElementById("answers").innerHTML = "";

    document.getElementById("quizResult").textContent =
      "Your final score: " + score + " / " + quizQuestions.length;

    document.getElementById("nextQuestion").style.display = "none";
  }
}

showQuestion();

/* SMART WEBSITE SEARCH */

function searchWebsite() {
  const input = document
    .getElementById("searchInput")
    .value.toLowerCase()
    .trim();

  const result = document.getElementById("searchResult");

  const topics = {
    home: "home",
    about: "about",
    phishing: "threats",
    malware: "threats",
    ransomware: "threats",
    threats: "threats",
    safety: "safety",
    password: "safety",
    quiz: "quiz",
    contact: "contact"
  };

  if (input === "") {
    result.textContent = "Please enter a topic!";
    return;
  }

  let section = topics[input];

  if (section) {
    result.textContent = "Topic found! Opening section...";

    document.getElementById(section).scrollIntoView({
      behavior: "smooth"
    });
  } else {
result.textContent =
      "Sorry! Topic not found. Try phishing, malware, safety or quiz.";
  }
}

function checkPasswordStrength() {
  const password = document.getElementById("passwordInput").value;
  const result = document.getElementById("strengthResult");
  const advice = document.getElementById("strengthAdvice");

  if (password.length === 0) {
    result.textContent = "Please enter a sample password.";
    advice.textContent = "";
    return;
  }

  let score = 0;

  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[a-z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  if (score <= 2) {
    result.textContent = "Strength: Weak";
    advice.textContent = "Try a longer password with a mix of character types.";
  } else if (score <= 4) {
    result.textContent = "Strength: Medium";
    advice.textContent = "Add more variety and make it longer.";
  } else {
    result.textContent = "Strength: Strong";
    advice.textContent =
      "Good variety! A longer, unique passphrase is even better.";
  }
}

const cyberTips = [
  "Never share your OTP with anyone.",
  "Use unique passwords for different accounts.",
  "Enable two-factor authentication.",
  "Avoid clicking suspicious links.",
  "Keep your phone and apps updated.",
  "Don't download files from unknown sources.",
  "Check website addresses before entering information.",
  "Use trusted Wi-Fi networks for sensitive activities.",
  "Review app permissions regularly.",
  "Be careful with unexpected emails and messages."
];

function generateTip() {
  const randomIndex = Math.floor(Math.random() * cyberTips.length);

  document.getElementById("dailyTip").textContent = cyberTips[randomIndex];
}

function toggleTheme() {
  document.body.classList.toggle("light-mode");

  const button = document.getElementById("themeToggle");

  if (document.body.classList.contains("light-mode")) {
    button.textContent = "🌙 Dark Mode";
  } else {
    button.textContent = "☀️ Light Mode";
  }
}

function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

document
  .getElementById("contactForm")
.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("contactName").value.trim();
    const message = document.getElementById("contactMessage").value.trim();
    const result = document.getElementById("formResult");

    if (name === "" || message === "") {
      result.textContent = "Please complete all fields.";
      return;
    }

    result.textContent = "Thank you, " + name + "! Your demo message is ready.";

    document.getElementById("contactForm").reset();
  });

window.addEventListener("scroll", function () {
  const scrollTop = document.documentElement.scrollTop;
  const scrollHeight =
    document.documentElement.scrollHeight -
    document.documentElement.clientHeight;

  const progress = (scrollTop / scrollHeight) * 100;

  document.getElementById("scrollProgress").style.width = progress + "%";
});

const typingWords = [
  "Learn. Detect. Protect.",
  "Stay Alert. Stay Secure.",
  "Explore the Cyber World."
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeAnimation() {
  const element = document.querySelector(".typing-text");

  if (!element) return;
const currentWord = typingWords[wordIndex];

  if (!deleting) {
    element.textContent = currentWord.substring(0, charIndex + 1);
    charIndex++;

    if (charIndex === currentWord.length) {
      deleting = true;
      setTimeout(typeAnimation, 1200);
      return;
    }
  } else {
    element.textContent = currentWord.substring(0, charIndex - 1);
    charIndex--;

    if (charIndex === 0) {
      deleting = false;
      wordIndex = (wordIndex + 1) % typingWords.length;
    }
  }

  setTimeout(typeAnimation, deleting ? 50 : 100);
}

typeAnimation();

// ACTIVE NAVIGATION HIGHLIGHT

const navLinks = document.querySelectorAll(".navbar nav a");

const pageSections = document.querySelectorAll(".website section[id]");

window.addEventListener("scroll", () => {
  let currentSection = "";

  pageSections.forEach((section) => {
    const sectionTop = section.offsetTop - 150;

    if (window.scrollY >= sectionTop) {
      currentSection = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
link.classList.remove("active");

    if (link.getAttribute("href") === "#" + currentSection) {
      link.classList.add("active");
    }
  });
});
// CYBERSAFE LOADING SCREEN

window.addEventListener("load", function () {
  const loader = document.getElementById("loadingScreen");

  if (loader) {
    loader.style.opacity = "0";

    setTimeout(function () {
      loader.style.display = "none";
    }, 500);
  }
});
// ANIMATED DASHBOARD COUNTERS

function animateCounter(element, target) {
  let count = 0;
  const speed = 30;

  const timer = setInterval(() => {
    count++;

    if (count >= target) {
      count = target;
      clearInterval(timer);
    }

    element.textContent = count;
  }, speed);
}

const dashboard = document.getElementById("dashboard");

let countersStarted = false;

window.addEventListener("scroll", function () {
  if (!dashboard || countersStarted) return;

  const position = dashboard.getBoundingClientRect().top;

  if (position < window.innerHeight) {
    countersStarted = true;
 animateCounter(document.getElementById("tipCount"), 10);
    animateCounter(document.getElementById("threatCount"), 3);
    animateCounter(document.getElementById("quizCount"), 4);
  }
});

// INTERACTIVE ACHIEVEMENT BADGES

const achievementCards = document.querySelectorAll(".achievement-card");

achievementCards.forEach((card) => {
  card.addEventListener("click", function () {
    const badgeName = card.querySelector("h3").textContent;

    alert("🏆 Badge selected: " + badgeName);
  });
});
// LEARNING PROGRESS TRACKER

const progressChecks = document.querySelectorAll(".progress-check");

function updateProgress() {
  const completed = document.querySelectorAll(".progress-check:checked").length;

  const total = progressChecks.length;
  const percentage = Math.round((completed / total) * 100);

  document.getElementById("progressBar").style.width = percentage + "%";

  document.getElementById("progressPercent").textContent = percentage + "%";

  document.getElementById("activityCount").textContent =
    completed + " of " + total + " activities completed";
}
progressChecks.forEach((check) => {
  check.addEventListener("change", updateProgress);
});

updateProgress();

// CYBERSAFE CERTIFICATE UNLOCK

const certificateButton = document.getElementById("unlockCertificate");
const certificateMessage = document.getElementById("certificateMessage");

function checkCertificateUnlock() {
  const completed = document.querySelectorAll(".progress-check:checked").length;

  if (completed === 4) {
    certificateButton.disabled = false;
    certificateButton.textContent = "🏆 Unlock Certificate";
  } else {
    certificateButton.disabled = true;
    certificateButton.textContent = "🔒 Complete All Activities";
  }
}

progressChecks.forEach((check) => {
  check.addEventListener("change", checkCertificateUnlock);
});

certificateButton.addEventListener("click", function () {
  const name = document.getElementById("learnerName").value.trim();

  if (!name) {
    certificateMessage.textContent = "Please enter your name first.";
    return;
  }

  certificateMessage.textContent =
    "🎉 Congratulations, " +
    name +
    "! You completed all CyberSafe learning activities!";
// COUNT GENERATED CERTIFICATES

  if (!localStorage.getItem("certificateCounted")) {
    let total = Number(localStorage.getItem("totalCertificates")) || 0;

    total++;

    localStorage.setItem("totalCertificates", total);
    localStorage.setItem("certificateCounted", "yes");
  }
});

updateAdminDashboard();

checkCertificateUnlock();
function printCertificate() {
  const completed = document.querySelectorAll(".progress-check:checked").length;

  const name = document.getElementById("learnerName").value.trim();

  if (completed !== 4 || !name) {
    alert("Complete all activities and enter your name first!");
    return;
  }

  window.print();
}
// CERTIFICATE COMPLETION DATE

document.getElementById("certificateDate").textContent =
  "Completion Date: " + new Date().toLocaleDateString("en-IN");
// SAVE A PERSISTENT CERTIFICATE ID

const savedCertificateID =
  localStorage.getItem("cybersafeCertificateID") ||
  "CS-" + Math.random().toString(36).substring(2, 10).toUpperCase();

localStorage.setItem("cybersafeCertificateID", savedCertificateID);

document.getElementById("certificateID").textContent =
  "Certificate ID: " + savedCertificateID;
// CERTIFICATE VERIFICATION WITH STATISTICS

function verifyCertificate() {
  const enteredID = document
    .getElementById("verifyCertificateID")
    .value.trim()
    .toUpperCase();

  const savedID = localStorage.getItem("cybersafeCertificateID");

  const result = document.getElementById("verificationResult");

  if (!enteredID) {
    result.textContent = "Please enter a Certificate ID.";
    result.style.color = "#f59e0b";
    return;
  }

  let total = Number(localStorage.getItem("totalVerifications")) || 0;
  let success = Number(localStorage.getItem("successfulVerifications")) || 0;
  let failed = Number(localStorage.getItem("failedVerifications")) || 0;

  total++;
  if (enteredID === savedID) {
    success++;
    result.textContent = "✅ Certificate ID Matched!";
    result.style.color = "#22c55e";
    addActivity("✅ Certificate verified successfully");
  } else {
    failed++;
    result.textContent = "❌ Certificate ID Not Found.";
    result.style.color = "#ef4444";
    addActivity("❌ Certificate verification failed");
  }

  localStorage.setItem("totalVerifications", total);
  localStorage.setItem("successfulVerifications", success);
  localStorage.setItem("failedVerifications", failed);

  updateAdminDashboard();
}
// CYBERSAFE ADMIN DASHBOARD

function updateAdminDashboard() {
  document.getElementById("totalCertificates").textContent =
    localStorage.getItem("totalCertificates") || 0;

  document.getElementById("totalVerifications").textContent =
    localStorage.getItem("totalVerifications") || 0;

  document.getElementById("successfulVerifications").textContent =
    localStorage.getItem("successfulVerifications") || 0;

  document.getElementById("failedVerifications").textContent =
    localStorage.getItem("failedVerifications") || 0;
}

updateAdminDashboard();
// RECORD VERIFICATION ACTIVITY

function addActivity(message) {
  let activities = JSON.parse(
    localStorage.getItem("cybersafeActivities") || "[]"
  );

  activities.unshift(message + " — " + new Date().toLocaleString("en-IN"));

  activities = activities.slice(0, 5);

  localStorage.setItem("cybersafeActivities", JSON.stringify(activities));

  displayActivities();
}
// DISPLAY RECENT ACTIVITIES

function displayActivities() {
  const list = document.getElementById("activityList");
const activities = JSON.parse(
    localStorage.getItem("cybersafeActivities") || "[]"
  );

  list.innerHTML = "";

  if (activities.length === 0) {
    list.innerHTML = "<li>No activities recorded yet.</li>";
    return;
  }

  activities.forEach((activity) => {
    const item = document.createElement("li");
    item.textContent = activity;
    list.appendChild(item);
  });
}

displayActivities();

/* CYBERSAFE VISITOR COUNTER */

const today = new Date().toLocaleDateString("en-IN");

let total = Number(
  localStorage.getItem("cybersafeTotalVisits")
) || 0;

let todayCount = Number(
  localStorage.getItem("cybersafeVisits_" + today)
) || 0;

let returning = Number(
  localStorage.getItem("cybersafeReturningVisits")
) || 0;

const hasVisited =
  localStorage.getItem("cybersafeHasVisited") === "yes";

total++;
todayCount++;

if (hasVisited) {
  returning++;
}

localStorage.setItem("cybersafeTotalVisits", total);
localStorage.setItem("cybersafeVisits_" + today, todayCount);
localStorage.setItem("cybersafeReturningVisits", returning);
localStorage.setItem("cybersafeHasVisited", "yes");

document.getElementById("totalVisitors").textContent = total;
document.getElementById("todayVisitors").textContent = todayCount;
document.getElementById("returnVisitors").textContent = returning;
