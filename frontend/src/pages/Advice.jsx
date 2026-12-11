import "../styles/Advice.css";

import { useEffect, useRef, useState } from "react";
import axios from "axios";

import { useLanguage } from "../context/LanguageContext";

function Advice() {
    // =========================================================
    // LANGUAGE
    // =========================================================

    const { t } = useLanguage();

    const advice = t?.advice || {};
    const common = t?.common || {};

    // =========================================================
    // STATE
    // =========================================================

    // Crop is now a text field instead of a dropdown
    const [crop, setCrop] = useState("");

    const [language, setLanguage] = useState("English");

    const [message, setMessage] = useState("");

    const [messages, setMessages] = useState([]);

    const [loading, setLoading] = useState(false);

    const chatBoxRef = useRef(null);

    const textareaRef = useRef(null);

    // =========================================================
    // INITIAL MESSAGE
    // =========================================================

    const initialMessage = {
        sender: "ai",
        text:
            advice.initialMessage ||
            "Namaste Kisan! 🌱\n\nI'm KrishiSahay, your AI farming assistant. Tell me about your crop or farming problem, and I'll help you with practical guidance.",
    };

    // =========================================================
    // INITIALIZE CHAT
    // =========================================================

    useEffect(() => {
        setMessages([initialMessage]);
    }, [advice.initialMessage]);

    // =========================================================
    // AUTO SCROLL
    // =========================================================

    useEffect(() => {
        if (chatBoxRef.current) {
            chatBoxRef.current.scrollTop =
                chatBoxRef.current.scrollHeight;
        }
    }, [messages, loading]);

    // =========================================================
    // SUGGESTED QUESTIONS
    // =========================================================

    const suggestions = [
        advice.suggestion1 ||
            "My crop leaves are turning yellow",

        advice.suggestion2 ||
            "How can I improve crop growth?",

        advice.suggestion3 ||
            "What fertilizer should I use?",

        advice.suggestion4 ||
            "How can I control pests?",
    ];

    // =========================================================
    // SEND MESSAGE
    // =========================================================

    const sendMessage = async (customMessage = null) => {
        const text =
            customMessage !== null
                ? customMessage.trim()
                : message.trim();

        // -----------------------------------------------------
        // BASIC VALIDATION
        // -----------------------------------------------------

        if (!text || loading) {
            return;
        }

        // -----------------------------------------------------
        // CROP VALIDATION
        // -----------------------------------------------------

        if (!crop.trim()) {
            alert(
                advice.cropRequired ||
                    "Please enter the crop name before asking for advice."
            );

            return;
        }

        // -----------------------------------------------------
        // CHECK LOGIN
        // -----------------------------------------------------

        const token = localStorage.getItem("token");

        if (!token) {
            alert(
                advice.loginRequired ||
                    "Please login before using AI Farming Advice."
            );

            return;
        }

        // -----------------------------------------------------
        // FARMER MESSAGE
        // -----------------------------------------------------

        const userMessage = {
            sender: "user",
            text: text,
        };

        const updatedMessages = [
            ...messages,
            userMessage,
        ];

        setMessages(updatedMessages);

        setMessage("");

        setLoading(true);

        try {
            // -------------------------------------------------
            // CREATE CONVERSATION
            // -------------------------------------------------

            const conversation = updatedMessages
                .map((item) => {
                    const sender =
                        item.sender === "user"
                            ? "Farmer"
                            : "KrishiSahay";

                    return `${sender}: ${item.text}`;
                })
                .join("\n\n");

            console.log(
                "Sending advice request:",
                {
                    crop: crop.trim(),
                    language,
                    conversation,
                }
            );

            // -------------------------------------------------
            // FASTAPI BACKEND
            // -------------------------------------------------

            const response = await axios.post(
                "http://127.0.0.1:8000/advice",
                {
                    crop: crop.trim(),
                    problem: conversation,
                    language: language,
                },
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`,

                        "Content-Type":
                            "application/json",
                    },
                }
            );

            console.log(
                "AI ADVICE RESPONSE:",
                response.data
            );

            // -------------------------------------------------
            // AI RESPONSE
            // -------------------------------------------------

            const aiResponse =
                response.data?.advice ||
                response.data?.recommendation ||
                response.data?.message ||
                advice.noResponse ||
                "I'm sorry, I couldn't generate an answer right now.";

            // -------------------------------------------------
            // ADD AI MESSAGE
            // -------------------------------------------------

            setMessages((previous) => [
                ...previous,
                {
                    sender: "ai",
                    text: aiResponse,
                },
            ]);
        } catch (error) {
            console.error(
                "AI ADVICE ERROR:",
                error
            );

            let errorMessage =
                advice.connectionError ||
                "Sorry, I couldn't connect to KrishiSahay AI right now. Please try again.";

            // -------------------------------------------------
            // BACKEND ERROR
            // -------------------------------------------------

            if (error.response) {
                console.error(
                    "BACKEND STATUS:",
                    error.response.status
                );

                console.error(
                    "BACKEND RESPONSE:",
                    error.response.data
                );

                if (
                    error.response.status === 401
                ) {
                    errorMessage =
                        advice.sessionExpired ||
                        "Your login session has expired. Please login again.";

                    localStorage.removeItem(
                        "token"
                    );
                } else if (
                    error.response.status === 404
                ) {
                    errorMessage =
                        error.response.data?.detail ||
                        advice.farmerNotFound ||
                        "Farmer account was not found. Please login again.";
                } else if (
                    error.response.status === 500
                ) {
                    errorMessage =
                        error.response.data?.detail ||
                        advice.aiUnavailable ||
                        "KrishiSahay AI is temporarily unavailable. Please try again.";
                } else {
                    errorMessage =
                        error.response.data?.detail ||
                        errorMessage;
                }
            }

            // -------------------------------------------------
            // NETWORK ERROR
            // -------------------------------------------------

            else if (error.request) {
                errorMessage =
                    advice.serverError ||
                    "Unable to connect to the KrishiSahay server. Make sure the FastAPI backend is running.";
            }

            // -------------------------------------------------
            // OTHER ERROR
            // -------------------------------------------------

            else {
                errorMessage =
                    error.message ||
                    errorMessage;
            }

            // -------------------------------------------------
            // DISPLAY ERROR
            // -------------------------------------------------

            setMessages((previous) => [
                ...previous,
                {
                    sender: "ai",
                    text: `⚠️ ${errorMessage}`,
                },
            ]);
        } finally {
            setLoading(false);

            setTimeout(() => {
                textareaRef.current?.focus();
            }, 100);
        }
    };

    // =========================================================
    // ENTER KEY
    // =========================================================

    const handleKeyDown = (e) => {
        if (
            e.key === "Enter" &&
            !e.shiftKey
        ) {
            e.preventDefault();

            sendMessage();
        }
    };

    // =========================================================
    // SUGGESTION
    // =========================================================

    const handleSuggestion = (suggestion) => {
        setMessage(suggestion);

        setTimeout(() => {
            textareaRef.current?.focus();
        }, 50);
    };

    // =========================================================
    // CLEAR CHAT
    // =========================================================

    const clearChat = () => {
        setMessages([
            {
                sender: "ai",
                text:
                    advice.initialMessage ||
                    "Namaste Kisan! 🌱\n\nI'm KrishiSahay, your AI farming assistant. Tell me about your crop or farming problem, and I'll help you with practical guidance.",
            },
        ]);

        setMessage("");

        setTimeout(() => {
            textareaRef.current?.focus();
        }, 100);
    };

    // =========================================================
    // FORMAT MESSAGE
    // =========================================================

    const formatMessage = (text) => {
        if (!text) {
            return null;
        }

        return text
            .split("\n")
            .map((line, index) => {
                // -------------------------------------------------
                // EMPTY LINE
                // -------------------------------------------------

                if (!line.trim()) {
                    return (
                        <p key={index}>
                            &nbsp;
                        </p>
                    );
                }

                // -------------------------------------------------
                // BOLD MARKDOWN
                // -------------------------------------------------

                const parts = line.split(
                    /(\*\*.*?\*\*)/
                );

                return (
                    <p key={index}>
                        {parts.map(
                            (part, partIndex) => {
                                if (
                                    part.startsWith(
                                        "**"
                                    ) &&
                                    part.endsWith(
                                        "**"
                                    )
                                ) {
                                    return (
                                        <strong
                                            key={
                                                partIndex
                                            }
                                        >
                                            {part.slice(
                                                2,
                                                -2
                                            )}
                                        </strong>
                                    );
                                }

                                return (
                                    <span
                                        key={
                                            partIndex
                                        }
                                    >
                                        {part}
                                    </span>
                                );
                            }
                        )}
                    </p>
                );
            });
    };

    // =========================================================
    // UI
    // =========================================================

    return (
        <div className="advice-page">

            {/* =================================================
                AI HEADER
            ================================================= */}

            <div className="ai-header">

                <div className="ai-avatar">
                    👨🏼‍🌾
                </div>

                <div>
                    <h1>
                        {advice.title ||
                            "KrishiSahay AI"}
                    </h1>

                    <p>
                        {advice.subtitle ||
                            "Your intelligent farming companion"}
                    </p>
                </div>

                <div className="ai-status">
                    <span></span>

                    {common.online ||
                        "Online"}
                </div>

            </div>


            {/* =================================================
                CHAT SETTINGS
            ================================================= */}

            <div className="chat-settings">

                {/* =================================================
                    CROP TEXT INPUT
                ================================================= */}

                <div className="setting-group">

                    <label>
                        🌾{" "}
                        {advice.crop ||
                            "Crop"}
                    </label>

                    <input
                        type="text"
                        value={crop}
                        onChange={(e) =>
                            setCrop(
                                e.target.value
                            )
                        }
                        placeholder={
                            advice.cropPlaceholder ||
                            "Enter crop name (e.g., Rice, Tomato, Maize)"
                        }
                    />

                </div>


                {/* =================================================
                    LANGUAGE
                ================================================= */}

                <div className="setting-group">

                    <label>
                        🌐{" "}
                        {advice.language ||
                            "Language"}
                    </label>

                    <select
                        value={language}
                        onChange={(e) =>
                            setLanguage(
                                e.target.value
                            )
                        }
                    >

                        <option value="English">
                            English
                        </option>

                        <option value="Hindi">
                            हिन्दी
                        </option>

                        <option value="Malayalam">
                            മലയാളം
                        </option>

                        <option value="Tamil">
                            தமிழ்
                        </option>

                        <option value="Telugu">
                            తెలుగు
                        </option>

                        <option value="Kannada">
                            ಕನ್ನಡ
                        </option>

                        <option value="Marathi">
                            मराठी
                        </option>

                        <option value="Bengali">
                            বাংলা
                        </option>

                        <option value="Gujarati">
                            ગુજરાતી
                        </option>

                    </select>

                </div>


                {/* =================================================
                    CLEAR CHAT
                ================================================= */}

                <button
                    type="button"
                    className="clear-chat"
                    onClick={clearChat}
                >
                    🗑{" "}
                    {common.clearChat ||
                        "Clear Chat"}
                </button>

            </div>


            {/* =================================================
                SUGGESTIONS
            ================================================= */}

            <div className="suggestions">

                <span>
                    {advice.tryAsking ||
                        "Try asking:"}
                </span>

                {suggestions.map(
                    (suggestion, index) => (
                        <button
                            type="button"
                            key={index}
                            onClick={() =>
                                handleSuggestion(
                                    suggestion
                                )
                            }
                        >
                            {suggestion}
                        </button>
                    )
                )}

            </div>


            {/* =================================================
                CHAT BOX
            ================================================= */}

            <div
                className="chat-box"
                ref={chatBoxRef}
            >

                {messages.map(
                    (item, index) => (
                        <div
                            key={index}
                            className={
                                item.sender === "ai"
                                    ? "message-row ai-row"
                                    : "message-row user-row"
                            }
                        >

                            {/* AI AVATAR */}

                            {item.sender === "ai" && (
                                <div className="message-avatar">
                                    🤖
                                </div>
                            )}


                            {/* MESSAGE */}

                            <div
                                className={
                                    item.sender === "ai"
                                        ? "message ai-message"
                                        : "message user-message"
                                }
                            >
                                {formatMessage(
                                    item.text
                                )}
                            </div>


                            {/* FARMER AVATAR */}

                            {item.sender === "user" && (
                                <div className="message-avatar farmer-avatar">
                                    👨‍🌾
                                </div>
                            )}

                        </div>
                    )
                )}


                {/* =================================================
                    TYPING INDICATOR
                ================================================= */}

                {loading && (
                    <div className="message-row ai-row">

                        <div className="message-avatar">
                            🤖
                        </div>

                        <div className="message ai-message">

                            <div className="typing-message">

                                <span></span>
                                <span></span>
                                <span></span>

                                <small>
                                    {advice.thinking ||
                                        "KrishiSahay is thinking..."}
                                </small>

                            </div>

                        </div>

                    </div>
                )}

            </div>


            {/* =================================================
                INPUT AREA
            ================================================= */}

            <div className="chat-input-area">

                <textarea
                    ref={textareaRef}
                    value={message}
                    onChange={(e) =>
                        setMessage(
                            e.target.value
                        )
                    }
                    onKeyDown={handleKeyDown}
                    placeholder={
                        advice.placeholder ||
                        "Ask KrishiSahay about your farming problem..."
                    }
                    disabled={loading}
                />

                <button
                    type="button"
                    onClick={() =>
                        sendMessage()
                    }
                    disabled={
                        loading ||
                        !message.trim()
                    }
                    aria-label={
                        advice.sendMessage ||
                        "Send message"
                    }
                >
                    ➤
                </button>

            </div>


            {/* =================================================
                FOOTER
            ================================================= */}

            <div className="chat-footer">

                {advice.footer ||
                    "KrishiSahay AI provides farming guidance based on the information you provide. Always verify important agricultural decisions with a qualified agricultural expert."}

            </div>

        </div>
    );
}

export default Advice;