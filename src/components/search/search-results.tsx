'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { PostRow } from '@/components/posts/post-row';
import { SearchForm } from '@/components/search/search-form';
import { TagTable } from '@/components/search/tag-table';
import { SectionHead } from '@/components/section-head';
import { searchPosts } from '@/lib/post-search';
import { hasTag, type TagCount } from '@/lib/tags';
import type { BlogPost } from '@/types/blog';

async function fetchPosts(): Promise<BlogPost[]> {
  const response = await fetch('/data/posts.json');
  if (!response.ok) throw new Error(`posts.json ${response.status}`);
  const posts: BlogPost[] = await response.json();
  return posts.filter((post) => !post.stub).sort((a, b) => b.date.localeCompare(a.date));
}

interface SearchResultsProps {
  /** 찾는 말이 없을 때 고르게 하는 태그 */
  tags: TagCount[];
}

/**
 * /search/?q=… 는 낱말로, /search/?tag=… 는 태그로 찾은 글이다. 둘 다 없으면 태그를 보여 준다.
 * 글 전체가 든 posts.json 은 찾을 때만 받는다.
 */
export function SearchResults({ tags }: SearchResultsProps) {
  const params = useSearchParams();
  const tag = params.get('tag')?.trim() ?? '';
  const query = tag || (params.get('q')?.trim() ?? '');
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

  const found = posts ? (tag ? posts.filter((post) => hasTag(post, tag)) : searchPosts(posts, query)) : [];
  const what = tag ? `‘${tag}’ 태그가 붙은 글` : `‘${query}’ 글`;

  return (
    <>
      <SearchForm key={query} query={query} />

      {query === '' ? (
        <section className="pt-14">
          <SectionHead title="자주 쓴 태그" />
          <TagTable tags={tags} />
        </section>
      ) : (
        <div aria-live="polite" className="pt-14">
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
          {posts && (
            <SectionHead
              title={found.length > 0 ? `${what} ${found.length}편` : `${what}이 없다`}
              more={{ href: '/search/', label: tag ? '태그 다시 고르기' : '태그에서 고르기' }}
            />
          )}
        </div>
      )}
      {found.map((post) => (
        <PostRow key={post.slug} post={post} />
      ))}
    </>
  );
}
