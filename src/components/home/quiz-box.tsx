'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { OxQuestion } from '@/lib/quiz';

interface QuizBoxProps {
  question: OxQuestion;
  /** 이 문제가 나온 글의 퀴즈 자리 */
  href: string;
  /** 그 글의 문제 수 */
  total: number;
  /** 퀴즈가 있는 글 수 */
  postCount: number;
}

const LINK = 'inline-block self-start py-2.5 font-semibold underline underline-offset-[5px] hover:decoration-2';

/** 글에 붙은 O/X 문제 하나를 홈에서 바로 풀어 본다 */
export function QuizBox({ question, href, total, postCount }: QuizBoxProps) {
  const [picked, setPicked] = useState<boolean | null>(null);
  // 풀이 끝의 "(4.3절)" 은 글 안에서만 통하는 안내다
  const explain = question.explain.replace(/\s*\([^()]*절[^()]*\)$/, '');

  return (
    <section className="flex min-w-0 flex-[1_1_460px] flex-col bg-panel p-[clamp(24px,3vw,40px)] text-panel-foreground [&_:focus-visible]:outline-white">
      <h2 className="font-semibold text-panel-muted">퀴즈 {total}문제 가운데 하나</h2>
      <p className="mt-[18px] text-[clamp(24px,2.4vw,32px)] font-semibold leading-[1.4] tracking-[-0.02em]">
        {question.q}
      </p>
      <div className="mt-7 flex gap-3">
        {[true, false].map((value) => (
          <button
            key={String(value)}
            type="button"
            aria-label={value ? '맞다' : '틀리다'}
            aria-pressed={picked === value}
            onClick={() => setPicked(value)}
            className={`h-[84px] flex-1 border-2 border-white text-[34px] font-bold ${
              picked === value ? 'bg-white text-[#12161b]' : 'hover:bg-white/10'
            }`}
          >
            {value ? 'O' : 'X'}
          </button>
        ))}
      </div>
      <div aria-live="polite" className="mb-2 mt-[22px] min-h-28">
        {picked === null ? (
          <p className="text-panel-muted">고르면 바로 풀이가 나온다.</p>
        ) : (
          <>
            <p className="text-[19px] font-bold">
              {picked === question.answer ? '맞았다' : `틀렸다. 답은 ${question.answer ? 'O' : 'X'}다`}
            </p>
            <p className="mt-1.5">{explain}</p>
            <Link href={href} className={LINK}>
              나머지 {total - 1}문제 풀기
            </Link>
          </>
        )}
      </div>
      <Link href="/quiz/" className={`${LINK} mt-auto`}>
        퀴즈가 있는 글 {postCount}편 보기
      </Link>
    </section>
  );
}
