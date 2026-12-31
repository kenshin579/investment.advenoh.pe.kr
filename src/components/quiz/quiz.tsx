'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { isBlankCorrect, type QuizQuestion } from '@/lib/quiz';

interface QuizProps {
  questions: QuizQuestion[];
  /** 글의 첫 퀴즈에만 'quiz' 가 들어온다. /quiz 목록 카드의 앵커 대상 */
  id?: string;
}

/**
 * 문항별 응답 상태. null 이면 아직 안 풂.
 * value 의 실제 타입은 문항 유형에 종속된다 (mcq/case → number, ox → boolean,
 * blank → string). submit 호출부가 항상 문항 유형에 맞는 값을 넣는다는
 * 불변식에 기대며, QuestionCard 의 `as number` / `as boolean` 캐스팅이 이를 전제한다.
 */
type Answer = { value: number | boolean | string; correct: boolean } | null;

export function Quiz({ questions, id }: QuizProps) {
  const [answers, setAnswers] = useState<Answer[]>(() => questions.map(() => null));
  const [resetKey, setResetKey] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // #quiz 로 들어온 사람은 브라우저가 이 자리로 옮겨 주지만, 그 뒤에 퀴즈 위쪽의
    // mermaid 다이어그램이 클라이언트에서 늦게 그려지면서 퀴즈를 아래로 밀어낸다.
    // 실측: 다이어그램이 4개인 글은 한 번만 옮기면 458px 어긋났다.
    // 그래서 문서 크기가 변할 때마다 다시 맞춘다.
    //
    // 다만 독자의 스크롤을 빼앗으면 안 되므로, 실제 입력(휠·터치·키)이 한 번이라도
    // 들어오면 즉시 손을 뗀다. 늦게 오는 렌더를 무한정 기다리지 않도록 시간 상한도 둔다.
    if (typeof window === 'undefined' || id !== 'quiz' || window.location.hash !== '#quiz') {
      return;
    }
    const el = rootRef.current;
    if (!el) return;

    const USER_INPUT = ['wheel', 'touchstart', 'keydown'] as const;
    const observer = new ResizeObserver(() => el.scrollIntoView());
    let timer: ReturnType<typeof setTimeout>;

    const stop = () => {
      observer.disconnect();
      clearTimeout(timer);
      USER_INPUT.forEach((e) => window.removeEventListener(e, stop));
    };

    el.scrollIntoView();
    observer.observe(document.body);
    USER_INPUT.forEach((e) => window.addEventListener(e, stop, { passive: true }));
    timer = setTimeout(stop, 3000);

    return stop;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const answeredCount = answers.filter((a) => a !== null).length;
  const score = answers.filter((a) => a?.correct).length;
  const finished = answeredCount === questions.length;

  const submit = (index: number, value: number | boolean | string, correct: boolean) => {
    setAnswers((prev) => {
      if (prev[index] !== null) return prev; // 답 변경 불가
      const next = [...prev];
      next[index] = { value, correct };
      return next;
    });
  };

  const reset = () => {
    setAnswers(questions.map(() => null));
    setResetKey((k) => k + 1); // 전 문항 리마운트 → BlankInput 로컬 상태도 초기화
  };

  return (
    <div id={id} ref={rootRef} className="max-w-[720px] scroll-mt-8 border-t-2 border-foreground">
      {questions.map((question, i) => (
        <QuestionCard
          key={`${resetKey}-${i}`}
          index={i}
          question={question}
          answer={answers[i]}
          onSubmit={submit}
        />
      ))}

      {finished && (
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 bg-panel px-6 py-5 text-panel-foreground [&_:focus-visible]:outline-white">
          <p className="text-[21px] font-bold">
            {questions.length}문제 가운데 {score}문제를 맞혔다
          </p>
          <button type="button" onClick={reset} className={cn(BUTTON, 'border-2 border-white hover:bg-white/10')}>
            다시 풀기
          </button>
        </div>
      )}
    </div>
  );
}

const BUTTON = 'min-h-11 px-5 py-2 font-semibold';

interface QuestionCardProps {
  index: number;
  question: QuizQuestion;
  answer: Answer;
  onSubmit: (index: number, value: number | boolean | string, correct: boolean) => void;
}

function QuestionCard({ index, question, answer, onSubmit }: QuestionCardProps) {
  const done = answer !== null;

  return (
    <div className="border-b py-7">
      <p className="flex gap-3 text-[19px] font-semibold leading-[1.5]">
        <span className="shrink-0 tabular-nums text-muted-foreground">{index + 1}</span>
        <span>{question.q}</span>
      </p>

      {question.type === 'case' && (
        <ul className="mt-4 bg-muted px-6 py-[18px] text-base">
          {question.given.map((line, i) => (
            <li key={i}>{line}</li>
          ))}
        </ul>
      )}

      <div className="mt-4">
        {(question.type === 'mcq' || question.type === 'case') && (
          <ChoiceList
            choices={question.choices}
            correctIndex={question.answer}
            selected={done ? (answer.value as number) : null}
            onSelect={(choice) => onSubmit(index, choice, choice === question.answer)}
            numbered
          />
        )}

        {question.type === 'ox' && (
          <ChoiceList
            choices={['O', 'X']}
            correctIndex={question.answer ? 0 : 1}
            selected={done ? ((answer.value as boolean) ? 0 : 1) : null}
            onSelect={(choice) => onSubmit(index, choice === 0, (choice === 0) === question.answer)}
            row
          />
        )}

        {question.type === 'blank' && (
          <BlankInput
            label={question.q}
            done={done}
            value={done ? String(answer.value) : ''}
            onSubmit={(input) => onSubmit(index, input, isBlankCorrect(input, question.answer))}
          />
        )}
      </div>

      <div aria-live="polite">
        {done && (
          <div className="mt-4 border-l-4 border-foreground pl-5 text-base">
            <p className="font-bold">{answer.correct ? '맞았다' : `틀렸다. 답은 ${answerText(question)}`}</p>
            <p className="mt-1">{question.explain}</p>
          </div>
        )}
      </div>
    </div>
  );
}

/** "틀렸다. 답은" 뒤에 붙는 말 */
function answerText(question: QuizQuestion): string {
  switch (question.type) {
    case 'ox':
      return `${question.answer ? 'O' : 'X'}다`;
    case 'blank':
      return `"${question.answer[0]}"`;
    default:
      return `${question.answer + 1}번이다`;
  }
}

interface ChoiceListProps {
  choices: string[];
  correctIndex: number;
  selected: number | null; // null 이면 미응답
  onSelect: (index: number) => void;
  row?: boolean;
  /** 보기 앞에 번호를 붙인다. O/X 처럼 보기가 자명한 유형에는 쓰지 않는다 */
  numbered?: boolean;
}

function ChoiceList({ choices, correctIndex, selected, onSelect, row, numbered }: ChoiceListProps) {
  const done = selected !== null;
  return (
    <div className={cn('flex gap-2', !row && 'flex-col')}>
      {choices.map((choice, i) => {
        const isCorrect = done && i === correctIndex;
        const isWrongPick = done && i === selected && i !== correctIndex;
        return (
          <button
            key={i}
            type="button"
            aria-disabled={done}
            onClick={() => {
              if (!done) onSelect(i);
            }}
            className={cn(
              'flex min-h-11 items-start gap-2.5 border border-faint px-4 py-2 text-left text-base',
              row && 'h-14 w-24 items-center justify-center text-[22px] font-bold',
              !done && 'hover:border-foreground hover:bg-accent',
              done && 'cursor-default',
              isCorrect && 'border-primary bg-primary font-semibold text-primary-foreground',
              isWrongPick && 'border-foreground line-through',
              done && !isCorrect && !isWrongPick && 'border-border text-muted-foreground'
            )}
          >
            {/* 보기가 두 줄로 접힐 때 둘째 줄이 번호 아래로 흐르지 않는다 */}
            {numbered && <span className="shrink-0 tabular-nums">{i + 1}.</span>}
            <span>{choice}</span>
            {isCorrect && (
              <span className="ml-auto flex h-[1.7em] items-center">
                <Check aria-hidden="true" className="size-5" />
                <span className="sr-only">(정답)</span>
              </span>
            )}
            {isWrongPick && (
              <span className="ml-auto flex h-[1.7em] items-center">
                <X aria-hidden="true" className="size-5" />
                <span className="sr-only">(고른 답)</span>
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

interface BlankInputProps {
  /** 스크린 리더용 접근 가능한 레이블. 문항 텍스트(question.q)를 그대로 쓴다 */
  label: string;
  done: boolean;
  value: string;
  onSubmit: (input: string) => void;
}

function BlankInput({ label, done, value, onSubmit }: BlankInputProps) {
  const [input, setInput] = useState('');
  const submit = () => {
    const trimmed = input.trim();
    if (trimmed) onSubmit(trimmed);
  };
  return (
    <div className="flex gap-2">
      <input
        value={done ? value : input}
        readOnly={done}
        aria-label={label}
        placeholder="답을 입력하세요"
        className={cn(
          'min-h-11 w-full max-w-64 border border-faint bg-transparent px-4 text-base placeholder:text-faint',
          done && 'cursor-default border-border'
        )}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter') submit();
        }}
      />
      {!done && (
        <button type="button" onClick={submit} className={cn(BUTTON, 'bg-primary text-primary-foreground')}>
          확인
        </button>
      )}
    </div>
  );
}
