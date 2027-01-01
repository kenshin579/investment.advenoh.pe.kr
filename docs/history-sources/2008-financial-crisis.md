# 글로벌 금융위기 - 미국 집값이 꺾이고 전 세계 신용이 얼어붙기까지

글은 `contents/history/2008-financial-crisis/` 에 있다. 적는 법과 이름의 뜻은 [README](README.md)에 있다.

## 문장마다의 근거

fcic2 = 금융위기조사위원회 보고서 (fcic.pdf 를 숫자가 살아 있게 다시 옮긴 것. `## pdf N` 이 쪽)
### 첫 그림
- 서브프라임 대출 4,499건, 씨티그룹, 2006년, 층 19개 | fcic2 "originated and sold 4,499 subprime mortgages to Citigroup … divided into 19 tranches"
- 층의 크기 AAA 77.9, AA 10.3, A 4.6, BBB 3.2, BB 2.6, 무등급 1.4% | fcic2 그림 7.2 의 금액(백만 달러)을 data 에서 합침. pdf 145쪽 그림을 눈으로 확인
- 손실은 아래층부터 | fcic2 "the most junior tranche, called the equity, residual, or first-loss tranche"
- 다시 나눈 증권의 80%가 AAA | fcic2 "Approximately 80% of these CDO tranches would be rated triple-A"
- 손실 6% 일 때 BBB −63%, 다시 나눈 AAA −53%, 원래 AAA 0 | data "손실 6". 단순화한 점은 .s 에 적음
- 실제 평균 10% | ospina 표 5 "Subprime 1,196.0 119.1 10.0"
### 용어
- 서브프라임 | fcic2 각주(2001년 감독 지침 인용) "weakened credit histories that include payment delinquencies". 이자 | fcic2 월리슨 의견 "generally bore higher interest rates"
- BBB 가 투자등급의 맨 아래, BB 부터 투기등급 | fcic2 "three were BBB (the lowest investment-grade rating), and two were BB, or junk"
- 부채담보부증권 | fcic2 "low investment-grade tranches, largely rated BBB or A … repackage them into the new securities—CDOs"
- 40배의 뜻 | fcic2 "for every $40 in assets, there was only $1 in capital"
- 레포, 하루짜리 | ball "short-term borrowings of cash with securities as collateral", fcic2 "renewed each and every day"
- 머니마켓펀드 | fcic2 "depositors considered these funds almost as safe as deposits in a bank or thrift". 1달러 | bernanke20090821a(valukas.txt) "net asset value had fallen below $1 per share"
### 숫자로 요약
- −56.8%, 1565.15, 676.53 | data. 집값 −27.4%, 184.607 → 133.985 | data CSUSHPINSA. 실업률 10.0(2009-10), 5.0(2007-12) | data UNRATE
- 489곳 = 25+140+157+92+51+24, 2005·2006년 0 | api_fail (FDIC API, RESTYPE=FAILURE), BKFTTLA641N 도 0
- 자산별 +25.1 +23.9 −41.4 −46.8 −55.2 −81.6 | data "고점→저점" (야후 배당 조정값, FRED 유가)
### 집값
- 112%, 2017-01 회복 | data. 61% → 97% | frh_greatrec "Mortgage debt of US households rose from 61 percent of GDP in 1998 to 97 percent in 2006"
- 서브프라임 비중 13개 값 | fcic2 그림 5.2 (pdf 99쪽, 눈으로 확인) "Subprime share of entire mortgage market". 의회가 만든 위원회 | fcic2 "established as part of the Fraud Enforcement and Recovery Act (Public Law 111-21) passed by Congress"
- 묶어 팔기, 수요, 집값 | frh_subprime "lenders who funded mortgages by repackaging them into pools that were sold to investors", "The resulting demand bid up house prices"
- 정점 뒤 | frh_subprime "When house prices peaked, mortgage refinancing and selling homes became less viable means of settling mortgage debt and mortgage loss rates began rising … In April 2007, New Century Financial Corp."
### AAA
- 팔기 어려운 층, 약 80%, 7,000억 달러 | fcic2 "the tranches that had become harder to sell", "Between 2003 and 2007 … nearly $700 billion in CDOs"
- 0.4, 51.4, 78.7, 10.0 | ospina 표 5 (2013-12, 2008년까지 발행분)
- 55, 80, BBB 91, 727건, 1999~2007 | cordell 표 12 "Senior AAA 768 55%", "Junior AAA 1072 80%", "BBB 876 91%", "727 publicly traded SF ABS CDOs were issued between 1999 and 2007". 이미 난 손실은 추정의 71%
- 2,000억~3,000억 달러, 14조 달러 | fcic2 "would total $200 to $300 billion; so far, by 2010, the figure has turned out not to be much more than that", "small in relation to the $14 trillion U.S. economy, the losses had a disproportionate impact". Alt-A 의 뜻 | fcic2 "characteristics riskier than prime loans, to borrowers with strong credit"
- 방아쇠와 취약점 | bern_fcic "essential to distinguish between triggers … and vulnerabilities", "the system's vulnerabilities, together with gaps in the government's crisis-response toolkit, were the principal explanations"
### 자기자본과 단기 빚
- 40배, 3% | fcic2 "By one measure, their leverage ratios were as high as 40 to 1 … Less than a 3% drop in asset values could wipe out a firm"
- 회사별 배수 | fcic2 pdf 94 (웰스파고 16~17, JP모건 20~22, 뱅크오브아메리카 27, 씨티 32·장부 밖 포함 48, 골드만 32, 모건스탠리·리먼 40, 패니·프레디 75), 베어스턴스 "By November 2007 … nearly 38 to 1"
- 700억 달러 하루짜리 | fcic2 "borrowing as much as $70 billion in the overnight market". 현금 180억 → 20억 | fcic2 "Monday, March 10, with approximately $18 billion in cash reserves", "by March 13 the liquidity pool had fallen to $2 billion"
- 129억 달러, 16일, 주당 2달러 | fcic2, frh_support
- 리저브 프라이머리 7억 8,500만, 9월 16일, 3,490억 달러 | fcic2 "$785 million", "Tuesday, September 16 … broke the buck", "Within a week, investors in prime money market funds … withdrew $349 billion"
- TED 4.58, 2.42, 1~7월 평균 0.51, 기록 기간 | data TEDRATE
### 장면 (종가와 등락률은 모두 data "장면")
- 고점→리먼 전 −20.0, 그 뒤 −46.0, 내린 점수의 64.7%가 리먼 뒤 | data
- BNP 세 펀드, 22억 달러, 2주 안 되어 20% | fcic2 "suspended redemptions from three investment funds that had plunged 20% in less than two weeks. Total assets in those funds were $2.2 billion". 연준·유럽중앙은행 8/10 | fcic2. 1,900억 달러, 20% | fcic2 "In August alone … shrank by $190 billion, or 20%"
- 9/18 4.75% | fed_070918. 침체 12월 | nber2008. 10년물 4.67 | data
- 베어스턴스 290억 달러, 팔기 어려운 자산 | frh_support "purchase illiquid assets … a loan of approximately $29 billion". 3/18 2.25% | openmarket. +12.0% | data
- 리먼 1:45, 메릴린치, 9/7 패니·프레디, AIG 850억 | fcic2, fed_080916 "lend up to $85 billion"
- 205 대 228, 263 대 171, 부시 서명 10/3 | fcic2. 워싱턴뮤추얼 3,070억, 9/25 | fcic2. 1934~2026 가장 큰 파산 | api_max (파산을 자산 순서로 정렬)
- 10/10 까지 한 주 −18.2, 10/13 +11.58 은 1940~2026 1위 | data. 여섯 중앙은행 10/8 | fed_081008. 아홉 대표, 2,500억 달러 | fcic2 "Paulson summoned the firms' chief executives to Washington on Columbus Day, October 13 … $250 billion from TARP". 11/20 은 10/13 보다 −25.0 | data
- VIX 80.86, 넘은 첫 날 2020-03-16 | data. 씨티 3,060억, 11/23 | frh_support. +24.2 | data
- 3월 실업률 8.7, Baa 8.29 | data. 3/18 1조 7,500억 | fomc_090318 (1.25조+2,000억+3,000억)
- 19곳, 5월 7일 오후 5시 | scap "nation's 19 largest bank holding companies", "For release at 5:00 p.m." 침체 끝 2009-06 | nber2010. +68.6 | data
### 정책
- 5.25 → 0~0.25, 날짜 | openmarket, DFEDTAR. Baa 6.57 → 9.54, 10년물 2.08, 차이 6.16(1986~2026 1위) | data
- 경매 대출(2007-12), 중앙은행 14곳, 5,860억 달러(2008-12-04) | frh_credit
- 아홉 곳 2010-12 까지 상환 | fcic2 "By December 2010, all nine companies … had fully repaid the government"
- 5,000억, 1,000억 | fomc_081125. 양적완화 | frh_greatrec "the first in a series of large-scale asset purchase … known more popularly as quantitative easing"
- 도드·프랭크법 2010-07-21 | doddfrank. 연준 자산 9,257억 → 2조 2,500억, 담보대출 금리 6.04 → 5.10 | data WALCL, MORTGAGE30US
### 국채와 금
- GLD −22.1, S&P −6.3, TLT 12/30 부터 2009년 말까지 −23.4, S&P 저점부터 연말 +64.8 | data
- 유가 145.31 → 30.28, 물가 1년 상승률 음수 2009-03~10, 그 앞은 1955-08 | data
### 한국
- 김경수의 설명 | kim_bok "substantial cushion of official reserves … very limited exposure to toxic assets originating in Western banks … as global deleveraging intensified … foreigners began to repatriate their funds"
- 961억 → 1,467억 달러 | kim_bok 표 1 Banks (short-term) 96.1, 146.7. 590억 | "Even though the Korean government guaranteed banking sector debts, lenders withdrew 59 billion dollars", "not able to roll over its short-term debt"
- 환율과 코스피 값 | data. 10월 30일 새벽, 300억 달러 | korea_kr, swap_korea
- 외환스와프 시장 분석 | bis_kr 초록 "use of the Fed swap line was very effective … whereas the provision of funds using its own foreign reserves was not"
- 기준금리 5.25 → 2.00, 여섯 번 | bok_swap 표, kim_bok "on six occasions, by 3.25 percent overall"
### 논쟁
- 찬성 6, 반대 4 | fcic2 pdf 9 "COMMISSIONERS VOTING TO ADOPT THE REPORT". 2011년 1월 | fcic2 표지
- 다수 | fcic2 "this financial crisis was avoidable", "widespread failures in financial regulation and supervision", "excessive borrowing, risky investments, and lack of transparency", "collapsing mortgage-lending standards"
- 헤네시 등 | fcic2 "ten causes that are essential", "A credit bubble appeared in both the United States and Europe"
- 월리슨 | fcic2 "the sine qua non of the financial crisis was U.S. government housing policy, which led to the creation of 27 million subprime and other risky loans"
- 테일러 | taylor2009 "monetary excesses were the main cause of that boom and the resulting bust"
- 버냉키 | bern2010hb "only a small portion of the increase in house prices … can be attributed to the stance of U.S. monetary policy", "the best response to the housing bubble would have been regulatory, not monetary"
- 리먼 왼쪽 | bern081007 "Such collateral was not available in this case", "neither the Treasury nor the Federal Reserve had the authority to commit public money in that way". valukas.txt(버냉키 2009-08-21) "available collateral fell well short"
- 리먼 오른쪽 | ball "contains no evidence that they examined the adequacy of Lehman's collateral", "ample collateral", "even though he had no legal authority over the Fed's lending decisions", "political considerations were important, and that policymakers did not fully anticipate the damage"
- 위원회의 결론, 다이먼 | fcic2 pdf 372, 371 "After the fact, they justified their decision by stating that the Federal Reserve did not have legal authority", "the crisis would have unfolded along a different path, but it probably would have unfolded"
### 본전
- 세 가지 회복 시점, 지수 다섯의 고점·저점·회복일 | data "본전", "지수"
- 침체 18개월, 2차 대전 뒤 가장 김 | frh_greatrec "It was also the longest, lasting eighteen months", nber 표(뒤의 2020년 침체는 2개월)
- 일자리 −869만, 2014-05, 실업률 5.0% 2015-09 | data PAYEMS, UNRATE
### 헷갈리기 쉬운 점, 차이
- −50.8% | data 본전 값만 저점 49.2. 9/12 −20.0%, 12/1 −47.9% | data
- 73% | fcic2 "Of all mortgage-backed securities it had rated triple-A in 2006, Moody's downgraded 73% to junk"
- 발표 날짜 | nber2008, nber2010. 비용 290억·250억 | fcic2 "TARP would wind up costing about $29 billion … CBO put its cost at $25 billion"
- 집값 30%, 5분의 1 | frh_greatrec2, frh_greatrec. 국내총생산 4.3% | frh_greatrec2 "based on data as of October 2013". 4.0% | data GDPC1 (2008년 2분기 고점부터). 금 월말 971.5 → 730.75 | data

## 글을 쓰지 않은 쪽이 다시 맞춘 기록

본문 약 180문장과 page.js 의 장면 글 약 40문장, 그래프 이름표, index.md 를 모두 보았다. 숫자는 `v/calc.py`(내가 따로 쓴 코드)로 `data/*.csv` 와 `src/etf_*.csv` 에서 다시 계산했다. 쪽 번호는 fcic2.txt 의 `## pdf N`.

### 고친 것 (전 → 후 | 근거)
- 장면 1 "시장은 1,900억 달러, 20% 줄었다" → "1,900억 달러 줄었다" | 보고서(pdf 280)는 "$190 billion, or 20%"라고 적었지만 data/ABCOMP 로 재면 2007-08-01 1조 2,229억 → 08-29 1조 315억, −1,914억(−15.7%)이다. 금액만 맞고 비율은 맞지 않아 비율을 뺐다
- 장면 8 "기준금리는 석 달 전부터 0~0.25%였다" → "2008년 12월 16일부터" | 3월 9일까지 석 달이 안 된다. DFEDTARU 첫 날 2008-12-16
- 장면 3 "주말 사이 팔렸다", 장면 4 메릴린치 "팔렸다" → "팔리기로 했다" | pdf 319 "publicly announced a deal to buy", pdf 384 "the just-announced Bank of America acquisition wouldn't close for another three and a half months"
- 장면 5 "워싱턴뮤추얼이 문을 닫았다" → "파산해 은행 사업이 JP모건에 넘어갔다" | pdf 394 "JP Morgan paid $1.9 billion to acquire WaMu's banking operations from the FDIC on the same day"
- 2009-03-18 매입 "국채 3,000억 달러를 더해 모두 1조 7,500억" → "한도를 1조 2,500억과 2,000억으로 늘리고 국채 3,000억을 더해" | 앞의 5,000억+1,000억에 3,000억만 더하면 9,000억이라 셈이 안 맞아 보였다. fomc_090318 "$1.25 trillion … $200 billion … $300 billion"
- 2008-11-25 "어치를 사겠다" → "까지 사겠다" | fomc_081125 "up to $100 billion", "up to $500 billion"
- 버냉키 "서브프라임 손실은 방아쇠였고" → "방아쇠 가운데 가장 두드러진 것이었고" | bern_fcic "the most prominent trigger of the crisis, they were by no means the only one"
- 제목 "대출 손실만으로는 위기의 크기가 설명되지 않는다" → "경제 규모에 견주면 대출 손실은 작았다" | 월리슨은 대출 손실이 위기를 모두 설명한다고 봤다(pdf 480 "fully account for"). 위원회가 적은 사실(pdf 256 "small in relation to the $14 trillion U.S. economy")만 남겼다
- 제목 "방아쇠와 취약점은 다르다" → "버냉키는 방아쇠와 취약점을 나눠 봤다" | 한 사람의 설명이다
- 리먼 왼쪽 "사들일 민간 회사를 찾았지만 나서는 곳이 없었다" → "사거나 자본을 대게 하려 했지만 이뤄지지 않았다" | bern081007 "Attempts to organize a consortium of private firms to purchase or recapitalize Lehman were unsuccessful". 바클리스가 살 뻔했다(ball 7쪽)
- 리먼 오른쪽 "피해를 얕잡아 봤다" → "피해를 다 내다보지 못했다", "정치적 반대를 의식했고" → "정치적 고려가 컸고" | ball 5쪽 "political considerations were important, and that policymakers did not fully anticipate the damage"
- 리먼 아래 글 "조사위원회 보고서는 …" → "찬성한 6명의 결론은 …", 헤네시 등 세 위원의 의견을 더함 | 보고서 안에서도 갈린다. pdf 372 는 다수의 결론이고, pdf 463~464 반대 의견은 "there was no legal and viable course of action … In this case, that is what happened"
- 다이먼 "이어졌을 것" → "아마 벌어졌을 것" | pdf 371 "but it probably would have unfolded"
- 제목 "통화스와프 소식에 환율이 하루 12% 내렸다" → "통화스와프를 발표한 날" | 하루 움직임의 까닭을 따로 밝힌 자료가 없다(같은 날 미국 금리 인하도 있었다). −12.4%는 DEXKOUS
- 국제결제은행 연구 "시장을 가라앉히는 데" → "혼란을 줄이는 데" | bis_kr "alleviating dislocations"
- 김경수의 글이 개인 의견임을 적음 | kim_bok "do not necessarily reflect those of the Bank of Korea"
- "은행 부문"에 외국 은행의 한국 지점이 들어 있음을 적음 | kim_bok 주 3
- "그런 증권을 모아 다시 나눈" → "주택저당증권 등을 모아", 초기에는 다른 자산을 많이 섞었다고 적음 | cordell 9쪽 "SF ABS CDOs issued in 1999 and 2000 were truly multi-sector … only 21%", "By 2006 … effectively subprime CDOs"
- 퀴즈 1번(BBB 를 모은 증권의 AAA 층이 무너진 까닭)의 답이 본문에 없었다 → 코델 등의 설명 한 문장을 더함 | cordell 7쪽(pdf 8쪽) "need to reach only 8% … before the BBB-rated bonds are completely written down", "highly correlated with each other by design"
- 용어 "환매조건부채권"이 본문에 한 번도 안 나왔다 → 베어스턴스 문장에 넣음 | pdf 310 "borrowing short-term in the repo market; it borrowed between $50 and $70 billion overnight"
- 첫 그림 "실제 평균 10%"에 "대출의 손실률과 꼭 같지는 않다"를 더함 | ospina 표 5 는 증권 원금의 손실률이다
- "낮은 층은 사려는 곳이 적었다" → "팔기 어려웠다" | pdf 156 "harder to sell"
- "유가는 다섯 달 남짓" → "여섯 달이 안 되어" | 7월 3일 → 12월 23일, 5개월 20일
- "낙폭이 절반이었다" → "절반쯤" | 27.5 / 56.8 = 48%
- 패니메이·프레디맥에 "주택금융기관인"을 붙임(설명 없이 먼저 나왔다). 국내총생산 "지금 자료" → "2026년 말에 받은 자료로 2008년 2분기 고점부터"
- index.md 의 summary "서브프라임 부실이 리먼 파산으로 번지며" → "서브프라임 손실에서 시작된 위기가 리먼 파산 뒤 전 세계로 번지며" | valukas(2009-08-21 연설) "also began to affect countries that had thus far escaped its worst effects". 퍼센트는 없다
- index.md 참고 자료에 빠졌던 FDIC "자산이 큰 차례" 주소를 더함(워싱턴뮤추얼이 가장 큰 파산이라는 문장의 근거)

### 특히 보라고 한 것
- 통화스와프 연구: 본문 PDF 는 여전히 열리지 않는다(소개 화면만 온다). 같은 지은이의 국제결제은행 연구보고서 344호 요약(src/v_bis344.txt)도 같은 결론이라 문장을 남겼다
- CDO AAA 55~80%: cordell 15쪽 본문 "senior AAA … 55%", "junior AAA … 80%"와 맞다. 추정임과 재는 법이 다름을 글에 적어 두었다
- 배수: pdf 94 와 모두 맞다. 웰스파고 16~17, JP모건 20~22 는 2000~2007년 범위라고 글에 적혀 있다
- 부탁받은 날짜와 금리 변경은 모두 맞다. 자본 투입은 10월 13일에 아홉 회사에 설명했고 같은 보고서(pdf 403)는 다른 대책을 이튿날 발표했다고 적었다
- 코스피 −54.5%, 나스닥 −55.6%(둘 다 일별), 금 −22.1%(GLD 일별)와 −24.8%(월말), 489곳(2008~2013, 파산만) 모두 맞다

### 확신이 덜한 것
- 첫 그림의 "실제 평균 10%"는 증권 원금의 손실률을 대출 손실률 자리에 놓은 단순화다. 글에 밝혔다
- "1940년부터 가장 많이 오른 날"은 토요일 값이 빠진 sp500_daily 로 셌다. 1940~1952년 월요일은 이틀 치다
- 워싱턴뮤추얼이 "가장 큰 파산"인 것은 물가를 고치지 않은 자산 금액으로 잰 것이다

## 예전 글에서 고친 것

- 제목 "신용이 얼어붙은 18개월" → 18개월은 NBER 이 정한 경기 침체의 길이(2007-12~2009-06)다. 신용 시장은 2007년 8월부터 흔들렸고(자산담보부 기업어음, TED 스프레드) 기간이 다르다 → 제목을 바꿨다. nber.txt, frh_greatrec.txt, TEDRATE
- "나스닥 −46.5%, 코스피 −43.1%"를 S&P 500 −56.8%와 한 표에 놓고 "나스닥이 오히려 덜 빠졌다"고 적었다 → S&P 500 만 일별이고 나머지는 월 단위 값이다. 일별로 똑같이 재면 나스닥 −55.6%(2007-10-31~2009-03-09), 코스피 −54.5%(2007-10-31~2008-10-24)로 세 지수가 거의 같다 → data.py "지수". 마무리의 "2008년에는 −46%였다"도 같은 잘못이다
- "당연한 결과다. 무너진 자리가 다르니 지수별 피해도 달랐다" → 위의 잘못된 비교에서 나온 설명이다 → 뺐다
- "금은 2008년 9월 885달러에서 12월 870달러로 잠깐 밀린다" → 그 사이 10월 말에 730.75달러까지 내렸다. 2월 말 971.5달러에서 24.8% 내린 것이고, GLD 로는 10-09~11-12 에 22.1% 내렸다 → LBMA 월말 값, 야후 GLD
- "현금이 급하면 오르던 자산부터 판다" → 근거 자료가 없는 동기 설명이다 → 뺐다
- "대공황 때는 위험자산에서 안전자산으로 옮겨 가는 일이 지금 같은 방식으로 작동하지 않았다", "대공황 때는 채권이 거의 움직이지 않아 별 도움이 안 됐다" → 1930~1932년 미국 10년물 국채는 이자까지 +10.8%였고 단기 국채 금리는 4.58%에서 0.34%로 떨어졌다 → 1929 글의 facts.md. 가져오지 않았다
- "회복은 5.4년"만 적었다 → 월평균으로 값만 잰 것이다. 일별로는 2013-03-28(1569.19), 배당을 다시 투자하면 2012년 8월(4년 10개월)이다 → data.py "본전"
- "차이를 만든 건 대응 속도라고 본다. 2000년에는 금리를 내렸지만 거기까지였다" → 회복 속도의 까닭을 댄 자료가 없다 → 뺐다
- "2008년 11월 … 사겠다고 발표했고"에 금액이 없었다 → 주택저당증권 5,000억 달러, 주택금융기관 채권 1,000억 달러다 → fomc_081125.txt

## 원문 이름과 주소

- `api_fail` <https://api.fdic.gov/banks/failures?filters=RESTYPE%3AFAILURE%20AND%20FAILYR%3A%5B2001%20TO%202016%5D&fields=FAILYR&agg_by=FAILYR&limit=10000&format=json>
- `api_max` <https://api.fdic.gov/banks/failures?filters=RESTYPE%3AFAILURE&fields=NAME%2CFAILDATE%2CQBFASSET&sort_by=QBFASSET&sort_order=DESC&limit=4&format=json>
- `ball` <https://www.nber.org/system/files/working_papers/w22410/w22410.pdf>
- `bern081007` <https://www.federalreserve.gov/newsevents/speech/bernanke20081007a.htm>
- `bern2010hb` <https://www.federalreserve.gov/newsevents/speech/bernanke20100103a.htm>
- `bern_fcic` <https://www.federalreserve.gov/newsevents/testimony/bernanke20100902a.htm>
- `bis_kr` <https://www.bis.org/publ/qtrpdf/r_qt1006e.htm>
- `bok_swap` <https://www.bok.or.kr/portal/singl/baseRate/list.do?dataSeCd=01&menuNo=200643>
- `cordell` <https://www.philadelphiafed.org/-/media/frbp/assets/working-papers/2011/wp11-30r.pdf>
- `doddfrank` <https://www.federalreservehistory.org/essays/dodd-frank-act>
- `fcic` <https://www.govinfo.gov/content/pkg/GPO-FCIC/pdf/GPO-FCIC.pdf>
- `fcic2` `fcic` 과 같은 파일의 글자를 다른 방법으로 뽑은 것 <https://www.govinfo.gov/content/pkg/GPO-FCIC/pdf/GPO-FCIC.pdf>
- `fed_070918` <https://www.federalreserve.gov/newsevents/pressreleases/monetary20070918a.htm>
- `fed_080916` <https://www.federalreserve.gov/newsevents/pressreleases/other20080916a.htm>
- `fed_081008` <https://www.federalreserve.gov/newsevents/pressreleases/monetary20081008a.htm>
- `fomc_081125` <https://www.federalreserve.gov/newsevents/pressreleases/monetary20081125b.htm>
- `fomc_090318` <https://www.federalreserve.gov/newsevents/pressreleases/monetary20090318a.htm>
- `frh_credit` <https://www.federalreservehistory.org/essays/fed-credit-programs>
- `frh_greatrec` <https://www.federalreservehistory.org/essays/great-recession-and-its-aftermath>
- `frh_greatrec2` <https://www.federalreservehistory.org/essays/great-recession-of-200709>
- `frh_subprime` <https://www.federalreservehistory.org/essays/subprime-mortgage-crisis>
- `frh_support` <https://www.federalreservehistory.org/essays/support-for-specific-institutions>
- `kim_bok` <https://www.frbsf.org/economic-research/files/Panel_Kim.pdf>
- `korea_kr` <https://www.korea.kr/briefing/policyBriefingView.do?newsId=148658723>
- `nber` <https://www.nber.org/research/data/us-business-cycle-expansions-and-contractions>
- `nber2008` <https://www.nber.org/news/business-cycle-dating-committee-announcement-december-1-2008>
- `nber2010` <https://www.nber.org/news/business-cycle-dating-committee-announcement-september-20-2010>
- `openmarket` <https://www.federalreserve.gov/monetarypolicy/openmarket.htm>
- `ospina` <https://www.nber.org/system/files/working_papers/w24509/w24509.pdf>
- `scap` <https://www.federalreserve.gov/newsevents/pressreleases/bcreg20090507a.htm>
- `swap_korea` <https://www.federalreserve.gov/newsevents/pressreleases/monetary20081029b.htm>
- `taylor2009` <https://www.nber.org/system/files/working_papers/w14631/w14631.pdf>
- `v_bis344` <https://www.bis.org/publ/work344.pdf>
- `valukas` <https://www.federalreserve.gov/newsevents/speech/bernanke20090821a.htm>
