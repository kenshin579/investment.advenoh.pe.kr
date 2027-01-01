'use client';

import { useEffect, useRef, useState, type ReactNode, type RefObject } from 'react';
import { flushSync } from 'react-dom';
import Link from 'next/link';
import { Check, X } from 'lucide-react';
import { isCorrect, rightAnswer, verdict, type QuizAnswer, type QuizQuestion, type QuizSet } from '@/lib/quiz';
import { cn } from '@/lib/utils';

interface Answered {
  value: QuizAnswer;
  correct: boolean;
}

/** 글 하나의 문제를 푼 데까지 */
interface Run {
  /** 보고 있는 문제. 문제 수와 같으면 다 풀고 결과를 보는 중이다 */
  at: number;
  /** 문제 순서대로 쌓인다 */
  answers: Answered[];
}

interface Progress {
  /** 고른 글 */
  picked: number;
  runs: Run[];
}

const NEW_RUN: Run = { at: 0, answers: [] };

/** 글을 읽고 돌아와도 풀던 자리가 남게 컴포넌트 밖에 둔다. 새로 고치면 처음부터다 */
let kept: Progress | undefined;

/** 글을 고르면 그 글의 문제가 하나씩 나온다 */
export function QuizBoard({ sets }: { sets: QuizSet[] }) {
  const [progress, setProgress] = useState<Progress>(() => kept ?? { picked: 0, runs: sets.map(() => NEW_RUN) });
  const { picked, runs } = progress;
  const panelRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const verdictRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    kept = progress;
  }, [progress]);

  const set = sets[picked];
  const run = runs[picked];
  const question = set.questions.at(run.at);

  const replaceRun = (next: Run): Progress => ({
    picked,
    runs: runs.map((item, index) => (index === picked ? next : item)),
  });

  /** 답을 낸다. 폰에서는 풀이가 화면 아래에 생기므로 보이는 데까지 내린다 */
  const answer = (value: QuizAnswer) => {
    const answers = [...run.answers, { value, correct: isCorrect(set.questions[run.at], value) }];
    flushSync(() => setProgress(replaceRun({ ...run, answers })));
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    verdictRef.current?.scrollIntoView({ block: 'nearest', behavior: calm ? 'instant' : 'smooth' });
  };

  /** 다른 문제로 넘어간다. 문제 처음이 화면 위로 지나갔으면 데려온다 */
  const moveTo = (next: Progress) => {
    flushSync(() => setProgress(next));
    headingRef.current?.focus({ preventScroll: true });
    const panel = panelRef.current;
    if (panel && panel.getBoundingClientRect().top < 0) panel.scrollIntoView();
  };

  const unfinished = [...sets.keys()]
    .map((step) => (picked + step) % sets.length)
    .find((index) => index !== picked && runs[index].at < sets[index].questions.length);

  return (
    <section className="pt-9">
      <div
        role="group"
        aria-label="무엇을 풀까"
        className="grid grid-cols-[repeat(auto-fit,minmax(104px,1fr))] gap-2"
      >
        {sets.map(({ name, questions }, index) => (
          <button
            key={name}
            type="button"
            aria-pressed={index === picked}
            onClick={() => setProgress({ picked: index, runs })}
            className={cn(
              'flex min-h-16 flex-wrap items-baseline justify-between gap-x-4 border-2 px-[clamp(18px,2.85vw,38px)] py-[15px] text-left',
              'max-[880px]:flex-col max-[880px]:flex-nowrap max-[880px]:items-start max-[880px]:justify-center max-[880px]:px-2.5 max-[880px]:py-[9px]',
              index === picked
                ? 'border-panel bg-panel text-panel-foreground'
                : 'border-foreground hover:bg-accent dark:border-faint',
            )}
          >
            <span className="text-[21px] font-bold leading-normal tracking-[-0.02em] max-[880px]:text-[17px]">{name}</span>
            <span className="text-[15px] max-[880px]:text-sm">{progressNote(runs[index], questions.length)}</span>
          </button>
        ))}
      </div>

      <div
        ref={panelRef}
        className="bg-panel px-[clamp(18px,3vw,40px)] py-[clamp(22px,3vw,40px)] text-panel-foreground [&_:focus-visible]:outline-white"
      >
        <div aria-hidden="true" className="flex gap-1">
          {set.questions.map(({ q }, index) => (
            <span
              key={q}
              className={cn(
                'h-2 flex-1 border-2',
                run.answers[index]
                  ? cn('border-white', run.answers[index].correct && 'bg-white')
                  : index === run.at
                    ? 'border-panel-muted bg-panel-muted'
                    : 'border-transparent bg-white/25',
              )}
            />
          ))}
        </div>
        {question ? (
          <Question
            key={`${picked}-${run.at}`}
            set={set}
            question={question}
            number={run.at + 1}
            answered={run.answers.at(run.at)}
            headingRef={headingRef}
            verdictRef={verdictRef}
            onAnswer={answer}
            onNext={() => moveTo(replaceRun({ ...run, at: run.at + 1 }))}
          />
        ) : (
          <Result set={set} answers={run.answers} headingRef={headingRef}>
            {unfinished !== undefined && (
              <button type="button" onClick={() => moveTo({ picked: unfinished, runs })} className={SOLID}>
                {sets[unfinished].name} {sets[unfinished].questions.length}문제 풀기
              </button>
            )}
            <button
              type="button"
              onClick={() => moveTo(replaceRun(NEW_RUN))}
              className={cn(BUTTON, 'border-2 border-white hover:bg-white/10')}
            >
              다시 풀기
            </button>
          </Result>
        )}
      </div>
    </section>
  );
}

/** 글을 고르는 단추에 적는 말 */
function progressNote({ answers }: Run, count: number): string {
  if (answers.length === 0) return `${count}문제`;
  if (answers.length < count) return `${answers.length}문제 풀었다`;
  return `${answers.filter(({ correct }) => correct).length}문제 맞혔다`;
}

const BUTTON = 'inline-flex min-h-[52px] items-center justify-center px-6 text-[17px] font-semibold';
/** 판 위의 흰 단추. 판은 두 화면에서 모두 어둡다 */
const SOLID = cn(BUTTON, 'bg-white text-[#12161b] hover:bg-white/90');

/** 왼쪽에 문제나 점수, 오른쪽에 보기나 틀린 문제. 좁으면 위아래로 쌓인다 */
function Halves({ left, right }: { left: ReactNode; right: ReactNode }) {
  return (
    <div className="mt-7 flex min-h-[470px] flex-wrap gap-x-16 gap-y-6 max-[880px]:mt-[22px] max-[880px]:min-h-0">
      <div className="flex min-w-0 flex-[1_1_420px] flex-col">{left}</div>
      <div className="min-w-0 flex-[1_1_420px]">{right}</div>
    </div>
  );
}

interface QuestionProps {
  set: QuizSet;
  question: QuizQuestion;
  number: number;
  answered: Answered | undefined;
  headingRef: RefObject<HTMLHeadingElement | null>;
  verdictRef: RefObject<HTMLDivElement | null>;
  onAnswer: (value: QuizAnswer) => void;
  onNext: () => void;
}

function Question({ set, question, number, answered, headingRef, verdictRef, onAnswer, onNext }: QuestionProps) {
  const count = set.questions.length;

  return (
    <Halves
      left={
        <>
          <p className="font-number text-[64px] font-semibold leading-none tracking-[-0.03em]">
            {number}
            <span className="ml-[0.4em] text-2xl tracking-normal text-panel-muted">/ {count}</span>
          </p>
          <h2
            ref={headingRef}
            tabIndex={-1}
            className="mt-[18px] text-[clamp(22px,2.3vw,30px)] font-semibold leading-[1.45] tracking-[-0.02em]"
          >
            {question.q}
          </h2>
          {question.type === 'case' && (
            <ul className="mt-5 border-t border-white/25 text-[17px] leading-normal">
              {question.given.map((line) => (
                <li key={line} className="border-b border-white/25 py-2.5">
                  {line}
                </li>
              ))}
            </ul>
          )}
          {/* "이 글" 이라고 묻는 문제가 있어 어느 글인지 늘 보인다 */}
          <p className="mt-auto pt-6 max-[880px]:pt-4">
            <Link
              href={set.href}
              className="-my-[9px] inline-block py-[9px] text-panel-muted underline underline-offset-[5px] hover:decoration-2"
            >
              {set.title}
            </Link>
          </p>
        </>
      }
      right={
        <>
          {question.type === 'blank' ? (
            <BlankForm answered={answered} onAnswer={onAnswer} />
          ) : (
            <Choices question={question} answered={answered} onAnswer={onAnswer} />
          )}
          <div ref={verdictRef} aria-live="polite" className="mt-[22px] scroll-mb-5">
            {answered && (
              <>
                <p className="text-[21px] font-bold">{verdict(question, answered.correct)}</p>
                <p className="mb-5 mt-1.5 text-[17px]">{question.explain}</p>
                <button type="button" onClick={onNext} className={SOLID}>
                  {number < count ? '다음 문제' : '결과 보기'}
                </button>
              </>
            )}
          </div>
        </>
      }
    />
  );
}

interface AnswerProps {
  answered: Answered | undefined;
  onAnswer: (value: QuizAnswer) => void;
}

function Choices({
  question,
  answered,
  onAnswer,
}: AnswerProps & { question: Exclude<QuizQuestion, { type: 'blank' }> }) {
  const isOx = question.type === 'ox';
  const choices: { value: QuizAnswer; text: string }[] = isOx
    ? [
        { value: true, text: 'O' },
        { value: false, text: 'X' },
      ]
    : question.choices.map((text, value) => ({ value, text }));

  return (
    <div className={cn('flex', isOx ? 'gap-3' : 'flex-col gap-2.5')}>
      {choices.map(({ value, text }, index) => {
        const isRight = answered !== undefined && value === question.answer;
        const isWrongPick = answered !== undefined && value === answered.value && !isRight;
        return (
          <button
            key={text}
            type="button"
            aria-label={isOx ? (value ? '맞다' : '틀리다') : undefined}
            aria-disabled={answered !== undefined}
            onClick={() => {
              if (!answered) onAnswer(value);
            }}
            className={cn(
              'flex gap-3 border-2 border-white',
              isOx
                ? 'h-[120px] flex-1 items-center justify-center text-[44px] font-bold'
                : 'min-h-[60px] items-start px-[18px] py-3.5 text-left text-lg font-semibold leading-normal',
              !answered && 'hover:bg-white/10',
              answered && 'cursor-default',
              isRight && 'bg-white text-[#12161b]',
              isWrongPick && 'line-through',
              answered && !isRight && !isWrongPick && 'border-white/25 text-panel-muted',
            )}
          >
            {!isOx && <span className="shrink-0 font-normal tabular-nums">{index + 1}</span>}
            <span>{text}</span>
            {!isOx && isRight && <Mark icon={Check} label="정답" />}
            {!isOx && isWrongPick && <Mark icon={X} label="고른 답" />}
          </button>
        );
      })}
    </div>
  );
}

function Mark({ icon: Icon, label }: { icon: typeof Check; label: string }) {
  return (
    <span className="ml-auto flex h-[27px] shrink-0 items-center">
      <Icon aria-hidden="true" className="size-[22px]" />
      <span className="sr-only">({label})</span>
    </span>
  );
}

function BlankForm({ answered, onAnswer }: AnswerProps) {
  const [typed, setTyped] = useState('');

  // 입력칸을 남겨 두면 폰 자판이 떠 있어 풀이를 가린다
  if (answered) {
    return (
      <p className="flex min-h-[60px] items-center border-2 border-white px-[18px] py-3.5 text-lg leading-normal [overflow-wrap:anywhere]">
        <span className="sr-only">적은 답: </span>
        {answered.value}
      </p>
    );
  }

  return (
    <form
      className="flex gap-2.5"
      onSubmit={(event) => {
        event.preventDefault();
        if (typed.trim()) onAnswer(typed.trim());
      }}
    >
      <input
        value={typed}
        onChange={(event) => setTyped(event.target.value)}
        aria-label="빈칸에 들어갈 말"
        placeholder="빈칸에 들어갈 말"
        className="h-[60px] min-w-0 flex-1 border-2 border-white bg-transparent px-[18px] text-lg placeholder:text-panel-muted"
      />
      <button type="submit" className={SOLID}>
        확인
      </button>
    </form>
  );
}

interface ResultProps {
  set: QuizSet;
  answers: Answered[];
  headingRef: RefObject<HTMLHeadingElement | null>;
  /** 다음에 할 일을 고르는 단추 */
  children: ReactNode;
}

function Result({ set, answers, headingRef, children }: ResultProps) {
  const count = set.questions.length;
  const score = answers.filter(({ correct }) => correct).length;

  return (
    <Halves
      left={
        <>
          <p className="font-number text-[clamp(96px,12vw,160px)] font-semibold leading-[0.9] tracking-[-0.04em]">
            {score}
            <span className="ml-[0.3em] text-[32px] tracking-normal text-panel-muted">/ {count}</span>
          </p>
          <h2 ref={headingRef} tabIndex={-1} className="mt-5 text-[26px] font-semibold leading-[1.45]">
            {score === count ? '모두 맞혔다.' : `${count}문제 가운데 ${score}문제를 맞혔다.`}
          </h2>
          <div className="mt-7 flex flex-wrap gap-2.5">{children}</div>
        </>
      }
      right={
        <>
          {score < count && (
            <>
              <h3 className="border-b-2 border-white pb-3 text-[21px] font-bold">틀린 문제</h3>
              {set.questions.map(
                (question, index) =>
                  !answers[index].correct && (
                    <div key={question.q} className="border-b border-white/25 py-3.5">
                      <p className="text-[17px] font-semibold leading-normal">
                        {index + 1}. {question.q}
                      </p>
                      <p className="mt-1">답: {rightAnswer(question)}</p>
                    </div>
                  ),
              )}
            </>
          )}
          <p className="mt-6">
            <Link
              href={set.href}
              className="-my-[9px] inline-block py-[9px] font-semibold underline underline-offset-[5px] hover:decoration-2"
            >
              글 읽기: {set.title}
            </Link>
          </p>
        </>
      }
    />
  );
}
