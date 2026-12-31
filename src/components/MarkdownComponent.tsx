import { useState, isValidElement, type ReactNode } from "react";
import { LuCheck, LuCopy } from "react-icons/lu";
import type { Components } from "react-markdown";

const extractText = (node: ReactNode): string => {
    if (typeof node === "string" || typeof node === "number") return String(node);
    if (Array.isArray(node)) return node.map(extractText).join("");
    if (isValidElement<{ children?: ReactNode }>(node)) {
        return extractText(node.props.children);
    }
    return "";
};

const CodeBlock = ({ children }: { children?: ReactNode }) => {
    const [copied, setCopied] = useState(false);

    let language = "code"; 
    if (isValidElement<{ className?: string }>(children)) {
        const match = /language-(\w+)/.exec(children.props.className ?? "");
        if (match) language = match[1];
    }

    const rawCode = extractText(children).replace(/\n$/, "");

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(rawCode);
            setCopied(true);
            setTimeout(() => setCopied(false), 1800);
        } catch {
            console.log("Failed to copy");
        }
    };

    return (
        <div className="my-3 w-full overflow-hidden rounded-xl border border-white/10 bg-[#0d1117]">
            <div className="flex items-center justify-between border-b border-white/[0.06] bg-white/[0.03] px-3.5 py-2">
                <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-zinc-400">
                    {language}
                </span>
                <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-[11px] font-medium text-zinc-400 transition hover:bg-white/10 hover:text-zinc-100 cursor-pointer"
                >
                    {copied ? (
                        <>
                            <LuCheck size={13} className="text-emerald-400" />
                            <span className="text-emerald-400">Copied</span>
                        </>
                    ) : (
                        <>
                            <LuCopy size={13} />
                            <span>Copy</span>
                        </>
                    )}
                </button>
            </div>
            <pre className="custom-scrollbar overflow-x-auto max-w-full p-3.5 text-[13px] leading-relaxed text-zinc-100">
                {children}
            </pre>
        </div>
    );
};

const markdownComponents: Components = {
    pre: ({ children }) => <CodeBlock>{children}</CodeBlock>,
    code: ({ className, children, ...props }) => {
        const isBlock = Boolean(className?.includes("language-"));
        if (isBlock) {
            return (
                <code {...props} className={`font-mono ${className ?? ""}`}>
                    {children}
                </code>
            );
        }
        return (
            <code
                {...props}
                className="rounded-md bg-white/10 px-1.5 py-0.5 font-mono text-[0.85em] text-indigo-200 wrap-break-word"
            >
                {children}
            </code>
        );
    },
    h1: ({ children }) => (
        <h1 className="mt-4 mb-2 text-lg font-semibold text-white first:mt-0">{children}</h1>
    ),
    h2: ({ children }) => (
        <h2 className="mt-4 mb-2 text-base font-semibold text-white first:mt-0">{children}</h2>
    ),
    h3: ({ children }) => (
        <h3 className="mt-3 mb-1.5 text-sm font-semibold text-zinc-100 first:mt-0">{children}</h3>
    ),
    p: ({ children }) => <p className="mb-2.5 last:mb-0 leading-relaxed">{children}</p>,
    ul: ({ children }) => (
        <ul className="mb-2.5 list-disc space-y-1 pl-5 last:mb-0 marker:text-indigo-400">
            {children}
        </ul>
    ),
    ol: ({ children }) => (
        <ol className="mb-2.5 list-decimal space-y-1 pl-5 last:mb-0 marker:text-indigo-400">
            {children}
        </ol>
    ),
    li: ({ children }) => <li className="leading-relaxed">{children}</li>,
    blockquote: ({ children }) => (
        <blockquote className="my-2.5 border-l-2 border-indigo-400/70 bg-indigo-500/5 py-1 pl-3.5 pr-2 italic text-zinc-300 rounded-r-md">
            {children}
        </blockquote>
    ),
    a: ({ href, children }) => (
        <a
            href={href}
            target="_blank"
            rel="noreferrer"
            className="text-indigo-300 underline decoration-indigo-400/40 underline-offset-2 transition hover:text-indigo-200"
        >
            {children}
        </a>
    ),
    hr: () => <hr className="my-4 border-white/10" />,
    strong: ({ children }) => <strong className="font-semibold text-white">{children}</strong>,
};

export { markdownComponents };