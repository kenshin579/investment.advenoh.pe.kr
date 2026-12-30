"use client";

import dynamic from "next/dynamic";
import { useState } from "react";

// 대화창은 여는 사람만 쓴다. 글 화면이 무거워지지 않게 처음 누를 때 받는다
const ChatPanel = dynamic(() => import("./ChatWindow").then((m) => m.ChatPanel), { ssr: false });

/** 머리글의 "물어보기". 대화창은 화면 오른쪽 아래에 뜬다 */
export function ChatButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [everOpened, setEverOpened] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setEverOpened(true);
          setIsOpen((prev) => !prev);
        }}
        aria-expanded={isOpen}
        aria-label={isOpen ? "대화창 닫기" : "블로그에 물어보기"}
        className="flex h-11 min-w-11 shrink-0 items-center justify-center gap-2 whitespace-nowrap bg-primary px-3 text-[15px] font-semibold text-primary-foreground"
      >
        <svg width="19" height="19" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
          <path d="M2.5 3.5h15v10.5h-8L5.5 17.5V14h-3z" />
        </svg>
        <span className="max-[880px]:hidden">물어보기</span>
      </button>

      {everOpened && <ChatPanel open={isOpen} onClose={() => setIsOpen(false)} />}
    </>
  );
}
