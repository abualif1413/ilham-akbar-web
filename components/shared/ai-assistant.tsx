"use client";

import classNames from "classnames";
import {
  LucideArrowUp,
  LucideMessageCircle,
  LucideSparkles,
  LucideX,
} from "lucide-react";
import { useState } from "react";

export default function AIAssistant() {
  const [isShow, setIsShow] = useState(false);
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
              IA
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="font-title-md text-title-md font-semibold tracking-tight text-white">
                  Ask AI Assistant
                </span>
                <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              </div>
              <span className="font-label-sm text-label-sm text-stone-400">
                Grounded in verified experience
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
              <LucideSparkles size={18} className="text-[#b35d26]" />
              Verified Career Grounding
            </p>
            Hi! Ask me anything about Ilham's frontend architecture,
            micro-frontends, WCAG compliance, or full-stack work.
          </div>
          <div className="flex flex-col gap-2 pt-1">
            <span className="font-label-sm text-label-sm font-medium text-stone-500 uppercase tracking-wider px-1">
              Suggested queries
            </span>
            <button
              className="fab-starter-pill font-label-md text-label-md text-left bg-stone-100 hover:bg-stone-200/80 text-stone-800 px-3.5 py-2 rounded-lg border border-stone-200 transition-colors cursor-pointer"
              type="button"
            >
              How did you scale micro-frontends at Streamotion?
            </button>
            <button
              className="fab-starter-pill font-label-md text-label-md text-left bg-stone-100 hover:bg-stone-200/80 text-stone-800 px-3.5 py-2 rounded-lg border border-stone-200 transition-colors cursor-pointer"
              type="button"
            >
              What drove the 97% WCAG compliance?
            </button>
            <button
              className="fab-starter-pill font-label-md text-label-md text-left bg-stone-100 hover:bg-stone-200/80 text-stone-800 px-3.5 py-2 rounded-lg border border-stone-200 transition-colors cursor-pointer"
              type="button"
            >
              What production AI workflows have you built?
            </button>
          </div>
          <div
            className="hidden p-3.5 rounded-xl bg-white border border-stone-200/80 font-body-md text-body-md text-stone-800 leading-relaxed shadow-sm"
            id="fab-ai-response"
          >
            <div className="font-label-sm text-label-sm uppercase font-bold tracking-wider text-[#b35d26] mb-1">
              Verified Answer
            </div>
            <p id="fab-ai-answer-text"></p>
          </div>
        </div>
        <form
          className="p-3.5 bg-white border-t border-stone-200 flex items-center gap-2"
          id="fab-ai-form"
        >
          <input
            className="font-body-md text-body-md px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-lg flex-1 text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-stone-900 transition-colors"
            id="fab-ai-input"
            placeholder="e.g., How do you handle Core Web Vitals?"
            type="text"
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
          <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
          <span>Talk to my assistant</span>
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
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-stone-900 absolute top-0.5 right-0.5"></span>
          <LucideMessageCircle size={24} />
        </button>
      </div>
      {/* <script>
		(function() {
			var trigger = document.getElementById('fab-ai-trigger');
			var flyout = document.getElementById('fab-ai-flyout');
			var closeBtn = document.getElementById('fab-ai-close');
			if(trigger && flyout) {
				trigger.addEventListener('click', function() {
					flyout.classList.toggle('hidden');
				});
			}
			if(closeBtn && flyout) {
				closeBtn.addEventListener('click', function() {
					flyout.classList.add('hidden');
				});
			}
		})();
		</script> */}
    </div>
  );
}
