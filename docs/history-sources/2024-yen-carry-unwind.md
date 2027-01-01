# 엔 캐리 청산 - 닛케이 12.4% 급락과 S&P 500의 45일 회복

글은 `contents/history/2024-yen-carry-unwind/` 에 있다. 적는 법과 이름의 뜻은 [README](README.md)에 있다.

## 문장마다의 근거

계산은 모두 `data.py` 가 찍은 값(`data.out`)이다. 시세는 `data/*.csv`(S&P 500·닛케이·코스피·VIX 야후 일별 종가, DEXJPUS·DGS2·DFEDTARU/L·NASDAQCOM·PAYEMS·UNRATE·A191RL1Q225SBEA 는 FRED)와 `raw/*.csv`(야후, 거래소 시각대로 날짜를 바꿈). 원문은 `src/*.txt`.

### 첫머리와 첫 그림
- 일본의 정책금리 0~0.1% | boj0319 "uncollateralized overnight call rate to remain at around 0 to 0.1 percent", 7월 31일까지 그대로(boj0731 이 바꿈)
- 캐리 거래의 뜻 | bis90p 각주 1 "borrowing in low-yielding currencies, such as yen, to invest in higher-yielding assets in other currencies"; imfel 상자글 1.3
- 7/10 161.73 → 8/5 143.95, 26일, −11.0% | 계산(DEXJPUS) −10.99
- 1년 이자 차이 5.3%, 2024-08-13 값, 3개월물 | bok27 표 1 "미달러화 5.3%(엔화 매도, 달러화 매수)… 기대수익률 5.3%", 주 1 "현물환율 불변 가정… 연율, 8.13일 기준". 11.0/5.3 = 2.1배
- 계산식: 내 돈 100 + 배수×100×[(1+5.3%×날수/365)×(그날 환율/시작한 날 환율) − 1] | page.js carry(), data.py pl()
- 1/2 시작 3배: 7/10 151, 8/5 114, 이자만 109 | 계산 +51.4, +13.9, 3배×3.14=9.4
- 7/10 시작 10배: 8/5 에 0 | 계산 −106.6, 처음으로 −100 아래인 날 2024-08-05
- 1년 이자 차이가 사라지는 환율 −5.0% | 1/(1.053)−1 = −5.03%

### 용어
- 캐리 거래가 잠잠할 때 작은 이익 | bis90p "These trades tend to generate small but consistent returns as long as volatility remains subdued"
- 엔/달러가 뉴욕 정오의 값 | FRED DEXJPUS(연준 H.10, 뉴욕 정오 매입 환율)
- 한꺼번에 정리하면 엔이 비싸진다 | bisqr2409 411줄 "the unwinding caused a sharp, if short-lived, appreciation of the funding currencies, predominantly the yen"
- 증거금·마진콜 | bis90p "outright sales to meet margin calls", "increased initial margins"
- 선물 순매도 | bok27 그림 5 주 1, kyodo(한겨레) "엔화 약세를 점친 투자자들이 … 포지션을 청산"
- VIX: 한 달, 옵션 값 | bis95p "VIX is defined as a measure of one-month volatility of the S&P 500 index… weighted sum of one-month option prices"

### 숫자로 요약
- −8.5%: 5,667.20(7/16) → 5,186.33(8/5) | 계산, 정해진 값
- −12.4%, 1965년부터 두 번째, 1987-10-20 −14.9% | 계산 [(-14.9,'1987-10-20'),(-12.4,'2024-08-05')]; jfsa "closing down 12.40%, the second largest loss rate on record"
- 65.73, 장이 열리기 전, 종가 38.57 | raw/vix 2024-08-05 high 65.73 close 38.57; bis95p "increasing by 180% to almost 66 pre-market"
- 45일, 9/19 5,713.64, 닛케이 372일 | 계산
- 자산 막대 세 기간 | data.py o['as'] (7/16~8/5, 8/5~9/19, 2023-12-29~2024-12-31). 엔의 값은 1/DEXJPUS. 비트코인 2024년 +121.9

### 두 나라의 금리 차이가 벌어지는 동안
- 한국은행 국제국, 공식 견해 아님, 9월 | bok27 1쪽 "본 자료의 내용은 한국은행의 공식견해가 아니라 집필자 개인의 견해", 2024년 9월 24일
- 연준은 크게 인상, 일본은행은 마이너스 금리 등 완화, 차이 확대, 엔 약세, 엔 캐리도 크게 늘었을 것 | bok27 2쪽 "미 연준은 금리를 큰 폭으로 인상한 반면 일본은행은 마이너스 금리 등으로 완화기조를 유지… 금리차가 큰 폭으로 확대… 엔화도 약세… 차입 또는 매도하여 … 투자하는 엔캐리 트레이드 자금도 큰 폭으로 늘어났을 것으로 예상"
- 미국 5.25~5.50% | fomc0731 "maintain the target range… 5-1/4 to 5-1/2 percent", DFEDTARU/L
- 161.73은 1986-12-23 뒤로 최고 | 계산: 161.73 보다 높던 마지막 날 1986-12-23. 2021-01-04 103.19
- 선물 7/2 −184,223, 2조 3천억 엔 | raw/cftc.json 비상업 매수−매도; 계약 1,250만 엔은 bok27 그림 5 주 1, kyodo. 184,223×1,250만 = 2.30조
- 작은 거래까지 19만 4,545, 1986년부터 최대 | 계산(비상업+비보고) 1951주, 1986-01-15~2026-12-28
- 일본은행 "사상 최대" | bojfsr2410 87쪽 "the net yen short position reached a record high in early July 2024", 차트 B1-5 주 "total of non-commercial and non-reportable"
- 빌린 엔이 간 곳 | imfel "Many investors have reportedly used the Japanese yen as a funding currency to invest in Brazilian and Mexican government bonds, Indian equities and corporate bonds, and US technology stocks in artificial intelligence"
- 크기를 재기 어렵다 | bis90p "their exact size is difficult to estimate"
- 그래프 이름표 −18.4, −1.1 | 184,223, 8/6 −11,354

### 엔과 기술주가 먼저
- 표의 등락률 | 따로 셈해 맞춤(DEXJPUS, 야후 종가)
- 개입 5조 5,348억 엔, 11일 3조 1,678억, 12일 2조 3,670억 | mofq3
- 7월 전반부터 흐름이 뒤집힘, 빌려 투자한 이들 | bis90p "From the first half of July, the yen's depreciation trend had reversed, amid rumoured Bank of Japan interventions, altering the incentives for many leveraged speculators"
- 2% 넘게 내린 것은 2023-02-21 뒤로 처음 | 계산
- 7/24 1조 달러, 캐리 청산 조짐 | bis90p "some signs of carry trade unwinding had occurred on 24 July… AI/tech stocks… dropped by around $1 trillion"
- 7/30 순매도 73,460, 4주 만에 60% | 계산 60.1%
- 일본은행 0.25%, 전망대로면 계속 인상 | boj0731 "around 0.25 percent", "the Bank will accordingly continue to raise the policy interest rate"
- 받아들여진 방향 | bis90p "perceived as a hawkish rate hike by the Bank of Japan and a more cautious approach to rate cuts by the Federal Reserve"
- 일자리 11.4만, 실업률 4.3%, 8:30 | bls0802w "rose to 4.3 percent… 114,000", "8:30 a.m. (ET) Friday, August 2, 2024"
- 예상 17.5만, 4.1% | bok27 각주 1 "6월 17.9 → 11.4, 예상 17.5… 실업률 4.1 → 4.3, 예상 4.1"
- 발표는 도쿄·서울 장이 끝난 뒤 | 뉴욕 8:30(서머타임) = 도쿄·서울 21:30
- 닛케이 7/11→8/2 −15.0% | 계산
- −4,451.28, −234.64, 그때까지 최대 포인트 | 계산; jfsa "the largest loss amount on record"; kr_newsis "역대 최대 낙폭"

### 장면
- 14거래일, 32거래일, 20일, 45일 | 계산
- 장면마다의 S&P 500·엔/달러·VIX·닛케이 | data.py '장면'
- 1 사상 최고치(닛케이) | jfsa "reached a new record high on July 11 (closing at 42,224.02 yen)"
- 2 다음 날 반도체 −6.8%, 나스닥 −2.8% | 계산(7/17). S&P 사상 최고는 1927년부터의 종가로 확인
- 3 나스닥 −3.6%; 1조 달러, 엔 급등 | 계산; bis90p "the yen … appreciated sharply". 7월 기술 기업 이익 | bojfsr2410 "already showed signs of a decline in July mainly against the background of lower-than-expected earnings of some major high-tech firms"
- 4 7대 2 | boj0731 "by a 7-2 majority vote"
- 5 2년물 −0.28%p, 3.88% | 계산(DGS2 4.16→3.88)
- 6 −3.0% 는 2022-09-13 뒤로 처음 | 계산
- 7 우치다 | uchida "the Bank will not raise its policy interest rate when financial and capital markets are unstable"; "large positions that had been built up on a weaker yen are being unwound"; "the reaction to the U.S. economic indicators for a particular month seems too large"
- 8 2.40포인트, 11,354계약, 13일 순매수(+23,104) | 계산, cftc
- 9 연준 0.5%p 인하 다음 날 | fomc0918 "lower the target range… by 1/2 percentage point"; 닛케이 −12.0% 계산

### 빌린 돈으로 한 거래
- 침체를 뚜렷이 알리는 소식은 아님, 키운 요인, 8월의 얇은 거래 | bis90p "could hardly be taken as an unequivocal sign…", "outsized market reaction to a single data release hints at a key role of amplifying factors, most notably deleveraging pressures amid thin markets (as is common in August)", "unusually low volatility"
- 줄었다(제목) | bis90p "were forced to unwind"
- 증거금 60~80% | bis90p "Japan Securities Clearing Corporation increased initial margins for long positions of equity indexes by 60–80%"; 압박 "increased pressure to cover their leveraged positions through outright sales to meet margin calls or purchases of options and VIX futures, thereby further amplifying"
- 위험 한도 | bojfsr2410 88쪽 "investors who exceeded risk limits closed positions across a wide range of assets, and this appears to be another factor that amplified the decline in Japanese stock prices"
- 추세를 따르는 거래 | bis90p "many momentum players likely went long upon the trend reversal earlier in July, thus further amplifying the moves"
- 비트코인 20%, 개인 | bis90p "losses of up to 20%, also suggests that retail traders faced margin calls and may have been forced to close positions even in seemingly unrelated assets"
- 증기 롤러 | bis90p "often portrayed as 'picking up nickels in front of a steamroller'"
- 190일, 26일 | 계산

### 일본과 한국
- 그래프 91.5 87.5 85.2 76.2 | 계산
- 일본은행의 두 단계 | bojfsr2410 87쪽 "downside pressure due to the decline in U.S. stock prices and the yen's appreciation. … further declined, mainly driven by follow-on selling by foreign investors, who had contributed to the rise… and loss-cutting by individual investors engaged in margin trading… greater than that in U.S. stock prices"
- 금융청: 쏠리지 않음, 4분의 1, 오후, 팔자가 팔자를 | jfsasum "not concentrated by specific trading entities on August 5"; 79.55/322.20 = 24.7%, 71.80/322.28 = 22.3%; "Market liquidity subsided rapidly toward afternoon session"; "may be one of the factors"; "sell orders call sell orders"
- 코스피 −8.77, 코스닥 −11.30, 2008-10-24 뒤 최대 | kr_newsis, 계산; bokvol1 "2008년 10월 24일(-10.6%) 이후 최대"
- 서킷브레이커 13:56, 14:14, 8%·1분 | kr_newsis
- 외국인 1조 5천억 | kr_newsis 1조5283억, kr_daum 1조 5246억
- 금융위원회 | fsc0805en "the concern about a weakening U.S. economy led to foreign selloffs in large scale"
- 한국은행 금융시장국 보고서 | bokvol1 "IT 업종 비중이 높은 일본, 대만과 함께 미국, 유럽 등에 비해 더 크게 하락", "반도체 부문의 대미 연계성 강화로 … 상당 부분 기인"
- 반도체 −22.1, 대만 −17.4, 유럽 −5.8 | 계산(7/16~8/5)

### VIX
- 23.39 → 65.73 → 38.57, 8/13 20 아래 | raw/vix, vix_daily
- 호가의 가운데, 거래가 아님 | bis95p "based on mid-values of option quotes", "based on quotes rather than actual trades"
- 보기 5/15, 10/20, 10/30 센트 | bis95p "5 cents at the bid and 15 cents at the ask… raises the mid-value from 10 to 15… ask increases to 30… from 10 to 20"
- 3:15~9:15, 80배 | bis95p "pre-market from 3.15 am to 9.15 am ET… more than 80 times lower trading volume in early August 2024"
- 10배, 86%, 비중, 벌어지기 쉬움 | bis95p "up to 10 times larger relative to other days", "(around 86%)", "assigns larger weights to far OTM put options", "more vulnerable to bid-ask spread widening"
- 선물·가까운 옵션은 덜 | bis95p "volatility of at-the-money (ATM) options… did not spike as much", "VIX futures prices also moved by much less"
- IMF | imfel "The massive move in the VIX did not trigger a more widespread US sell-off, as the signal … largely reflected issues related to the index's construction, rather than actual market transactions"

### 크기
- 정의·합의 없음 | bok27 2쪽 "명확한 정의나 컨센서스가 형성되어 있지 않아 엔캐리 자금의 규모를 정확히 추정하기는 쉽지 않다"
- 140억, 900억, 1,600억, 2,500억, 5,000억 | bis90p "¥2 trillion (or about $14 billion)", "almost ¥14 trillion (or over $90 billion)", "upper bound… around $160 billion", "about ¥40 trillion ($250 billion) by March 2024", "exceeded ¥80 trillion (approximately $500 billion)"
- 2,181억, 3조 4천억, 465조 엔, 506.6조, 32.7조, 6.5%, 150엔 | bok27 표 3 과 주
- 200배 넘게 | 3,377/14 = 241
- 빙산, 40조 엔, 작게 잡힘, 조심 | bis90p "only the tip of the iceberg", "rough middle ballpark of ¥40 trillion ($250 billion)… if anything, is biased down due to data gaps", "special purpose vehicles issuing yen-denominated secured notes… US collateralised loan obligation market. Thus, care needs to be taken"
- UBS 맬컴 | kitco "at least $500 billion at its peak… some $200 billion… unwound over the last two to three weeks"(8월 6일)
- JP모건 75% | fortune75 "The spot component of the global carry basket would suggest that 75% of carry trades have been removed"(8월 8일, 블룸버그)
- 일부만 | bis90p "Only a share of various trades … appear to have been unwound"

### 설명이 갈린다
- ECB | ecbfsr 711줄 "low volatility had led to stretched, large and concentrated positions… disappointing US labour market release… surprise central bank rate increase on 31 July… pockets of illiquidity… The turmoil was intensified by escalating geopolitical tensions"
- IMF | imfel "meant that carry trades were no longer profitable, and their unwinding led to spikes in stock and currency volatility"
- 연준 | fedfsr11 366줄 "there is some evidence that investors seeking to exit … the yen-carry trade contributed to a temporary spike in market volatility at the start of August"
- 아퀼리나 | bis90p "Among them, currency carry trades, especially those funded in yen, were the hardest hit"
- 우에다 | diet.json 参議院 財政金融委員会 2024-08-23 発言30 "要素が影響した可能性は否定できない… 大きな動きを決定付けたのは… 八月二日のアメリカの雇用統計… そこが大きかったのではないか"
- 노무라 | kyodo(한겨레 8/13) "‘붉은 청어’(사태의 본질을 흐리는 것)다. 진짜 방아쇠는 미국 경기 연착륙 기대가 경착륙 우려로 돌변한 것"; v_irishtimes(FT, 질리언 테트 글, 8/11) "Charlie McElligott, a Nomura strategist, considers the carry trade to be a “red herring”; he and other observers think concerns around overhyped US tech caused yen funding to be cut – not the other way round"
- 금융청 | jfsasum "the imbalance … on the seller side was amplified by a shortage of market liquidity", "it was not possible due to the lack of data availability"
- 환율 폭, 당국 | bis90p "not outsized when compared to past well-known carry crashes", "public authorities did not need to intervene"
- 연준 의사록 | fomcmin09 296줄 "The manager also discussed… induced by unrelated events… amplified by technical and liquidity factors. All told, the unwinding process was contained"
- 한국은행 | bok27 "주 동인(main driver)은 아니지만 그 변동성을 증폭시키는 요인(amplifier)"
- 나눠 잰 자료 없음 | 찾아본 범위의 말

### 회복과 그 뒤
- 표 | data.py 7월 고점, 7/20~8/15 저점, 되찾은 날
- 8/6 +10.2%, 8/13 회복 | 계산
- 분기보고서 | bisqr2409 "markets stabilised remarkably quickly … partly thanks to more benign incoming data and central bank communication"
- 성장률 3.2, 2.4 | A191RL1Q225SBEA 2024Q3, Q4
- 2025년 4월 저점이 2024-08-05 아래 | 닛케이 31,136.58(4/7) < 31,458.42, 코스피 2,293.70(4/9) < 2,441.55
- 연준 9/18 0.5%p, 2025-12 3.50~3.75, 2026 두 번, 4.00~4.25 | fomc0918, DFEDTARU/L (2026-09-17, 2026-12-10)
- 일본은행 다섯 번 | boj2503(2025-01-24 0.5), boj2512(12-19 0.75), boj2606(2026-06-16 1.0), boj2609(09-18 1.25), boj2612(12-18 1.5)
- 차이 절반 | 가운데값으로 5.325 → 2.625 = 0.49
- 2026-06-24 다시 161.73 이상, 12-24 161.83 | DEXJPUS

### 투자자의 눈, 헷갈리기 쉬운 점, 떠올려 보기
- 8/2까지 −9.1, −22.0(7/10부터), −15.0 | 계산. 이틀 −3.4 | 계산 −3.44. 45·310·372일 | 계산
- VIX 종가 65.73 넘은 날 24일, 2008·2020년 | 계산. 2018-02-05 +115.6, 2024-08-05 +64.9 | 계산. "사상 최대" | bis95p "biggest ever one-day spike"
- 코스피 여섯 번째, 2026년 네 번 | 계산 [-12.02, -11.63, -10.95, -10.57, -9.44, -8.77]; 2026-03-04, 07-28, 06-23, 07-13
- 0.15%p | uchida, 0~0.1 → 0.25
- 20조 달러 | kyodo "도이체방크 추산은 무려 20조달러"; v_blindspot(2023-11-14, 도이체방크 글을 옮김) "The government of Japan is engaged in a massive $20 trillion carry trade"; v_climateer(같은 날 채널뉴스아시아 기사를 옮김) "a consolidated balance sheet of the Japanese government including the government-run pension fund GPIF, the Bank of Japan (BOJ), and state-owned banks"

### 자료마다 다른 것
- 5.3만, 4.2% | PAYEMS, UNRATE 2026년 말 자료. 사본 | bls0802w 첫 줄 주소
- 37, 39 | imfel "lowering to 37 by the end of the day", bis95p "finished the trading day around 39"
- 8/9 | bis90p "recovered all the losses incurred since Monday"; 계산 −0.04%, 8/13 5,434.43
- 2007-06-26 −188,077 | 계산
- IMF 위쪽 한계 | imfel "could serve as one guide to an upper bound of the estimate"
- 외환 파생상품 제외 | bok27 4쪽 "본고의 분석 대상에서는 제외"

## 글을 쓰지 않은 쪽이 다시 맞춘 기록

본문, 그림 설명(aria-label), 장면과 말풍선, index.md 의 문장을 처음부터 끝까지 원문과 계산으로 맞췄다. 계산은 글쓴이의 data.py 를 쓰지 않고 따로 짠 `v/calc.py`, `v/calc2.py` 로 했다. data.json 의 그래프 점도 모두 원자료와 맞춰 어긋난 점이 0개다.

### 고친 것 (전 → 후 | 근거)

1. 첫 그림 설명: 내 돈 100을 어떻게 뒀는지 말이 없음 → "내 돈 100은 엔으로 따로 두고 이자를 셈하지 않았다"를 넣음 | page.js carry(): 100 + 배수×100×[…−1]. 내 돈에는 환율도 이자도 붙지 않는다
2. 제목 "두 나라의 금리 차이가 벌어지는 동안 엔 매도가 쌓였다" → "금리 차이가 크던 2024년 7월 초 엔 선물 매도가 크게 쌓여 있었다" | 금리 차이가 벌어지던 2022년 3월~2023년 7월에 선물 순매도는 오히려 2022-04-26 9.6만에서 2023-01-31 2.0만으로 줄었다가 늘었다. 가장 크게 쌓인 2024년 상반기에는 금리 차이가 거의 그대로였다(cftc.json, DFEDTARU)
3. "마이너스 금리 등으로 돈을 풀어" → "느슨한 정책을 이어 가" | bok27 2쪽 "마이너스 금리 등으로 완화기조를 유지"
4. 장면 6 "도쿄, 서울, 뉴욕의 차례로 내렸다" → "도쿄와 서울이 먼저 크게 내렸고, 그날 밤(한국 시각) 열린 뉴욕이 뒤따라 내렸다" | 도쿄와 서울은 같은 시각(오전 9시)에 열린다
5. "주가가 아주 크게 내려야 값이 생기는 풋옵션" → "크게 내려야 쓸모가 생기는" | 바로 위 보기에서 이 옵션에 5~15센트의 값이 있다. bis95p "deep OTM put options"
6. "VIX의 선물이나 지금 주가에 가까운 옵션의 변동성은 훨씬 덜 움직였다" → 선물은 "훨씬 덜", 가까운 옵션은 "그만큼 뛰지는 않았다"로 나눔 | bis95p "ATM options … did not spike as much", "VIX futures prices also moved by much less"
7. VIX 절: 호가가 까닭이라는 제목을 받쳐 줄 저자의 말이 본문에 없음 → "두 사람은 호가가 팔자 쪽으로 더 벌어진 것이 이 급등을 키우는 데 핵심 몫을 했을 것으로 봤다"를 넣음 | bis95p "the asymmetric widening of bid-ask spreads likely played a key role in exacerbating the spike"
8. 묶음 제목 "엔 캐리 청산을 앞에 두는 설명 / 다른 까닭을 앞에 두는 설명" → "엔 캐리 청산을 든 설명 / 다른 까닭을 든 설명", 앞 문장도 "무엇을 크게 다루는지"로 | 연준은 "some evidence … contributed"라고만 했고, 금융청은 선물 주문만 따져 다른 까닭과 견주지 않았다
9. 아퀼리나 등의 항목: 타격을 받았다는 말만 있어 급락의 설명이 아니었음 → 빌린 돈으로 한 거래가 풀리며 처음의 반응을 키웠다는 말을 넣음 | bis90p "the unwinding of leveraged trades in equity and currency markets amplified the initial reaction to a negative macro release"
10. 노무라증권: 한겨레 기사 하나 → 둘째 자료를 찾아 더함. 두 글 모두 "레드 헤링"을 전하지만 대신 든 까닭이 다르다. 한겨레는 경착륙 걱정, 파이낸셜타임스는 부풀려진 미국 기술주에 대한 걱정 | v_irishtimes "Charlie McElligott, a Nomura strategist, considers the carry trade to be a “red herring”; he and other observers think concerns around overhyped US tech caused yen funding to be cut – not the other way round"
11. 연준 의사록: "빠른 정리를 불렀고 … 키웠지만" → "불렀고 … 키운 것으로 보이지만" | fomcmin09 296줄 "These sharp moves appeared to be the result of"
12. 한국은행: "흔들림을 키우는 요인으로 봤다" → "키우는 요인이 될 수 있다고 봤다" | bok27 7쪽 "증폭시키는 요인(amplifier)으로 작용할 수 있는 만큼"
13. 도이체방크 20조 달러: 가상자산 매체의 풀이 하나로 적음 → 2023년 11월에 먼저 나온 글의 숫자이고 일본은행·공적연금·국유은행까지 합친 정부의 대차대조표라는 것으로 바꿈. "국내총생산의 500%"는 가상자산 매체에만 있어 뺌 | v_blindspot(2023-11-14) "The government of Japan is engaged in a massive $20 trillion carry trade", v_climateer(채널뉴스아시아) "a consolidated balance sheet of the Japanese government including … GPIF, the Bank of Japan (BOJ), and state-owned banks"
14. "기사로 읽은 것"(#differ)과 index.md 참고 자료를 10, 13에 맞춰 고침. 코인라이브 링크를 빼고 셋을 더함. facts.md 의 두 줄도 고침

### 시각과 차례

- 7/11, 7/24, 8/2 의 도쿄·서울 등락은 그날 뉴욕에서 일어난 일보다 먼저다. 표 아래 설명과 8월 2일 문단이 이것을 밝힌다
- 8/2 고용 발표 뉴욕 8:30 = 도쿄·서울 21:30, 두 시장이 끝난 뒤. 닛케이 −5.8%, 코스피 −3.7% 는 발표 전의 일이다. 본문과 퀴즈가 맞게 적었다
- 엔/달러는 뉴욕 정오 값이라 7/31 의 −2.2% 에 일본은행 결정은 들어가고 연준 발표(오후 2시)는 들어가지 않는다. 글은 이 둘을 까닭으로 잇지 않았다
- 7/30(화) 선물 집계는 일본은행 결정 전이다

### 확인했지만 확신이 덜한 것

- 노무라증권: 원문을 열지 못했다. 한겨레가 옮긴 말과 파이낸셜타임스가 적은 매켈리곳의 말이 같은 보고서인지 알 수 없다
- 도이체방크: 원문을 열지 못했다. 한겨레가 말한 20조 달러가 2023년 11월의 그 숫자라는 것은 금액과 은행이 같다는 데서 나온 것이라, 글에는 "같은 숫자는 … 글에 나온다"라고만 적었다
- 채널뉴스아시아 기사는 지금 주소가 열리지 않아(404) 그것을 옮긴 블로그로 읽었다
- UBS, JP모건은 로이터와 블룸버그 기사로만 확인했다. 한겨레는 UBS 일본법인이 50% 청산이라고 했다고 적었고, 로이터에도 맬컴이 "50%쯤"이라고 어림한 말이 함께 있다. 글은 로이터의 5,000억과 2,000억 달러만 썼다
- 본문에서 거는 `/history/2025-tariff-shock/` 은 아직 쓰고 있는 글이다. 함께 올려야 링크가 열린다

### 점검

`kit/build.py` 문제 없음, `kit/check.py … pc ph dk --shots` 결과: 통과, `kit/links.sh` 열리지 않는 주소 없음. `event` 의 값은 미리 정해 둔 값과 같고 고치지 않았다.

## 원문 이름과 주소

- `bis90p` <https://www.bis.org/publications/bulletin-90-market-turbulence-and-carry-trade-unwind-august-2024.pdf>
- `bis95p` <https://www.bis.org/publications/bulletin-95-anatomy-vix-spike-august-2024.pdf>
- `bisqr2409` <https://www.bis.org/publ/qtrpdf/r_qt2409a.htm>
- `bls0802w` <https://web.archive.org/web/2024/https://www.bls.gov/news.release/archives/empsit_08022024.htm>
- `boj0319` <https://www.boj.or.jp/en/mopo/mpmdeci/mpr_2024/k240319a.pdf>
- `boj0731` <https://www.boj.or.jp/en/mopo/mpmdeci/mpr_2024/k240731a.pdf>
- `boj2503` <https://www.boj.or.jp/en/mopo/mpmdeci/mpr_2025/k250124a.pdf>
- `boj2512` <https://www.boj.or.jp/en/mopo/mpmdeci/mpr_2025/k251219a.pdf>
- `boj2606` <https://www.boj.or.jp/en/mopo/mpmdeci/mpr_2026/k260616a.pdf>
- `boj2609` <https://www.boj.or.jp/en/mopo/mpmdeci/mpr_2026/k260918a.pdf>
- `boj2612` <https://www.boj.or.jp/en/mopo/mpmdeci/mpr_2026/k261218a.pdf>
- `bojfsr2410` <https://www.boj.or.jp/en/research/brp/fsr/data/fsr241024a.pdf>
- `bok27` <https://www.bok.or.kr/fileSrc/portal/bc483d53724549d191ff556ae80badf8/1/a89d9df3045c4bc09be5d07a540ebc0c.pdf>
- `bokvol1` <https://www.blockmedia.co.kr/archives/674800>
- `ecbfsr` <https://www.ecb.europa.eu/press/financial-stability-publications/fsr/html/ecb.fsr202411~dd60fc02c3.en.html>
- `fedfsr11` <https://www.federalreserve.gov/publications/files/financial-stability-report-20241122.pdf>
- `fomc0731` <https://www.federalreserve.gov/newsevents/pressreleases/monetary20240731a.htm>
- `fomc0918` <https://www.federalreserve.gov/newsevents/pressreleases/monetary20240918a.htm>
- `fomcmin09` <https://www.federalreserve.gov/monetarypolicy/fomcminutes20240918.htm>
- `fortune75` <https://fortune.com/2024/08/08/75-carry-trade-blamed-recent-stock-meltdown-unwound-jpmorgan/>
- `fsc0805en` <https://www.fsc.go.kr/eng/pr020101/82812>
- `imfel` <https://www.elibrary.imf.org/display/book/9798400277573/CH001.xml>
- `jfsa` <https://www.fsa.go.jp/en/about/fsaanalyticalnotes/20250108/01.pdf>
- `jfsasum` <https://www.fsa.go.jp/en/about/fsaanalyticalnotes/20250108/summary_e.pdf>
- `kitco` <https://www.kitco.com/news/off-the-wire/2024-08-06/unwind-massive-yen-funded-carry-has-room-go-analysts-say>
- `kr_daum` <https://v.daum.net/v/20240805163230715>
- `kr_newsis` <https://www.newsis.com/view/NISX20240805_0002838711>
- `kyodo` <https://v.daum.net/v/20240813152512155>
- `mofq3` <https://www.mof.go.jp/english/policy/international_policy/reference/feio/quarter/2024_3Qe.html>
- `uchida` <https://www.boj.or.jp/en/about/press/koen_2024/data/ko240807a1.pdf>
- `v_blindspot` <https://the-blindspot.com/spot-markets-live-14-11-23-tesla-japanese-carry-trade-catalonia/>
- `v_climateer` <https://climateerinvest.blogspot.com/2023/11/japans-government-debt-is-us20-trillion.html>
- `v_irishtimes` <https://www.irishtimes.com/business/2024/08/11/market-gyrations-reflect-fears-about-the-unwinding-of-qe>
