// Official sample questions for all categories + track combo
// Pre-Assessment Question Bank
const questionBank = {
  resumes: {
    beginner: [
      { question: "What is the main purpose of a resume?", answers: ["Showcase skills", "List hobbies", "Tell your life story", "Replace interview"], correct: 0 },
      { question: "Which section usually comes first on a resume?", answers: ["Work Experience", "Education", "Contact Info", "References"], correct: 2 },
      { question: "True or False: A resume should be tailored to each job application.", answers: ["True", "False"], correct: 0 },
      { question: "Which resume format emphasizes skills over chronological work history?", answers: ["Chronological", "Functional", "Combination", "Targeted"], correct: 1 },
      { question: "What is a key tip for writing bullet points under work experience?", answers: ["Use full sentences", "Focus on responsibilities only", "Use action verbs and quantify results", "Keep them vague"], correct: 2 },
      { question: "How long should a student resume typically be?", answers: ["1 page", "2 pages", "3 pages", "As long as needed"], correct: 0 },
      { question: "When creating a professional summary, what should it highlight?", answers: ["Hobbies and interests", "Work experience and accomplishments relevant to the job", "High school activities", "References"], correct: 1 },
      { question: "Which is best to include in a skills section?", answers: ["Soft skills only", "Technical skills only", "Relevant skills that match the job posting", "Skills unrelated to the position"], correct: 2 },
      { question: "True or False: Using too many design elements can distract from content on a resume.", answers: ["True", "False"], correct: 0 },
      { question: "Which of the following is a recommended way to make a resume easy to scan?", answers: ["Dense paragraphs", "Bullet points and clear headings", "Long lists of hobbies", "Colored fonts everywhere"], correct: 1 }
    ],
    advanced: [
      { question: "What is the primary goal of a professional career-focused resume?", answers: ["Highlight personal hobbies", "Demonstrate achievements and impact", "Provide work history only", "List all classes taken"], correct: 1 },
      { question: "Which section is most important for executive-level resumes?", answers: ["Education", "Professional Summary/Highlights", "References", "Technical Skills"], correct: 1 },
      { question: "True or False: A well-crafted resume should showcase measurable results.", answers: ["True", "False"], correct: 0 },
      { question: "When using a combination resume format, what is emphasized?", answers: ["Chronological work history only", "Skills and experience relevance", "Hobbies and interests", "References"], correct: 1 },
      { question: "Which of these is key when optimizing a resume for automated tracking systems (ATS)?", answers: ["Graphics and images", "Use of standard headings and keywords", "Multiple fonts", "Long paragraphs"], correct: 1 },
      { question: "How should accomplishments be presented in advanced resumes?", answers: ["As short, quantifiable bullet points", "Full narrative paragraphs", "Listed in chronological order without context", "Left out entirely"], correct: 0 },
      { question: "True or False: Advanced resumes may include a portfolio or project links.", answers: ["True", "False"], correct: 0 },
      { question: "When refining a resume for executive roles, what should you minimize?", answers: ["Accomplishments", "Redundant details and minor roles", "Relevant skills", "Professional summaries"], correct: 1 },
      { question: "Which approach improves readability for high-level positions?", answers: ["Dense text blocks", "Concise, structured layout with headings", "Decorative fonts", "Multiple colors"], correct: 1 },
      { question: "Why is including leadership experience important on advanced resumes?", answers: ["It fills space", "Demonstrates capability for higher-level responsibilities", "Looks impressive regardless of relevance", "Avoids ATS filters"], correct: 1 }
    ]
  },

  interviews: {
    beginner: [
      { question: "What is the primary purpose of a job interview?", answers: ["Evaluate skills and fit", "Socialize with coworkers", "Check references", "Submit a resume"], correct: 0 },
      { question: "True or False: Arriving late is acceptable if you call ahead.", answers: ["True", "False"], correct: 1 },
      { question: "Which type of question asks about past experiences?", answers: ["Behavioral", "Technical", "Hypothetical", "Icebreaker"], correct: 0 },
      { question: "How should you respond when you don't know an answer?", answers: ["Make something up", "Admit honestly and show willingness to learn", "Stay silent", "Change the topic"], correct: 1 },
      { question: "Which is appropriate attire for a beginner-level interview?", answers: ["Casual wear", "Professional attire", "Athletic wear", "Pajamas"], correct: 1 },
      { question: "True or False: Practicing answers ahead of time can improve interview performance.", answers: ["True", "False"], correct: 0 },
      { question: "What is a key tip for answering 'Tell me about yourself'?", answers: ["Focus on personal hobbies", "Summarize relevant skills and experiences", "Give your life story", "List unrelated achievements"], correct: 1 },
      { question: "Which body language is recommended in interviews?", answers: ["Crossed arms", "Eye contact and upright posture", "Looking down constantly", "Slouching"], correct: 1 },
      { question: "True or False: Asking questions at the end of an interview shows interest.", answers: ["True", "False"], correct: 0 },
      { question: "Why is researching the company before an interview important?", answers: ["To memorize slogans", "To understand role expectations and culture", "To impress with trivia", "Not important at all"], correct: 1 }
    ],
    advanced: [
      { question: "What is the main goal of advanced interview techniques?", answers: ["Showcase deep expertise and strategic thinking", "Ask unrelated questions", "Tell personal stories only", "Focus on casual conversation"], correct: 0 },
      { question: "Which type of interview question assesses problem-solving skills?", answers: ["Behavioral", "Technical", "Case or situational", "Icebreaker"], correct: 2 },
      { question: "True or False: Executive interviews often involve multiple rounds and panel discussions.", answers: ["True", "False"], correct: 0 },
      { question: "How should you approach negotiating salary in an advanced interview?", answers: ["Wait until the offer and discuss confidently with evidence", "Accept whatever is offered", "Ignore it completely", "Demand without preparation"], correct: 0 },
      { question: "Which strategy helps convey leadership potential?", answers: ["Citing measurable team achievements", "Listing hobbies", "Discussing personal challenges unrelated to work", "Avoiding questions"], correct: 0 },
      { question: "Why is storytelling effective in advanced interviews?", answers: ["To fill time", "To illustrate impact, decisions, and outcomes", "To confuse the interviewer", "To share irrelevant experiences"], correct: 1 },
      { question: "True or False: Panel interviews require awareness of multiple interviewers’ perspectives.", answers: ["True", "False"], correct: 0 },
      { question: "When asked about weaknesses, what is a strong approach?", answers: ["Admit without context", "Discuss a genuine weakness with steps for improvement", "Say you have none", "Ignore the question"], correct: 1 },
      { question: "Which approach demonstrates strategic thinking?", answers: ["Sharing examples of long-term solutions and initiatives", "Focusing only on daily tasks", "Talking about hobbies", "Using vague answers"], correct: 0 },
      { question: "Why is follow-up communication important after an advanced interview?", answers: ["To thank the interviewer and reinforce interest", "To request a higher salary immediately", "To question feedback", "Not necessary"], correct: 0 }
    ]
  },

  internships: {
    beginner: [
      { question: "What is the main purpose of an internship?", answers: ["Gain work experience", "Travel for free", "Make friends", "Take classes"], correct: 0 },
      { question: "True or False: Internships are only for college students.", answers: ["True", "False"], correct: 1 },
      { question: "Which is a key step in applying for an internship?", answers: ["Sending your resume and cover letter", "Showing up randomly", "Posting on social media", "Asking friends only"], correct: 0 },
      { question: "How can you make a strong impression as an intern?", answers: ["Complete assigned tasks on time", "Do personal tasks", "Avoid asking questions", "Skip meetings"], correct: 0 },
      { question: "True or False: Networking is important during an internship.", answers: ["True", "False"], correct: 0 },
      { question: "Which documents are usually needed to apply for an internship?", answers: ["Resume and cover letter", "Travel itinerary", "High school report card", "Birthday invitation"], correct: 0 },
      { question: "How should you handle feedback as an intern?", answers: ["Ignore it", "Accept constructively and improve", "Argue with the supervisor", "Quit immediately"], correct: 1 },
      { question: "Which is an appropriate behavior for a beginner intern?", answers: ["Being punctual and professional", "Skipping work early", "Being informal", "Complaining often"], correct: 0 },
      { question: "True or False: Internships can help clarify career interests.", answers: ["True", "False"], correct: 0 },
      { question: "Why is setting goals during an internship important?", answers: ["To track learning and progress", "To fill time", "To show off", "Not important"], correct: 0 }
    ],
    advanced: [
      { question: "How can an advanced intern maximize value?", answers: ["Take on challenging projects and show initiative", "Do only assigned tasks", "Avoid collaboration", "Stay quiet"], correct: 0 },
      { question: "Which approach is useful for career strategy through internships?", answers: ["Align projects with future career goals", "Focus only on social activities", "Ignore skill-building opportunities", "Do unrelated tasks"], correct: 0 },
      { question: "True or False: Leadership opportunities in internships are only for managers.", answers: ["True", "False"], correct: 1 },
      { question: "What should an advanced intern do at the end of their internship?", answers: ["Reflect on achievements and ask for feedback", "Leave silently", "Request a raise", "Delete all work"], correct: 0 },
      { question: "Which skill is critical for advanced internship success?", answers: ["Problem-solving and initiative", "Following orders only", "Socializing only", "Ignoring deadlines"], correct: 0 },
      { question: "How can interns demonstrate strategic thinking?", answers: ["Propose solutions that benefit the team and organization", "Focus solely on personal tasks", "Take minimal responsibility", "Avoid communication"], correct: 0 },
      { question: "True or False: Networking during advanced internships can lead to job offers.", answers: ["True", "False"], correct: 0 },
      { question: "Which behavior enhances professional reputation as an intern?", answers: ["Consistently delivering quality work", "Procrastinating", "Skipping assignments", "Arguing with supervisors"], correct: 0 },
      { question: "Why is mentoring important for advanced interns?", answers: ["To gain guidance and career insight", "To relax", "To avoid work", "To impress others only"], correct: 0 },
      { question: "How can interns turn an internship into a long-term career opportunity?", answers: ["By building skills, networking, and showing initiative", "By taking breaks often", "By avoiding responsibility", "By hiding achievements"], correct: 0 }
    ]
  },

  applications: {
    beginner: [
      { question: "What is the first step in a job application?", answers: ["Finding open positions", "Asking for a raise", "Talking to friends only", "Waiting for recruiters"], correct: 0 },
      { question: "True or False: You should always submit a generic resume.", answers: ["True", "False"], correct: 1 },
      { question: "What is a cover letter’s purpose?", answers: ["Highlight qualifications and interest in the role", "List hobbies", "Replace the resume", "Request salary"], correct: 0 },
      { question: "Which is important when filling out an online application?", answers: ["Accuracy and completeness", "Random guessing", "Skipping fields", "Writing stories"], correct: 0 },
      { question: "True or False: Following up after submitting an application shows professionalism.", answers: ["True", "False"], correct: 0 },
      { question: "How should you present your experience?", answers: ["Relevant to the job", "Randomly", "Only education", "Only volunteering"], correct: 0 },
      { question: "Which detail should you avoid including in applications?", answers: ["Irrelevant personal information", "Skills related to the role", "Contact info", "Education"], correct: 0 },
      { question: "True or False: Reviewing the job description helps tailor your application.", answers: ["True", "False"], correct: 0 },
      { question: "Why is proofreading your application important?", answers: ["Avoid mistakes and maintain professionalism", "For fun", "To increase length", "It isn’t"], correct: 0 },
      { question: "What demonstrates attention to detail in applications?", answers: ["Correct spelling and formatting", "Skipping sections", "Using casual language", "Copying others"], correct: 0 }
    ],
    advanced: [
      { question: "How can you optimize job applications for high response?", answers: ["Tailor resumes and cover letters to each job", "Use the same documents for all jobs", "Ignore keywords", "Apply randomly"], correct: 0 },
      { question: "Which strategy helps in competitive applications?", answers: ["Highlight measurable achievements", "List unrelated experiences", "Include hobbies only", "Skip references"], correct: 0 },
      { question: "True or False: Advanced applications may require portfolios or project links.", answers: ["True", "False"], correct: 0 },
      { question: "Why is researching the employer important for advanced applications?", answers: ["Understand role expectations and culture", "To impress with trivia", "To copy answers", "Not needed"], correct: 0 },
      { question: "Which approach demonstrates professionalism?", answers: ["Careful formatting, complete info, and polite tone", "Messy formatting", "Excessive emojis", "Incomplete info"], correct: 0 },
      { question: "How can you track multiple job applications efficiently?", answers: ["Use a spreadsheet or tracking system", "Guess deadlines", "Apply randomly", "Ignore responses"], correct: 0 },
      { question: "True or False: Following up strategically can increase your chances of an interview.", answers: ["True", "False"], correct: 0 },
      { question: "Which is most important in tailoring an application?", answers: ["Aligning skills and experiences with the job posting", "Copying someone else", "Adding extra unrelated experience", "Writing creatively"], correct: 0 },
      { question: "Why include metrics in your experience?", answers: ["Show measurable impact", "Fill space", "Avoid ATS", "Not needed"], correct: 0 },
      { question: "How can networking enhance the job application process?", answers: ["Provide referrals, insights, and access to opportunities", "Isn’t helpful", "Only for socializing", "Avoids applications"], correct: 0 }
    ]
  },

  promotions: {
    beginner: [
      { question: "What is the first step in career growth?", answers: ["Understand your current role and goals", "Demand promotion immediately", "Change jobs randomly", "Ignore feedback"], correct: 0 },
      { question: "True or False: Performance reviews are opportunities to learn and improve.", answers: ["True", "False"], correct: 0 },
      { question: "Which is key to receiving constructive feedback?", answers: ["Listen actively and implement suggestions", "Ignore it", "Argue with the reviewer", "Leave immediately"], correct: 0 },
      { question: "Why is setting short-term career goals important?", answers: ["Track progress and stay motivated", "It isn’t", "To impress others only", "To procrastinate"], correct: 0 },
      { question: "True or False: Career growth involves both skill development and networking.", answers: ["True", "False"], correct: 0 },
      { question: "Which is a professional way to ask for feedback?", answers: ["Schedule a meeting and ask specific questions", "Demand a review randomly", "Ignore others", "Send casual text"], correct: 0 },
      { question: "How can understanding career paths help beginners?", answers: ["Clarifies potential growth opportunities", "Confuses goals", "Doesn’t help", "Only for managers"], correct: 0 },
      { question: "True or False: Tracking achievements is useful for promotions.", answers: ["True", "False"], correct: 0 },
      { question: "Which skill is essential for early career growth?", answers: ["Time management and communication", "Only technical skills", "Avoiding challenges", "Focusing on hobbies"], correct: 0 },
      { question: "Why is being proactive important in career development?", answers: ["Shows initiative and readiness for more responsibility", "Fills time", "Looks good superficially", "Is unnecessary"], correct: 0 }
    ],
    advanced: [
      { question: "What is the focus of strategic career planning?", answers: ["Aligning actions with long-term goals", "Only immediate tasks", "Randomly pursuing opportunities", "Avoiding feedback"], correct: 0 },
      { question: "Which demonstrates leadership and influence?", answers: ["Mentoring colleagues and leading initiatives", "Only doing personal tasks", "Avoiding responsibility", "Delegating everything"], correct: 0 },
      { question: "True or False: Understanding organizational strategy can help in career advancement.", answers: ["True", "False"], correct: 0 },
      { question: "How can executives use feedback effectively?", answers: ["Integrate it into growth strategies and decision-making", "Ignore it", "Only discuss with peers", "Criticize the reviewer"], correct: 0 },
      { question: "Which approach shows adaptability in career growth?", answers: ["Learning new skills aligned with evolving roles", "Doing the same tasks repeatedly", "Avoiding challenges", "Only managing current tasks"], correct: 0 },
      { question: "Why is networking critical for advanced career growth?", answers: ["Opens opportunities, mentorship, and influence", "Not needed", "Only for socializing", "Avoid work"], correct: 0 },
      { question: "True or False: Advanced career planning requires both short-term and long-term goal alignment.", answers: ["True", "False"], correct: 0 },
      { question: "Which behavior enhances executive reputation?", answers: ["Consistently delivering results and demonstrating vision", "Minimal effort", "Avoiding responsibility", "Ignoring strategy"], correct: 0 },
      { question: "How can mentoring impact career advancement?", answers: ["Develops talent and strengthens networks", "Only distracts from work", "Is optional and unhelpful", "Reduces influence"], correct: 0 },
      { question: "Why is self-reflection important at advanced career levels?", answers: ["Helps assess growth, strengths, and areas for improvement", "Wastes time", "For appearances only", "Avoids responsibilities"], correct: 0 }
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
