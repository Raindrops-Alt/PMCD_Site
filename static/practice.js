// practice.js

let currentQuestionIndex = 0;
let score = 0;
let selectedQuestions = [];

const questionText = document.getElementById("question-text");
const answerButtons = document.getElementById("answer-buttons");
const nextBtn = document.getElementById("next-btn");
const questionBox = document.getElementById("question-box");
const resultsBox = document.getElementById("results-box");
const scoreText = document.getElementById("score-text");
const reviewList = document.getElementById("review-list");

const questionBank = {
  resumes: {
    beginner: {
      1: [
        { question: "What is the main purpose of a resume?", answers: ["Showcase skills", "List hobbies", "Tell your life story", "Replace interview"], correct: 0 },
        { question: "Which section usually comes first?", answers: ["Work Experience", "Education", "Contact Info", "References"], correct: 2 },
        { question: "What should you avoid including?", answers: ["Skills", "Email", "Salary expectations", "Education"], correct: 2 },
        { question: "How long should a typical entry-level resume be?", answers: ["1 page", "2-3 pages", "5 pages", "As long as possible"], correct: 0 },
        { question: "Which is most important on a resume?", answers: ["Spelling & grammar", "Bright colors", "Funny jokes", "Personal photos"], correct: 0 },
        { question: "Who is the main audience of a resume?", answers: ["Friends", "Employers", "Parents", "Teachers"], correct: 1 },
        { question: "Which resume format is most common?", answers: ["Reverse-chronological", "Alphabetical", "Random order", "Narrative"], correct: 0 },
        { question: "What contact detail should always be included?", answers: ["Email", "Birthday", "Pet’s name", "Favorite food"], correct: 0 },
        { question: "Should resumes be tailored for each job?", answers: ["Yes", "No", "Sometimes", "Never"], correct: 0 },
        { question: "Which font is considered professional?", answers: ["Comic Sans", "Times New Roman", "Papyrus", "Wingdings"], correct: 1 }
      ],
      2: [
        { question: "What is the STAR method for?", answers: ["Answering interview questions", "Formatting resumes", "Writing cover letters", "Networking"], correct: 0 },
        { question: "Which section highlights education?", answers: ["Work Experience", "Skills", "Education", "References"], correct: 2 },
        { question: "What verb tense should be used for past jobs?", answers: ["Past tense", "Present tense", "Future tense", "Random"], correct: 0 },
        { question: "What should you do with hobbies on a resume?", answers: ["Include all", "Only relevant", "Never include", "Make them funny"], correct: 1 },
        { question: "Is a photo usually required?", answers: ["Yes", "No", "Sometimes", "Only online"], correct: 1 },
        { question: "Which section is optional?", answers: ["Contact Info", "Work Experience", "Objective", "Education"], correct: 2 },
        { question: "Should you exaggerate achievements?", answers: ["Yes", "No", "Sometimes", "Depends on employer"], correct: 1 },
        { question: "What is the max recommended resume length?", answers: ["1 page", "2 pages", "3 pages", "5 pages"], correct: 1 },
        { question: "Which is a strong action verb?", answers: ["Managed", "Did", "Worked", "Stuff"], correct: 0 },
        { question: "What should you avoid in your email?", answers: ["Professional address", "Funny nickname", "Firstname.lastname", "School email"], correct: 1 }
      ],
      3: [
        { question: "Which section lists certifications?", answers: ["Education", "Skills", "Certifications", "References"], correct: 2 },
        { question: "What is a resume objective?", answers: ["Career goal summary", "A hobby list", "Work experience", "References"], correct: 0 },
        { question: "Should you include GPA if it’s high?", answers: ["Yes", "No", "Never", "Optional"], correct: 0 },
        { question: "How should achievements be formatted?", answers: ["Bullets", "Paragraphs", "Pictures", "Quotes"], correct: 0 },
        { question: "What’s the recommended margin size?", answers: ["1 inch", "0.5 inch", "2 inches", "Random"], correct: 0 },
        { question: "Which color scheme is professional?", answers: ["Black & white", "Rainbow", "Bright neon", "Pink only"], correct: 0 },
        { question: "How should dates be formatted?", answers: ["Month Year", "Random", "Only Year", "Day-Month-Year"], correct: 0 },
        { question: "What’s the main difference between CV and resume?", answers: ["CV is longer", "Resume is longer", "They are the same", "CV is only for students"], correct: 0 },
        { question: "Should references be listed?", answers: ["Yes", "No, use 'available upon request'", "Always", "Never"], correct: 1 },
        { question: "How to list internships?", answers: ["Same as jobs", "Only title", "Only company", "Don't list"], correct: 0 }
      ]
    },
    advanced: {
      1: [
        { question: "Which is the best achievement statement?", answers: ["Increased sales by 20% in 6 months", "Did good work", "Helped with tasks", "Worked hard"], correct: 0 },
        { question: "What is a functional resume?", answers: ["Focuses on skills", "Focuses on jobs", "Focuses on hobbies", "Focuses on education"], correct: 0 },
        { question: "What is a combination resume?", answers: ["Skills + experience", "Education only", "Chronological only", "Hobbies only"], correct: 0 },
        { question: "When is it acceptable to use color?", answers: ["Minimal highlights", "Full rainbow", "Bright backgrounds", "Never"], correct: 0 },
        { question: "How do you quantify achievements?", answers: ["Use numbers", "Use adjectives", "Use colors", "Use stories"], correct: 0 },
        { question: "How to handle employment gaps?", answers: ["Be honest", "Ignore them", "Lie", "Use blank space"], correct: 0 },
        { question: "How should accomplishments be listed?", answers: ["Bullets with metrics", "Paragraphs", "Photos", "Quotes"], correct: 0 },
        { question: "Which skills section is preferred?", answers: ["Relevant & concise", "Long list", "Random", "Fancy fonts"], correct: 0 },
        { question: "What is reverse-chronological order?", answers: ["Latest first", "Oldest first", "Random", "Alphabetical"], correct: 0 },
        { question: "Should resumes include keywords?", answers: ["Yes, tailored to job description", "No", "Sometimes", "Never"], correct: 0 }
      ],
      2: [
        { question: "What’s the best way to show leadership?", answers: ["Projects led with metrics", "Worked well with team", "Did assigned tasks", "Participated occasionally"], correct: 0 },
        { question: "What is ATS?", answers: ["Applicant Tracking System", "Automatic Task System", "Advanced Tracking Software", "Application Tool"], correct: 0 },
        { question: "How to make resume ATS-friendly?", answers: ["Use standard formatting", "Use images", "Use tables", "Use fancy fonts"], correct: 0 },
        { question: "Which tense for current job?", answers: ["Present tense", "Past tense", "Future tense", "Random"], correct: 0 },
        { question: "What is a resume summary?", answers: ["Concise overview of qualifications", "Long biography", "Skills only", "Hobbies only"], correct: 0 },
        { question: "Should you include keywords?", answers: ["Yes, from job description", "No", "Sometimes", "Never"], correct: 0 },
        { question: "How should you format dates?", answers: ["Month Year", "Year only", "Random", "Day-Month-Year"], correct: 0 },
        { question: "What should be bolded?", answers: ["Company & title", "Random words", "Education", "Nothing"], correct: 0 },
        { question: "Which achievements are strong?", answers: ["Quantified, specific", "Vague", "Generic", "Funny"], correct: 0 },
        { question: "How to present volunteer work?", answers: ["Relevant roles", "Ignore", "List all", "Hobbies"], correct: 0 }
      ],
      3: [
        { question: "How to tailor resume for multiple industries?", answers: ["Adjust skills & achievements", "Keep same for all", "Use one template", "Random"], correct: 0 },
        { question: "What is resume parsing?", answers: ["ATS analyzing content", "Reading by humans only", "Manual review", "Guessing"], correct: 0 },
        { question: "When listing publications?", answers: ["Academic & relevant only", "All written", "Random", "Never"], correct: 0 },
        { question: "How to optimize for recruiters?", answers: ["Clear keywords & metrics", "Add color", "Add pictures", "Add jokes"], correct: 0 },
      ]
    }
  }
};

      
      


// Helper to safely get questions for module/level
function getQuestions(moduleName, levelName, trackName) {
  return questionBank[moduleName]?.[trackName]?.[levelName] || [];
}

// Load questions for current module/level
function loadQuestions() {
  try {
    const levelQuestions = getQuestions(moduleName, levelName, trackName);
    if (!levelQuestions.length) {
      questionText.textContent = "No questions available for this level.";
      nextBtn.style.display = "none";
      return;
    }
    selectedQuestions = shuffle(levelQuestions).slice(0, 5);
    startPractice();
  } catch (err) {
    console.error("Error loading questions:", err);
    questionText.textContent = "Failed to load questions.";
  }
}

function startPractice() {
  currentQuestionIndex = 0;
  score = 0;
  resultsBox.style.display = "none";
  questionBox.style.display = "block";
  showQuestion();
}

function showQuestion() {
  resetState();

  const q = selectedQuestions[currentQuestionIndex];
  questionText.textContent = q.question;

  q.answers.forEach((answer, idx) => {
    const btn = document.createElement("button");
    btn.innerText = answer;
    btn.classList.add("btn");
    if (idx === q.correct) btn.dataset.correct = "true";
    btn.addEventListener("click", selectAnswer);
    answerButtons.appendChild(btn);
  });
}

function resetState() {
  nextBtn.style.display = "none";
  while (answerButtons.firstChild) {
    answerButtons.removeChild(answerButtons.firstChild);
  }
}

function selectAnswer(e) {
  const selectedBtn = e.target;
  const correct = selectedBtn.dataset.correct === "true";

  if (correct) {
    score++;
    selectedBtn.classList.add("correct");
  } else {
    selectedBtn.classList.add("wrong");
  }

  Array.from(answerButtons.children).forEach(btn => {
    if (btn.dataset.correct === "true") btn.classList.add("correct");
    btn.disabled = true;
  });

  nextBtn.style.display = "block";
}

nextBtn.addEventListener("click", () => {
  currentQuestionIndex++;
  if (currentQuestionIndex < selectedQuestions.length) {
    showQuestion();
  } else {
    showResults();
  }
});

function showResults() {
  questionBox.style.display = "none";
  resultsBox.style.display = "block";

  scoreText.textContent = `You scored ${score} out of ${selectedQuestions.length}`;

  reviewList.innerHTML = "";
  selectedQuestions.forEach((q, i) => {
    const item = document.createElement("div");
    item.innerHTML = `<strong>Q${i + 1}:</strong> ${q.question}<br>
      Correct answer: ${q.answers[q.correct]}`;
    reviewList.appendChild(item);
  });

  updateProgress();
}

async function updateProgress() {
  try {
    await fetch("/update_progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        module: moduleName,
        track: trackName,
        level: levelName,
        score: score,
        total: selectedQuestions.length,
      }),
    });
  } catch (err) {
    console.error("Failed to update progress:", err);
  }
}

// Utility: shuffle array
function shuffle(array) {
  return array
    .map(item => ({ sort: Math.random(), value: item }))
    .sort((a, b) => a.sort - b.sort)
    .map(a => a.value);
}

// Start practice
loadQuestions();
