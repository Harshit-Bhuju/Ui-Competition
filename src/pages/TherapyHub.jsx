import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageCircle,
  Video,
  Phone,
  User,
  Send,
  X,
  Mic,
  MicOff,
  VideoOff,
  MoreVertical,
  CheckCircle2,
  Clock,
  Heart,
  ShieldCheck,
  Star,
} from "lucide-react";

const therapists = [
  {
    id: 1,
    name: "Dr. Sarah Mitchell",
    specialty: "Anxiety & Stress Management",
    rating: 4.9,
    status: "online",
    image:
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=200&h=200",
    bio: "Specializing in cognitive behavioral therapy for students facing academic pressure.",
  },
  {
    id: 2,
    name: "Mark J. Stevens",
    specialty: "Loneliness & Emotional Support",
    rating: 4.8,
    status: "busy",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200&h=200",
    bio: "Helping young adults find connection and build social confidence.",
  },
  {
    id: 3,
    name: "Dr. Elena Rossi",
    specialty: "Mindfulness & Sleep",
    rating: 5.0,
    status: "online",
    image:
      "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=200&h=200",
    bio: "Expert in mindfulness-based stress reduction and holistic wellness.",
  },
  {
    id: 4,
    name: "Dr. James Wilson",
    specialty: "Academic Life & Loneliness",
    rating: 4.7,
    status: "online",
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200&h=200",
    bio: "Helping students navigate the transition to university life and social isolation.",
  },
];

const TherapyHub = () => {
  const [selectedTherapist, setSelectedTherapist] = useState(null);
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [isCalling, setIsCalling] = useState(false);
  const [callType, setCallType] = useState(null); // 'video' | 'voice'
  const [micOn, setMicOn] = useState(true);
  const [videoOn, setVideoOn] = useState(true);
  const [callTimer, setCallTimer] = useState(0);
  const [showSummary, setShowSummary] = useState(false);
  const [lastCallStats, setLastCallStats] = useState(null);
  const [isDialing, setIsDialing] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);

  const chatEndRef = useRef(null);

  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  useEffect(() => {
    let interval;
    if (isCalling) {
      interval = setInterval(() => {
        setCallTimer((prev) => prev + 1);
      }, 1000);
    } else {
      setCallTimer(0);
    }
    return () => clearInterval(interval);
  }, [isCalling]);

  const dialingTimeoutRef = useRef(null);

  const endCall = React.useCallback(() => {
    if (dialingTimeoutRef.current) {
      clearTimeout(dialingTimeoutRef.current);
      dialingTimeoutRef.current = null;
    }

    setLastCallStats({
      duration: callTimer,
      type: callType,
      therapist: selectedTherapist?.name || "Therapist",
    });
    setIsCalling(false);
    setIsDialing(false);
    setIsMinimized(false);
    setCallType(null);
    setShowSummary(true);
  }, [callTimer, callType, selectedTherapist]);

  // Keyboard shortcut to end call
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && isCalling) {
        endCall();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isCalling, endCall]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const newMessage = {
      id: Date.now(),
      text: inputValue,
      sender: "user",
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setMessages([...messages, newMessage]);
    setInputValue("");

    // Mock Response
    setTimeout(() => {
      const response = {
        id: Date.now() + 1,
        text: "I hear you. It's completely normal to feel this way. Let's talk more about it. How long has this been on your mind?",
        sender: "therapist",
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };
      setMessages((prev) => [...prev, response]);
    }, 1500);
  };

  const startCall = (type) => {
    setCallType(type);
    setIsCalling(true);
    setIsDialing(true);
    setVideoOn(type === "video");
    setShowSummary(false);
    setIsMinimized(false);

    // Clear existing timeout if any
    if (dialingTimeoutRef.current) clearTimeout(dialingTimeoutRef.current);

    // Auto-connect after 3 seconds
    dialingTimeoutRef.current = setTimeout(() => {
      setIsDialing(false);
      dialingTimeoutRef.current = null;
    }, 3000);
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (dialingTimeoutRef.current) clearTimeout(dialingTimeoutRef.current);
    };
  }, []);

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8 bg-gray-50/50">
      <div className="max-w-6xl mx-auto">
        <header className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <motion.h1
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-3xl font-bold font-display text-gray-900">
              Therapy Hub
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="text-gray-500">
              You're not alone. Connect with professional therapists instantly.
            </motion.p>
          </div>
          <div className="flex gap-4">
            <div className="glass px-4 py-2 rounded-2xl flex items-center gap-2 text-sm font-medium text-primary">
              <ShieldCheck className="w-4 h-4" />
              100% Confidential
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-auto lg:h-[700px]">
          {/* Sidebar: Therapist List */}
          <div className="lg:col-span-4 space-y-4 overflow-x-auto lg:overflow-y-auto pb-4 lg:pb-0 lg:pr-2 flex lg:flex-col lg:custom-scrollbar">
            {therapists.map((therapist, index) => (
              <motion.div
                key={therapist.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => setSelectedTherapist(therapist)}
                className={`group cursor-pointer p-4 rounded-3xl transition-all duration-300 border-2 shrink-0 w-[240px] lg:w-full ${
                  selectedTherapist?.id === therapist.id
                    ? "bg-white border-primary shadow-xl shadow-primary/5"
                    : "bg-white/50 border-transparent hover:bg-white hover:border-primary/20 shadow-sm"
                }`}>
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <img
                      src={therapist.image}
                      alt={therapist.name}
                      className="w-10 h-10 sm:w-14 sm:h-14 rounded-2xl object-cover"
                    />
                    <div
                      className={`absolute -bottom-1 -right-1 w-3 h-3 sm:w-4 sm:h-4 rounded-full border-2 border-white ${
                        therapist.status === "online"
                          ? "bg-green-500"
                          : "bg-yellow-500"
                      }`}
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-sm sm:text-base text-gray-900 group-hover:text-primary transition-colors line-clamp-1">
                      {therapist.name}
                    </h3>
                    <p className="text-[10px] text-gray-500 font-medium line-clamp-1">
                      {therapist.specialty}
                    </p>
                    <div className="flex items-center gap-1 mt-1">
                      <Star className="w-2.5 h-2.5 text-yellow-500 fill-yellow-500" />
                      <span className="text-[10px] font-bold text-gray-700">
                        {therapist.rating}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Emergency Contact */}
            <div className="hidden lg:block p-6 rounded-3xl bg-red-50 border border-red-100 mt-4">
              <h4 className="text-sm font-bold text-red-900 mb-1">
                Need immediate help?
              </h4>
              <p className="text-xs text-red-700 mb-3">
                If you're in a crisis, help is available right now.
              </p>
              <button className="w-full py-2 bg-red-600 text-white rounded-xl text-xs font-bold hover:bg-red-700 transition-colors">
                Emergency Hotline
              </button>
            </div>
          </div>

          {/* Chat/Interaction Area */}
          <div className="lg:col-span-8 glass-card rounded-[2.5rem] flex flex-col min-h-[500px] lg:h-full overflow-hidden shadow-2xl relative">
            <AnimatePresence mode="wait">
              {selectedTherapist ? (
                <motion.div
                  key="chat-interface"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  className="flex flex-col h-full">
                  {/* Chat Header */}
                  <div className="p-4 md:p-6 border-b border-gray-100 flex items-center justify-between bg-white/50">
                    <div className="flex items-center gap-3">
                      <img
                        src={selectedTherapist.image}
                        className="w-10 h-10 rounded-xl object-cover"
                        alt=""
                      />
                      <div>
                        <h3 className="font-bold text-gray-900 leading-tight">
                          {selectedTherapist.name}
                        </h3>
                        <p className="text-[10px] text-green-500 font-bold uppercase tracking-wider flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" /> Active Now
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 sm:gap-2">
                      <button
                        onClick={() => startCall("voice")}
                        className="p-2.5 sm:p-3 bg-gray-50 text-gray-600 rounded-2xl hover:bg-primary/10 hover:text-primary transition-all">
                        <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
                      </button>
                      <button
                        onClick={() => startCall("video")}
                        className="p-2.5 sm:p-3 bg-primary text-white rounded-2xl hover:bg-primary-600 shadow-lg shadow-primary/20 transition-all">
                        <Video className="w-4 h-4 sm:w-5 sm:h-5" />
                      </button>
                      <button className="p-2.5 sm:p-3 bg-gray-50 text-gray-600 rounded-2xl hover:bg-gray-100 transition-all">
                        <MoreVertical className="w-4 h-4 sm:w-5 sm:h-5" />
                      </button>
                    </div>
                  </div>

                  {/* Messages Area */}
                  <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar bg-gray-50/30">
                    {messages.length === 0 && (
                      <div className="flex flex-col items-center justify-center h-full text-center p-8">
                        <div className="bg-primary/5 p-6 rounded-full mb-4">
                          <Heart className="w-12 h-12 text-primary" />
                        </div>
                        <h4 className="text-xl font-bold text-gray-900 mb-2">
                          Start a conversation
                        </h4>
                        <p className="text-gray-500 max-w-xs text-sm">
                          Share what's on your mind. {selectedTherapist.name} is
                          here to listen and help.
                        </p>
                      </div>
                    )}

                    {messages.map((msg) => (
                      <motion.div
                        key={msg.id}
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}>
                        <div
                          className={`max-w-[80%] p-4 rounded-3xl ${
                            msg.sender === "user"
                              ? "bg-primary text-white rounded-tr-none"
                              : "bg-white text-gray-900 shadow-sm border border-gray-100 rounded-tl-none"
                          }`}>
                          <p className="text-sm leading-relaxed">{msg.text}</p>
                          <p
                            className={`text-[10px] mt-1 opacity-60 ${msg.sender === "user" ? "text-right" : "text-left"}`}>
                            {msg.timestamp}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                    <div ref={chatEndRef} />
                  </div>

                  {/* Input Area */}
                  <form
                    onSubmit={handleSendMessage}
                    className="p-4 md:p-6 bg-white border-t border-gray-100">
                    <div className="relative flex items-center gap-3">
                      <div className="flex-1 relative">
                        <input
                          type="text"
                          value={inputValue}
                          onChange={(e) => setInputValue(e.target.value)}
                          placeholder="Type your message here..."
                          className="w-full bg-gray-50 border-none rounded-2xl py-4 pl-6 pr-14 text-sm focus:ring-2 focus:ring-primary/20 transition-all"
                        />
                        <button className="absolute right-3 top-1/2 -translate-y-1/2 p-2 text-gray-400 hover:text-primary transition-colors">
                          <Clock className="w-5 h-5" />
                        </button>
                      </div>
                      <button
                        type="submit"
                        disabled={!inputValue.trim()}
                        className="bg-primary text-white p-4 rounded-2xl hover:bg-primary-600 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-primary/20 transition-all active:scale-95">
                        <Send className="w-5 h-5" />
                      </button>
                    </div>
                  </form>
                </motion.div>
              ) : (
                <motion.div
                  key="empty-state"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex-1 flex flex-col items-center justify-center p-12 text-center">
                  <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mb-6 animate-pulse">
                    <User className="w-12 h-12 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    Connect with a Therapist
                  </h3>
                  <p className="text-gray-500 max-w-sm">
                    Select a specialist from the sidebar to start a confidential
                    chat or call.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* CALL OVERLAY */}
            <AnimatePresence>
              {isCalling && (
                <motion.div
                  key="call-overlay"
                  initial={
                    isMinimized
                      ? { scale: 0.2, x: 200, y: 200, opacity: 0 }
                      : { opacity: 0, scale: 1.1 }
                  }
                  animate={
                    isMinimized
                      ? {
                          scale: 0.4,
                          x: 250,
                          y: 150,
                          opacity: 1,
                          borderRadius: "2rem",
                        }
                      : {
                          opacity: 1,
                          scale: 1,
                          x: 0,
                          y: 0,
                          borderRadius: "0rem",
                        }
                  }
                  exit={{ opacity: 0, scale: 1.1 }}
                  className={`fixed inset-0 z-[100] bg-gray-900/95 backdrop-blur-xl flex flex-col transition-all duration-500 overflow-hidden ${
                    isMinimized
                      ? "cursor-pointer shadow-2xl border-4 border-primary/30 w-[400px] h-[600px] left-auto top-auto right-8 bottom-8"
                      : "w-full h-full"
                  }`}
                  onClick={() => isMinimized && setIsMinimized(false)}>
                  {/* Minimize Button */}
                  {!isDialing && !isMinimized && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setIsMinimized(true);
                      }}
                      className="absolute top-6 left-6 p-3 bg-white/10 text-white rounded-2xl hover:bg-white/20 transition-all z-[60]">
                      <MoreVertical className="w-5 h-5 rotate-90" />
                    </button>
                  )}

                  {/* Call Content */}
                  <div className="flex-1 relative flex flex-col items-center justify-center p-12">
                    {isDialing ? (
                      <div className="flex flex-col items-center">
                        <motion.div
                          animate={{
                            scale: [1, 1.1, 1],
                            rotate: [0, 5, -5, 0],
                          }}
                          transition={{ repeat: Infinity, duration: 2 }}
                          className="w-40 h-40 bg-primary/20 rounded-full flex items-center justify-center mb-8 border-2 border-primary/50">
                          <img
                            src={selectedTherapist.image}
                            className="w-32 h-32 rounded-full object-cover"
                            alt=""
                          />
                        </motion.div>
                        <h2 className="text-3xl font-bold text-white mb-2">
                          Calling {selectedTherapist.name}...
                        </h2>
                        <p className="text-primary-300 animate-pulse font-medium tracking-widest text-sm">
                          SECURE CONNECTION
                        </p>
                      </div>
                    ) : (
                      <>
                        {callType === "video" && videoOn ? (
                          <div className="w-full h-full max-w-4xl relative">
                            <img
                              src={selectedTherapist.image}
                              className="w-full h-full object-cover rounded-[3rem] opacity-40 blur-sm"
                              alt=""
                            />
                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                              <motion.div
                                animate={{ scale: [1, 1.05, 1] }}
                                transition={{ repeat: Infinity, duration: 4 }}
                                className="relative">
                                <img
                                  src={selectedTherapist.image}
                                  className="w-48 h-48 rounded-full border-4 border-primary shadow-2xl shadow-primary/30 object-cover"
                                  alt=""
                                />
                                <div className="absolute top-0 right-0 bg-green-500 p-2 rounded-full border-4 border-gray-900">
                                  <Video className="w-4 h-4 text-white" />
                                </div>
                              </motion.div>
                            </div>
                          </div>
                        ) : (
                          <div className="flex flex-col items-center">
                            <motion.div
                              animate={{ scale: [1, 1.1, 1] }}
                              transition={{ repeat: Infinity, duration: 2 }}
                              className="w-40 h-40 bg-primary/20 rounded-full flex items-center justify-center mb-8 border border-primary/30">
                              <img
                                src={selectedTherapist.image}
                                className="w-32 h-32 rounded-full object-cover grayscale"
                                alt=""
                              />
                            </motion.div>
                            <h2 className="text-3xl font-bold text-white mb-2">
                              {selectedTherapist.name}
                            </h2>
                            <div className="flex items-center gap-2 text-primary font-medium tracking-widest text-sm mb-4">
                              <span className="w-2 h-2 rounded-full bg-primary animate-ping" />
                              {formatTime(callTimer)}
                            </div>
                          </div>
                        )}

                        {/* Self Preview */}
                        {!isMinimized && callType === "video" && (
                          <div className="absolute bottom-12 right-12 w-48 h-64 bg-gray-800 rounded-3xl border-2 border-white/20 overflow-hidden shadow-2xl">
                            <div className="w-full h-full flex items-center justify-center bg-gray-700">
                              {videoOn ? (
                                <User className="w-12 h-12 text-gray-500" />
                              ) : (
                                <VideoOff className="w-12 h-12 text-gray-500" />
                              )}
                            </div>
                            <div className="absolute bottom-4 left-4 text-[10px] text-white font-bold bg-black/50 px-2 py-1 rounded-md">
                              You (Preview)
                            </div>
                          </div>
                        )}
                      </>
                    )}
                  </div>

                  {/* Call Controls */}
                  <AnimatePresence>
                    {!isMinimized && (
                      <motion.div
                        initial={{ y: 50, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: 50, opacity: 0 }}
                        className="p-12 pb-20 flex items-center justify-center gap-6">
                        {!isDialing && (
                          <button
                            onClick={() => setMicOn(!micOn)}
                            className={`p-6 rounded-3xl transition-all ${
                              micOn
                                ? "bg-white/10 text-white hover:bg-white/20"
                                : "bg-red-500 text-white"
                            }`}>
                            {micOn ? (
                              <Mic className="w-6 h-6" />
                            ) : (
                              <MicOff className="w-6 h-6" />
                            )}
                          </button>
                        )}

                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            endCall();
                          }}
                          className="p-8 bg-red-600 text-white rounded-[2.5rem] hover:bg-red-700 transition-all hover:scale-105 active:scale-95 shadow-2xl shadow-red-600/40 group relative">
                          <X className="w-8 h-8" />
                          <span className="absolute -top-12 left-1/2 -translate-x-1/2 bg-black/50 text-white text-[10px] py-1 px-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                            {isDialing ? "Cancel Call" : "Cut Call"}
                          </span>
                        </button>

                        {!isDialing && callType === "video" && (
                          <button
                            onClick={() => setVideoOn(!videoOn)}
                            className={`p-6 rounded-3xl transition-all ${
                              videoOn
                                ? "bg-white/10 text-white hover:bg-white/20"
                                : "bg-red-500 text-white"
                            }`}>
                            {videoOn ? (
                              <Video className="w-6 h-6" />
                            ) : (
                              <VideoOff className="w-6 h-6" />
                            )}
                          </button>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              )}
            </AnimatePresence>

            {/* CALL SUMMARY OVERLAY */}
            <AnimatePresence>
              {showSummary && (
                <motion.div
                  key="call-summary"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  className="fixed inset-0 z-[110] bg-white/95 backdrop-blur-md flex flex-col items-center justify-center p-12 text-center">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle2 className="w-10 h-10 text-green-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    Call Ended
                  </h3>
                  <p className="text-gray-500 mb-8">
                    Your session with {lastCallStats?.therapist} has concluded.
                  </p>

                  <div className="grid grid-cols-2 gap-4 w-full max-w-sm mb-10">
                    <div className="bg-gray-50 p-4 rounded-3xl border border-gray-100">
                      <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-1">
                        Duration
                      </p>
                      <p className="text-xl font-bold text-gray-900">
                        {formatTime(lastCallStats?.duration || 0)}
                      </p>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-3xl border border-gray-100">
                      <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-1">
                        Type
                      </p>
                      <p className="text-xl font-bold text-gray-900 capitalize">
                        {lastCallStats?.type} Call
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 w-full max-w-sm">
                    <button
                      onClick={() => setShowSummary(false)}
                      className="w-full py-4 bg-primary text-white rounded-2xl font-bold hover:bg-primary-600 transition-all">
                      Back to Chat
                    </button>
                    <button
                      onClick={() => {
                        setShowSummary(false);
                        setSelectedTherapist(null);
                      }}
                      className="w-full py-4 bg-gray-100 text-gray-600 rounded-2xl font-bold hover:bg-gray-200 transition-all">
                      Exit Hub
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TherapyHub;
