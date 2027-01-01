import type { Metadata } from 'next';
import { PageHead } from '@/components/page-head';
import { QuizBoard } from '@/components/quiz/quiz-board';
import { getAllBlogPosts } from '@/lib/blog';
import { quizSets } from '@/lib/quiz-parse';

export const metadata: Metadata = {
  title: '퀴즈',
  description: '투자 인사이트 글에서 낸 퀴즈를 한 문제씩 풀고 바로 풀이를 봅니다.',
};

export default async function QuizPage() {
  const sets = quizSets(await getAllBlogPosts());

  return (
    <div className="mx-auto w-full max-w-page px-gutter pt-11">
      <PageHead title="퀴즈">
        글 {sets.length}편에서 낸 {sets.reduce((sum, { questions }) => sum + questions.length, 0)}문제. 고르면 바로
        풀이가 나온다.
      </PageHead>
      {sets.length > 0 && <QuizBoard sets={sets} />}
    </div>
  );
}
