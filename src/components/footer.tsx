const LINKS = [
  { href: '/search/', label: '검색' },
  { href: '/rss.xml', label: 'RSS' },
  { href: '/sitemap.xml', label: '사이트맵' },
  { href: 'https://blog.advenoh.pe.kr/', label: 'IT 블로그' },
  { href: 'https://www.instagram.com/frank.coffeetime', label: '커피 인스타그램' },
  { href: 'https://www.instagram.com/frank.photosnap', label: '사진 인스타그램' },
];

export function Footer() {
  return (
    <div className="mx-auto w-full max-w-page px-gutter">
      <footer className="mt-[88px] flex flex-wrap items-center justify-between gap-x-10 gap-y-2 border-t pb-10 pt-6 text-[15px] text-muted-foreground">
        <span>© {new Date().getFullYear()} 투자 인사이트 블로그</span>
        <nav aria-label="그 밖의 링크" className="flex flex-wrap gap-x-6">
          {LINKS.map(({ href, label }) => {
            const outside = href.startsWith('https://');
            return (
              <a
                key={href}
                href={href}
                {...(outside && { target: '_blank', rel: 'noopener noreferrer' })}
                className="flex min-h-11 items-center decoration-2 underline-offset-[5px] hover:underline"
              >
                {label}
              </a>
            );
          })}
        </nav>
      </footer>
    </div>
  );
}
