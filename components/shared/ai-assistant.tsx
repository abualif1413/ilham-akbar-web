"use client";

import { DefaultChatTransport } from "ai";
import ReactMarkdown from "react-markdown";
import rehypeRaw from "rehype-raw";
import remarkGfm from "remark-gfm";
import { useChat } from "@ai-sdk/react";
import classNames from "classnames";
import {
  LucideArrowUp,
  LucideBotMessageSquare,
  LucideMessageCircle,
  LucideSparkles,
  LucideX,
} from "lucide-react";
import {
  SubmitEventHandler,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { partsToMessage } from "@/utils/chat-utils";
import { MDComponentPlugin } from "./plugins";

export default function AIAssistant() {
  const [prompt, setPrompt] = useState("");
  const [isShow, setIsShow] = useState(false);
  const messageEndRef = useRef<HTMLDivElement | null>(null);

  const CHAR_PER_ROW = 45;
  const MAX_ROW = 5;

  const chatId = useMemo(
    () => `chat-${Math.random().toString(36).substring(2, 9)}`,
    [],
  );

  const promptRows = useMemo(() => {
    const numOfReturn = prompt.split("\n").length - 1;
    const calculateLine = Math.ceil(prompt.length / CHAR_PER_ROW);
    const totalLine = numOfReturn + calculateLine;

    return totalLine > MAX_ROW ? MAX_ROW : totalLine;
  }, [prompt]);

  const { messages, sendMessage, status } = useChat({
    id: chatId,
    transport: new DefaultChatTransport({
      api: "/api/chat",
    }),
  });

  const lastMessage = messages[messages.length - 1];
  const isWaitingFirstToken =
    status === "submitted" ||
    (status === "streaming" && lastMessage?.role !== "assistant");

  useEffect(() => {
    messageEndRef?.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  const onPrompt: SubmitEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();

    sendMessage({ text: prompt });
    setPrompt("");
  };
  return (
    <div
      className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3 font-sans"
      id="fab-ai-widget"
    >
      <div
        className={classNames(
          "max-w-[calc(100vw-3rem)] rounded-2xl bg-[#faf8f5] border border-stone-200 shadow-2xl overflow-hidden flex flex-col transition-all duration-300 w-[450px] h-[600px] max-h-[85vh]",
          {
            "hidden content-visibility-auto": !isShow,
          },
        )}
        id="fab-ai-flyout"
      >
        <div className="bg-stone-900 text-stone-100 px-4 py-3.5 flex items-center justify-between border-b border-stone-800">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-stone-800 border border-stone-700 flex items-center justify-center font-label-md text-label-md font-bold text-stone-100">
              M
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="font-title-md text-title-md font-semibold tracking-tight text-white">
                  Ask Makmur
                </span>
              </div>
              <span className="font-label-sm text-label-sm text-stone-400">
                He'd be happy to assist
              </span>
            </div>
          </div>
          <button
            aria-label="Minimize chat"
            className="w-8 h-8 rounded-full flex items-center justify-center text-stone-400 hover:text-stone-100 hover:bg-stone-800 transition-colors cursor-pointer"
            id="fab-ai-close"
            type="button"
            onClick={() => setIsShow(false)}
          >
            <LucideX size={18} />
          </button>
        </div>
        <div
          className="p-4 space-y-3.5 overflow-y-auto bg-[#faf8f5] flex-1"
          id="fab-ai-messages"
        >
          <div className="p-3.5 rounded-xl bg-white border border-stone-200/80 font-body-md text-body-md text-stone-700 leading-relaxed shadow-sm">
            <p className="font-medium text-stone-900 mb-1.5 flex items-center gap-1.5 font-label-lg text-label-lg">
              <LucideBotMessageSquare size={20} />
              Hi, I'm Makmur
            </p>
            Ask me anything about Ilham's experiences, skills, and previous
            works.
          </div>

          {messages.map((message) =>
            message.role === "user" ? (
              <div className="flex justify-end" key={message.id}>
                <div className="max-w-[85%] p-3.5 pb-0 rounded-xl bg-stone-900 text-stone-100 font-body-md text-body-md leading-relaxed shadow-sm">
                  <ReactMarkdown
                    rehypePlugins={[rehypeRaw]}
                    remarkPlugins={[remarkGfm]}
                    components={MDComponentPlugin}
                  >
                    {partsToMessage(message.parts)}
                  </ReactMarkdown>
                </div>
              </div>
            ) : (
              <div
                className="p-3.5  pb-0 rounded-xl bg-white border border-stone-200/80 font-body-md text-body-md text-stone-800 leading-relaxed shadow-sm"
                key={message.id}
              >
                <div className="font-label-sm text-label-sm uppercase font-bold tracking-wider text-[#b35d26] mb-1">
                  Makmur
                </div>
                <ReactMarkdown
                  rehypePlugins={[rehypeRaw]}
                  remarkPlugins={[remarkGfm]}
                  components={MDComponentPlugin}
                >
                  {partsToMessage(message.parts)}
                </ReactMarkdown>
              </div>
            ),
          )}

          {isWaitingFirstToken && (
            <div
              aria-label="AI is thinking"
              className="bg-white border border-stone-200 rounded-xl px-4 py-3 w-fit shadow-sm flex items-center gap-1.5"
              role="status"
            >
              {[1, 2, 3].map((num) => (
                <span
                  key={num}
                  className="w-1.5 h-1.5 rounded-full bg-stone-500 animate-pulse [animation-delay:0ms]"
                ></span>
              ))}
            </div>
          )}

          <div ref={messageEndRef} />
        </div>
        <form
          className="p-3.5 bg-white border-t border-stone-200 flex items-start gap-2"
          id="fab-ai-form"
          onSubmit={onPrompt}
        >
          <textarea
            className="font-body-md text-body-md px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-lg flex-1 text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-stone-900 transition-colors"
            id="fab-ai-input"
            placeholder="Your question here"
            onChange={(e) => setPrompt(e.target.value)}
            onKeyUp={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                sendMessage({ text: prompt });
                setPrompt("");
              }
            }}
            value={prompt}
            rows={promptRows || 1}
          />
          <button
            className="px-3.5 py-2.5 bg-stone-900 text-white rounded-lg font-label-md text-label-md font-medium hover:bg-stone-800 transition-colors flex items-center justify-center cursor-pointer gap-1"
            type="submit"
          >
            <LucideArrowUp size={18} />
          </button>
        </form>
      </div>
      <div className="flex items-center gap-2">
        <button
          aria-label="Open AI assistant"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-surface border border-stone-200 shadow-md text-label-md font-medium text-stone-800 hover:bg-stone-100 hover:text-stone-900 transition-all duration-200 cursor-pointer"
          type="button"
          onClick={() => setIsShow((prev) => !prev)}
        >
          <span>Talk to Makmur</span>
          <span aria-hidden="true" className="text-stone-400 font-mono text-xs">
            ↵
          </span>
        </button>
        <button
          aria-label="Open AI assistant"
          className="w-14 h-14 rounded-full bg-stone-900 text-stone-100 flex items-center justify-center shadow-xl hover:bg-stone-800 transition-all duration-200 border border-stone-800 focus:outline-none group relative cursor-pointer"
          id="fab-ai-trigger"
          type="button"
          onClick={() => setIsShow((prev) => !prev)}
        >
          <LucideMessageCircle size={24} />
        </button>
      </div>
    </div>
  );
}
