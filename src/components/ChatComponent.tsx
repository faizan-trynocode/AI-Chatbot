import { useState, useRef, useEffect } from "react";
import {
    LuBot,
    LuCode,
    LuSendHorizontal,
    LuSparkles,
    LuTrash2,
    LuUser,
    LuZap,
    LuBookOpen,
    LuBug,
} from "react-icons/lu";
import Markdown from "react-markdown";
import useChatbot from "../hooks/useChatbot";
import useChatScroll from "../hooks/useChatScroll";
import { markdownComponents } from "./MarkdownComponent";

const STARTER_PROMPTS = [
    {
        icon: LuBookOpen,
        title: "Explain React Hooks",
        prompt: "Explain React Hooks with practical code examples for useState and useEffect.",
    },
    {
        icon: LuCode,
        title: "Write a helper function",
        prompt: "Write a clean TypeScript debounce function with proper types.",
    },
    {
        icon: LuZap,
        title: "Compare architectures",
        prompt: "Compare REST vs GraphQL and when to choose each.",
    },
    {
        icon: LuBug,
        title: "Debug an issue",
        prompt: "How do I fix common 'Cannot read properties of undefined' errors in React?",
    },
];

const ChatComponent = () => {
    const [input, setInput] = useState("");
    const { messages, sendMessage, isLoading, clearMessages } = useChatbot();
    const scrollRef = useChatScroll({ count: messages.length, isLoading });
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    useEffect(() => {
        const el = textareaRef.current;
        if (!el) return;
        el.style.height = "auto";
        el.style.height = `${Math.min(el.scrollHeight, 140)}px`;
    }, [input]);

    const handleSend = (text?: string) => {
        const messageToSend = (text ?? input).trim();
        if (!messageToSend || isLoading) return;
        sendMessage(messageToSend);
        if (!text) setInput("");
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    return (
        <div className="flex h-full flex-col">
            <header className="flex shrink-0 items-center justify-between border-b border-white/[0.07] bg-white/[0.02] px-5 py-3.5 backdrop-blur-md">
                <div className="flex items-center gap-3">
                    <div className="relative flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 via-violet-500 to-cyan-400 shadow-lg shadow-indigo-500/25">
                        <LuBot size={20} className="text-white" />
                        <span className="absolute -right-0.5 -bottom-0.5 h-3 w-3 rounded-full border-2 border-zinc-950 bg-emerald-400" />
                    </div>
                    <div>
                        <h1 className="text-sm font-semibold tracking-tight text-white">
                            AI Assistant
                        </h1>
                        <p className="flex items-center gap-1.5 text-xs text-zinc-400">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                            Online · Ready to help
                        </p>
                    </div>
                </div>

                {messages.length > 0 && (
                    <button
                        type="button"
                        onClick={clearMessages}
                        title="Clear conversation"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-zinc-300 transition hover:border-white/20 hover:bg-white/[0.07] hover:text-white cursor-pointer"
                    >
                        <LuTrash2 size={14} />
                        <span className="hidden sm:inline">New chat</span>
                    </button>
                )}
            </header>

            <div
                ref={scrollRef}
                className="custom-scrollbar flex-1 overflow-y-auto overflow-x-hidden px-4 py-6 sm:px-6"
            >
                {messages.length === 0 ? (
                    <div className="flex h-full flex-col items-center justify-center text-center animate-message-in">
                        <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500/20 via-violet-500/20 to-cyan-500/20 ring-1 ring-white/10">
                            <LuSparkles size={26} className="text-indigo-300" />
                        </div>
                        <h2 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
                            How can I help you today?
                        </h2>
                        <p className="mt-2 max-w-md text-sm text-zinc-400">
                            Ask questions, debug code, explore concepts, or draft ideas. Pick a prompt below to get started.
                        </p>

                        <div className="mt-8 grid w-full max-w-xl grid-cols-1 gap-2.5 sm:grid-cols-2">
                            {STARTER_PROMPTS.map(({ icon: Icon, title, prompt }) => (
                                <button
                                    key={title}
                                    type="button"
                                    onClick={() => handleSend(prompt)}
                                    className="group flex items-start gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-3.5 text-left transition duration-200 hover:border-indigo-400/35 hover:bg-white/[0.055] cursor-pointer"
                                >
                                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white/[0.05] text-indigo-300 transition group-hover:bg-indigo-500/20 group-hover:text-indigo-200">
                                        <Icon size={16} />
                                    </div>
                                    <div className="min-w-0">
                                        <div className="text-sm font-medium text-zinc-100 group-hover:text-white">
                                            {title}
                                        </div>
                                        <div className="mt-0.5 line-clamp-2 text-xs text-zinc-500 group-hover:text-zinc-400">
                                            {prompt}
                                        </div>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>
                ) : (
                    <div className="space-y-5">
                        {messages.map((msg, index) => {
                            const isUser = msg.sender === "user";
                            return (
                                <div
                                    key={index}
                                    className={`flex items-start gap-3 animate-message-in ${isUser ? "flex-row-reverse" : "flex-row"
                                        }`}
                                >
                                    <div
                                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${isUser
                                                ? "bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-md shadow-indigo-500/20"
                                                : "bg-white/[0.06] text-indigo-300 ring-1 ring-white/10"
                                            }`}
                                    >
                                        {isUser ? <LuUser size={15} /> : <LuBot size={16} />}
                                    </div>

                                    <div
                                        className={`min-w-0 max-w-[82%] overflow-hidden wrap-break-word rounded-2xl px-4 py-3 text-[14px] leading-relaxed ${isUser
                                                ? "rounded-tr-sm bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-950/50"
                                                : "rounded-tl-sm border border-white/[0.08] bg-white/[0.04] text-zinc-200"
                                            }`}
                                    >
                                        {isUser ? (
                                            <div className="whitespace-pre-wrap">{msg.text}</div>
                                        ) : (
                                            <Markdown components={markdownComponents}>{msg.text}</Markdown>
                                        )}
                                    </div>
                                </div>
                            );
                        })}

                        {isLoading && (
                            <div className="flex items-start gap-3 animate-message-in">
                                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white/[0.06] text-indigo-300 ring-1 ring-white/10">
                                    <LuBot size={16} />
                                </div>
                                <div className="flex items-center gap-1.5 rounded-2xl rounded-tl-sm border border-white/[0.08] bg-white/[0.04] px-4 py-3.5">
                                    <span
                                        className="h-2 w-2 rounded-full bg-indigo-400 animate-typing-dot"
                                        style={{ animationDelay: "0ms" }}
                                    />
                                    <span
                                        className="h-2 w-2 rounded-full bg-violet-400 animate-typing-dot"
                                        style={{ animationDelay: "180ms" }}
                                    />
                                    <span
                                        className="h-2 w-2 rounded-full bg-cyan-400 animate-typing-dot"
                                        style={{ animationDelay: "360ms" }}
                                    />
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </div>

            <footer className="shrink-0 border-t border-white/[0.07] bg-zinc-950/60 px-4 py-3.5 backdrop-blur-md sm:px-6">
                <div className="flex items-end gap-2 rounded-2xl border border-white/[0.1] bg-white/[0.04] p-2 transition focus-within:border-indigo-500/50 focus-within:bg-white/[0.06] focus-within:ring-2 focus-within:ring-indigo-500/20">
                    <textarea
                        ref={textareaRef}
                        rows={1}
                        className="custom-scrollbar max-h-[140px] flex-1 resize-none bg-transparent px-2.5 py-1.5 text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none"
                        placeholder="Message AI Assistant..."
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={handleKeyDown}
                        disabled={isLoading}
                    />
                    <button
                        type="button"
                        onClick={() => handleSend()}
                        disabled={!input.trim() || isLoading}
                        aria-label="Send message"
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-md shadow-indigo-500/25 transition hover:from-indigo-400 hover:to-violet-500 active:scale-95 disabled:opacity-35 disabled:shadow-none disabled:hover:from-indigo-500 disabled:hover:to-violet-600 cursor-pointer disabled:cursor-not-allowed"
                    >
                        <LuSendHorizontal size={16} />
                    </button>
                </div>
            </footer>
        </div>
    );
};

export default ChatComponent;
