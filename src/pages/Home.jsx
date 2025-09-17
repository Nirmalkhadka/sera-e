import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useTheme } from "../contexts/ThemeContext";

function Home() {
  const { isDarkMode } = useTheme();
  // Stats animation
  const [stats, setStats] = useState({
    worksheets: 0,
    students: 0,
    teachers: 0,
    downloads: 0,
  });

  // Newsletter form state
  const [newsletter, setNewsletter] = useState({
    name: "",
    email: "",
    isSubmitting: false,
    isSubmitted: false,
  });

  useEffect(() => {
    const animateStats = () => {
      const duration = 2000;
      const steps = 60;
      const interval = duration / steps;

      let step = 0;
      const timer = setInterval(() => {
        step++;
        const progress = step / steps;

        setStats({
          worksheets: Math.floor(3000 * progress),
          students: Math.floor(50000 * progress),
          teachers: Math.floor(12000 * progress),
          downloads: Math.floor(1500000 * progress),
        });

        if (step >= steps) {
          clearInterval(timer);
          setStats({
            worksheets: 3000,
            students: 50000,
            teachers: 12000,
            downloads: 1500000,
          });
        }
      }, interval);
    };

    animateStats();
  }, []);

  const handleNewsletterChange = (e) => {
    setNewsletter({
      ...newsletter,
      [e.target.name]: e.target.value,
    });
  };

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    setNewsletter({ ...newsletter, isSubmitting: true });

    // Simulate API call
    setTimeout(() => {
      setNewsletter({
        name: "",
        email: "",
        isSubmitting: false,
        isSubmitted: true,
      });

      // Reset success message after 3 seconds
      setTimeout(() => {
        setNewsletter((prev) => ({ ...prev, isSubmitted: false }));
      }, 3000);
    }, 1000);
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        isDarkMode ? "bg-gray-900" : "bg-white"
      }`}
    >
      {/* Hero Section */}
      <section
        className={`py-16 px-4 relative overflow-hidden ${
          isDarkMode
            ? "bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900"
            : "bg-gradient-to-br from-green-600 via-blue-600 to-green-700"
        } text-white`}
      >
        {/* Animated Background Pattern */}
        <div
          className={`absolute inset-0 ${
            isDarkMode ? "opacity-10" : "opacity-20"
          }`}
        >
          <div
            className={`absolute top-10 left-10 w-96 h-96 ${
              isDarkMode ? "bg-blue-400" : "bg-white"
            } rounded-full mix-blend-multiply filter blur-xl animate-pulse`}
          ></div>
          <div
            className={`absolute top-40 right-10 w-80 h-80 ${
              isDarkMode ? "bg-green-400" : "bg-yellow-300"
            } rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-1000`}
          ></div>
          <div
            className={`absolute -bottom-8 left-20 w-72 h-72 ${
              isDarkMode ? "bg-purple-400" : "bg-white"
            } rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-2000`}
          ></div>
          <div
            className={`absolute top-20 right-1/3 w-60 h-60 ${
              isDarkMode ? "bg-pink-400" : "bg-blue-200"
            } rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-500`}
          ></div>
        </div>

        <div className="max-w-8xl mx-auto relative z-10 px-6 lg:px-32">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <div className="space-y-10 text-center lg:text-left">
              <div className="">
                <h1 className="text-balance text-2xl md:text-3xl lg:text-4xl font-black leading-tight bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent animate-fade-in">
                  Master Academic English with Confidence
                </h1>

                <p className="text-xl md:text-2xl text-gray-200 leading-relaxed font-medium">
                  Interactive worksheets, engaging games, and expert-designed
                  lessons.
                  <span className="block mt-2 text-blue-200">
                    Transform your English skills today!
                  </span>
                </p>
              </div>

              {/* Enhanced Stats */}

              {/* Enhanced CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-start">
                <Link
                  to="/worksheets"
                  className="group inline-flex items-center justify-center bg-white hover:bg-gray-50 text-green-600 px-6 py-3 rounded-xl text-base font-bold transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-white/20"
                >
                  <span className="mx-2">Start Learning Now</span>
                  <svg
                    className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 7l5 5m0 0l-5 5m5-5H6"
                    />
                  </svg>
                </Link>

                <Link
                  to="/signup"
                  className="group inline-flex items-center justify-center border-2 border-white text-white hover:bg-white hover:text-green-600 px-6 py-3 rounded-xl text-base font-bold transition-all duration-300 hover:shadow-lg backdrop-blur-sm"
                >
                  <span className="group-hover:animate-spin mr-2">⭐</span>
                  Join 50K+ Learners
                </Link>
              </div>
            </div>

            {/* Enhanced Right Content - Illustration */}
            <div className="relative ">
              <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-5 text-center border border-white/20 shadow-2xl">
                <div className="">
                  {/* Animated Student Illustration */}
                  <div className="relative">
                    <div className="text-8xl md:text-9xl animate-bounce">
                      📚
                    </div>
                    <div className="absolute -top-2 -right-2 text-2xl animate-spin">
                      ✨
                    </div>
                    <div className="absolute -bottom-2 -left-2 text-2xl animate-pulse">
                      🎯
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4 text-5xl">
                    <div className="bg-green-500/30 rounded-2xl p-6 transform hover:scale-110 transition-all duration-300 hover:bg-green-500/40">
                      <div className="animate-pulse">👨‍🎓</div>
                    </div>
                    <div className="bg-blue-500/30 rounded-2xl p-6 transform hover:scale-110 transition-all duration-300 hover:bg-blue-500/40">
                      <div className="animate-bounce">📖</div>
                    </div>
                    <div className="bg-purple-500/30 rounded-2xl p-6 transform hover:scale-110 transition-all duration-300 hover:bg-purple-500/40">
                      <div className="animate-pulse animation-delay-500">
                        👩‍🎓
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="text-2xl font-bold text-white">
                      Interactive Learning Experience
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-4 -left-4 w-8 h-8 bg-yellow-400 rounded-full animate-ping"></div>
              <div className="absolute -bottom-4 -right-4 w-6 h-6 bg-green-400 rounded-full animate-pulse"></div>
              <div className="absolute top-1/2 -right-6 w-4 h-4 bg-blue-400 rounded-full animate-bounce"></div>

              {/* Enhanced Quick Access Buttons */}
              {/* <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                <Link
                  to="/grammar"
                  className="group bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-1 border border-white/10"
                >
                  <div className="text-3xl mb-3 group-hover:scale-110 group-hover:animate-bounce transition-all duration-300">
                    📝
                  </div>
                  <div className="text-sm font-bold text-white">Grammar</div>
                  <div className="text-xs text-blue-200 mt-1">Master rules</div>
                </Link>
                <Link
                  to="/vocabulary"
                  className="group bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-1 border border-white/10"
                >
                  <div className="text-3xl mb-3 group-hover:scale-110 group-hover:animate-bounce transition-all duration-300">
                    📚
                  </div>
                  <div className="text-sm font-bold text-white">Vocabulary</div>
                  <div className="text-xs text-green-200 mt-1">
                    Expand words
                  </div>
                </Link>
                <Link
                  to="/games"
                  className="group bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-1 border border-white/10"
                >
                  <div className="text-3xl mb-3 group-hover:scale-110 group-hover:animate-bounce transition-all duration-300">
                    🎮
                  </div>
                  <div className="text-sm font-bold text-white">Games</div>
                  <div className="text-xs text-yellow-200 mt-1">
                    Play & learn
                  </div>
                </Link>
                <Link
                  to="/lesson-plans"
                  className="group bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-1 border border-white/10"
                >
                  <div className="text-3xl mb-3 group-hover:scale-110 group-hover:animate-bounce transition-all duration-300">
                    📋
                  </div>
                  <div className="text-sm font-bold text-white">Lessons</div>
                  <div className="text-xs text-purple-200 mt-1">
                    Structured plans
                  </div>
                </Link>
              </div> */}
            </div>
          </div>
        </div>
      </section>

      {/* Why Learn With Us Section */}
      <section
        className={`py-20 px-4 ${isDarkMode ? "bg-gray-800" : "bg-white"}`}
      >
        <div className="max-w-8xl mx-auto px-6 lg:px-32">
          <div className="text-center mb-16">
            <h2
              className={`text-3xl md:text-4xl font-bold mb-6 ${
                isDarkMode ? "text-white" : "text-gray-900"
              }`}
            >
              Why Learn With Us
            </h2>
            <p
              className={`text-xl max-w-3xl mx-auto ${
                isDarkMode ? "text-gray-300" : "text-gray-600"
              }`}
            >
              Discover what makes our educational platform the preferred choice
              for students and teachers worldwide
            </p>
          </div>

          {/* 3 Cards in a Row */}
          <div className="grid md:grid-cols-3 gap-8">
            <div
              className={`rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-shadow duration-300 border ${
                isDarkMode
                  ? "bg-gray-700 border-gray-600"
                  : "bg-gray-50 border-gray-200"
              }`}
            >
              <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl">🧩</span>
              </div>
              <h3
                className={`text-xl font-bold mb-4 ${
                  isDarkMode ? "text-white" : "text-gray-900"
                }`}
              >
                Parts of Speech Mastery
              </h3>
              <p
                className={`${isDarkMode ? "text-gray-300" : "text-gray-600"}`}
              >
                Unlock the building blocks of English with interactive lessons
                on grammar essentials, designed for all levels.
              </p>
            </div>

            <div
              className={`rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-shadow duration-300 border ${
                isDarkMode
                  ? "bg-gray-700 border-gray-600"
                  : "bg-gray-50 border-gray-200"
              }`}
            >
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl">💼</span>
              </div>
              <h3
                className={`text-xl font-bold mb-4 ${
                  isDarkMode ? "text-white" : "text-gray-900"
                }`}
              >
                Business English Expertise
              </h3>
              <p
                className={`${isDarkMode ? "text-gray-300" : "text-gray-600"}`}
              >
                Elevate your professional communication with tailored vocabulary
                and scenarios for workplace success.
              </p>
            </div>

            <div
              className={`rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-shadow duration-300 border ${
                isDarkMode
                  ? "bg-gray-700 border-gray-600"
                  : "bg-gray-50 border-gray-200"
              }`}
            >
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl">👨‍🏫</span>
              </div>
              <h3
                className={`text-xl font-bold mb-4 ${
                  isDarkMode ? "text-white" : "text-gray-900"
                }`}
              >
                Teacher Notes Included
              </h3>
              <p
                className={`${isDarkMode ? "text-gray-300" : "text-gray-600"}`}
              >
                Comprehensive teacher guides and notes to help educators
                maximize the effectiveness of our resources.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section
        className={`py-20 px-4 ${isDarkMode ? "bg-gray-900" : "bg-gray-100"}`}
      >
        <div className="max-w-8xl mx-auto px-6 lg:px-32">
          <div className="text-center mb-16">
            <h2
              className={`text-3xl md:text-4xl font-bold mb-6 ${
                isDarkMode ? "text-white" : "text-gray-900"
              }`}
            >
              What People Say
            </h2>
            <p
              className={`text-xl max-w-3xl mx-auto ${
                isDarkMode ? "text-gray-300" : "text-gray-600"
              }`}
            >
              Hear from teachers and students who have transformed their
              learning experience with our platform
            </p>
          </div>

          {/* Horizontal Scrolling Testimonials */}
          <div className="overflow-hidden">
            <div className="flex animate-marquee">
              {/* Original Cards */}
              <div className="flex-shrink-0 w-full md:w-80 px-4">
                <div
                  className={`rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-shadow duration-300 border min-h-[280px] max-h-[280px] overflow-hidden ${
                    isDarkMode
                      ? "bg-gray-800 border-gray-700"
                      : "bg-white border-gray-200"
                  }`}
                >
                  <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-3xl">👩‍🏫</span>
                  </div>
                  <h3
                    className={`text-lg font-bold mb-3 ${
                      isDarkMode ? "text-white" : "text-gray-900"
                    }`}
                  >
                    Sarah Johnson
                  </h3>
                  <p
                    className={`mb-2 font-medium text-sm ${
                      isDarkMode ? "text-green-400" : "text-green-600"
                    }`}
                  >
                    High School Teacher
                  </p>
                  <p
                    className={`italic text-xs max-w-full break-words ${
                      isDarkMode ? "text-gray-300" : "text-gray-600"
                    }`}
                  >
                    The resources are outstanding! My students are more engaged
                    than ever, and the teacher notes make lesson planning so
                    much easier.
                  </p>
                </div>
              </div>

              <div className="flex-shrink-0 w-full md:w-80 px-4">
                <div
                  className={`rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-shadow duration-300 border min-h-[280px] max-h-[280px] overflow-hidden ${
                    isDarkMode
                      ? "bg-gray-800 border-gray-700"
                      : "bg-white border-gray-200"
                  }`}
                >
                  <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-3xl">👨‍🎓</span>
                  </div>
                  <h3
                    className={`text-lg font-bold mb-3 ${
                      isDarkMode ? "text-white" : "text-gray-900"
                    }`}
                  >
                    Michael Chen
                  </h3>
                  <p
                    className={`mb-2 font-medium text-sm ${
                      isDarkMode ? "text-green-400" : "text-green-600"
                    }`}
                  >
                    Student
                  </p>
                  <p
                    className={`italic text-xs max-w-full break-words ${
                      isDarkMode ? "text-gray-300" : "text-gray-600"
                    }`}
                  >
                    Learning English has become fun! The interactive games and
                    worksheets help me understand concepts much better.
                  </p>
                </div>
              </div>

              <div className="flex-shrink-0 w-full md:w-80 px-4">
                <div
                  className={`rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-shadow duration-300 border min-h-[280px] max-h-[280px] overflow-hidden ${
                    isDarkMode
                      ? "bg-gray-800 border-gray-700"
                      : "bg-white border-gray-200"
                  }`}
                >
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-3xl">👩‍💼</span>
                  </div>
                  <h3
                    className={`text-lg font-bold mb-3 ${
                      isDarkMode ? "text-white" : "text-gray-900"
                    }`}
                  >
                    Emily Rodriguez
                  </h3>
                  <p
                    className={`mb-2 font-medium text-sm ${
                      isDarkMode ? "text-green-400" : "text-green-600"
                    }`}
                  >
                    School Principal
                  </p>
                  <p
                    className={`italic text-xs max-w-full break-words ${
                      isDarkMode ? "text-gray-300" : "text-gray-600"
                    }`}
                  >
                    This platform has revolutionized how our teachers approach
                    English education. The quality is exceptional.
                  </p>
                </div>
              </div>

              {/* New Card */}
              <div className="flex-shrink-0 w-full md:w-80 px-4">
                <div
                  className={`rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-shadow duration-300 border min-h-[280px] max-h-[280px] overflow-hidden ${
                    isDarkMode
                      ? "bg-gray-800 border-gray-700"
                      : "bg-white border-gray-200"
                  }`}
                >
                  <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-3xl">👨‍🏫</span>
                  </div>
                  <h3
                    className={`text-lg font-bold mb-3 ${
                      isDarkMode ? "text-white" : "text-gray-900"
                    }`}
                  >
                    Alex Kim
                  </h3>
                  <p
                    className={`mb-2 font-medium text-sm ${
                      isDarkMode ? "text-green-400" : "text-green-600"
                    }`}
                  >
                    ESL Teacher
                  </p>
                  <p
                    className={`italic text-xs max-w-full break-words ${
                      isDarkMode ? "text-gray-300" : "text-gray-600"
                    }`}
                  >
                    Perfect for ESL classrooms! The materials are culturally
                    sensitive and highly effective for diverse learners.
                  </p>
                </div>
              </div>

              {/* Duplicated Cards for Seamless Loop */}
              <div className="flex-shrink-0 w-full md:w-80 px-4">
                <div
                  className={`rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-shadow duration-300 border min-h-[280px] max-h-[280px] overflow-hidden ${
                    isDarkMode
                      ? "bg-gray-800 border-gray-700"
                      : "bg-white border-gray-200"
                  }`}
                >
                  <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-3xl">👩‍🏫</span>
                  </div>
                  <h3
                    className={`text-lg font-bold mb-3 ${
                      isDarkMode ? "text-white" : "text-gray-900"
                    }`}
                  >
                    Sarah Johnson
                  </h3>
                  <p
                    className={`mb-2 font-medium text-sm ${
                      isDarkMode ? "text-green-400" : "text-green-600"
                    }`}
                  >
                    High School Teacher
                  </p>
                  <p
                    className={`italic text-xs max-w-full break-words ${
                      isDarkMode ? "text-gray-300" : "text-gray-600"
                    }`}
                  >
                    The resources are outstanding! My students are engaged and
                    notes make lesson planning easier.
                  </p>
                </div>
              </div>

              <div className="flex-shrink-0 w-full md:w-80 px-4">
                <div
                  className={`rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-shadow duration-300 border min-h-[280px] max-h-[280px] overflow-hidden ${
                    isDarkMode
                      ? "bg-gray-800 border-gray-700"
                      : "bg-white border-gray-200"
                  }`}
                >
                  <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-3xl">👨‍🎓</span>
                  </div>
                  <h3
                    className={`text-lg font-bold mb-3 ${
                      isDarkMode ? "text-white" : "text-gray-900"
                    }`}
                  >
                    Michael Chen
                  </h3>
                  <p
                    className={`mb-2 font-medium text-sm ${
                      isDarkMode ? "text-green-400" : "text-green-600"
                    }`}
                  >
                    Student
                  </p>
                  <p
                    className={`italic text-xs max-w-full break-words ${
                      isDarkMode ? "text-gray-300" : "text-gray-600"
                    }`}
                  >
                    Learning English has become fun! The interactive games and
                    worksheets help me understand concepts much better.
                  </p>
                </div>
              </div>

              <div className="flex-shrink-0 w-full md:w-80 px-4">
                <div
                  className={`rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-shadow duration-300 border min-h-[280px] max-h-[280px] overflow-hidden ${
                    isDarkMode
                      ? "bg-gray-800 border-gray-700"
                      : "bg-white border-gray-200"
                  }`}
                >
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-3xl">👩‍💼</span>
                  </div>
                  <h3
                    className={`text-lg font-bold mb-3 ${
                      isDarkMode ? "text-white" : "text-gray-900"
                    }`}
                  >
                    Emily Rodriguez
                  </h3>
                  <p
                    className={`mb-2 font-medium text-sm ${
                      isDarkMode ? "text-green-400" : "text-green-600"
                    }`}
                  >
                    School Principal
                  </p>
                  <p
                    className={`italic text-xs max-w-full break-words ${
                      isDarkMode ? "text-gray-300" : "text-gray-600"
                    }`}
                  >
                    This platform has revolutionized how our teachers approach
                    English education. The quality is exceptional.
                  </p>
                </div>
              </div>

              <div className="flex-shrink-0 w-full md:w-80 px-4">
                <div
                  className={`rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-shadow duration-300 border min-h-[280px] max-h-[280px] overflow-hidden ${
                    isDarkMode
                      ? "bg-gray-800 border-gray-700"
                      : "bg-white border-gray-200"
                  }`}
                >
                  <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-3xl">👨‍🏫</span>
                  </div>
                  <h3
                    className={`text-lg font-bold mb-3 ${
                      isDarkMode ? "text-white" : "text-gray-900"
                    }`}
                  >
                    Alex Kim
                  </h3>
                  <p
                    className={`mb-2 font-medium text-sm ${
                      isDarkMode ? "text-green-400" : "text-green-600"
                    }`}
                  >
                    ESL Teacher
                  </p>
                  <p
                    className={`italic text-xs max-w-full break-words ${
                      isDarkMode ? "text-gray-300" : "text-gray-600"
                    }`}
                  >
                    Perfect for ESL classrooms! The materials are culturally
                    sensitive and highly effective for diverse learners.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-marquee {
          animation: marquee 40s linear infinite;
        }
      `}</style>

      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-marquee {
          animation: marquee 40s linear infinite;
        }
      `}</style>

      {/* Explore Topics Section */}
      <section
        className={`py-20 px-4 ${isDarkMode ? "bg-gray-900" : "bg-gray-50"}`}
      >
        <div className="max-w-8xl mx-auto px-6 lg:px-32">
          <div className="text-center mb-16">
            <h2
              className={`text-3xl md:text-4xl font-bold mb-6 ${
                isDarkMode ? "text-white" : "text-gray-900"
              }`}
            >
              Explore Topics
            </h2>
            <p
              className={`text-xl ${
                isDarkMode ? "text-gray-300" : "text-gray-600"
              }`}
            >
              Browse our comprehensive collection of academic English resources
            </p>
          </div>

          {/* Topics Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[
              {
                title: "Adverbial Clauses",
                image: "🗨️",
                level: "B1-B2",
                description:
                  "Master complex sentence structures with adverbial clauses",
                link: "/grammar",
              },
              {
                title: "Adverbial Phrases",
                image: "📝",
                level: "B1-B2",
                description: "Enhance your writing with adverbial phrases",
                link: "/grammar",
              },
              {
                title: "Nouns",
                image: "🏷️",
                level: "A1-A2",
                description: "Fundamental building blocks of English sentences",
                link: "/grammar",
              },
              {
                title: "Irregular Verbs",
                image: "🔄",
                level: "A2-B1",
                description: "Learn common irregular verb forms and usage",
                link: "/grammar",
              },
              {
                title: "Business Phrases",
                image: "💼",
                level: "B1-C1",
                description: "Essential phrases for professional communication",
                link: "/vocabulary",
              },
              {
                title: "Making Requests",
                image: "🙏",
                level: "A2-B1",
                description: "Polite ways to make requests in English",
                link: "/speaking",
              },
              {
                title: "Imperatives",
                image: "❗",
                level: "A1-A2",
                description: "Direct commands and instructions in English",
                link: "/grammar",
              },
              {
                title: "Comparatives",
                image: "⚖️",
                level: "A2-B1",
                description: "Comparing adjectives and adverbs effectively",
                link: "/grammar",
              },
            ].map((topic, index) => (
              <Link
                to={topic.link}
                key={index}
                className={`rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group cursor-pointer border ${
                  isDarkMode
                    ? "bg-gray-800 border-gray-700 hover:border-green-500"
                    : "bg-white border-gray-200 hover:border-green-500"
                }`}
              >
                <div className="p-3">
                  <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    {topic.image}
                  </div>
                  <div className="flex items-center justify-between mb-2">
                    <h3
                      className={`font-bold text-lg ${
                        isDarkMode ? "text-white" : "text-gray-900"
                      }`}
                    >
                      {topic.title}
                    </h3>
                    <span
                      className={`text-xs px-3 py-1 rounded-full font-semibold ${
                        isDarkMode
                          ? "bg-green-600/20 text-green-400 border border-green-600/30"
                          : "bg-green-100 text-green-700 border border-green-200"
                      }`}
                    >
                      {topic.level}
                    </span>
                  </div>
                  <p
                    className={`text-sm mb-4 ${
                      isDarkMode ? "text-gray-400" : "text-gray-600"
                    }`}
                  >
                    {topic.description}
                  </p>
                  <div className="mt-4">
                    <div
                      className={`w-full py-3 px-4 rounded-lg font-semibold text-center transition-all duration-300 transform group-hover:scale-105 ${
                        isDarkMode
                          ? "bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white shadow-lg"
                          : "bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white shadow-lg"
                      }`}
                    >
                      View Resources →
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Free Resources Section */}
      <section
        className={`py-10 px-4 ${isDarkMode ? "bg-gray-800" : "bg-white"}`}
      >
        <div className="max-w-8xl mx-auto px-6 lg:px-32">
          <div className="text-center mb-16">
            <h2
              className={`text-3xl md:text-4xl font-bold mb-6 ${
                isDarkMode ? "text-white" : "text-gray-900"
              }`}
            >
              Latest Free Resources
            </h2>
            <p
              className={`text-xl ${
                isDarkMode ? "text-gray-300" : "text-gray-600"
              }`}
            >
              Recently added materials available for immediate download
            </p>
          </div>

          {/* Resources Carousel */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Academic Writing Fundamentals",
                level: "B2",
                date: "Jan 15, 2025",
                type: "Worksheet",
                downloads: 1247,
                fileSize: "2.3 MB",
              },
              {
                title: "Business English Vocabulary",
                level: "B1",
                date: "Jan 12, 2025",
                type: "Activity",
                downloads: 892,
                fileSize: "1.8 MB",
              },
              {
                title: "Debate Preparation Guide",
                level: "C1",
                date: "Jan 10, 2025",
                type: "Lesson Plan",
                downloads: 567,
                fileSize: "3.1 MB",
              },
              {
                title: "Grammar Review Exercise",
                level: "A2",
                date: "Jan 08, 2025",
                type: "Worksheet",
                downloads: 1156,
                fileSize: "1.5 MB",
              },
              {
                title: "Reading Comprehension Pack",
                level: "B2",
                date: "Jan 05, 2025",
                type: "Activities",
                downloads: 743,
                fileSize: "4.2 MB",
              },
              {
                title: "Listening Skills Builder",
                level: "B1",
                date: "Jan 03, 2025",
                type: "Audio + Worksheet",
                downloads: 623,
                fileSize: "12.8 MB",
              },
            ].map((resource, index) => (
              <div
                key={index}
                className={`rounded-xl p-6 hover:shadow-lg transition-shadow duration-300 border ${
                  isDarkMode
                    ? "bg-gray-700 border-gray-600"
                    : "bg-gray-50 border-gray-200"
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs px-3 py-1 rounded-full font-semibold bg-blue-100 text-blue-700">
                    {resource.level}
                  </span>
                  <span
                    className={`text-xs ${
                      isDarkMode ? "text-gray-400" : "text-gray-500"
                    }`}
                  >
                    {resource.date}
                  </span>
                </div>
                <h3
                  className={`font-bold mb-2 ${
                    isDarkMode ? "text-white" : "text-gray-900"
                  }`}
                >
                  {resource.title}
                </h3>
                <p
                  className={`text-sm mb-3 ${
                    isDarkMode ? "text-gray-300" : "text-gray-600"
                  }`}
                >
                  {resource.type}
                </p>

                <div
                  className={`flex items-center justify-between text-xs mb-4 ${
                    isDarkMode ? "text-gray-400" : "text-gray-500"
                  }`}
                >
                  <span>{resource.downloads} downloads</span>
                  <span>{resource.fileSize}</span>
                </div>

                <button
                  onClick={() => {
                    // Simulate download
                    alert(`Downloading ${resource.title}...`);
                  }}
                  className="w-full bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white py-3 rounded-lg font-semibold flex items-center justify-center transition-all duration-300 transform hover:scale-105"
                >
                  <svg
                    className="w-4 h-4 mr-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 10v6m0 0l-3-3m3 3l3-3M3 17V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2z"
                    />
                  </svg>
                  Download PDF
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup Section */}
      <section
        className={`py-20 px-4 ${isDarkMode ? "bg-gray-800" : "bg-gray-100"}`}
      >
        <div className="max-w-4xl mx-auto text-center">
          <h2
            className={`text-3xl md:text-4xl font-bold mb-6 ${
              isDarkMode ? "text-white" : "text-gray-900"
            }`}
          >
            Stay Updated with New Resources
          </h2>
          <p
            className={`text-xl mb-8 ${
              isDarkMode ? "text-gray-300" : "text-gray-600"
            }`}
          >
            Get notified when we add new worksheets, activities, and lesson
            plans
          </p>

          {/* Newsletter Form */}
          <div className="max-w-md mx-auto">
            {newsletter.isSubmitted ? (
              <div
                className={`border px-4 py-3 rounded-lg text-center ${
                  isDarkMode
                    ? "bg-green-900/20 border-green-600 text-green-400"
                    : "bg-green-50 border-green-200 text-green-700"
                }`}
              >
                <div className="text-2xl mb-2">✅</div>
                <div className="font-semibold">Thank you for subscribing!</div>
                <div className="text-sm">
                  We'll send you updates about new resources.
                </div>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="space-y-4">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={newsletter.name}
                  onChange={handleNewsletterChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent ${
                    isDarkMode
                      ? "border-gray-600 bg-gray-700 text-white placeholder-gray-400"
                      : "border-gray-300 bg-white text-gray-900"
                  }`}
                  required
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={newsletter.email}
                  onChange={handleNewsletterChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent ${
                    isDarkMode
                      ? "border-gray-600 bg-gray-700 text-white placeholder-gray-400"
                      : "border-gray-300 bg-white text-gray-900"
                  }`}
                  required
                />
                <button
                  type="submit"
                  disabled={newsletter.isSubmitting}
                  className="w-full bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white py-3 rounded-lg font-bold transition-all duration-300 transform hover:scale-105 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                >
                  {newsletter.isSubmitting ? (
                    <>
                      <svg
                        className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        ></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                      Subscribing...
                    </>
                  ) : (
                    "Subscribe"
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
