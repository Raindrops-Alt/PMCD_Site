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
        { question: "What is the primary purpose of a resume?", answers: ["To showcase skills and experiences clearly", "To list every hobby", "To replace the interview", "To tell your life story"], correct: 0 },
        { question: "Which analogy is used for a resume in the study text?", answers: ["A movie trailer", "A full movie script", "A social media post", "A diary entry"], correct: 0 },
        { question: "What should come first in your resume header?", answers: ["Contact information", "Education", "Skills", "Experience"], correct: 0 },
        { question: "Which type of activities can count as experience at the beginner level?", answers: ["Projects, school activities, volunteer work", "Only paid jobs", "Only internships", "Only awards"], correct: 0 },
        { question: "How many sentences per experience are recommended at beginner level?", answers: ["One", "Two", "Three", "Four"], correct: 0 },
      ],
      2: [
        { question: "At beginner level, how long should a resume typically be?", answers: ["1 page", "2 pages", "3 pages", "Any length"], correct: 0 },
        { question: "Which bullet point example is considered strong?", answers: ["Assisted 20+ customers daily by answering questions and organizing products", "Helped at store", "Worked with peers", "Did tasks"], correct: 0 },
        { question: "Which section order is most common for students?", answers: ["Contact, Education, Experience, Skills, Activities/Honors", "Skills first, then experience", "Education only", "Activities only"], correct: 0 },
        { question: "Why are bullet points recommended?", answers: ["They make scanning easier and show action quickly", "They look fancy", "They fill space", "They replace sentences"], correct: 0 },
        { question: "Which approach is suggested for practicing bullet points?", answers: ["Rewrite 1 experience in task-based, skill-based, and result-based ways", "Copy from a friend", "Make up random achievements", "Skip bullets"], correct: 0 },
      ],
      3: [
        { question: "Which step comes first in the workshop?", answers: ["Build a draft", "Peer review", "Revise & Repeat", "Write bullet points"], correct: 0 },
        { question: "Which of the following can be considered as experience?", answers: ["School projects, volunteer activities, part-time work", "Watching TV", "Scrolling social media", "Going shopping"], correct: 0 },
        { question: "What is the recommended start for each bullet point?", answers: ["Action verb", "Your name", "Date", "Skill only"], correct: 0 },
        { question: "What analogy is used for the resume at this stage?", answers: ["Phone’s home screen", "A novel", "A magazine cover", "A textbook"], correct: 0 },
        { question: "What should a student be able to do by the end of beginner track?", answers: ["List core sections, write clear bullets, format 1-page resume", "Design a portfolio", "Negotiate a salary", "Apply to graduate school"], correct: 0 },
      ],
    },
    advanced: {
      1: [
        { question: "What is the main focus of an advanced resume?", answers: ["Strategic marketing of career achievements", "Listing hobbies", "Including all work history", "Replacing the interview"], correct: 0 },
        { question: "Which analogy describes a beginner vs advanced resume?", answers: ["GPS: beginner shows location, advanced shows destination", "Movie trailer vs full movie", "Diary entry vs novel", "Pencil vs pen"], correct: 0 },
        { question: "Which example shows a tailored bullet point?", answers: ["Developed quarterly financial reports using Excel and SQL, supporting data-driven decisions in a $2M department", "Worked on financial reports", "Managed tasks", "Participated in meetings"], correct: 0 },
        { question: "What does each line in an advanced resume answer?", answers: ["So what?", "When?", "Where?", "Who?"], correct: 0 },
        { question: "Which shift differentiates advanced from beginner?", answers: ["Frames bullets with impact, outcomes, and industry language", "Adds more pages", "Lists every skill", "Uses fancy fonts"], correct: 0 },
      ],
      2: [
        { question: "Why must resumes pass ATS?", answers: ["Software filters for keywords and formatting before recruiter sees", "To look pretty", "To impress friends", "To replace cover letter"], correct: 0 },
        { question: "Which formatting helps humans read quickly?", answers: ["Bold achievements, short bullets, white space", "Random fonts", "Graphics everywhere", "Small text"], correct: 0 },
        { question: "Which bullet point demonstrates measurable achievement?", answers: ["Trained 12 new team members, improving onboarding speed by 30%", "Responsible for training", "Helped others", "Managed tasks"], correct: 0 },
        { question: "How should keywords be incorporated?", answers: ["Naturally, without stuffing", "Repeated randomly", "Hidden in text", "Avoided"], correct: 0 },
        { question: "How much of the resume should be revised per application?", answers: ["10–20%", "50%", "All", "None"], correct: 0 },
      ],
      3: [
        { question: "What does refinement involve?", answers: ["Cutting, polishing, and aligning to career goals", "Adding colors", "Including all projects", "Listing hobbies"], correct: 0 },
        { question: "What should be consistent across platforms?", answers: ["LinkedIn, portfolio, personal website", "Fonts only", "Colors only", "Margins only"], correct: 0 },
        { question: "Which example shows portfolio integration?", answers: ["Design roles → link to online portfolio", "Add random images", "Include personal photos", "Only text resume"], correct: 0 },
        { question: "What analogy is used for refined resume?", answers: ["Cover of a book", "Movie trailer", "Home screen", "Textbook"], correct: 0 },
        { question: "What should a refined and integrated resume signal?", answers: ["Ready for advanced career opportunities", "Beginner skills", "Random work", "Vacation history"], correct: 0 },
      ],
    },
  },
  interviews: {
    beginner: {
      1: [
        { question: "What is the first step in preparing for an interview?", answers: ["Research the company and role", "Bring snacks", "Wear any outfit", "Ask friends for answers"], correct: 0 },
        { question: "Which analogy describes interviews?", answers: ["A first date", "A test", "A performance", "A casual chat"], correct: 0 },
        { question: "What is the purpose of practicing answers?", answers: ["Gain confidence and clarity", "Memorize everything", "Show off knowledge", "Avoid thinking"], correct: 0 },
        { question: "Which type of question is common at beginner level?", answers: ["Tell me about yourself", "Discuss investment strategies", "Explain quantum physics", "Analyze market trends"], correct: 0 },
        { question: "Why should you prepare questions for the interviewer?", answers: ["Shows interest and engagement", "Fills silence", "Confuses them", "Is optional"], correct: 0 },
      ],
      2: [
        { question: "What should you do about your posture in an interview?", answers: ["Sit upright and maintain eye contact", "Slouch", "Look at phone", "Cross arms and avoid eye contact"], correct: 0 },
        { question: "Which response demonstrates active listening?", answers: ["Paraphrasing what was said and asking clarifying questions", "Interrupting", "Ignoring cues", "Nodding randomly"], correct: 0 },
        { question: "Why is mock interviewing recommended?", answers: ["Simulates real scenarios for practice", "To waste time", "For entertainment", "To memorize answers"], correct: 0 },
        { question: "What should you bring to an interview?", answers: ["Copy of resume and list of questions", "Your backpack", "Laptop only", "Water bottle"], correct: 0 },
        { question: "Which behavior helps create a positive impression?", answers: ["Being polite and attentive", "Talking over the interviewer", "Avoiding eye contact", "Fidgeting constantly"], correct: 0 },
      ],
      3: [
        { question: "Which strategy helps manage nerves?", answers: ["Deep breathing and visualization", "Skipping preparation", "Rushing answers", "Ignoring feelings"], correct: 0 },
        { question: "Why is reflection after an interview useful?", answers: ["Identify strengths and areas for improvement", "Forget the event", "Blame others", "Celebrate prematurely"], correct: 0 },
        { question: "Which type of questions should you prepare for at beginner level?", answers: ["Behavioral and introductory questions", "Technical only", "Philosophical", "Political"], correct: 0 },
        { question: "How should you respond to unexpected questions?", answers: ["Pause, think, and answer honestly", "Panic", "Make something up randomly", "Remain silent"], correct: 0 },
        { question: "Why is following up after an interview important?", answers: ["Shows appreciation and professionalism", "To ask for another interview immediately", "To complain", "Not necessary"], correct: 0 },
      ],
    },
    advanced: {
      1: [
        { question: "What is the focus of advanced interview preparation?", answers: ["Strategic examples and storytelling", "Memorize scripts", "Recite bullet points", "Avoid questions"], correct: 0 },
        { question: "How should STAR method be used?", answers: ["Describe Situation, Task, Action, Result", "State story randomly", "Memorize story", "Skip result"], correct: 0 },
        { question: "Why research company culture deeply?", answers: ["Align answers to values and priorities", "Copy answers online", "Ignore values", "Only research size"], correct: 0 },
        { question: "Which type of preparation shows professional maturity?", answers: ["Practicing concise, outcome-focused stories", "Repeating generic lines", "Talking excessively", "Avoiding preparation"], correct: 0 },
        { question: "What should advanced candidates prepare besides answers?", answers: ["Questions to ask interviewer", "Snacks", "Extra paper", "References only"], correct: 0 },
      ],
      2: [
        { question: "How should you handle tough behavioral questions?", answers: ["Use STAR framework and focus on impact", "Answer vaguely", "Avoid eye contact", "Ignore the question"], correct: 0 },
        { question: "What demonstrates reflection on past performance?", answers: ["Describe lessons learned and improvements", "Blame others", "Talk randomly", "Repeat mistakes"], correct: 0 },
        { question: "Why is practicing storytelling important?", answers: ["Keeps narrative clear and memorable", "Confuses interviewer", "To sound rehearsed", "Fills time"], correct: 0 },
        { question: "Which behavior shows confidence without arrogance?", answers: ["Balanced eye contact and calm tone", "Loud voice only", "Interrupting frequently", "Avoids questions"], correct: 0 },
        { question: "Why is self-awareness emphasized?", answers: ["Identifies strengths and areas to develop", "To brag", "To list everything", "To repeat buzzwords"], correct: 0 },
      ],
      3: [
        { question: "Which advanced strategy demonstrates strategic fit?", answers: ["Align achievements with company priorities", "Talk about hobbies", "List tasks only", "Ignore mission"], correct: 0 },
        { question: "Why practice advanced storytelling?", answers: ["To convey measurable impact and skills", "To memorize lines", "To confuse interviewer", "To fill silence"], correct: 0 },
        { question: "Which post-interview action reinforces professional image?", answers: ["Thoughtful thank-you note", "Call repeatedly", "Ignore follow-up", "Ask for immediate decision"], correct: 0 },
        { question: "How should difficult technical questions be approached?", answers: ["Step through logic and communicate clearly", "Guess randomly", "Stay silent", "Answer vaguely"], correct: 0 },
        { question: "Why is reflection critical at advanced level?", answers: ["Refines approach for future interviews", "Forget errors", "Blame interviewer", "Change jobs"], correct: 0 },
      ],
    },
  },
  internships: {
    beginner: {
      1: [
        { question: "What is the first step in understanding internships?", answers: ["Learn about roles, responsibilities, and benefits", "Apply randomly", "Ask friends only", "Ignore postings"], correct: 0 },
        { question: "Which example illustrates internship work at beginner level?", answers: ["Assisting with daily tasks under supervision", "Creating strategy reports alone", "Leading a department", "Managing clients independently"], correct: 0 },
        { question: "Why is learning expectations important?", answers: ["Helps set goals and understand contributions", "To avoid work", "To impress peers", "To decorate resume"], correct: 0 },
        { question: "Which activity helps prepare for internship applications?", answers: ["Research company roles and culture", "Wait for offers", "Ask randomly", "Do unrelated work"], correct: 0 },
        { question: "What should interns focus on initially?", answers: ["Understanding tasks and workflow", "Only socializing", "Memorizing rules", "Avoiding projects"], correct: 0 },
      ],
      2: [
        { question: "Which demonstrates effective internship application?", answers: ["Resume tailored to position and clear cover letter", "Generic resume", "Copy from peers", "Skip cover letter"], correct: 0 },
        { question: "Why is professional email etiquette important?", answers: ["Creates positive impression and communicates clearly", "To impress friends", "To look busy", "Optional"], correct: 0 },
        { question: "What is an example of networking during internship search?", answers: ["Reaching out to alumni or professionals in field", "Ignore contacts", "Random emails", "Social media only"], correct: 0 },
        { question: "Why should you track applications?", answers: ["Monitor deadlines and follow-ups", "Forget applications", "Wait passively", "Apply randomly"], correct: 0 },
        { question: "What shows preparation for internship interview?", answers: ["Research role, practice questions, review resume", "Dress casually", "Wing answers", "Ignore questions"], correct: 0 },
      ],
      3: [
        { question: "What is key for successful internship performance?", answers: ["Completing tasks and asking for feedback", "Avoiding work", "Socializing only", "Memorizing rules"], correct: 0 },
        { question: "Why track accomplishments during internship?", answers: ["Helps build resume and reflect on learning", "Forget details", "Brag unnecessarily", "Ignore"], correct: 0 },
        { question: "Which demonstrates initiative at beginner level?", answers: ["Asking how to help beyond assigned tasks", "Doing only what is asked", "Waiting for instructions", "Ignoring tasks"], correct: 0 },
        { question: "How should interns handle mistakes?", answers: ["Admit, learn, and correct", "Hide errors", "Blame others", "Ignore feedback"], correct: 0 },
        { question: "Why reflect after internship?", answers: ["Identify skills gained and areas to improve", "Forget experience", "Compare with peers", "Focus on salary"], correct: 0 },
      ],
    },
    advanced: {
      1: [
        { question: "Advanced interns focus on which contributions?", answers: ["Strategic, project-level impact and skill development", "Only minor tasks", "Social activities", "Memorizing rules"], correct: 0 },
        { question: "Which action demonstrates leadership potential?", answers: ["Proposing improvements or new ideas", "Waiting for instructions", "Avoiding responsibility", "Socializing only"], correct: 0 },
        { question: "Why align tasks with career goals?", answers: ["Maximizes learning and resume value", "Ignore relevance", "Do anything random", "Focus on busywork"], correct: 0 },
        { question: "Which shows professional communication?", answers: ["Clear emails and respectful feedback requests", "Avoid communication", "Talk only to peers", "Ignore instructions"], correct: 0 },
        { question: "Why reflect on project outcomes?", answers: ["Identify lessons learned and growth areas", "Forget tasks", "Focus on mistakes only", "Compare peers"], correct: 0 },
      ],
      2: [
        { question: "How should advanced interns manage priorities?", answers: ["Plan, track progress, and adjust as needed", "Do tasks randomly", "Ignore deadlines", "Wait for manager"], correct: 0 },
        { question: "Why seek mentorship during internship?", answers: ["Learn from experience and gain guidance", "Avoid mentors", "Copy peers", "Socialize only"], correct: 0 },
        { question: "Which demonstrates initiative?", answers: ["Volunteer for challenging projects", "Only complete assigned tasks", "Hide ideas", "Avoid work"], correct: 0 },
        { question: "Why document results and impact?", answers: ["Supports future applications and performance discussions", "Forget accomplishments", "Only for manager", "Optional"], correct: 0 },
        { question: "How should feedback be applied?", answers: ["Act on suggestions to improve performance", "Ignore it", "Argue", "Delay changes"], correct: 0 },
      ],
      3: [
        { question: "Advanced interns should focus on what outcomes?", answers: ["Learning, measurable contributions, and skill growth", "Complete tasks only", "Socializing", "Following instructions blindly"], correct: 0 },
        { question: "Which strategy maximizes internship value?", answers: ["Proactively taking on tasks aligned with goals", "Wait passively", "Ignore priorities", "Focus on non-work"], correct: 0 },
        { question: "Why maintain professional presence?", answers: ["To network and gain recommendations", "Ignore colleagues", "Socialize randomly", "Skip meetings"], correct: 0 },
        { question: "Which reflects reflection at advanced level?", answers: ["Analyze performance, impact, and lessons learned", "Forget details", "Only compare peers", "Focus on complaints"], correct: 0 },
        { question: "How should results be communicated?", answers: ["Clearly and concisely to supervisor and team", "Ignore communication", "Only to peers", "Use vague terms"], correct: 0 },
      ],
    },
  },
  applications: {
    beginner: {
      1: [
        { question: "What is first step in job application process?", answers: ["Identify suitable roles and companies", "Apply randomly", "Ignore postings", "Ask friends only"], correct: 0 },
        { question: "Why read job descriptions carefully?", answers: ["Understand requirements and responsibilities", "To copy text", "Ignore details", "Focus on company size"], correct: 0 },
        { question: "Which document is typically required?", answers: ["Resume", "Notebook", "Textbook", "Portfolio"], correct: 0 },
        { question: "Why is tailoring applications important?", answers: ["Shows fit and interest", "To fill space", "To confuse recruiter", "Optional"], correct: 0 },
        { question: "Which step follows submitting application?", answers: ["Track status and follow-up", "Forget it", "Apply elsewhere immediately", "Call repeatedly"], correct: 0 },
      ],
      2: [
        { question: "Which demonstrates strong cover letter?", answers: ["Highlights skills, interest, and alignment with role", "Copies job description", "Generic text", "Lists hobbies"], correct: 0 },
        { question: "Why include measurable achievements?", answers: ["Shows impact and experience", "Fill space", "Show activity only", "Optional"], correct: 0 },
        { question: "How to manage multiple applications?", answers: ["Use tracker and set reminders", "Apply randomly", "Ignore follow-ups", "Ask peers only"], correct: 0 },
        { question: "Which method helps research companies?", answers: ["Read website, news, and employee reviews", "Ask randomly", "Social media only", "Ignore details"], correct: 0 },
        { question: "Why check application deadlines?", answers: ["Ensure timely submission", "Forget", "Submit randomly", "Optional"], correct: 0 },
      ],
      3: [
        { question: "Which demonstrates professionalism in applications?", answers: ["Accurate info, proper formatting, polite language", "Include jokes", "Overuse colors", "Skip documents"], correct: 0 },
        { question: "Why proofread applications?", answers: ["Avoid errors and show attention to detail", "To change style", "Optional", "Random edits"], correct: 0 },
        { question: "Which reflects active follow-up?", answers: ["Send polite status email after reasonable time", "Call repeatedly", "Ignore process", "Ask friends"], correct: 0 },
        { question: "How should references be included?", answers: ["Provide contacts only if requested", "List all friends", "Skip", "Random names"], correct: 0 },
        { question: "Why keep copies of applications?", answers: ["To track submissions and prepare for interviews", "For decoration", "Ignore", "Optional"], correct: 0 },
      ],
    },
    advanced: {
      1: [
        { question: "Advanced application focus is on what?", answers: ["Strategically showing fit and measurable achievements", "Generic submission", "Random hobbies", "Lengthy resumes"], correct: 0 },
        { question: "Why tailor each application?", answers: ["Aligns with company needs and role", "Ignore role", "Use same text", "Avoid research"], correct: 0 },
        { question: "Which demonstrates professional tone?", answers: ["Clear, concise, and polite language", "Funny jokes", "Excessive colors", "Overly casual"], correct: 0 },
        { question: "How to show alignment with company?", answers: ["Reference mission, values, and relevant experience", "Ignore company", "Random text", "Focus on personal story only"], correct: 0 },
        { question: "Why quantify achievements?", answers: ["Highlights measurable impact", "Fill space", "Optional", "Ignore numbers"], correct: 0 },
      ],
      2: [
        { question: "Which demonstrates application optimization?", answers: ["Customize resume and cover letter for ATS and human readers", "Generic copy", "Ignore ATS", "Random order"], correct: 0 },
        { question: "Why is timing important?", answers: ["Ensure submission before deadline and follow-up window", "Ignore timing", "Late submission", "Submit randomly"], correct: 0 },
        { question: "How to track applications efficiently?", answers: ["Spreadsheet or app with dates, responses, and follow-ups", "Notebook only", "Ask friends", "Memory"], correct: 0 },
        { question: "Which reflects professionalism after submission?", answers: ["Polite follow-up email if needed", "Repeated calls", "Ignore", "Social media message"], correct: 0 },
        { question: "Why revise applications per role?", answers: ["Ensures clarity, fit, and keyword match", "Ignore role", "Random edits", "Decorative"], correct: 0 },
      ],
      3: [
        { question: "Which reflects strategic application process?", answers: ["Plan roles, tailor documents, track, follow-up", "Apply randomly", "Copy peers", "Ignore research"], correct: 0 },
        { question: "Why maintain portfolio alongside applications?", answers: ["Provides evidence of skills and projects", "Ignore", "Only text resume", "Decorative only"], correct: 0 },
        { question: "Which demonstrates attention to detail?", answers: ["Proofread and format consistently", "Use random fonts", "Skip errors", "Add graphics"], correct: 0 },
        { question: "How to show professional branding?", answers: ["Consistent resume, cover letter, LinkedIn", "Ignore", "Random style", "Personal blog only"], correct: 0 },
        { question: "Why track outcome of applications?", answers: ["To improve future submissions and interview prep", "Ignore results", "Ask friends", "Optional"], correct: 0 },
      ],
    },
  },
  promotions: {
    beginner: {
      1: [
        { question: "Which is an example of career growth?", answers: ["Promotion to a higher role", "Changing desks", "Updating social media", "Buying a new laptop"], correct: 0 },
        { question: "True or False: Career growth only comes from doing more work.", answers: ["True", "False"], correct: 1 },
        { question: "Scenario: You are recognized for good performance. What does this represent?", answers: ["Opportunity for promotion", "Buying snacks", "Random recognition", "Socializing"], correct: 0 },
        { question: "Which demonstrates performance-based growth?", answers: ["Consistently exceeding targets", "Attending meetings only", "Adding more colors to reports", "Taking extra coffee breaks"], correct: 0 },
        { question: "Identify the type of growth: Lateral move to gain new skills.", answers: ["Opportunity-based growth", "Performance-based growth", "No growth", "Random change"], correct: 0 },
      ],
      2: [
        { question: "Which is a SMART goal for career growth?", answers: ["Complete project management course within 3 months", "Do something someday", "Learn everything at once", "Skip training"], correct: 0 },
        { question: "True or False: Setting measurable goals helps track progress.", answers: ["True", "False"], correct: 0 },
        { question: "Scenario: You want to improve leadership skills. What should you do?", answers: ["Enroll in leadership workshop", "Ignore development", "Only watch videos", "Change job randomly"], correct: 0 },
        { question: "Which is part of self-assessment?", answers: ["Evaluating strengths and weaknesses", "Only asking colleagues", "Changing desks", "Browsing social media"], correct: 0 },
        { question: "Match goal to SMART criteria: 'Increase team productivity by 10% in 6 months.'", answers: ["Specific, Measurable, Achievable, Relevant, Time-bound", "Vague, Impossible, Random", "Unclear, Unmeasurable, Easy", "None of the above"], correct: 0 },
      ],
      3: [
        { question: "Which action demonstrates good professional communication?", answers: ["Requesting feedback respectfully", "Ignoring colleagues", "Interrupting frequently", "Using slang in reports"], correct: 0 },
        { question: "True or False: Building a positive reputation involves collaboration and visibility.", answers: ["True", "False"], correct: 0 },
        { question: "Scenario: You need guidance from a senior. Best approach?", answers: ["Send polite email requesting mentorship", "Demand answers immediately", "Ignore them", "Ask in a public chat"], correct: 0 },
        { question: "Which demonstrates poor communication?", answers: ["Ignoring constructive feedback", "Thanking someone for help", "Sharing updates clearly", "Acknowledging contributions"], correct: 0 },
        { question: "Best way to maintain professional reputation?", answers: ["Deliver quality work and communicate effectively", "Only socialize", "Take credit for others' work", "Avoid all meetings"], correct: 0 },
      ],
    },
    advanced: {
      1: [
        { question: "Best way to delegate tasks as a team leader?", answers: ["Assign based on strengths and monitor progress", "Give tasks randomly", "Do everything yourself", "Avoid assigning tasks"], correct: 0 },
        { question: "Scenario: Team conflict arises. What should you do?", answers: ["Address the conflict and facilitate solution", "Ignore the issue", "Side with one person", "Leave team alone"], correct: 0 },
        { question: "True or False: Initiative means waiting for instructions.", answers: ["True", "False"], correct: 1 },
        { question: "Which demonstrates effective leadership?", answers: ["Providing guidance while empowering team", "Micromanaging every step", "Avoiding decisions", "Letting team fail without support"], correct: 0 },
        { question: "Scenario: You need to motivate team members. Best action?", answers: ["Set clear goals and recognize achievements", "Threaten them", "Ignore progress", "Take credit"], correct: 0 },
      ],
      2: [
        { question: "Best approach before asking for a promotion?", answers: ["Research market, document achievements, choose timing carefully", "Demand immediately", "Threaten resignation", "Ask randomly"], correct: 0 },
        { question: "Scenario: Salary offer lower than expected. Best response?", answers: ["Politely present research and request reconsideration", "Reject immediately", "Accept silently", "Argue aggressively"], correct: 0 },
        { question: "True or False: Professional tone is crucial during negotiation.", answers: ["True", "False"], correct: 0 },
        { question: "Which shows preparation for promotion discussion?", answers: ["Highlight measurable accomplishments", "Only discuss personal needs", "Ignore performance data", "Talk about unrelated topics"], correct: 0 },
        { question: "Scenario: Manager hesitant to grant raise. Best action?", answers: ["Ask for specific feedback and outline next steps", "Yell at manager", "Ignore the situation", "Quit immediately"], correct: 0 },
      ],
      3: [
        { question: "Best practice for long-term career planning?", answers: ["Set yearly goals and evaluate skill development", "Do nothing and hope for luck", "Change roles randomly", "Focus only on current tasks"], correct: 0 },
        { question: "Scenario: Choosing between two roles. One lateral, one higher responsibility. Best choice for growth?", answers: ["Choose role that maximizes skill development and aligns with goals", "Choose easy role", "Ignore growth potential", "Pick randomly"], correct: 0 },
        { question: "True or False: Personal branding can influence career opportunities.", answers: ["True", "False"], correct: 0 },
        { question: "Which demonstrates strategic planning?", answers: ["Identifying skills gaps and seeking opportunities to fill them", "Only reacting to events", "Focusing solely on immediate tasks", "Avoiding learning"], correct: 0 },
        { question: "Scenario: Planning a 1-year career development plan. Best elements to include?", answers: ["Specific objectives, milestones, learning opportunities", "Vague goals, no milestones", "Random tasks", "Ignore planning"], correct: 0 },
      ],
    },
  },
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
    btn.classList.add("answer-btn");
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
