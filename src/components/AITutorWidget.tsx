import React, { useState, useEffect, useRef } from "react";
import { 
  Sparkles, Send, RefreshCw, CheckCircle, XCircle, 
  HelpCircle, Award, Compass, ArrowRight, Play, Check, Flame, Code, BookOpen
} from "lucide-react";
import ReactMarkdown from "react-markdown";

interface Message {
  role: "user" | "assistant";
  content: string;
}

interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

interface QuizData {
  title: string;
  questions: QuizQuestion[];
}

export default function AITutorWidget() {
  const [activeTab, setActiveTab] = useState<"tutor" | "quiz" | "roadmap">("tutor");

  // ----------------- STATE FOR CHAT TUTOR -----------------
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hello! I am your Thinkopedia AI Study Partner. 🚀 I can explain complex machine learning math, write optimized code blocks, debug errors, or guide you through technology concepts. What are we studying today?",
    },
  ]);
  const [chatInput, setChatInput] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  // ----------------- STATE FOR QUIZ -----------------
  const [quizTopic, setQuizTopic] = useState("Artificial Intelligence");
  const [quizDifficulty, setQuizDifficulty] = useState("Intermediate");
  const [quizData, setQuizData] = useState<QuizData | null>(null);
  const [quizLoading, setQuizLoading] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOptionIndex, setSelectedOptionIndex] = useState<number | null>(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);

  // ----------------- STATE FOR ROADMAP -----------------
  const [roadmapTopic, setRoadmapTopic] = useState("Full-Stack React & Node.js");
  const [roadmapExperience, setRoadmapExperience] = useState("Beginner");
  const [roadmapWeeks, setRoadmapWeeks] = useState(6);
  const [generatedRoadmap, setGeneratedRoadmap] = useState<string | null>(null);
  const [roadmapLoading, setRoadmapLoading] = useState(false);

  // Suggestions for chat
  const suggestions = [
    "Explain quantum computing with a simple analogy",
    "Explain how LoRA speeds up LLM fine-tuning",
    "Write a TypeScript generic interface example",
    "How do I optimize Core Web Vitals on a React site?",
  ];

  // Auto-scroll chat
  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, chatLoading]);

  // Handle Chat Submission
  const handleChatSubmit = async (e?: React.FormEvent, customText?: string) => {
    if (e) e.preventDefault();
    const textToSend = customText || chatInput;
    if (!textToSend.trim() || chatLoading) return;

    const userMsg: Message = { role: "user", content: textToSend };
    setMessages((prev) => [...prev, userMsg]);
    setChatInput("");
    setChatLoading(true);

    try {
      const response = await fetch("/api/gemini/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: [...messages, userMsg] }),
      });

      if (!response.ok) {
        throw new Error("Tutor API encountered an issue.");
      }

      const data = await response.json();
      setMessages((prev) => [...prev, { role: "assistant", content: data.text }]);
    } catch (err: any) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: `⚠️ **System Note**: ${err.message || "Failed to reach our study server. Make sure your GEMINI_API_KEY is configured."}`,
        },
      ]);
    } finally {
      setChatLoading(false);
    }
  };

  // Handle Quiz Generation
  const generateQuiz = async () => {
    setQuizLoading(true);
    setQuizData(null);
    setCurrentQuestionIndex(0);
    setSelectedOptionIndex(null);
    setIsAnswerSubmitted(false);
    setScore(0);
    setQuizCompleted(false);

    try {
      const response = await fetch("/api/gemini/quiz", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic: quizTopic, difficulty: quizDifficulty }),
      });

      if (!response.ok) {
        throw new Error("Unable to retrieve a new quiz.");
      }

      const data = await response.json();
      if (data.questions && data.questions.length > 0) {
        setQuizData(data);
      } else {
        throw new Error("Malformed response format received.");
      }
    } catch (err: any) {
      alert(`Could not build quiz: ${err.message}`);
    } finally {
      setQuizLoading(false);
    }
  };

  // Handle Option Select
  const handleOptionSelect = (index: number) => {
    if (isAnswerSubmitted) return;
    setSelectedOptionIndex(index);
  };

  // Submit Answer
  const submitAnswer = () => {
    if (selectedOptionIndex === null || isAnswerSubmitted) return;
    setIsAnswerSubmitted(true);

    const currentQuestion = quizData?.questions[currentQuestionIndex];
    if (currentQuestion && selectedOptionIndex === currentQuestion.correctAnswerIndex) {
      setScore((prev) => prev + 1);
    }
  };

  // Next Quiz Question
  const nextQuizQuestion = () => {
    if (!quizData) return;
    if (currentQuestionIndex < quizData.questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setSelectedOptionIndex(null);
      setIsAnswerSubmitted(false);
    } else {
      setQuizCompleted(true);
    }
  };

  // Generate Learning Roadmap
  const generateRoadmap = async () => {
    setRoadmapLoading(true);
    setGeneratedRoadmap(null);

    try {
      const response = await fetch("/api/gemini/roadmap", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic: roadmapTopic,
          experienceLevel: roadmapExperience,
          durationWeeks: roadmapWeeks,
        }),
      });

      if (!response.ok) {
        throw new Error("Roadmap generation failed.");
      }

      const data = await response.json();
      setGeneratedRoadmap(data.roadmap);
    } catch (err: any) {
      alert(`Roadmap error: ${err.message}`);
    } finally {
      setRoadmapLoading(false);
    }
  };

  return (
    <section id="ai-tutor-section" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      
      {/* SECTION HEADER */}
      <div className="mb-10 text-center">
        <div className="inline-flex items-center space-x-2 rounded-full bg-blue-50 border border-blue-200/60 px-3.5 py-1 text-xs font-semibold text-blue-600 mb-3 animate-pulse">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Thinkopedia Premium Feature</span>
        </div>
        <h2 className="font-sans font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight">
          Thinkopedia AI Study Suite
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-slate-500 text-sm sm:text-base">
          Leverage our server-side LLM modules to chat with professional tech mentors, play adaptive quizzes, and build custom week-by-week skill roadmaps.
        </p>
      </div>

      {/* CORE FRAMEWORK TABS */}
      <div className="flex justify-center border-b border-slate-200 mb-8" id="tutor-suite-tabs">
        <button
          onClick={() => setActiveTab("tutor")}
          className={`flex items-center space-x-2 px-5 py-3 border-b-2 text-sm font-semibold transition-all ${
            activeTab === "tutor"
              ? "border-blue-600 text-blue-600"
              : "border-transparent text-slate-500 hover:text-slate-900"
          }`}
          id="tab-btn-tutor"
        >
          <BookOpen className="h-4 w-4" />
          <span>AI Chat Tutor</span>
        </button>
        <button
          onClick={() => setActiveTab("quiz")}
          className={`flex items-center space-x-2 px-5 py-3 border-b-2 text-sm font-semibold transition-all ${
            activeTab === "quiz"
              ? "border-blue-600 text-blue-600"
              : "border-transparent text-slate-500 hover:text-slate-900"
          }`}
          id="tab-btn-quiz"
        >
          <HelpCircle className="h-4 w-4" />
          <span>Dynamic Tech Quiz</span>
        </button>
        <button
          onClick={() => setActiveTab("roadmap")}
          className={`flex items-center space-x-2 px-5 py-3 border-b-2 text-sm font-semibold transition-all ${
            activeTab === "roadmap"
              ? "border-blue-600 text-blue-600"
              : "border-transparent text-slate-500 hover:text-slate-900"
          }`}
          id="tab-btn-roadmap"
        >
          <Compass className="h-4 w-4" />
          <span>Roadmap Architect</span>
        </button>
      </div>

      {/* RENDER ACTIVE SUITE PART */}
      <div className="bg-white border border-slate-200/90 rounded-2xl shadow-xl shadow-slate-100/50 overflow-hidden min-h-[500px] flex flex-col">
        
        {/* TAB 1: AI TUTOR CHAT */}
        {activeTab === "tutor" && (
          <div className="flex flex-col flex-1" id="tutor-chat-panel">
            {/* Messages Pane */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 max-h-[480px]">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div className={`flex space-x-3 max-w-[85%] ${msg.role === "user" ? "flex-row-reverse space-x-reverse" : "flex-row"}`}>
                    <div className={`h-8 w-8 rounded-full flex items-center justify-center shrink-0 text-xs font-bold font-mono ${
                      msg.role === "user" 
                        ? "bg-slate-200 text-slate-800" 
                        : "bg-blue-600 text-white"
                    }`}>
                      {msg.role === "user" ? "ME" : "AI"}
                    </div>
                    <div className={`p-4 rounded-2xl text-sm leading-relaxed border ${
                      msg.role === "user"
                        ? "bg-slate-50 border-slate-100 text-slate-800"
                        : "bg-blue-50/20 border-blue-100/40 text-slate-800"
                    }`}>
                      <div className="markdown-body prose max-w-none text-slate-700">
                        <ReactMarkdown>{msg.content}</ReactMarkdown>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              
              {chatLoading && (
                <div className="flex justify-start">
                  <div className="flex space-x-3 items-center text-slate-400 text-xs font-medium bg-slate-50/50 border border-slate-100/60 px-4 py-3 rounded-2xl">
                    <RefreshCw className="h-3.5 w-3.5 animate-spin text-blue-500" />
                    <span>Thinkopedia AI Tutor is parsing your inquiry...</span>
                  </div>
                </div>
              )}
              <div ref={chatBottomRef} />
            </div>

            {/* Suggestions Panel */}
            {messages.length === 1 && (
              <div className="px-6 py-4 border-t border-slate-100 bg-slate-50/50" id="chat-suggestions">
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2.5">
                  Suggested Queries
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {suggestions.map((s, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleChatSubmit(undefined, s)}
                      className="text-left text-xs font-medium text-slate-600 hover:text-blue-600 hover:bg-blue-50 hover:border-blue-200/50 border border-slate-200 bg-white p-2.5 rounded-xl transition-all shadow-sm"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Message Input Box */}
            <form 
              onSubmit={handleChatSubmit} 
              className="p-4 border-t border-slate-100 bg-white flex items-center space-x-3"
            >
              <input
                id="tutor-chat-input"
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Ask about AI, Python, algorithms, productivity..."
                disabled={chatLoading}
                className="flex-1 px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-slate-50/30"
              />
              <button
                id="tutor-chat-send-btn"
                type="submit"
                disabled={!chatInput.trim() || chatLoading}
                className="p-3 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-100 text-white disabled:text-slate-400 rounded-xl transition-all shadow-md cursor-pointer"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        )}

        {/* TAB 2: TECH QUIZZES */}
        {activeTab === "quiz" && (
          <div className="p-6 flex-1 flex flex-col" id="tutor-quiz-panel">
            {!quizData ? (
              /* Config and Generator */
              <div className="my-auto max-w-xl mx-auto w-full text-center py-8">
                <HelpCircle className="h-12 w-12 text-blue-500 mx-auto mb-4" />
                <h3 className="font-sans font-bold text-xl text-slate-800">
                  Generate Custom Interactive Quiz
                </h3>
                <p className="text-slate-500 text-xs sm:text-sm mt-1 mb-6">
                  Select your target technology framework or category. Our AI engine will compose multiple-choice questions in real-time.
                </p>

                <div className="space-y-4 text-left">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                      Quiz Topic / Skill
                    </label>
                    <select
                      id="quiz-topic-select"
                      value={quizTopic}
                      onChange={(e) => setQuizTopic(e.target.value)}
                      className="w-full px-3.5 py-2.5 border border-slate-200 bg-white rounded-xl focus:ring-2 focus:ring-blue-500 text-sm text-slate-800"
                    >
                      <option value="Artificial Intelligence">Artificial Intelligence & LLMs</option>
                      <option value="Python Programming">Python & Data Operations</option>
                      <option value="Web Development">React 19 & modern Web-Dev</option>
                      <option value="Automation & AI Agents">AI Agents & Workflow Automation</option>
                      <option value="Cybersecurity Protocols">Cybersecurity & Defense</option>
                      <option value="Cloud Computing">Cloud Run & Serverless Orchestration</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                      Difficulty Level
                    </label>
                    <div className="grid grid-cols-3 gap-3">
                      {["Beginner", "Intermediate", "Advanced"].map((level) => (
                        <button
                          key={level}
                          type="button"
                          onClick={() => setQuizDifficulty(level)}
                          className={`py-2 px-3 border text-xs font-semibold rounded-xl transition-all ${
                            quizDifficulty === level
                              ? "bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-500/10"
                              : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                          }`}
                        >
                          {level}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    id="quiz-generate-btn"
                    onClick={generateQuiz}
                    disabled={quizLoading}
                    className="w-full mt-6 py-3 bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold rounded-xl flex items-center justify-center space-x-2 shadow-lg transition-all disabled:opacity-50 cursor-pointer"
                  >
                    {quizLoading ? (
                      <>
                        <RefreshCw className="h-4 w-4 animate-spin text-cyan-400" />
                        <span>Composing Tech Questions...</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-4 w-4 text-cyan-400 fill-current" />
                        <span>Generate & Start Quiz</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            ) : (
              /* Quiz Gameplay */
              <div className="max-w-3xl mx-auto w-full py-4 flex-1 flex flex-col justify-between" id="active-quiz-flow">
                
                {/* Header info */}
                <div>
                  <div className="flex justify-between items-center border-b border-slate-100 pb-4 mb-6">
                    <div>
                      <h4 className="font-sans font-bold text-lg text-slate-800">{quizData.title}</h4>
                      <p className="text-xs text-slate-400 mt-0.5">Topic: {quizTopic} • Difficulty: {quizDifficulty}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-bold text-blue-600 bg-blue-50 border border-blue-100 px-3 py-1 rounded-full">
                        Score: {score} / {quizData.questions.length}
                      </span>
                    </div>
                  </div>

                  {/* Complete Results View */}
                  {quizCompleted ? (
                    <div className="text-center py-10" id="quiz-completed-banner">
                      <Award className="h-16 w-16 text-emerald-500 mx-auto mb-4 animate-bounce" />
                      <h3 className="font-sans font-bold text-2xl text-slate-800">Quiz Completed!</h3>
                      <p className="text-slate-500 text-sm mt-1.5 mb-6">
                        You scored <strong className="text-slate-900">{score}</strong> out of <strong className="text-slate-900">{quizData.questions.length}</strong> questions correctly.
                      </p>
                      
                      <div className="p-4 rounded-xl bg-slate-50/60 border border-slate-100/80 inline-block mb-8">
                        <p className="text-xs font-medium text-slate-500">
                          {score === quizData.questions.length 
                            ? "🏆 Absolute Perfection! Masterclass understanding." 
                            : score >= 2 
                            ? "🔥 Good job! You understand the foundational mechanics well." 
                            : "📚 Review our guides or ask the AI Tutor to help strengthen this topic!"}
                        </p>
                      </div>

                      <div className="flex justify-center space-x-3">
                        <button
                          onClick={() => setQuizData(null)}
                          className="px-5 py-2.5 text-sm font-semibold text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-all cursor-pointer"
                        >
                          Try Another Topic
                        </button>
                        <button
                          onClick={generateQuiz}
                          className="px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-md shadow-blue-500/10 transition-all cursor-pointer"
                        >
                          Retake Quiz
                        </button>
                      </div>
                    </div>
                  ) : (
                    /* Active Question */
                    <div>
                      {/* Progress line */}
                      <div className="w-full bg-slate-100 h-1.5 rounded-full mb-6">
                        <div 
                          className="bg-blue-600 h-1.5 rounded-full transition-all duration-300" 
                          style={{ width: `${((currentQuestionIndex + 1) / quizData.questions.length) * 100}%` }}
                        />
                      </div>

                      {/* Question Label */}
                      <div className="mb-6">
                        <span className="text-xs font-bold font-mono text-blue-600 uppercase tracking-widest">
                          Question {currentQuestionIndex + 1} of {quizData.questions.length}
                        </span>
                        <h3 className="font-sans font-bold text-lg sm:text-xl text-slate-800 mt-1">
                          {quizData.questions[currentQuestionIndex].question}
                        </h3>
                      </div>

                      {/* Multiple Choice Options Grid */}
                      <div className="space-y-3 mb-6" id="quiz-options-list">
                        {quizData.questions[currentQuestionIndex].options.map((opt, oIdx) => {
                          let buttonStyle = "border-slate-200 bg-white text-slate-700 hover:bg-slate-50/60";
                          let checkIcon = null;

                          if (selectedOptionIndex === oIdx && !isAnswerSubmitted) {
                            buttonStyle = "border-blue-600 bg-blue-50/20 text-blue-700 font-medium";
                          }

                          if (isAnswerSubmitted) {
                            const isCorrect = oIdx === quizData.questions[currentQuestionIndex].correctAnswerIndex;
                            const isSelected = oIdx === selectedOptionIndex;

                            if (isCorrect) {
                              buttonStyle = "border-emerald-600 bg-emerald-50/20 text-emerald-800 font-medium";
                              checkIcon = <CheckCircle className="h-4 w-4 text-emerald-600 shrink-0" />;
                            } else if (isSelected) {
                              buttonStyle = "border-red-600 bg-red-50/20 text-red-800 font-medium";
                              checkIcon = <XCircle className="h-4 w-4 text-red-600 shrink-0" />;
                            } else {
                              buttonStyle = "border-slate-100 bg-slate-50/20 text-slate-400 opacity-60";
                            }
                          }

                          return (
                            <button
                              key={oIdx}
                              onClick={() => handleOptionSelect(oIdx)}
                              disabled={isAnswerSubmitted}
                              className={`w-full p-4 rounded-xl border text-left text-sm flex items-center justify-between transition-all ${buttonStyle}`}
                            >
                              <span>{opt}</span>
                              {checkIcon}
                            </button>
                          );
                        })}
                      </div>

                      {/* Explanations block */}
                      {isAnswerSubmitted && (
                        <div className="p-4 rounded-xl bg-slate-50 border border-slate-100/90 text-xs leading-relaxed text-slate-600 mb-6 animate-fadeIn">
                          <strong className="text-slate-800 block mb-1">💡 Answer Explanation:</strong>
                          {quizData.questions[currentQuestionIndex].explanation}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Foot Action Buttons */}
                {!quizCompleted && (
                  <div className="flex justify-end pt-4 border-t border-slate-100">
                    {!isAnswerSubmitted ? (
                      <button
                        id="quiz-submit-answer-btn"
                        onClick={submitAnswer}
                        disabled={selectedOptionIndex === null}
                        className="px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 disabled:bg-slate-100 disabled:text-slate-400 rounded-xl transition-all shadow-md cursor-pointer"
                      >
                        Submit Answer
                      </button>
                    ) : (
                      <button
                        id="quiz-next-question-btn"
                        onClick={nextQuizQuestion}
                        className="px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl flex items-center space-x-1 shadow-md transition-all cursor-pointer"
                      >
                        <span>
                          {currentQuestionIndex === quizData.questions.length - 1 ? "Finish Quiz" : "Next Question"}
                        </span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                )}

              </div>
            )}
          </div>
        )}

        {/* TAB 3: ROADMAP ARCHITECT */}
        {activeTab === "roadmap" && (
          <div className="p-6 flex-1 flex flex-col" id="tutor-roadmap-panel">
            {!generatedRoadmap ? (
              /* Config Interface */
              <div className="my-auto max-w-xl mx-auto w-full text-center py-8">
                <Compass className="h-12 w-12 text-blue-500 mx-auto mb-4" />
                <h3 className="font-sans font-bold text-xl text-slate-800">
                  Custom Technology Roadmap Architect
                </h3>
                <p className="text-slate-500 text-xs sm:text-sm mt-1 mb-6">
                  Design an intensive, week-by-week program. Our AI will lay out critical sub-topics, recommended sandbox exercises, and code benchmarks.
                </p>

                <div className="space-y-4 text-left">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                      Skill or Framework to Learn
                    </label>
                    <input
                      id="roadmap-topic-input"
                      type="text"
                      value={roadmapTopic}
                      onChange={(e) => setRoadmapTopic(e.target.value)}
                      placeholder="e.g. Next.js App Router, Rust Systems, LangChain Agents"
                      className="w-full px-3.5 py-2.5 border border-slate-200 bg-white rounded-xl focus:ring-2 focus:ring-blue-500 text-sm text-slate-800"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                        Experience Level
                      </label>
                      <select
                        id="roadmap-exp-select"
                        value={roadmapExperience}
                        onChange={(e) => setRoadmapExperience(e.target.value)}
                        className="w-full px-3 py-2.5 border border-slate-200 bg-white rounded-xl focus:ring-2 focus:ring-blue-500 text-sm text-slate-800"
                      >
                        <option value="Beginner">Beginner (Zero experience)</option>
                        <option value="Intermediate">Intermediate (Know fundamentals)</option>
                        <option value="Professional">Professional (Speed & deployment)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                        Duration (Weeks)
                      </label>
                      <select
                        id="roadmap-weeks-select"
                        value={roadmapWeeks}
                        onChange={(e) => setRoadmapWeeks(Number(e.target.value))}
                        className="w-full px-3 py-2.5 border border-slate-200 bg-white rounded-xl focus:ring-2 focus:ring-blue-500 text-sm text-slate-800"
                      >
                        <option value={4}>4 Weeks (Intensive)</option>
                        <option value={6}>6 Weeks (Standard)</option>
                        <option value={8}>8 Weeks (Thorough)</option>
                        <option value={12}>12 Weeks (Masterclass)</option>
                      </select>
                    </div>
                  </div>

                  <button
                    id="roadmap-generate-btn"
                    onClick={generateRoadmap}
                    disabled={roadmapLoading || !roadmapTopic.trim()}
                    className="w-full mt-6 py-3 bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold rounded-xl flex items-center justify-center space-x-2 shadow-lg transition-all disabled:opacity-50 cursor-pointer"
                  >
                    {roadmapLoading ? (
                      <>
                        <RefreshCw className="h-4 w-4 animate-spin text-cyan-400" />
                        <span>Architecting Your Tech Curriculum...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="h-4 w-4 text-cyan-400" />
                        <span>Build My Personalized Roadmap</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            ) : (
              /* Display Generated Roadmap */
              <div className="max-w-4xl mx-auto w-full py-4 animate-fadeIn" id="displayed-roadmap">
                <div className="flex justify-between items-center border-b border-slate-100 pb-4 mb-6">
                  <div>
                    <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full uppercase tracking-wider">
                      Ready to Learn
                    </span>
                    <h3 className="font-sans font-bold text-xl text-slate-800 mt-1.5">
                      Your Customized Curriculum: {roadmapTopic}
                    </h3>
                  </div>
                  <button
                    onClick={() => setGeneratedRoadmap(null)}
                    className="text-xs font-semibold text-slate-500 hover:text-slate-900 border border-slate-200 rounded-xl px-3 py-1.5 bg-white shadow-sm cursor-pointer"
                  >
                    Reset & Build New
                  </button>
                </div>

                <div className="markdown-body prose max-w-none text-slate-700 bg-slate-50/50 p-6 rounded-2xl border border-slate-100/90 text-sm leading-relaxed max-h-[500px] overflow-y-auto">
                  <ReactMarkdown>{generatedRoadmap}</ReactMarkdown>
                </div>

                <div className="mt-6 p-4 bg-blue-50/30 border border-blue-100 rounded-xl flex items-start space-x-3 text-xs text-blue-700 leading-relaxed">
                  <Flame className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <strong>Study Recommendation:</strong> Copypaste the generated prompts in this roadmap into the AI Study Tutor tab on top to start an intensive dialogue-based drill on each week's tasks!
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

      </div>
    </section>
  );
}
