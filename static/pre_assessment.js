// Official sample questions for all categories + track combo
// Pre-Assessment Question Bank
const questionBank = {
  resumes: {
    beginner: [
      { question: "What is a resume?", answers: ["A list of friends", "A summary of skills and experience", "A type of letter", "A social media post"], correct: 1 },
      { question: "Which section should always be included in a resume?", answers: ["Hobbies", "Work Experience", "Favorite color", "Pet's name"], correct: 1 },
      { question: "What tense should you use for past jobs?", answers: ["Past tense", "Future tense", "Present tense", "Random tense"], correct: 0 },
      { question: "How long should a resume ideally be?", answers: ["1–2 pages", "5 pages", "10 pages", "1 paragraph"], correct: 0 },
      { question: "Which font is most appropriate for a resume?", answers: ["Comic Sans", "Times New Roman", "Papyrus", "Chalkboard"], correct: 1 },
      { question: "Should you include references on your resume?", answers: ["Always", "Never", "Only if asked", "Randomly"], correct: 2 },
      { question: "Which info is unnecessary?", answers: ["Phone number", "Full name", "Favorite color", "Email"], correct: 2 },
      { question: "What is the purpose of a resume?", answers: ["To get a job interview", "To decorate a room", "To show friends", "To post online"], correct: 0 },
      { question: "Should your resume have spelling errors?", answers: ["Yes", "No", "Sometimes", "Depends"], correct: 1 },
      { question: "Where should your contact info go?", answers: ["At the top", "At the bottom", "In the middle", "On a separate page"], correct: 0 }
    ],
    advanced: [
      { question: "Which action verb is best for describing accomplishments?", answers: ["Managed", "Walked", "Played", "Had"], correct: 0 },
      { question: "How can you make a resume stand out?", answers: ["Tailor it to the job", "Use bright colors", "Make it long", "Add jokes"], correct: 0 },
      { question: "Why is quantifying achievements effective?", answers: ["It shows measurable results", "It looks cool", "It fills space", "It confuses employers"], correct: 0 },
      { question: "Which is the least professional email format?", answers: ["firstname.lastname@email.com", "cooldude123@email.com", "f.lastname@email.com", "first_last@email.com"], correct: 1 },
      { question: "What is a common mistake to avoid in a resume?", answers: ["Listing relevant skills", "Typos and grammatical errors", "Organizing sections clearly", "Using bullet points"], correct: 1 },
      { question: "Which resume format highlights skills more than jobs?", answers: ["Functional", "Chronological", "Hybrid", "Creative"], correct: 0 },
      { question: "What should be avoided in an objective statement?", answers: ["Being vague", "Tailoring to the job", "Mentioning skills", "Keeping it short"], correct: 0 },
      { question: "How should you handle gaps in employment?", answers: ["Explain briefly", "Ignore them", "Lie", "Put random dates"], correct: 0 },
      { question: "What’s a strong bullet point example?", answers: ["Improved sales by 20% in 6 months", "Worked hard", "Did my best", "Helped occasionally"], correct: 0 },
      { question: "How often should you update your resume?", answers: ["Every job change", "Every 10 years", "Never", "Randomly"], correct: 0 }
    ]
  },

  interviews: {
    beginner: [
      { question: "What should you do before an interview?", answers: ["Sleep in", "Research the company", "Ignore it", "Watch TV"], correct: 1 },
      { question: "How should you dress for most interviews?", answers: ["Casual", "Professional", "Sleepwear", "Sportswear"], correct: 1 },
      { question: "Should you arrive early or late?", answers: ["Early", "Late", "Exactly on time", "Random time"], correct: 0 },
      { question: "What is appropriate to say when greeting?", answers: ["Hello, nice to meet you", "Sup bro", "Yo", "Hiya"], correct: 0 },
      { question: "Should you interrupt the interviewer?", answers: ["Yes", "No", "Sometimes", "Depends"], correct: 1 },
      { question: "What should you do with your phone?", answers: ["Keep it silent", "Ring loudly", "Take calls", "Ignore it"], correct: 0 },
      { question: "Is it good to ask questions at the end?", answers: ["Yes", "No", "Never", "Optional"], correct: 0 },
      { question: "How long should your answers be?", answers: ["Concise and clear", "Long stories", "One word", "Random"], correct: 0 },
      { question: "Should you maintain eye contact?", answers: ["Yes", "No", "Stare too long", "Close eyes"], correct: 0 },
      { question: "What is a polite way to end an interview?", answers: ["Thank the interviewer", "Leave silently", "Ignore them", "Yell goodbye"], correct: 0 }
    ],
    advanced: [
      { question: "What’s the STAR method in interviews?", answers: ["Situation, Task, Action, Result", "Start Talking And Reply", "Simple Test And Run", "Situation, Task, Answer, Review"], correct: 0 },
      { question: "How do you handle behavioral questions?", answers: ["Use examples from experience", "Make up stories", "Ignore them", "Answer vaguely"], correct: 0 },
      { question: "Why is research about the company important?", answers: ["Shows interest and preparation", "Wastes time", "Irrelevant", "For fun"], correct: 0 },
      { question: "How should you respond to 'weaknesses' question?", answers: ["Be honest, show improvement", "Lie", "Ignore", "Over-share"], correct: 0 },
      { question: "How can body language affect impressions?", answers: ["Positive posture helps", "Doesn't matter", "Frown only", "Look away"], correct: 0 },
      { question: "Should you negotiate salary during the first interview?", answers: ["Usually no", "Always", "Sometimes", "Random"], correct: 0 },
      { question: "What is a strong closing statement?", answers: ["Express enthusiasm and fit", "Say nothing", "Critique the company", "Talk about hobbies"], correct: 0 },
      { question: "How do you answer situational questions?", answers: ["Describe your approach and reasoning", "Guess randomly", "Ignore", "Lie"], correct: 0 },
      { question: "Why is listening important in interviews?", answers: ["Shows respect and comprehension", "Not important", "Just talk", "Ignore"], correct: 0 },
      { question: "How can you prepare questions for the interviewer?", answers: ["Ask thoughtful questions about role and company", "Ask about salary only", "Don't ask", "Ask about personal life"], correct: 0 }
    ]
  },

  internships: {
    beginner: [
      { question: "What is an internship?", answers: ["A temporary job for learning", "A vacation", "A school class", "A game"], correct: 0 },
      { question: "Who should you contact for internship opportunities?", answers: ["Career office", "Random people", "Friends only", "Ignore emails"], correct: 0 },
      { question: "Should you dress professionally?", answers: ["Yes", "No", "Casual only", "Always colorful"], correct: 0 },
      { question: "Is punctuality important?", answers: ["Yes", "No", "Sometimes", "Depends"], correct: 0 },
      { question: "What should you bring to your first day?", answers: ["Notebook and pen", "Snacks", "Toys", "Nothing"], correct: 0 },
      { question: "Should you ask questions during internship?", answers: ["Yes", "No", "Ignore", "Optional"], correct: 0 },
      { question: "Who supervises interns?", answers: ["A mentor or manager", "Friends", "Classmates", "Random person"], correct: 0 },
      { question: "How long are typical internships?", answers: ["A few weeks to months", "1 day", "5 years", "Random"], correct: 0 },
      { question: "What is professional behavior?", answers: ["Being respectful and responsible", "Ignoring rules", "Talking loudly", "Random"], correct: 0 },
      { question: "Why do companies offer internships?", answers: ["To train and evaluate future employees", "Just for fun", "Random", "To fill time"], correct: 0 }
    ],
    advanced: [
      { question: "How can an intern add value to a company?", answers: ["Propose ideas, complete tasks effectively", "Ignore work", "Just observe", "Take breaks"], correct: 0 },
      { question: "Why is networking during internships important?", answers: ["Builds connections and career opportunities", "Not important", "Only social", "Random"], correct: 0 },
      { question: "What should an intern do if struggling with tasks?", answers: ["Ask for guidance politely", "Ignore", "Quit", "Complain"], correct: 0 },
      { question: "How can you demonstrate initiative?", answers: ["Take on extra responsibilities thoughtfully", "Wait for orders", "Do nothing", "Random"], correct: 0 },
      { question: "Why should you document your work?", answers: ["To track progress and achievements", "Not needed", "Random", "Forget it"], correct: 0 },
      { question: "How do mentors help interns?", answers: ["Provide guidance and feedback", "Ignore", "Only supervise", "Random"], correct: 0 },
      { question: "How can interns get better evaluations?", answers: ["Communicate clearly and meet deadlines", "Random", "Lie", "Ask for favors"], correct: 0 },
      { question: "Why is teamwork important?", answers: ["Collaboration improves results", "Solo work is always better", "Random", "Ignore others"], correct: 0 },
      { question: "How should interns handle mistakes?", answers: ["Admit and learn from them", "Hide", "Blame others", "Ignore"], correct: 0 },
      { question: "Why should you reflect on your internship?", answers: ["To improve skills and career path", "Random", "Forget", "Ignore"], correct: 0 }
    ]
  },

  applications: {
    beginner: [
      { question: "What is a job application?", answers: ["A form to apply for a job", "A game", "A letter to a friend", "An email"], correct: 0 },
      { question: "Should you fill out all required fields?", answers: ["Yes", "No", "Optional", "Random"], correct: 0 },
      { question: "Should you provide accurate info?", answers: ["Yes", "No", "Sometimes", "Depends"], correct: 0 },
      { question: "What should you attach to an application?", answers: ["Resume", "Vacation photos", "Game scores", "Random"], correct: 0 },
      { question: "What is the first step in applying?", answers: ["Read instructions", "Guess", "Ignore", "Random"], correct: 0 },
      { question: "How should you check for mistakes?", answers: ["Review before submitting", "Ignore", "Ask a friend", "Random"], correct: 0 },
      { question: "Can you submit multiple applications to the same job?", answers: ["No", "Yes if allowed", "Always", "Random"], correct: 1 },
      { question: "Should you provide references if requested?", answers: ["Yes", "No", "Sometimes", "Random"], correct: 0 },
      { question: "Is email the proper way to submit?", answers: ["Yes", "No", "Depends", "Random"], correct: 0 },
      { question: "Why is following instructions important?", answers: ["Shows attention to detail", "Doesn't matter", "Random", "Ignore"], correct: 0 }
    ],
    advanced: [
      { question: "Why tailor an application to a specific job?", answers: ["Demonstrates interest and fit", "Random", "Ignore", "For fun"], correct: 0 },
      { question: "How do online applications differ from paper?", answers: ["May include additional questions or forms", "No difference", "Random", "Ignore"], correct: 0 },
      { question: "What is a cover letter?", answers: ["A letter explaining why you fit the job", "A game", "Random", "Ignore"], correct: 0 },
      { question: "Why should you proofread applications?", answers: ["Avoid mistakes that hurt chances", "Not needed", "Random", "Ignore"], correct: 0 },
      { question: "How can you show accomplishments in an application?", answers: ["Highlight achievements with metrics", "Random", "Ignore", "Guess"], correct: 0 },
      { question: "Why is consistency important?", answers: ["Shows professionalism", "Not important", "Random", "Ignore"], correct: 0 },
      { question: "How should you handle gaps in work history?", answers: ["Briefly explain and focus on skills", "Lie", "Ignore", "Random"], correct: 0 },
      { question: "What info is usually requested?", answers: ["Name, contact info, work history", "Random", "Ignore", "Guess"], correct: 0 },
      { question: "Why is applying early beneficial?", answers: ["More opportunities and shows initiative", "Random", "Ignore", "Guess"], correct: 0 },
      { question: "Should you follow up after submitting?", answers: ["Yes, politely", "No", "Random", "Ignore"], correct: 0 }
    ]
  },

  promotions: {
    beginner: [
      { question: "What is a promotion?", answers: ["A raise or higher position", "A party", "A gift", "Random"], correct: 0 },
      { question: "Who decides promotions?", answers: ["Managers or supervisors", "Friends", "Colleagues", "Random"], correct: 0 },
      { question: "Should you perform well to get promoted?", answers: ["Yes", "No", "Sometimes", "Random"], correct: 0 },
      { question: "Does seniority always guarantee promotion?", answers: ["No", "Yes", "Sometimes", "Random"], correct: 0 },
      { question: "Can you ask for a promotion?", answers: ["Yes politely", "No", "Random", "Ignore"], correct: 0 },
      { question: "Why is performance reviews important?", answers: ["Helps evaluate readiness", "Random", "Ignore", "Guess"], correct: 0 },
      { question: "What is a fair promotion process?", answers: ["Based on merit and achievements", "Random", "Ignore", "Guess"], correct: 0 },
      { question: "Can teamwork impact promotion?", answers: ["Yes, positive collaboration helps", "No", "Random", "Ignore"], correct: 0 },
      { question: "Should you update skills for promotion?", answers: ["Yes, to stay competitive", "No", "Random", "Ignore"], correct: 0 },
      { question: "Why provide feedback in a promotion?", answers: ["Shows engagement and improvement", "Random", "Ignore", "Guess"], correct: 0 }
    ],
    advanced: [
      { question: "How can you prepare for a promotion?", answers: ["Develop skills, take initiative, document achievements", "Do nothing", "Random", "Ignore"], correct: 0 },
      { question: "Why is leadership important?", answers: ["Demonstrates capability for higher roles", "Not needed", "Random", "Ignore"], correct: 0 },
      { question: "How do networking and visibility impact promotion?", answers: ["Shows your contribution to key stakeholders", "Random", "Ignore", "Guess"], correct: 0 },
      { question: "Why is feedback important?", answers: ["Guides improvement and readiness", "Random", "Ignore", "Guess"], correct: 0 },
      { question: "What is merit-based promotion?", answers: ["Promotion based on performance and results", "Random", "Ignore", "Guess"], correct: 0 },
      { question: "How should you handle competition?", answers: ["Stay professional and highlight strengths", "Ignore", "Random", "Guess"], correct: 0 },
      { question: "Why track achievements?", answers: ["Provides evidence for readiness", "Random", "Ignore", "Guess"], correct: 0 },
      { question: "How can you demonstrate value?", answers: ["Show measurable results and initiative", "Random", "Ignore", "Guess"], correct: 0 },
      { question: "How can you improve soft skills?", answers: ["Practice communication and teamwork", "Random", "Ignore", "Guess"], correct: 0 },
      { question: "Why self-assessment matters?", answers: ["Identifies areas to grow and prepare", "Random", "Ignore", "Guess"], correct: 0 }
    ]
  }
};


// Grab the right questions for the loaded module/track
const questions = questionBank[moduleName]?.[trackName] || [];

let currentIndex = 0;
let score = 0;
let userAnswers = [];

const questionText = document.getElementById("question-text");
const answerButtons = document.getElementById("answer-buttons");
const nextBtn = document.getElementById("next-btn");
const resultsBox = document.getElementById("results-box");
const scoreText = document.getElementById("score-text");
const reviewList = document.getElementById("review-list");

if (questions.length > 0) showQuestion();
else questionText.textContent = "No questions available for this module/track.";

function showQuestion() {
  resetState();
  const q = questions[currentIndex];
  questionText.textContent = q.question;

  q.answers.forEach((ans, i) => {
    const btn = document.createElement("button");
    btn.textContent = ans;
    btn.classList.add("answer-btn");
    btn.addEventListener("click", () => selectAnswer(i));
    answerButtons.appendChild(btn);
  });
}

function resetState() {
  nextBtn.style.display = "none";
  while (answerButtons.firstChild) answerButtons.removeChild(answerButtons.firstChild);
}

function selectAnswer(index) {
  const q = questions[currentIndex];
  userAnswers[currentIndex] = index;

  Array.from(answerButtons.children).forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.correct) btn.classList.add("correct");
    if (i === index && i !== q.correct) btn.classList.add("wrong");
  });

  if (index === q.correct) score++;
  nextBtn.style.display = "block";
}

nextBtn.addEventListener("click", () => {
  currentIndex++;
  if (currentIndex < questions.length) showQuestion();
  else showResults();
});

function showResults() {
  document.getElementById("question-box").style.display = "none";
  resultsBox.style.display = "block";
  scoreText.textContent = `You scored ${score} out of ${questions.length}`;
  reviewList.innerHTML = "";

  questions.forEach((q, i) => {
    if (userAnswers[i] !== q.correct) {
      const div = document.createElement("div");
      div.textContent = `Question: ${q.question} | Correct Answer: ${q.answers[q.correct]}`;
      div.classList.add("review-item");
      reviewList.appendChild(div);
    }
  });
}
