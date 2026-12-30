import Link from 'next/link';
import { getAllCategories } from '@/lib/blog';
import { CATEGORIES } from '@/lib/categories';
import { ChatButton } from '@/components/chat/ChatButton';
import { NavLinks, type NavItem } from '@/components/nav-links';
import { ThemeToggle } from '@/components/theme-toggle';

export async function Header() {
  const counts = new Map((await getAllCategories()).map(({ category, count }) => [category, count]));
  const items: NavItem[] = [
    ...CATEGORIES.map(({ key, label, href }) => ({
      href,
      label,
      count: counts.get(key),
      posts: `/${key.toLowerCase()}/`,
    })),
    { href: '/quiz/', label: '퀴즈' },
    { href: '/series/', label: '시리즈' },
  ];

  return (
    <div className="mx-auto w-full max-w-page px-gutter">
      <header className="group/header flex flex-wrap items-center justify-between gap-x-9 border-b-2 border-foreground py-3 max-[359px]:gap-x-1">
        <Link href="/" className="flex min-h-11 items-center gap-2.5 text-[21px] font-bold tracking-[-0.02em] max-[359px]:text-[19px]">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
            <path d="M2 20.5h20M3 15l5-6 4.5 5L21 3.5" />
          </svg>
          {/* 좁은 화면에서 검색칸이 펼쳐지면 이름이 자리를 내준다 */}
          <span className="max-[880px]:group-has-[form:focus-within]/header:hidden">투자 인사이트</span>
        </Link>

        <NavLinks items={items} />

        <div className="flex items-center gap-1">
          {/* 자바스크립트 없이도 /search/ 로 넘어가는 보통 폼이다 */}
          <form
            action="/search/"
            role="search"
            className="w-[210px] max-[880px]:w-11 max-[880px]:focus-within:w-40"
          >
            <label className="flex h-11 items-center gap-2.5 overflow-hidden border-b border-foreground px-3 focus-within:shadow-[inset_0_-2px_0_var(--foreground)]">
              <svg width="19" height="19" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="shrink-0">
                <circle cx="8.5" cy="8.5" r="6" />
                <path d="M13 13l5 5" />
              </svg>
              <input
                type="search"
                name="q"
                required
                aria-label="글 검색"
                placeholder="종목이나 키워드"
                className="h-10 w-full min-w-0 bg-transparent text-base text-foreground outline-none placeholder:text-faint"
              />
            </label>
          </form>
          <ThemeToggle />
          <ChatButton />
        </div>
      </header>
    </div>
  );
}
