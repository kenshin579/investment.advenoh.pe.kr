'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { PostRow } from '@/components/posts/post-row';
import { SectionHead } from '@/components/section-head';
import { searchPosts } from '@/lib/post-search';
import type { BlogPost } from '@/types/blog';

async function fetchPosts(): Promise<BlogPost[]> {
  const response = await fetch('/data/posts.json');
  if (!response.ok) throw new Error(`posts.json ${response.status}`);
  const posts: BlogPost[] = await response.json();
  return posts.filter((post) => !post.stub).sort((a, b) => b.date.localeCompare(a.date));
}

/** /search/?q=… 의 결과. 글 전체가 든 posts.json 은 찾는 말이 있을 때만 받는다 */
export function SearchResults() {
  const query = useSearchParams().get('q')?.trim() ?? '';
  const [posts, setPosts] = useState<BlogPost[] | null>(null);
  const [failed, setFailed] = useState(false);
  const waiting = query !== '' && !posts && !failed;

  useEffect(() => {
    if (!waiting) return;
    let gone = false;
    fetchPosts().then(
      (loaded) => !gone && setPosts(loaded),
      () => !gone && setFailed(true),
    );
    return () => {
      gone = true;
    };
  }, [waiting]);

  const found = posts ? searchPosts(posts, query) : [];

  return (
    <>
      <form action="/search/" role="search" className="mt-7 flex max-w-[640px]">
        <input
          key={query}
          type="search"
          name="q"
          required
          defaultValue={query}
          aria-label="찾는 말"
          placeholder="종목이나 키워드"
          className="h-14 min-w-0 flex-1 border-2 border-r-0 border-foreground bg-transparent px-4 text-xl text-foreground placeholder:text-faint"
        />
        <button type="submit" className="h-14 shrink-0 bg-primary px-6 font-semibold text-primary-foreground">
          찾기
        </button>
      </form>

      <div aria-live="polite" className="pt-14">
        {query === '' && <p className="text-muted-foreground">제목과 본문, 태그에서 찾는다. 낱말을 여러 개 적으면 모두 들어 있는 글만 보인다.</p>}
        {waiting && <p className="text-muted-foreground">글을 찾고 있다.</p>}
        {failed && (
          <p>
            글을 받아 오지 못했다.{' '}
            <button
              type="button"
              onClick={() => setFailed(false)}
              className="py-2.5 font-semibold underline underline-offset-[5px] hover:decoration-2"
            >
              다시 받기
            </button>
          </p>
        )}
        {posts && query !== '' && (
          <SectionHead title={found.length > 0 ? `‘${query}’ 글 ${found.length}편` : `‘${query}’ 글이 없다`} />
        )}
      </div>
      {found.map((post) => (
        <PostRow key={post.slug} post={post} />
      ))}
    </>
  );
}
