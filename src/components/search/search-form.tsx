/** 화면 안의 큰 검색칸. 자바스크립트 없이도 /search/ 로 넘어가는 보통 폼이다 */
export function SearchForm({ query }: { query?: string }) {
  return (
    <form action="/search/" role="search" className="mt-6 flex max-w-[640px]">
      <input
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
  );
}
