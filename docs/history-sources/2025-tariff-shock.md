# 2025년 관세 충격 - 이틀의 급락과 80일의 회복

글은 `contents/history/2025-tariff-shock/` 에 있다. 적는 법과 이름의 뜻은 [README](README.md)에 있다.

## 문장마다의 근거

src/ 안의 파일. 주소는 각 파일의 첫 줄에 있다. data = data.py 계산. 숫자는 모두 이 코드로 셈했다.
주소가 첫 줄에 없는 셋(PDF 를 글로 바꾼 것): imfwp70 = https://www.imf.org/-/media/files/publications/wp/2026/english/wpiea2026070-source-pdf.pdf, weo2504 = https://www.imf.org/-/media/files/publications/weo/2025/april/english/ch1.pdf, gfsr2510 = https://www.imf.org/-/media/files/publications/gfsr/2025/october/english/ch1.pdf
시세: S&P 500·다우·닛케이·VIX·코스피 = data/*_daily.csv, 나스닥 = FRED NASDAQCOM, 닥스·TLT·LQD·HYG·금 = raw/y_*.csv(Yahoo). 코스피의 2025-02-19, 04-02~04-10, 05-28~29 는 한국은행 802Y001(raw/ecos_kospi.json)과 모두 같다

### 제목·index.md
- 이틀의 급락 = 4월 3~4일 −10.53%, 80일의 회복 = 4월 8일 → 6월 27일 80일 | data
- −18.9 / 나스닥 −23.9 / 코스피 −12.6, 이틀 −10.5%, 4월 9일 +9.5%, 저점에서 80일 | data, 미리 정해 둔 값과 같음
- 요약: 이틀 동안 내린 폭이 고점에서 저점까지의 절반이 넘는다 | 596.9포인트 / 1,161.4포인트 = 51.4%
- 머리말 "주가가 크게 내릴 때 보통 오르던 국채와 달러가 함께 내린 날이 있었다" | data: 2% 넘게 내린 222일 가운데 견줄 수 있는 218일에서 금리 내림 75%, 달러 오름 73%. 4월 10일과 21일은 금리 오름·달러 내림

### 첫 그림 (관세 공식)
- 4월 2일 거의 모든 나라의 물건에 최소 10%, 나라마다 더 높은 세율 | eo14257 "all articles imported into the customs territory of the United States shall be ... subject to an additional ad valorem rate of duty of 10 percent"; aeicalc "practically every foreign country ... ranging from a 10 percent minimum". '거의'는 캐나다·멕시코 물건이 빠졌기 때문(eo14257 "As a result of these border emergency tariff actions, all goods of Canada or Mexico ... continue to be eligible to enter the U.S. market under these preferential terms")
- 한국 25, 일본 24, 유럽연합 20, 중국 34, 베트남 46, 대만 32 | annex1 "South Korea 25%", "Japan 24%", "European Union 20%", "China 34%", "Vietnam 46%", "Taiwan 32%". 영국은 annex1 에 없어 10%
- 이틀 만에 10.5% | data (5,670.97 → 5,074.08)
- 유럽중앙은행: 예상보다 훨씬 높았다 | ecbart202511 "the rates threatened on 2 April were much higher than had previously been expected"
- 그 세율은 두 나라가 주고받은 물건의 값만 알면 셈할 수 있다, 반으로 나누고 10%를 바닥으로 | aeicalc "equal to the US trade deficit divided by US imports from a given country, divided by two, or 10 percent, whichever rate is higher"
- 공식: 적자를 수입액 × 4 × 0.25 로 나눈다, 4 와 0.25 의 뜻 | ustrcalc2 "The price elasticity of import demand, ε, was set at 4", "The elasticity of import prices with respect to tariffs, φ, is 0.25"; aeicalc "the product of which is one and is the reason they cancel out"
- AEI 의 두 연구자: 0.25 가 아니라 0.945 | aeicalc 글쓴이 Kevin Corinth, Stan Veuger; "should be about one (actually 0.945), not 0.25"
- 2024년 교역액: 한국 수입 1,315·수출 655억 달러 등 | census_kr "TOTAL 2024 65,541.8 131,549.2 -66,007.4", census_jp·eu·cn·vn·tw·uk 의 TOTAL 2024 줄
- 셈한 값 한국 25.1, 일본 23.1, 유럽연합 19.4, 중국 33.6, 베트남 45.2, 대만 31.8, 영국은 적자가 없어 10. 발표와 1%p 안쪽 차이(가장 큰 차이 일본 0.9) | data
- 0.945 를 고르면 나오는 값(한국 6.6 → 바닥 10, 베트남 12.0) | page.js 의 식, data

### 먼저 알아 둘 용어
- 상호관세: 거의 모든 나라 10%, 적자가 큰 나라는 더, 상대의 관세율이 아닌 적자로 셈함 | eo14257, aeicalc "President Trump described the tariffs as reciprocal ... However, they are nothing of the sort"
- 실효 관세율의 두 방법, 둘은 크게 다를 수 있다 | nyfedwho "average statutory tariff rate, weighted by 2024 annual import values", "The average duty rate is the total monthly tariff revenue divided by the total value of imports"; 차이는 아래 '자료마다 다른 것'의 22.5~25 와 11.3
- 비상권한법: 나라 밖의 큰 위협, 대통령, 1977년 | scotus "Enacted in 1977, IEEPA gives the President economic tools to address significant foreign threats"; 상호관세의 근거 | eo14257 첫머리의 근거 법, scotus "He invoked his authority under IEEPA"
- 국채의 금리와 값 | 정의(정해진 이자를 낮은 값에 사면 얻는 금리가 높다)
- 환헤지 | bis105pdf "retained their holdings of US assets but added to their foreign exchange (FX) swap and forward overlays to reduce their exposure to further declines in the US dollar"
- 변동성 지수 | VIX 의 정의(S&P 500 옵션의 값에서 셈한 가까운 앞날의 예상 변동폭). min202503 "Option-implied volatility of broad equity prices"

### 숫자로 요약
- −18.9%(6,144.15 → 4,982.77), −10.5%, +9.5%(2008-10-28 뒤로 가장 큼), 80일(6,173.07) | data
- 이틀에 내린 것이 전체의 절반이 넘는다 | (5,670.97−5,074.08)/(6,144.15−4,982.77) = 596.9/1,161.4 = 51.4%
- 자산별 막대 세 기간의 값 30개 | data '자산 D·E·G'. 2024년 말 = 그해 마지막 거래일
- 채권 펀드는 이자를 더한 값(Yahoo 수정 종가), 금은 선물 종가, 달러는 연준 지수 | raw/y_tlt·lqd·hyg(adj), y_gold, DTWEXBGS

### 발표 전에 이미 7.7% 내려 있었다
- 2월 19일 6,144.15 가 그때까지 가장 높은 종가, 4월 2일 5,670.97 은 −7.7% | data
- 4월 2일 오후 4시 6분에 시작한 연설에서 발표(장 마감 뒤) | v_dcpd "The President spoke at 4:06 p.m. in the Rose Garden". w34640 부록은 4시 15분(CNN 에서 옮김) "April 2, 4:15 pm ET: Trump announced the tariffs plan (Live at White House)"
- 2월 4일 중국 모든 물건 10% | crs48549 "10% tariff on all goods from China, effective February 4"; eo14195
- 3월 4일 중국 20%, 캐나다·멕시코 25%, 캐나다의 에너지 10%, 이틀 뒤 협정 조건을 지킨 물건 제외 | eo14228 "10 percent" → "20 percent"; weo2504 "25 percent on all nonenergy goods imports from Canada (for energy, 10 percent) and of 25 percent on all imports from Mexico took effect on March 4"; crs48549 "Mar. 6: President proclaims exceptions for imports that claim and qualify for USMCA duty-free preference"
- 3월 12일 철강 예외 없이 25%, 알루미늄 10 → 25% | weo2504 "effective March 12, removing all exemptions to the 25 percent tariff on steel imports and increasing the tariff rate on aluminum from 10 to 25 percent"
- 3월 13일 5,521.52, −10.1% | data
- 3월 26일 자동차 25% 발표, 4월 3일 시작 | weo2504 "On March 26, the United States announced a 25 percent tariff on all automobiles"; crs48549 "Effective as of April 3, 2025, for vehicles"
- 3월 의사록: 나빠질 위험을 더 높게 봄, 소비와 심리, 무역정책 | min202503 "reflect increased perceived risks—rather than a base case—of a significant deterioration of the U.S. outlook, as investors responded to both weaker-than-expected consumer spending and sentiment data as well as to developments in trade policy that had raised uncertainty"
- 가장 두드러진 것은 무역 소식, 빚을 얹은 투자자가 움직임을 키웠을 수 있음 | min202503 "trade-related news had been the most prominent driver of equity price movements", "may have led some levered investors to reduce long equity positions that were generating increasing losses, amplifying price movements"
- 유로 지역과 중국의 주가는 올랐다 | min202503 "Major foreign equity indexes, including those of the euro area and China, appreciated notably"

### 발표 이틀 만에 10.5% 내렸다
- 해마다 이어진 큰 무역적자를 비상사태로, 2024년 1조 2천억 달러 | eo14257 "a national emergency arising from conditions reflected in large and persistent annual U.S. goods trade deficits ... reaching $1.2 trillion in 2024"
- 10%는 4월 5일, 나라별은 9일부터 | eo14257 "on or after 12:01 a.m. eastern daylight time on April 5, 2025", "at 12:01 a.m. eastern daylight time on April 9, 2025"
- 페를리(뉴욕 연준의 시장 운영 책임자) | perli "significantly higher-than-expected tariffs. Risk assets sold off as investors called into question previous assumptions about the U.S. macroeconomic outlook"
- 4월 3일 −4.84, 4일 −5.97 | data
- 1950년부터 이틀 동안 더 크게 내린 때는 1987년 10월, 2008년 11월, 2020년 3월뿐 | data '이틀 낙폭' (−24.57 1987-10-19, −16.23 10-20, −13.93 2020-03-12, −12.42 2008-11-20, −10.53 2025-04-04)
- 막대그림과 설명글(aria) | data day
- 금융안정보고서의 세 가지 | fsr202504 "market participants reported heightened uncertainty about the breadth and duration of possible changes to global trade patterns, perceptions of an increased risk of a slowdown in economic activity, and concerns about higher inflation"
- 4월 4일 아침 중국 34% | w34640 "April 4, 7:51 am ET: China announces a 34% tariff on US goods"; eo14259 "a 34 percent tariff would be imposed on all goods imported into the PRC originating from the United States"
- 파월 | powell0404 "it is now becoming clear that the tariff increases will be significantly larger than expected. The same is likely to be true of the economic effects, which will include higher inflation and slower growth"
- IMF 논문: 1만 1,741곳, 48개 경제, 비금융, 교역 업종, 사흘 평균 −3.0%(표 2 CRRLib[−1,+1] 평균 −0.0303), 2.1%p. 머리말의 12%는 하위 10%와 상위 10% 회사 사이의 폭이다 | imfwp70 "covers 11,741 non-financial firms in tradable sectors headquartered in 48 economies", "about 2.10 percentage points lower than those of a firm with low exposure on both margins", "the three-day loss of 12 percent for tradable firms"; 표지 "2026 APR"
- 4월 7일 10시 10분이 막 지나 글이 퍼짐, 몇 분 만에 치솟음 | nbc0407 "Just after 10:10 a.m., a headline was posted by several well-followed finance-focused accounts on X", "trillions in gains in stock-market value in a matter of minutes"
- 백악관 참모가 방송에서 한 대답을 크게 부풀림 | politifact "a significantly exaggerated version of Hassett's response to an interview question about a 90-day pause", "had appeared on Fox News that morning"
- 백악관 부인, 로이터 철회 | politifact "The White House denied the report. Reuters has withdrawn the incorrect report and regrets its error"
- 4월 7일 −0.23% 5,062.25, 8일 4,982.77 | data
- VIX 52.33, 이보다 높게 끝난 날은 2008·2009·2020년에만 | data (1990-01-02~, 49일·3일·17일. 2025년은 그날 하루)

### 나라별 세율을 미룬 날 9.5% 올랐다
- 0시 1분 시작, 한국 25, 중국 모두 더해 104 | eo14257, annex1; eo14259 "on or after 12:01 a.m. eastern daylight time on April 9, 2025 ... deleting “34%” ... inserting “84%”". 84 + 펜타닐 20(eo14228) = 104
- 오전 8시 전 중국 84% | v_cd84 "Updated: 2025-04-09 19:10"(베이징 = 미국 동부 7시 10분), v_fortune84(AP) "April 9, 2025, 7:57 AM ET". 다르게 적은 곳: w34640 "April 9, 8:30 am ET: China announces retaliatory tariffs of 84%"
- 10년물 4.50%에 다가섬, 전날 4.26, 끝에 4.34 | pbs0409 "After approaching 4.50% in the morning, the 10-year yield pulled back to 4.34% ... still up from 4.26% late Tuesday"
- 오후 1시 18분 유예, 중국 125 | v_truth(trumpstruth.org/statuses/30588) "April 9, 2025, 1:18 PM", v_nbc463 "just before 1:30 p.m.", v_pfflip "shortly after 1 p.m. ET". 다르게 적은 곳: w34640 "April 9, 1:36 pm ET: Trump says he's applying a 90-day pause on new tariffs, except for China, which is being raised to 125%"
- 마감 5,456.90 +9.52, 나스닥 17,124.97 +12.16 | data. 종목의 98% | pbs0409 "98% of the stocks in the S&P 500 index rallied"
- 1940년부터 더 크게 오른 날은 2008-10-13(11.58)과 10-28(10.79) | data
- 미룬 것은 나라별 세율, 10%와 철강·자동차는 그대로 | eo14266 (4월 10일부터 7월 9일까지 나라별 세율을 멈추고 10%); weo2504 "maintained the 10 percent minimum on all countries while further raising tariffs on Chinese goods"; 철강·자동차는 crs48549 표 3 에 계속 시행으로 나옴
- IMF 4월 14일 25% 안팎, 1월 3% 아래 | weo2504 "As of April 14 ... the US effective tariff rate on the world stood at about 25 percent, up from under 3 percent in January 2025"
- 4월 10일 −3.46 | data
- 미중 세율 그래프 | 미국: 2-04 10(eo14195), 3-04 20(eo14228), 4-05 30(eo14257), 4-09 104(eo14259), 4-10 145(eo14266 "deleting “84%” ... inserting “125%”", 125+20), 5-14 30(geneva 10 + 20). 중국: 4-10 84, 4-12 125, 5-14 10(crs48549 "Apr. 12: 125% tariffs on U.S. exports to China goes into effect", "May 14: China agrees to reduce retaliatory tariffs from 125% to 10%")
- 제네바: 5월 14일까지 낮추기로 | geneva "commit to take the following actions by May 14, 2025", "retaining the remaining ad valorem rate of 10 percent"; 5월 12일 +3.26 | data
- 연준 5월 의사록 | min202505 "a significant deterioration in global risk sentiment, which largely reversed following a subsequent pause of some of the tariffs and growing investor optimism about easing of trade tensions"
- IMF 2025년 10월 | gfsr2510 "In part this was because the 90-day pause was announced a week later, sequential trade agreements then resolved some uncertainty, and global economic data remained solid", "buyers have been ready to step in based on the belief that any adverse tariff impacts would be temporary and eventually reversed"
- IMF 논문 | imfwp70 "the exact same firms that suffered on April 2 experienced a significant rebound", "the strongest rebounds after the announced pause"
- AP: 경매, 트럼프 대통령의 말 | v_kitco(로이터: 경매 직전 4.466% → 뒤 4.38%), pbs0409 "Wall Street also got a boost from a relatively smooth auction of U.S. Treasurys", "he had been watching the bond market \"getting a little queasy.\""

### 국채 금리는 사흘째부터 올랐고 달러는 내렸다
- 사흘째 = 4월 7일(발표 뒤 셋째 거래일). 10년물 4.20 → 4.06 → 4.01 → 4.15 → 4.26 → 4.34 → 4.40 → 4.48 | data
- 218일, 163일 75%, 160일 73%, 둘 다 118일, 금리 오름·달러 내림 11일, 4월 10일과 21일 | data (2006-01-03~2026-12-24). 2% 넘게 내린 날은 모두 222일이고, 그날이나 전날의 금리·달러가 없는 나흘(2008-11-11, 2008-11-12, 2009-01-20, 2018-03-22)은 뺐다
- 그림의 닷새: 4월 3, 4, 10, 16, 21일 | data. 연준 달러지수가 뉴욕 정오의 환율로 셈한 값 | FRED DTWEXBGS, DEXUSEU 의 설명
- 한 주 0.47%p, 2001년 11월 뒤로 가장 큼 | data (주마다 마지막 거래일끼리. 2001-11-16 57bp, 그 뒤 가장 큰 것이 2025-04-11 47bp)
- 30년물 4.41 → 4.85 | data
- 달러 4월 3일 −1.31, 4월 2→8일 +0.38, 8→21일 −3.59, 유로 1.0912 → 1.1508 | data
- 일곱 번 견주기 표 | data '견주기'. 날짜는 각 글의 고점과 저점. 달러지수가 2006년부터라 그 앞의 사건은 뺌
- 물량 4분의 1, 꽤 빨리 늘기 시작 | perli "market depth in the 10-year on-the-run nominal security ... declined to about one-quarter of recent levels, before starting to recover fairly quickly"
- 2020년 3월에는 한참 못 미침 | perli "was unnerving, but it was nowhere close to what happened in March 2020", "the Treasury market continued to function adequately"

### 국채와 달러가 왜 약했나, 설명은 갈린다
- 빚을 얹은 거래 | perli "many leveraged investors were positioned to benefit from a decrease in Treasury yields of longer maturity relative to equivalent-maturity interest rate swaps", "the trade should be quickly unwound, which is what appears to have happened", "involved selling longer-term Treasury securities, which likely exacerbated the increase in longer-term Treasury yields"
- 환헤지 | bis105pdf(2025년 6월 20일) "a more plausible explanation for the slide in the dollar during this period is the hedging activity of non-US investors", "In April and May 2025, the largest declines in the US dollar occurred during Asian trading hours"
- 국채의 웃돈 | w34640 "Convenience yield erosion for long bonds is consistent with a reduction in the hedging property, reflected in a rising stock-bond covariance", "The short end of the Treasury curve, however, continued to exhibit the safe-asset hedging property"
- 달러 자산의 수요 | dollarerosion "the decline in the dollar convenience yield predates the April 2025 shock by two years", "consistent with shifts in global demand for U.S. dollar safe assets"
- 제도에 대한 믿음 | buba(2026-10-30, Discussion Paper 34/2026) "the safe haven shock explains most of the fall in equity prices and the spike in volatility", "the unusual combination of a weaker dollar and higher long-term US yields are driven primarily by the US Institutional Credibility shock", "a deterioration in confidence in the institutional and policy environment"
- 관세의 불확실성 | upheaval(July 2026) "uncertainty depreciates the currency even as the tariff level pushes toward appreciation", "only an uncertainty shock pairs currency depreciation and falling equity prices with an unchanged interest-rate differential—a pattern that neither tariff-level nor convenience-yield shocks reproduce"
- 470억 달러 나감, 보통 한 달 470억 달러 들어옴, 만기 1년 이상 국채 | w34640 "the typical month has seen 47 billion USD flow into US long-term Treasuries", "April 2025, however, saw a 47 billion USD outflow from long-term Treasuries", "from February 2023 ... to March 2025", "long-term refers to maturity of 1 year and above"
- 4월에 많이 팔고 5~6월에 대부분 돌아옴 | bisqr2509x "While some non-US investors sold significant volumes of US assets in April, most of these flows reversed in May and June"
- 눈에 띄는 규모의 매도 증거 없음 | min202505 "no evidence indicated that foreign investors had sold material amounts of U.S. assets"
- 미국 주식 954억 달러 | gfsr2510 각주 7 "US equity net inflows were $95.4 billion over April and May"

### 고점에서 회복까지 열 장면
- 34거래일, 마지막 나흘(4월 3, 4, 7, 8일) −12.14 | data. 장면의 숫자(종가, VIX, 10년물, 등락) | data
- 전체: 48일, 80일 | data
- 1 고점: 2월 4일 관세에서 15일 | eo14195, crs48549
- 2 10% 하락: 전날 철강·알루미늄 | weo2504 "effective March 12"; 무역 소식 | min202503
- 3 발표: 세율 | annex1; 닫힌 뒤 | w34640 4:15 pm
- 4 맞대응: 34% | w34640, eo14259; 10년물은 4.01까지 내림 | data
- 5 거짓 소식 | nbc0407, politifact; 코스피 −5.57 | data, 닛케이 −7.83 | newsis0407b
- 6 저점: 시작(4월 9일 0시 1분)은 종가(오후 4시)의 여덟 시간 뒤 | eo14257; 34 → 84 행정명령이 4월 8일 | eo14259, crs48549 "Apr. 8-9"; 2020년 봄 뒤로 가장 높음 | data (52.33 을 넘은 마지막 날 2020-04-01)
- 7 유예: 125 | eo14266; 금리 4.50 가까이 → 4.34, 전날 4.26 | pbs0409, data
- 8 4월 21일: 파월 비난, 투자자의 의심 | ap0421 "Trump talked Monday about a slowdown ... unless \"Mr. Too Late, a major loser, lowers interest rates, NOW.\"", "investors worldwide get more skeptical about U.S. investments because of President Donald Trump's trade war and his criticism of the Federal Reserve"; −2.36, 금리 4.42, 달러 −0.66 | data
- 9 제네바: 145 → 30, 125 → 10 | geneva, crs48549
- 10 회복: 나라별 세율은 미뤄져 있었다 | eo14266 "until 12:01 a.m. eastern daylight time on July 9, 2025"; 중국의 24%p 도 90일 멈춤 | geneva; 사상 최고 | data

### 코스피의 저점은 4월 9일, 원/달러는 그날 1,484.1원이었다
- 4월 4일 32.9원 내린 1,434.1원, 까닭 둘 | newsis0407b "지난 4일 미국의 경기 둔화 우려에 따른 달러 약세와 윤 전 대통령 탄핵에 따른 정치 불확실성 일부 해소로 1434.1원으로 32.9원 떨어져", "윤석열 전 대통령 파면에 따른 정치 불확실성"; ECOS 731Y003; 코스피 −0.86 | data
- 4월 7일 코스피 −5.57 2,328.20, 사이드카 8개월 만, 33.7원 1,467.8원 | newsis0407a, newsis0407b "지난해 8월 5일 이후 8개월 만에 사이드카도 발동", "5분간 프로그램매도호가 효력이 정지됐다"; 닛케이 −7.83, 대만 −9.70 | newsis0407b
- 4월 9일 2,293.70 이 2025년 최저 종가 | data; 1,484.1원, 2009-03-12(1,496.5원) 뒤 최고 | asiae0409 "2009년 3월12일(1496.5원) 이후 16년 만의 최고치"
- 유예는 한국 시장이 닫힌 뒤 | 오후 1시 18분(미국 동부) = 4월 10일 오전 2시 18분(한국)
- 4월 10일 +6.60, 1,456.4원(−27.7) | data, ECOS 731Y003(1,484.1 → 1,456.4)
- 4월 17일 2.75%, 환율의 까닭 | bok0417 "원·달러 환율이 미국 관세정책 및 중국의 대응, 증권투자자금 유출입 등에 영향을 받으며 단기간에 큰 폭으로 상승하였다가 반락하였다"
- 그래프 둘의 이름표: 2,671.52, 2,293.70, 5월 29일 회복(2,720.64), 1,477.97(4-08), 1,353.50(6-30) | data
- 외국인 4월 −9.36조, 2024년 8월~2025년 4월 아홉 달 순매도, 5월 +1.17조 | data (ECOS 901Y055). 유가증권시장 값인지는 econ0426 "이달 1일부터 25일까지 ... 유가증권시장", "9개월 연속 순매도"와 견줘 확인
- 한국 세율 표
  - 4월 9일 25, 10일부터 10 | annex1, eo14266
  - 8월 7일 15 | wh_eo0731 부속서 1 "South Korea 15%", "7 days after the date of this order"(7월 31일), crs48549 "to go into effect Aug. 7"
  - 7월의 합의 | frkorea "the historic announcement in July of the Korea Strategic Trade and Investment Deal"; 3,500억 달러, 25 → 15 | khan0724 "한국은 대미 투자 규모를 3500억달러(약 516조원)로 확대하고, 미국은 상호관세를 25%에서 15%로 낮추기로 했다", usk_fact "$150 billion", "$200 billion"
  - 자동차 15, 11월 1일부터 | usk_fact "will reduce its Section 232 sectoral tariffs on automobiles ... to 15 percent"; frkorea "automobiles and automobile parts ... on or after 12:01 a.m. eastern time on November 1, 2025"
  - 2026년 2월 24일 10, 150일 | sec122 "for a period of 150 days, a temporary import surcharge of 10 percent ad valorem ... effective February 24, 2026"; 상호관세는 대법원 판결로 무효 | scotus, wiley "Reciprocal Tariffs (Invalidated*)"
  - 2026년 7월 24일 12.5, 본래 관세를 더한 값 | wiley "12.5% combined duty applicable to imports from Japan, Korea, and Switzerland", mt0724 "301조 관세와 합산해 총 12.5%"
- 11월 25일 제안 15%, 협의와 약속이 만족스럽지 않으면 25% | frkorea301 "up to 15 percent, net of MFN rates and existing Section 301 tariffs", "should the Trade Representative find that ongoing consultations and existing commitments are unsatisfactory ... a tariff of up to 25 percent"; 의견 1월 5일, 공청회 1월 25일 | frkorea301 DATES
- 품목별 관세 물건은 빠짐 | mt0724 "자동차·철강·반도체 등 기존 무역확장법 232조 대상품목 ... 부과되지 않는다"; wileyalert "exemptions for products currently subject to specified tariffs imposed under Section 232 ... Semiconductor articles"

### S&P 500은 80일, 코스피는 50일 만에 되찾았다
- 표: 코스피 4-09 −14.1 5-29 50일, 나스닥 −23.9 6-26 79일, S&P 6-27 80일, 다우 −15.6 7-03 86일 | data '되찾기'
- 5월 2일 4월 2일의 종가를 넘음, 6월 27일 사상 최고 | data
- 코로나 148일 | data '회복일' (2020-03-23 → 08-18), 2020-covid-pandemic 글과 같음
- 원화: 6월 27일 원/달러 −5.6, 원화 S&P −5.1, 회복 7월 28일 | data (DEXKOUS)
- 그래프: 연말에 코스피가 가장 높고 다우가 가장 낮다(157.7, 115.9, 111.4, 107.7) | data
- IMF 2.7 → 1.8 | weo2504 "growth is projected to decrease in 2025 to 1.8 percent ... 0.9 percentage point lower than the forecast rate in the January 2025"
- 실제 2.3, 1분기 0.1, 2분기 4.0(연율), 물가 2.7 | data (GDPC1, A191RL1Q225SBEA, CPIAUCNS)
- 90% 가까이 | nyfedwho "using import data through November 2025. We find that nearly 90 percent of the tariffs' economic burden fell on U.S. firms and consumers"

### 관세는 근거 법을 바꿔 가며 이어졌다
- 하루 만에 멈춤, 넉 달 뒤(8월 7일) 다른 숫자 | eo14266, wh_eo0731, crs48549
- 통상 전문 법률회사의 정리 | wiley, wileyalert (Wiley Rein)
- 2025-05-12 제네바 | geneva
- 2025-07-31 10~41%, 8월 7일 | crs48549 "10%-41%, depending on the country of origin", "July 31: President proclaims new country-specific tariff rates ... to go into effect Aug. 7"
- 2025-11-10 펜타닐 20 → 10 | fsn "from 20 percent to 10 percent, effective November 10, 2025"
- 2026-02-20 판결 | scotus "Decided February 20, 2026", "IEEPA does not authorize the President to impose tariffs"; 같은 날 122조 10% | wiley "Formally announced on February 20, 2026, with a 10% rate for every country"; 150일 | sec122 "for a period not exceeding 150 days unless extended by an Act of the Congress"
- 2026-07-24 301조 60개 경제 10 또는 12.5, 강제노동 | wiley "Duties of 10% and 12.5% effective as of July 24, 2026", ustr0723 "imposing tariffs on 60 economies for their failure to impose and effectively enforce a prohibition on the importation of goods produced with forced labor"; 122조 끝남 | wiley "Expired as of July 24, 2026"
- 25개 주의 소송 | ectrade "25 states sue Trump over Section 301 forced-labor tariffs"(2026-08-04 기사, "filed Monday in the U.S. Court of International Trade" = 8월 3일)
- 2026-11-25 14개 경제, 지나친 생산 설비, 시작 안 함, 1월 5일과 25일 | ustr1125 "14 economies relating to structural excess capacity", wileyalert "are not yet in effect", "due January 5, 2027, and will hold a public hearing beginning January 25, 2027"
- 돌려주는 관세는 관세에서 빼지 않고 연방정부의 자본이전으로 적는다 | v_beafaq "these refunds are classified as a capital transfer from the federal government"
- 걷은 관세 ÷ 상품 수입: 2.85, 11.3, 6.86, 3.48(2019년 4분기), 1959년부터 가장 높음 | data (B235RC1Q027SBEA ÷ A255RC1Q027SBEA)
- 와튼 7.1(8월), 1,660억, 1,260억 달러 | pwbm1014 "As of August 2026, the average effective tariff rate stood at 7.1 percent", "totaled approximately $166 billion", "CBP has certified approximately $126 billion in refunds through October 2, 2026"

### 투자자의 눈으로 다시 보면
- 2025년 말까지 +11.4, 4월 9일 빼면 +1.7, 4월 3·4일 빼면 +24.5 | data
- 가장 많이 내린 이틀(4월 4일, 3일)과 가장 많이 오른 하루(9일)가 5거래일 안 | data (2% 넘게 움직인 날 목록)
- 4월 3·4일 국채 값 오름, 10·21일 셋이 함께 내림 | data (금리 −14, −5, +6, +8bp, 달러 −1.22, −0.66)
- 원화 저점 4월 21일, 회복 7월 28일 | data
- 한국 세율 25 → 10 → 15 → 10 → 12.5 | 위 한국 세율 표. 6월 27일에는 합의 전 | frkorea "announcement in July"

### 헷갈리기 쉬운 점·떠올려 보기
- 18.9 가운데 발표 전 7.7, 4월 2→8일 12.1 | data
- 유예로 남은 것 | eo14266, crs48549, weo2504
- 4월 7일의 글 | politifact, nbc0407; 9일 오후 1시 18분 | v_truth
- 약세장의 20% | pbs0409 "a more vicious fall of 20%" ("bear market"); −18.9, −23.9 | data
- 코스피 −12.6 과 −14.1 | data
- 한국 25%: 660 ÷ 1,315 = 50.2, 절반 25.1 | census_kr, data
- 나머지 네 답은 위 본문의 근거와 같다

### 자료마다 다른 것과 확인하지 못한 것
- 예일 22.5, 1909년 뒤로 가장 높음 | yale_apr2_25 "now 22 ½%, the highest since 1909"; IMF 25 | weo2504; 11.3 | data
- 낮은 까닭: 예외, 세율이 낮은 쪽으로 옮겨 삼 | nyfedwho "because of the many exemptions granted", "A second reason for the lower average duties is that importers shift away from high-tariffed goods"
- 인구조사국 표는 2025년 4월에 보관된 사본(보관 시각 2025-04-06) | census_*. 올림 방법은 ustrcalc2 에 나오지 않음
- 유럽중앙은행: 1986년 뒤 세 번째 | ecbart202511 "the third largest weekly increase since 1986"; 이 글의 셈으로 네 번째 | data (57, 51, 49, 47bp)
- 유로에 견줘 6.5% | dollarerosion "Between April 1 and April 21, the U.S. dollar depreciated by 6.5% against the Euro"
- 학술지 전의 원고 | w34640(NBER), dollarerosion(2026-01-12 원고), upheaval(NBER 학회 원고, 짧은 글은 AEA P&P 에 실림), imfwp70(작업 논문)
- 4월 9일의 시각 | v_truth, v_cd84, w34640 부록의 CNN 주소
- 거짓 소식의 시작 | nbc0407 "no one could trace the origins of the alleged news", "the first post ... came at 10:11 a.m."; politifact "the markets started climbing at 10:09 a.m.", "The original source of the information remains unclear"; politifact "appeared to start with the X account Hammer Capital at 10:11 a.m."
- 언론의 설명 | pbs0409, newsis0407b
- 관세의 그 뒤 | frkorea301, wileyalert(2027년 1월 일정), ectrade

## 글을 쓰지 않은 쪽이 다시 맞춘 기록

확인한 문장은 320개쯤이다(본문 254, 그림 설명 10, 장면과 안내 글 46, index.md 9). 숫자는 `v/calc1.py`~`v/calc4.py` 로 `data/*.csv`·`raw/` 에서 다시 셈했고, 글쓴이의 `data.py` 는 쓰지 않았다. 사실은 `src/*.txt` 에서 문장을 찾았고, 모자란 것은 `src/v_*.txt` 로 새로 받았다. `event` 의 숫자와 날짜는 미리 정해 둔 값과 같아 고치지 않았다. 고치기 전 파일은 `v/orig/` 에 있다.

### 틀려서 고친 것 (전 → 후 | 근거)
1. 2% 넘게 내린 날 221일, 금리 내림 166일, 달러 오름 162일, 둘 다 120일 → 218일, 163일, 160일, 118일(75%, 73%, 11일은 그대로) | 직접 셈. 2% 넘게 내린 날은 모두 222일이고 그날이나 전날의 금리·달러가 없는 날이 나흘(2008-11-11, 2008-11-12, 2009-01-20, 2018-03-22)이다. 전에는 쉰 날을 건너뛴 이틀 치 변화가 하루로 섞였다. `data.py`, `data.json`, 본문, 그림 설명, 퀴즈를 고치고 나흘을 뺐다고 적음
2. 90일 유예 발표 오후 1시 36분 → 오후 1시 18분(본문, 헷갈리기 쉬운 점) | v_truth "April 9, 2025, 1:18 PM", v_nbc463 "just before 1:30 p.m.", v_pfflip "shortly after 1 p.m. ET". 1시 36분은 w34640 부록이 CNN 에서 옮긴 시각
3. 중국의 84% 발표 오전 8시 30분 → 오전 8시 전 | v_cd84 "Updated: 2025-04-09 19:10"(미국 동부 7시 10분), v_fortune84 "7:57 AM ET"
4. 상호관세 발표 오후 4시 15분 → 오후 4시 6분에 시작한 연설 | v_dcpd "The President spoke at 4:06 p.m. in the Rose Garden"
5. IMF 논문: 사흘 동안 주가가 12% 내렸다 → 평균 3.0% 내렸다 | imfwp70 표 2 CRRLib[−1,+1] 평균 −0.0303. 12%는 하위 10%와 상위 10% 사이의 폭("over the same range")
6. 같은 논문: 교역에 많이 기댄 회사 → 자기 나라의 대미 수출에 따라 매출이 크게 움직이는 회사(작은 제목, 반등 목록도) | imfwp70 "how its sales co-move with exports from its home country to the United States". IMF 의 견해가 아니라 연구자들의 논문으로 적음
7. 4월 7일 거짓 소식: NBC 와 폴리티팩트가 다르게 적은 것처럼 씀 → 둘 다 X 의 첫 글은 10시 11분, 주가는 10시 9분부터 오름, 처음 나온 곳은 둘 다 못 밝힘 | nbc0407, politifact "the markets started climbing at 10:09 a.m.", "The original source of the information remains unclear"
8. 돌려준 관세를 빼지 않은 값일 수 있다 → 빼지 않고 따로 적는다 | v_beafaq "classified as a capital transfer from the federal government"
9. 4월 10일과 21일에 국채가 함께 내렸다 → 10년물 국채(장면 8 제목, 투자자의 눈) | ap0421 "shorter-term Treasury yields fell", "But longer-term yields rose"

### 자료보다 세게 쓴 것을 낮추거나 또렷하게 한 것
10. 무역적자가 큰 나라에 더 높은 세율 → 수입액에 견줘 무역적자가 큰 나라 | aeicalc "trade deficit divided by US imports"
11. 셈한 값은 발표한 세율과 1%p 안쪽 → 여기 든 일곱 곳은 0.25로 셈한 값과 1%p 안쪽 | 직접 셈(가장 큰 차이는 일본 0.9). 다른 나라는 셈하지 않음
12. BIS 보고서 → 회보. "환헤지만이 까닭은 아니며 갈라내기 어렵다"를 더함 | bis105pdf "hedging was not the sole driver", "difficult to disentangle hedging from speculative positioning or disinvestment"
13. 장·크리슈나무르티: 수요가 바뀐 것으로 설명했다 → 수요가 바뀐 것과 들어맞는다고 봤다 | dollarerosion "consistent with shifts in global demand"
14. 만기 1년이 넘는 → 1년 이상인 | w34640 "maturity of 1 year and above"
15. 11월 25일 제안: 모두 더해 15%로 하자 → 본래의 관세와 7월의 301조 관세까지 더해 최대 15%. 2027년 1월 1일 현재 정해지지 않았다고 적음 | ustr1125, frkorea301 "up to 15 percent, net of MFN rates and existing Section 301 tariffs"
16. 한국 세율 표: 4월 5일부터 10%였다가 9일 25%가 된 것, 자동차 15%가 11월 1일 통관분부터인 것을 또렷하게 | eo14257, eo14266, frkorea "on or after 12:01 a.m. eastern time on November 1, 2025"
17. 25개 주 소송에 날짜와 법원을 적음(8월 3일, 국제무역법원) | ectrade "filed Monday in the U.S. Court of International Trade"
18. 유럽중앙은행 → 유럽중앙은행의 보고서 | ecbart202511 은 금융안정보고서의 특집 글
19. 폰 화면에서 장면 6의 번호가 아래 "4월" 글자를 덮어 자리를 옮김

### 참고 자료
- 더함: 4월 2일 연설 기록(govinfo), 트럼프 대통령의 4월 9일 글 기록, 폴리티팩트 4월 9일, 차이나데일리, AP(포천), 로이터 국채 경매(Kitco), 머니투데이 4월 4일, 미국 경제분석국의 환급 설명
- 기존 주소는 `src/` 에 받아 둔 원문의 주소와 모두 맞음. IMF 세 주소는 자동 요청에는 403 을 돌려주지만, 논문 PDF 를 다시 받아 `src/imfwp70.pdf` 와 같은 파일임을 확인함(나머지 두 IMF 주소는 글쓴이가 받아 둔 PDF 만 봤고 다시 열어 보지 않음). FRED·Yahoo·한국은행 화면 주소는 하나씩 열어 보지 않음

### 글쓴이가 확신이 덜하다고 한 것
- 관세 ÷ 수입 11.3%·6.9%: B235RC1Q027SBEA(연방정부가 걷은 관세) ÷ A255RC1Q027SBEA(상품 수입), 둘 다 미국 국민소득 통계의 계절조정 연율. 값과 "1959년부터 가장 높다"가 맞음
- 외국인 9조 3,600억 원은 코스피 시장 값: 한국거래소 자료를 쓴 econ0426 의 2024-08~2025-04-25 누적 38.94조에서 4월 1~25일 9.79조를 빼면 29.14조로, 한국은행 901Y055 의 2024-08~2025-03 합과 같음
- 한 주 금리 상승: 57bp(2001-11-16), 51·49bp(1986년 봄), 47bp(2025-04-11). "2001년 11월 뒤로 가장 크다"가 맞음. 유럽중앙은행의 "세 번째"와 다른 까닭은 글 끝에 적혀 있음
- 기사 하나로 적은 까닭: 국채 경매는 로이터(v_kitco: 경매 직전 4.466% → 뒤 4.38%), 4월 4일 원/달러는 머니투데이·아시아경제가 같은 까닭을 적어 둘째 자료가 생김

### 확인했지만 확신이 덜한 것
- 4월 9일 1시 18분은 대통령의 글을 모은 민간 기록의 시각이다. 원래 글은 직접 열어 보지 않았고, NBC 와 폴리티팩트의 시각과는 맞는다
- 중국의 84% 발표가 정확히 몇 시 몇 분인지는 모른다. 그래서 "오전 8시 전"으로만 적었다
- 2026년 11월 25일 뒤의 결정과 301조 소송의 판결은 검색에서 찾지 못했다. 글에도 "나오지 않았거나 확인하지 못했다"고 적혀 있다
- 장면 열 개는 글·숫자·날짜와 그래프의 점을 모두 맞췄고 `check.py` 가 하나씩 넘기며 겹침을 봤다. 그림으로 본 것은 열 점이 모두 나오는 첫 화면이다
- 견주기 표는 `/history/2023-treasury-yield-surge/`, `/history/2024-yen-carry-unwind/` 로 이어진다. 두 글이 함께 올라가야 링크가 산다

## 원문 이름과 주소

- `aeicalc` <https://www.aei.org/economics/president-trumps-tariff-formula-makes-no-economic-sense-its-also-based-on-an-error/>
- `annex1` <https://www.whitehouse.gov/wp-content/uploads/2025/04/Annex-I.pdf>
- `ap0421` <https://www.pbs.org/newshour/economy/wall-street-and-the-dollar-plunge-as-investors-worry-about-trumps-trade-war>
- `asiae0409` <https://core.asiae.co.kr/article/2025040916145441383>
- `bis105pdf` <https://www.bis.org/publications/bulletin-105-us-dollars-slide-april-2025-role-fx-hedging.pdf>
- `bisqr2509x` <https://www.bis.org/publ/qtrpdf/r_qt2509x.htm>
- `bok0417` <https://www.ajunews.com/view/20250417094440259>
- `buba` <https://bundesbank.de/content/1008282>
- `census_jp` <https://web.archive.org/web/20250410id_/https://www.census.gov/foreign-trade/balance/c5880.html>
- `census_kr` <https://web.archive.org/web/20250410id_/https://www.census.gov/foreign-trade/balance/c5800.html>
- `crs48549` <https://www.congress.gov/crs_external_products/R/PDF/R48549/R48549.12.pdf>
- `dollarerosion` <https://www.hoover.org/sites/default/files/2026-01/DollarErosion.pdf>
- `ecbart202511` <https://www.ecb.europa.eu/press/financial-stability-publications/fsr/special/html/ecb.fsrart202511_01~fdf147a04a.en.html>
- `econ0426` <https://economist.co.kr/article/view/ecn202504260015>
- `ectrade` <https://supplychaindive.com/news/25-states-sue-trump-over-section-301-forced-labor-tariffs/826908>
- `eo14195` <https://www.federalregister.gov/documents/2025/02/07/2025-02408/imposing-duties-to-address-the-synthetic-opioid-supply-chain-in-the-peoples-republic-of-china>
- `eo14228` <https://www.federalregister.gov/documents/2025/03/07/2025-03775/further-amendment-to-duties-addressing-the-synthetic-opioid-supply-chain-in-the-peoples-republic-of>
- `eo14257` <https://www.federalregister.gov/documents/2025/04/07/2025-06063/regulating-imports-with-a-reciprocal-tariff-to-rectify-trade-practices-that-contribute-to-large-and>
- `eo14259` <https://www.federalregister.gov/documents/2025/04/14/2025-06378/amendment-to-reciprocal-tariffs-and-updated-duties-as-applied-to-low-value-imports-from-the-peoples>
- `eo14266` <https://www.federalregister.gov/documents/2025/04/15/2025-06462/modifying-reciprocal-tariff-rates-to-reflect-trading-partner-retaliation-and-alignment>
- `frkorea` <https://www.federalregister.gov/documents/2025/12/04/2025-21940/implementing-certain-tariff-related-elements-of-the-us-korea-strategic-trade-and-investment-deal>
- `frkorea301` <https://www.federalregister.gov/documents/2026/12/03/2026-24555/notice-of-determination-and-request-for-comments-concerning-proposed-action-in-the-section-301>
- `fsn` <https://www.federalregister.gov/documents/2025/11/07/2025-19825/modifying-duties-addressing-the-synthetic-opioid-supply-chain-in-the-peoples-republic-of-china>
- `fsr202504` <https://www.federalreserve.gov/publications/files/financial-stability-report-20250425.pdf>
- `geneva` <https://www.whitehouse.gov/briefings-statements/2025/05/joint-statement-on-u-s-china-economic-and-trade-meeting-in-geneva/>
- `gfsr2510` <https://www.imf.org/-/media/files/publications/gfsr/2025/october/english/ch1.pdf>
- `imfwp70` <https://www.imf.org/-/media/files/publications/wp/2026/english/wpiea2026070-source-pdf.pdf>
- `khan0724` <https://www.khan.co.kr/article/202607241628001/>
- `min202503` <https://www.federalreserve.gov/monetarypolicy/fomcminutes20250319.htm>
- `min202505` <https://www.federalreserve.gov/monetarypolicy/fomcminutes20250507.htm>
- `mt0724` <https://www.mt.co.kr/economy/2026/07/24/2026072409440974572>
- `nbc0407` <https://www.nbcnews.com/business/markets/errant-headline-tariffs-pause-briefly-sent-stocks-soaring-rcna200004>
- `newsis0407a` <https://www.newsis.com/view/NISX20250407_0003129593>
- `newsis0407b` <https://www.newsis.com/view/NISX20250407_0003129719>
- `nyfedwho` <https://libertystreeteconomics.newyorkfed.org/2026/02/who-is-paying-for-the-2025-u-s-tariffs/>
- `pbs0409` <https://www.pbs.org/newshour/economy/u-s-stocks-shoot-to-historic-gains-after-trump-pauses-most-of-his-tariffs>
- `perli` <https://www.newyorkfed.org/newsevents/speeches/2025/per250509>
- `politifact` <https://www.politifact.com/factchecks/2025/apr/08/tweets/trump-hassett-tariff-pause-stock-market-rally-x/>
- `powell0404` <https://www.federalreserve.gov/newsevents/speech/powell20250404a.htm>
- `pwbm1014` <https://budgetmodel.wharton.upenn.edu/p/2026-10-14-effective-tariff-rates-and-revenues-updated-october-14-2026/>
- `scotus` <https://www.supremecourt.gov/opinions/25pdf/24-1287_4gcj.pdf>
- `sec122` <https://www.whitehouse.gov/presidential-actions/2026/02/imposing-a-temporary-import-surcharge-to-address-fundamental-international-payments-problems/>
- `upheaval` <https://conference.nber.org/conf_papers/f246128.pdf>
- `usk_fact` <https://www.whitehouse.gov/fact-sheets/2025/11/joint-fact-sheet-on-president-donald-j-trumps-meeting-with-president-lee-jae-myung/>
- `ustr0723` <https://ustr.gov/about/policy-offices/press-office/press-releases/2026/july/ustr-takes-action-forced-labor-section-301-investigations>
- `ustr1125` <https://ustr.gov/about/policy-offices/press-office/press-releases/2026/november/ustr-makes-determinations-and-proposes-actions-14-section-301-investigations-relating-structural>
- `ustrcalc2` <https://web.archive.org/web/20250410id_/https://ustr.gov/issue-areas/reciprocal-tariff-calculations>
- `v_beafaq` <https://www.bea.gov/help/faq/1488>
- `v_cd84` <https://www.chinadaily.com.cn/a/202504/09/WS67f655aca3104d9fd381e672.html>
- `v_dcpd` <https://www.govinfo.gov/content/pkg/DCPD-202500423/html/DCPD-202500423.htm>
- `v_fortune84` <https://fortune.com/asia/2025/04/09/beijing-tariffs-american-goods-84-trump-104-duties-china-imports/>
- `v_kitco` <https://www.kitco.com/news/off-the-wire/2025-04-09/us-treasury-10-year-note-auction-outcome-shows-strong-demand>
- `v_nbc463` <https://www.nbcnews.com/business/rcna200463>
- `v_pfflip` <https://www.politifact.com/factchecks/2025/apr/09/donald-trump/flip-flop-trump-pauses-country-tariffs-90-days>
- `v_truth` <https://trumpstruth.org/search?query=90+day+PAUSE&start_date=2025-04-09&end_date=2025-04-09>
- `w34640` <https://www.nber.org/system/files/working_papers/w34640/w34640.pdf>
- `weo2504` <https://www.imf.org/-/media/files/publications/weo/2025/april/english/ch1.pdf>
- `wh_eo0731` <https://www.whitehouse.gov/presidential-actions/2025/07/further-modifying-the-reciprocal-tariff-rates/>
- `wiley` <https://www.wiley.law/trump-administration-tariff-tracker>
- `wileyalert` <https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity>
- `yale_apr2_25` <https://budgetlab.yale.edu/research/where-we-stand-fiscal-economic-and-distributional-effects-all-us-tariffs-enacted-2025-through-april>
