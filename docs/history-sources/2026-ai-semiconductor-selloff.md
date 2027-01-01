# 2026년 AI·반도체 급락 - 코스피는 6월, S&P 500은 10월이 고점이었다

글은 `contents/history/2026-ai-semiconductor-selloff/` 에 있다. 적는 법과 이름의 뜻은 [README](README.md)에 있다.

## 문장마다의 근거

src/ 안의 파일, data = data.py 계산, verify = verify.py 계산. 숫자는 모두 이 두 코드로 셈했다. raw/ 는 야후 일별 시세로 둘째 칸이 종가, 셋째 칸이 배당까지 넣은 수정 종가다. src 파일의 첫 줄이 주소다. 모두 2027-01-01에 받았다.

지수의 등락률은 기사에서 옮기지 않고 시세로 셈했고, 기사의 숫자와 맞는지 견줬다. 코스피 2026년 303일(2025년 뒤쪽 포함)의 종가는 한국은행(raw/bok_kospi.csv, 802Y001)과 야후가 하루도 다르지 않다 | data "한국은행 코스피와 다른 날 []"

### 글 머리와 첫 그림
- S&P 500 −11.8%(10-06 7,818.93 → 12-15 6,893.46), 그날이 사상 최고 | data, lb1006 "The U.S. stock market hit an all-time high"
- 코스피 −48.5%(6-22 9,114.55 → 11-25 4,697.51), 석 달 반 앞섬(6-22와 10-06은 106일) | data, yr1 "종가 기준 사상 최고점은 6월 22일 기록한 9114.55였다"
- 두 지수 모두 12-31까지 고점을 되찾지 못함, 저점은 지금까지의 저점 | data(12-31 고점에서 −7.1, −43.2)
- 지수가 내린 폭 = 종목마다 비중 × 내린 폭의 합 | 시가총액으로 만든 지수의 셈. data 에서 12-28 비중을 거꾸로 구하면 44.1%로 기사(yr3 43.8%)와 맞다
- 6월 22일 두 종목 비중 55.7% | yr2 "6월 22일 삼성전자와 SK하이닉스의 합산 시가총액은 유가증권시장 전체의 55.67%에 달했다"
- 두 종목 −58.2%(삼성전자 −51.7, SK하이닉스 −64.7의 평균), 나머지 −36.2%, 몫 32.4%p·16.0%p | data "첫 그림"
- 6월 22일 두 회사 시가총액이 거의 같음 | v_cap0622 "SK하이닉스 시가총액은 이날 장 마감 기준 2080조3782억원", "삼성전자 시가총액(2066조6595억원)"(우선주를 더하면 삼성전자가 더 큼), data 셈도 같다. k0623 다음 날 "SK하이닉스 시총은 1820조9545억원(우선주 제외), 삼성전자 시가총액은 1812조3464조원"
- 비중 34.0%면 43.7%, 두 종목만 32.4%, 나머지만 16.0% | data
- 단순하게 만든 계산이고 새로 상장한 종목·주식 수는 셈하지 않았다고 그림 옆에 밝힘

### 용어
- 반도체지수: 미국 상장 30곳, 미국 회사가 아니어도 됨 | soxdef2 "comprising the 30 largest U.S.-traded companies (not necessarily U.S. companies) primarily involved in the design, distribution, manufacture, and sale of semiconductors"
- 하이퍼스케일러와 다섯 회사 | fsr2611 "This analysis defines hyperscalers as Amazon, Alphabet, Meta Platforms, Microsoft, and Oracle", k0731a "하이퍼스케일러(대규모 데이터센터 운영사)"
- 동일가중 | 뜻풀이. 쓴 펀드는 raw/rsp.json longName "Invesco S&P 500 Equal Weight ETF"
- 서킷브레이커 8%·1분·20분 | dd1113 "지수가 전 거래일보다 8% 이상 하락한 상태로 1분간 지속되면 1단계가 발동돼 20분간 매매가 중단된다", k0623 도 같다
- 사이드카 5분 | dd1113 "코스피200 선물가격이 전 거래일보다 5% 이상 오르거나 내린 상태가 1분간 지속되면 프로그램 매수 또는 매도호가의 효력을 5분간 정지한다"
- 단일종목 레버리지 ETF, 5월 27일 | kcmi1 "2026년 5월 27일 삼성전자와 SK하이닉스를 기초자산으로 하는 단일종목 레버리지ㆍ인버스(2×) ETF가 출시되었다"
- 할인율 | 뜻풀이(계산의 뜻). 쓰인 곳은 bis2612 "higher discount rates"

### 숫자로 요약
- −11.8, −48.5, −2.3(RSP 배당 포함), 기술 업종 −24.8(XLK) | data
- 46일, 1997년부터 해마다 센 것 가운데 가장 많음(다음은 1998년 33일) | data, fn1227 "하루에 5% 이상 오르거나 내린 날은 지난 29일까지 46거래일이었다"(30일은 −1.16%)
- 자산별 막대 세 기간 | data "자산" A·Z·Y. 지수는 값만, RSP·TLT·LQD는 수정 종가, 금은 GC=F, 서부텍사스유는 CL=F, 달러지수는 DX-Y.NYB. 코스피 마지막 거래일 12-30. 비트코인은 야후에 12-31 값이 비어 12-30 값
- TLT 20년 넘게 남은 국채, LQD 투자등급 회사채 | raw/*.json longName "iShares 20+ Year Treasury Bond ETF", "iShares iBoxx $ Investment Grade Corporate Bond ETF"

### 6월까지
- 코스피 2025년 +75.6, 2026년 6-22까지 +116.3, 2025-06-20 3,021.84 → 9,114.55(3.02배) | data, verify
- SK하이닉스 25만 7천 → 291만 9천, 반도체지수 2.8배(2.81), 고점이 같은 6-22 | data, verify
- 표의 등락률과 고점 날짜 여덟 줄 | data "지수", "종목"
- 마이크론은 메모리 반도체 회사 | k0728 "엔비디아와 AMD, 마이크론 등 미국 반도체주". 메모리는 널리 알려진 사실
- 34.0% → 55.67% | yr3 "지난해 말 34.0%에서 43.8%로 9.8%p 확대됐다", yr2(위). 둘 다 "한국거래소에 따르면"
- 이투데이가 든 까닭 | yr2 "AI 투자 확대에 따른 반도체 호황이 증시 상승을 이끌었으나", "반도체 기업의 실적 개선과 정부의 자본시장 활성화 정책이 투자심리를 끌어올렸다"
- 3월 4일 −12.06%, 이란 전쟁 뒤 | data, k0304 "시장 폭락은 미국과 이란의 전쟁으로 중동발 리스크가 고조된 결과로 분석된다"
- 1996년 12월부터의 종가에서 가장 큰 하락 | data 순위(다음은 2001-09-12 −12.02), k0304d "이날 코스피 하락률은 역대 가장 컸다. 직전 역대 1위는 … 2001년 9월 12일 기록한 12.02%"
- 하루 변동성 3.6%, 1.4% | kcmi3 "올해 상반기 코스피 일간 수익률 변동성은 3.6%로 지난해(1.4%)보다 두 배 이상 높아졌다", kcmi2 도 같다
- 그래프 설명(고점 날짜) | data

### 미국
- 10-06 두 지수 최고, 나스닥 11-20까지 −18.1, S&P 500은 그날 −11.6, 12-15 −11.8 | data, verify, lb1006 "the Nasdaq composite tacked 0.4% onto its own"
- 그래프 끝값 100.5, 92.9, 88.7, 74.6, 70.7 | data
- 막대 11-05 −4.36, 11-20 −3.70, 11-23 +4.73 | data
- 괄호 안 등락률 열한 줄 | verify
- 10-06 까닭 | lb1006 "the latest U.S. company to deliver a fatter profit than analysts expected. Stocks also got help from easing yields in the bond market"
- 10-08 | cnn1008 "its annualized revenue was nearing $50 billion, according to the Financial Times. That's lower than the $70 billion figure previously reported by media"
- 10-22 | lb1022 "the majority of U.S. stocks actually rose"
- 10-30 인텔 −28.6% | data, lb1030 "Intel sank almost 29% for its worst day since 1974 after giving a profit forecast that fell below analysts' expectations"
- 11-05 2025년 4월 뒤로 가장 큼, 반도체지수 −12.2 | data, ap1105 "fell 4.4% for its worst day since … April 2025"
- 11-05 까닭 | ap1105 "The nationwide victories for Democrats raised the possibility that governments could force pauses in construction of more data centers", "Critics also said AI stock prices had shot too high and were in a bubble", "how expensive it's become to borrow money"
- 11-16 엔비디아 −4.1, 12일 사임 발표 | verify, nv8k "November 12, 2026 … Jensen Huang has resigned as President, Chief Executive Officer", lb1116 "Nvidia sank again following last week's resignation of its CEO"
- 11-20 7거래일 내리, 엔비디아 −14.0, VIX 35.89 2026년 최고 | data
- 11-23 복귀 발표, 엔비디아 +31.5, 2026년에 가장 크게 오름 | nv8k "Jensen Huang has been reinstated as President and Chief Executive Officer", lb1123 "the surprise return of Jensen Huang as its CEO", data
- 12-10 | fomc1209(12-09 인상), r1210 "Nscale announced it was pausing work at its West Virginia data center while it sought financing"와 물가, lb1210 "nearly 95% of the stocks within the S&P 500 fell"
- 12-15 | lb1215 "worries about AI profits, inflation and interest rates"
- 12-17 엔비디아 +11.8 | verify, lb1217 "Nvidia was the strongest force lifting the S&P 500"
- 기사가 든 까닭을 옮긴 것이고 확인한 것은 아니라고 표 위에 밝힘

### 몇 종목인가
- 업종 열하나의 세 기간, 다섯이 오름, SPY −11.6, RSP −2.3 | data "업종", 모두 수정 종가
- 연준 12월 의사록 | min1209 "Equity prices for firms in the hyperscaler, semiconductor, and data center sectors fell notably, while equity prices for the remaining S&P 500 firms increased slightly"
- 임의소비재·유틸리티 뜻풀이
- 11-19 90% 넘게 | lb1119 "more than 90% of the stocks that make up the S&P 500 fell". 12-10 95% | lb1210
- 11월 말 버티는 힘이 약해짐 | bis2612 "other S&P 500 firms initially fared better. However, the resilience of the latter faded in late November"
- 나머지 36%쯤, 코스닥 −32.8 | data, verify
- 반도체 회사 아홉의 고점·저점·내린 폭·2026년 | data "종목". 야후 종가는 주식 분할을 반영한 값. TSMC는 TSM(미국 상장 ADR)
- SK하이닉스 10-28 83.3조 | hynixq3 "영업이익 83조 3,338억 원", "매출과 영업이익 모두 또다시 역대 최대 분기 실적을 기록했다"
- 삼성전자 10-08 잠정치, 10-29 확정 107.4조 | v_sampre(2026.10.08 잠정 실적, 영업이익 107.4조), samq3 "영업이익 107.4조원", "4분기 연속 최대 매출과 영업이익을 동시에 경신"
- 엔비디아 11-17 1,158억 달러, +103% | nvq3 "$115.8 billion … up 103% from a year ago"
- 하이닉스 발표일(10-28)과 삼성 확정치를 낸 날(10-29) → 11-25: −30.7, −26.4. 엔비디아 11-18 −2.9 | verify
- 여름 분기 이익 32% 가까이 | ap1117 "on track to deliver earnings per share for the summer that are nearly 32% higher than a year earlier, according to FactSet"

### 장면
- 156일, 106거래일, 5% 이상 24일 | data, verify
- 각 장면의 코스피·하루 등락·두 종목 값 | data
- 전체: 4,214.17 → 9,114.55 → 4,697.51 | data
- 1 미국·이스라엘의 공격으로 시작된 전쟁, 원유 70% 이상 | k0305 "미국과 이스라엘의 이란 공습으로 시작된 전쟁", "한국은 원유 수입량 70% 이상이 호르무즈 해협을 통과하는 것으로 집계된다"(머니투데이). 전날 −7.24, 다음 날 +9.63 | data. 코스피·코스닥 서킷브레이커 | k0304d "코스피·코스닥에 서킷브레이커가 발동"
- 2 반도체지수도 같은 날, 장중 9,385.59(6-19) | data, yr1 "6월 19일 코스피는 장중 9385.59까지 치솟으며 연중 최고점"
- 3 오후 2시 33분과 까닭 | k0623 "오후 2시33분 올해 4번째 서킷브레이커 발동", "단기간 지수 급등에 따른 차익실현과 과열 부담", "금리 인상 우려, AI 투자 수익성에 대한 의구심", "미실현 이익에 대한 포괄 과세 이슈"
- 4 중국 메모리 | k0728 "미국 반도체주가 일제히 하락한 데 이어 중국 메모리 반도체 업체 창신메모리(CXMT)의 상장 흥행과 심자외선(DUV) 노광장비 개발 소식까지 겹치면서". 7-27→7-30 −17.2% | verify
- 5 +17.91%, 앞선 기록 11.95%(2008-10-30) | data, k0731a. 까닭 | k0731a "마이크로소프트와 아마존 등 하이퍼스케일러 … 의 실적이 확인되자 인공지능(AI) 인프라 투자 모멘텀 우려가 완화"(미래에셋증권 연구원). 상한가 | k0731a "SK하이닉스는 상한가(29.95%)인 171만8천원". 7월 −22.2 | data, k0731a "7월 전체를 보면 코스피는 총 22.19% 내렸다"
- 6 6거래일 −20.0, S&P 500 10-06→10-14 −1.3 | verify, k1015 "최근 6거래일간 약 20% 하락했다". 까닭 | k1015b "미국의 9월 소비자물가지수가 전망치를 웃돌면서", k1015 "인공지능(AI) 투자 지속성과 메모리 경쟁 심화 우려", "20분 동안 거래가 중단되는 서킷 브레이커까지 발동됐다"
- 7 5일 −5.28, 6일 −6.02, 반도체지수 −12.2 | data. 9시 3분, 4,911.28, 까닭 | k1106b "오전 9시3분에는 1단계 서킷브레이커가 발동됐고", "장 중 4911.28까지", "미국 민주당이 AI 데이터센터 규제를 강화할 것이란 불안감"
- 8 전날 +6.32, 1월 13일 뒤로 가장 낮음 | data, verify. 까닭 | k1125c "젠슨 황의 복귀에도 AI 산업의 투자 수익성과 자금 조달에 대한 우려가 해소되지 않았다는 분석이다"
- 9 10조 7,600억 원 | jaf2 "기존 약정한 증안펀드 출자금 10조7600억원의 납입을 이날부터 시작한다", "실제 매입 여부와 시기·규모는 … 투자관리위가 시장 상황을 보고 결정한다". 11-27 반도체지수 +4.7 | verify
- 10 저점에서 +10.2, 고점에서 −43.2, 2026년 +22.9 | data

### 코스피가 먼저, 더 깊이
- 반도체의 비중 | bis2612 "Equity prices fell more sharply in Korea, where semiconductor firms have a large index weight". 9~11월 | "The review period covers 4 September to 27 November 2026". 반도체지수 6-22·11-20 −42.5 | data
- 두 종목의 출렁임 | kcmi3 "상반기 코스피200 변동성 증가의 3분의 1가량은 삼성전자와 SK하이닉스의 변동성에 의한 것으로 평가할 수 있다", "두 종목의 수익률 상관계수는 0.82"
- 외국인 231조 2천억, 한 해로 가장 많음 | yr3 "지난 28일까지 외국인은 유가증권시장에서 231조2377억원어치를 순매도했다. 연간 기준 역대 최대 규모다"
- 수급 충돌 | kcmi3 "올해 5월 말 이후 변동성 증가분 가운데 투자자 수급 충돌의 기여도가 0.75%포인트로 가장 컸고"
- 신용융자 37.7조와 한국은행 답변 | levetf "지난 2일 신용거래융자 잔액은 37조7186억원", "반대매매와 환매 증가 등을 통해 주가 변동성이 증폭될 수 있다". 국회의원의 질의에 낸 답변 | levetf "한은은 5일 국민의힘 박성훈 의원실이 …서면질의 답변". 11-23 25.5조 | k1125c "신용융자 잔고도 25조5000억원으로 지난 7월 고점보다 34% 줄었다"
- 기준금리 | ajufsr "올해 7월과 8월, 11월 세 차례에 걸쳐 기준금리를 연 2.50%에서 3.25%로 인상했다", bok1126b
- 나눠 잰 연구는 찾지 못함 | 찾아본 결과(BIS, 연준, 자본시장연구원, 한국은행을 다룬 기사). 자본시장연구원 보고서는 kcmi2·kcmi3 이 8월 5~6일에 다룸
- 해마다 5% 이상 날수, 1998년 33일, 2008년 14일 | data. 가격 제한 15% | k0731a "당시 상·하한가 제한이었던 15.00%"(2001-12-05), 2026년 30% | k0731a 상한가 29.95%
- 서킷브레이커 11번, 그 앞은 여섯 번 | fn1227 "서킷브레이커도 코스피 11회, 코스닥 5회", k0623 "올해 4번째", "역대 10번째 사례"(10 − 4 = 6), v_cb0304 "코스피 시장은 이번이 7번째, 코스닥 시장은 11번째"(2026-03-04), v_cb1106 "올해 들어 유가증권시장에서 서킷브레이커가 발동된 것은 11번째", dd1113 "1998년 제도 도입 이후"

### 금리와 물가
- 9-16 3.75~4.00, 12-09 4.00~4.25 | fomc0916 "3-3/4 to 4 percent", fomc1209 "4 to 4-1/4 percent"
- 물가 2월 2.4, 5월 4.2, 11월 3.7 | data(CPIAUCNS 1년 상승률)
- 국제결제은행 | bis2612 "inflationary pressures resurfaced in major advanced economies amid tensions around the Strait of Hormuz and higher energy prices"
- 10년물 3.97(2-27), 5.31(10-05), 5.06(12-30), 2002-05-14 뒤로 가장 높음 | data(DGS10)
- 1% 넘게 내린 날 14일, 그 가운데 10년물이 내린 날 12일(12-07은 그대로, 12-10은 +0.01) | verify
- 11-05 4.84, 11-13 5.15, 12-15 4.84 | verify
- 메우는 힘 | bis2612 "A renewed negative correlation between US equity and Treasury bond returns restored part of Treasuries' hedging value against equity losses"
- TLT +7.4, 금 −10.7, 비트코인 −48.3, 12-15→12-31 S&P 500 +5.4, TLT −5.1 | data
- 이자가 없는 자산 | bis2612 "Higher real yields also raised the opportunity cost of holding non-interest-bearing assets, weighing on gold and crypto prices"

### 까닭
- 10월 의사록 | min1028 "two leading AI firms reported revenue growth below investor expectations and a hyperscaler released capital spending plans that required a greater amount of financing than investors had anticipated"
- 12월 의사록 | min1209 "The downward revision of valuations likely reflected growing market-perceived risk that very elevated earnings expectations in the technology sector might not materialize"
- 국제결제은행 | bis2612 "higher discount rates and uncertainty about AI returns weighed on valuations"
- AP 11-17의 차례 | ap1117 "AI stock prices had broadly shot too high in their frenzy. Then it was worries that high interest rates would mean less borrowed money to fund further growth. More recently, it was concerns that Democratic victories … could mean tougher regulations and restrictions on AI data centers"
- 첨단 컴퓨팅 빚 1,300억 → 6,800억 달러, 6% 미만 → 31%쯤 | fsr2611 "rose to more than $680 billion by October 2026, about a fivefold increase from $130 billion in all of 2023", "as a share of nonfinancial investment-grade corporate debt issuance increased from less than 6 percent in 2023 to about 31 percent in 2026"
- 신용부도스와프 | bis2612 "Between 1 June and 21 October, the median spread rose by around 36 basis points for AI hyperscalers and 64 basis points for other AI firms, mainly chipmakers", "non-AI technology firms and other corporates were broadly unchanged (+8 and +3 basis points, respectively)"
- 금리와 AI를 함께 듦 | bis2612(위), min1028 "the higher interest rate environment was both weighing on equity prices and raising credit spreads". 주가가 내린 폭에 둘이 얼마씩 작용했는지는 적지 않음 | 두 자료에서 찾지 못함. 국제결제은행이 나눈 것은 금융여건이다(bis2612 13쪽)
- 두 배짜리 상품 | levetf "단일종목 레버리지 ETF 자금까지 몰리면 쏠림이 심해질 수 있다고 했다", kcmi2 "표본이 32영업일에 불과하고 … 변동성이 증폭된다고 단정하기 어렵다"
- 외국인의 매도 | k0728 "외국인과 기관의 동반 매도세가 지수를 끌어내렸다", fn1227 "외국인이 지수를 끌어내렸다고 단정하기는 어렵다. 시장 변동성을 키운 해외 변수가 같은 날 함께 작용했기 때문이다"

### 2000년과 견주기
- 2000년 나스닥 3-10 → 2002-10-09 −77.9, 2년 7개월 | verify, 이 타임라인의 2000-dotcom-bubble 글
- 표: 고점까지 1년 +109.8·+20.3·+201.6, 60거래일 안 −37.3·−18.1·−38.6, 130거래일째 −22.5·−43.2 | data
- 2026년 나스닥은 60거래일까지 | data
- 1999-06-30~2000-05-16 여섯 번 4.75→6.5 | 2000-dotcom-bubble 글. 2026년 목표 범위의 위쪽 끝 3.75→4.25 | data(DFEDTARU). 2000년까지는 범위가 아니라 값 하나(DFEDTAR)
- 2000년에도 오른 주식이 있음 | 2000-dotcom-bubble 글 "작은 가치주는 2000년 4월부터 2002년 9월까지 19.1% 올랐다". 2026년은 업종 막대
- 통신망 투자와 견주기 | fsr2611 "These lines have been tracking relatively closely, but … the pace of the current cycle's investment may surpass that of the 1990s telecom cycle relatively soon"(국내총생산에 견준 투자)
- 인터넷 기업 1999년 순이익 합 적자 | 2000-dotcom-bubble 글 "1999년 매출은 모두 274억 달러였고, 순이익은 99억 달러 적자였다"
- 삼성전자 −52.9, SK하이닉스 −64.7, 엔비디아 −50.2, 실적 | 위와 같음
- 빚을 덜 냄 | fsr2611 "hyperscaler firms' strong cash flows have reduced their need to issue debt to support similar investment levels, at least until this year"
- 시스코 −89.3(2000 회계연도 흑자), 마이크로소프트 −65.2 | 2000-dotcom-bubble 글
- S&P 500 2000-03-24 뒤 60거래일 안 −11.2(4-14), 60거래일째 −3.4(6-20), 2002-10 −49.1 | data, verify

### 12월 31일
- 7,265.61, 40.2%, 7.6% 더, 코스피 5,177.80, 10.9%, 76.0% | data. 표 여섯 줄 | data
- 2026년 한 해 S&P 500 +6.1, 나스닥 +5.4, 코스피 +22.9, 반도체지수 +31.9, 닛케이 +21.3, 가권 +34.1(모두 오름), 가권 12-31은 고점에서 −22.1 | data, v_twse 12-31 종가 38,835.27
- RSP 12-31 종가가 10-06보다 0.5% 높음(배당 뺌) | data

### 투자자의 눈, 헷갈리기 쉬운 점, 떠올려 보기
- 모두 위에 적은 숫자. 7-31→11-25 −28.8 | verify. +17.91%는 1996년 12월부터 가장 큼 | data 순위
- 코스피 10-06 6,941.39 → 12-15 5,010.04 −27.8 | data(한국은행 802Y001)
- 48.5 − 43.7 = 4.8%p | data

### 자료마다 다른 것
- 24%·55% | kcmi3 "2026년 초 24%, 6월 말 55%까지 높아졌다". 34%쯤 | data 검산 33.8%
- 12-28 44.1과 43.8 | data, yr3
- 외국인 6-23 | fn1227 "외국인(-4조2421억원)", k0623 "외국인은 6조814억원". 7-31 | fn1227 "7조2773억원을 순매수", k0731a "넥스트레이드(NXT) 수치까지 합하면, 외국인 이날 총 8조7천709억원 순매수"
- 사이드카 | k1125a "올해 33번째 매도 사이드카", k1125b "매도 사이드카가 발동됐다. 올해 62번째다"
- 국제결제은행의 폭 | bis2612 "the S&P 500 lost 5% and the Nasdaq 100 fell by 10%"
- 나스닥 10-06 27,599.79(야후)와 27,599.89(FRED) | data, AP lb1006 에도 27,599.79
- 금 현물 기준가격, 2025년 10월 물가, 한국은행 12월 보고서와 거래소 원자료, 자본시장연구원 8월 보고서는 받지 못했거나 없음
- 주가수익비율 | fsr2611 "The ratio of equity prices to earnings for S&P 500 companies stayed well above its historical median"(앞으로의 이익 전망 기준)

## 글을 쓰지 않은 쪽이 다시 맞춘 기록

확인한 문장은 290개쯤이다(본문 231, 장면과 그래프 안내 48, index.md 9). 표와 막대의 숫자도 모두 봤다. 숫자는 `v/calc1.py`~`v/calc5.py` 로 `raw/`·`data/` 에서 다시 셈했고, 글쓴이의 `data.py` 는 쓰지 않았다. 코스피의 고점·저점과 둘레 날은 한국은행 802Y001 을 직접 다시 불러 맞췄다. 사실은 `src/*.txt` 에서 문장을 찾았고, 모자란 것은 `src/v_*.txt` 로 새로 받았다. `event` 의 퍼센트와 날짜는 정해진 표와 같아 고치지 않았다. 고치기 전 파일은 `v/orig/` 에 있다.

### 틀려서 고친 것 (전 → 후 | 근거)
1. 대만 가권의 12월 말 −21.6% → −22.1%. 표 아래에 "마지막 거래일은 코스피와 닛케이가 12월 30일, 나머지는 31일"을 더함 | 12월 30일 값으로 셈한 것이었다. 12월 31일 종가 38,835.27(v_twse, 야후), 고점 49,822.55. `data.py` 도 고침(`data.json` 은 그대로)
2. 제목 "금리는 2002년 뒤로 가장 높은 곳까지" → "미국 10년물 금리는 2002년 뒤로 …" | DGS10 5.31%(10-05)는 2002-05-14 뒤로 가장 높지만, 정책금리는 2023~2024년이 더 높았다(DFEDTARU 5.50)
3. "12월 하순에는 금리가 다시 올랐다" → "12월 15일 뒤에는" | DGS10 12-16 4.90, 12-17 4.99 부터 오름
4. 삼성전자가 3분기 이익을 10월 29일에 발표 → 10월 8일에 잠정치를 내고 29일에 확정. 내린 폭도 "확정치를 낸 날의 종가에서"로 | v_sampre "2026.10.08", samq3. 셈 −30.73, −26.42
5. 정책금리 괄호 "범위의 위쪽 끝"이 1999~2000년에도 걸림 → 2026년에만 붙임 | 2000년에는 범위가 아니라 값 하나였다(DFEDTAR)
6. 2000년 절 제목 "빚과 이익의 모습이 다르다" → "크게 내린 기업의 이익이 다르다" | fsr2611 은 빚을 덜 낸 것이 "at least until this year" 라고만 적었다
7. 닮은 점 "기술주만 크게 내리고 다른 주식은 오르기도" → "미국에서 기술주가 크게 내리는 동안 오른 주식도 있었다" | 에너지 −10.7, 산업재 −7.2 로 다른 업종도 내렸다
8. "한국은행이 국회에 낸 답변" → "국회의원의 질의에 낸 답변" | levetf "박성훈 의원실이 … 서면질의 답변"

### 자료보다 세게 쓴 것을 낮추거나 또렷하게 한 것
9. "연준과 국제결제은행은 금리와 AI를 나누지 않았다" → "주가가 내린 폭에 어느 쪽이 얼마나 작용했는지는 나누어 적지 않았다" | bis2612 13쪽은 금융여건을 금리와 위험으로 나눈 분석을 실었다
10. 통신망 투자와 "거의 비슷한 길" → "비교적 비슷한 길을 따라왔으나 최근 빨라지고 있어" | fsr2611 "tracking relatively closely, but … accelerating of late"
11. "AI와 상관없는 기업의 주가도" → "AI 관련 기업을 뺀 나머지 S&P 500 기업의 주가가 처음에는 더 잘 버텼지만" | bis2612 "other S&P 500 firms initially fared better … faded in late November"
12. "코스피의 길은 반도체지수에 가까웠다" → "코스피가 꼭대기를 찍은 날과 내린 폭은" | 견준 것이 그 둘뿐이다
13. 서킷브레이커가 1998~2025년에 여섯 번(10에서 4를 빼서 얻은 값) → 직접 적은 근거를 찾아 "2026년 3월 4일이 일곱 번째"를 더함 | v_cb0304 "코스피 시장은 이번이 7번째", v_cb1106 "올해 들어 … 11번째", fn1227 "코스피 11회"
14. 두 회사의 시가총액이 "거의 같았다" → "우선주를 빼면 2,080조 원과 2,067조 원으로 거의 같았다" | v_cap0622. 우선주를 더하면 삼성전자가 더 크다
15. 지수 셈에 "내리기 전의 비중", 서킷브레이커 기준은 한국 것이라고 밝힘. 하루 변동성의 뜻풀이를 더함. "앞날"은 뜻이 헷갈려 "전날", "바로 앞 거래일"로. 시스코 문장은 "닷컴 버블 때도"로
16. 퀴즈 "오른 자산은?" → "자산별 막대에서 … 오른 것은?"
17. 장면 6의 S&P 500 문장을 "그 전날까지 고점에서 1.3% 내린 데 그쳤다"로 짧게
18. `event.summary` 의 "48.5% 내렸다" → "절반 가까이 내렸다" | 요약에는 표의 세 숫자만 쓰기로 했다
19. 금리 그래프의 "3.97%" 이름표가 정책금리 선에 닿아 위로 옮김

20. "타임라인 표의 10년물 금리" 항목을 더함: 표는 월말 값 4.94 → 5.06 으로 +0.12, 같은 두 날짜로는 −0.43 | DGS10 10-30 4.94, 12-30 5.06, 10-06 5.27, 12-15 4.84

### 참고 자료
- 더함: 삼성전자 3분기 잠정 실적, MTN 3월 4일(일곱 번째 서킷브레이커), 경향신문 6월 22일(두 회사의 시가총액), 대만증권거래소 12월 종가
- 나머지 주소는 `src/` 에 받아 둔 원문의 주소와 모두 맞다. 야후·FRED·한국은행 화면 주소는 하나씩 열어 보지 않았다

### 글쓴이가 확신이 덜하다고 한 것
- 나머지 종목 −36.2%: 두 종목의 내린 폭을 시가총액으로 무게를 두어 평균 내면 −36.19, 그냥 평균 내면 −36.22. 비중을 57.4%로 놓으면 −35.3, 54%면 −37.0. 같은 방법을 6-22 → 12-28 에 써 보면 −28.9 로, 기사의 시가총액으로 바로 잰 −28.3 과 0.6%p 다르다. "36%쯤"은 그대로 두었고, 어림값이라고 본문에 있다
- 야후 시세에 빠진 거래일이 끼어 이틀 치가 하루로 섞인 곳은 없다. 나스닥은 FRED 와 10-06(0.1), 11-02(0.05)만 다르다
- 2000년 나스닥과 견준 표: 고점까지 1년, 60거래일 안의 최저, 130거래일째를 세 지수에 같은 방법으로 다시 셈해 맞다
- 젠슨 황의 사임과 복귀: 증권거래위원회에 낸 회사 발표 두 건과 AP 기사가 맞다
- 샌디스크 −74.8%: 11월 20일부터 적용된 8대 1 분할이 시세에 반영돼 있다. 분할한 날과 비율은 웹 검색에 나온 회사 공시(8-K) 발췌로 봤고, 공시 원문은 열지 않았다

### 확인했지만 확신이 덜한 것
- 한국은행 12월 금융안정보고서, 거래소 원자료, 자본시장연구원 8월 보고서는 원문을 못 열어 기사로만 봤다(본문에도 적혀 있다)
- 신용융자 25조 5천억 원(11-23)은 비즈워치가 증권사 보고서를 옮긴 기사 하나뿐이다
- 반도체지수의 정의(미국 상장 30곳)는 위키백과만 봤다
- 기사에 실린 그날의 까닭(장면과 미국 날짜 표)은 기사가 그렇게 적었다는 것까지만 확인했다. 본문도 그렇게 밝힌다
- 고점을 되찾지 못했고 저점은 "지금까지의 저점"이다. S&P 500 이 6,893.46 아래로 가거나 7,818.93 을 넘으면 글과 `event` 를 고쳐야 한다

## 원문 이름과 주소

- `ajufsr` <https://www.ajunews.com/view/20261223091501374>
- `ap1105` <https://www.kptv.com/2026/11/05/brutal-sell-off-ai-stocks-sends-wall-street-reeling-sp-500-sees-worst-day-since-2025-liberation-day-tariffs/?outputType=apps>
- `ap1117` <https://www.kbtx.com/2026/11/17/another-wipeout-hits-wall-street-nvidia-other-jittery-ai-stocks-swing-lower/>
- `bis2612` <https://www.bis.org/publications/rising-financing-costs-bite-markets.pdf>
- `bok1126b` <https://news.bizwatch.co.kr/article/finance/2026/11/26/0012>
- `cnn1008` <https://keyt.com/news/money-and-business/cnn-business-consumer/2026/10/08/tech-stocks-drop-after-report-that-openais-revenue-is-lower-than-expected/>
- `dd1113` <https://www.ddaily.co.kr/page/view/2026111316131853035>
- `fn1227` <https://www.fnnews.com/news/202612271903507185>
- `fomc0916` <https://www.federalreserve.gov/newsevents/pressreleases/monetary20260916a.htm>
- `fomc1209` <https://www.federalreserve.gov/newsevents/pressreleases/monetary20261209a.htm>
- `fsr2611` <https://www.federalreserve.gov/publications/files/financial-stability-report-20261113.pdf>
- `hynixq3` <https://news.skhynix.co.kr/q3-2026-business-results/>
- `jaf2` <https://khan.co.kr/article/202611302124005>
- `k0304` <https://www.mt.co.kr/article/2026030415494823974>
- `k0304d` <https://m.seoul.co.kr/news/2026/03/04/20260304800004>
- `k0305` <https://www.mt.co.kr/world/2026/03/05/2026030423365935521>
- `k0623` <https://v.daum.net/v/20260623180100792>
- `k0728` <https://www.newsis.com/view/NISX20260728_0003726773>
- `k0731a` <https://v.daum.net/v/20260731165255375>
- `k1015` <https://news.mtn.co.kr/article/2026101515544715273>
- `k1015b` <https://biz.sbs.co.kr/amp/article/20000340252>
- `k1106b` <https://www.mt.co.kr/article/2026110615460844361>
- `k1125a` <https://core.asiae.co.kr/article/2026112515501198608>
- `k1125b` <https://news.mtn.co.kr/article/2026112515500634760>
- `k1125c` <https://news.bizwatch.co.kr/article/market/2026/11/25/0027>
- `kcmi1` <https://www.kcmi.re.kr/publications/pub_detail_view?cno=6801>
- `kcmi2` <https://mobile.newsis.com/view/NISX20260806_0003738433>
- `kcmi3` <https://view.asiae.co.kr/article/2026080515371961675>
- `lb1006` <https://www.lanacion.com.ar/usa/how-major-us-stock-indexes-fared-tuesday-1062026-nid06102026/>
- `lb1022` <https://www.lanacion.com.ar/usa/how-major-us-stock-indexes-fared-thursday-10222026-nid22102026/>
- `lb1030` <https://www.lanacion.com.ar/usa/how-major-us-stock-indexes-fared-friday-10302026-nid30102026/>
- `lb1116` <https://www.lanacion.com.ar/usa/how-major-us-stock-indexes-fared-monday-11162026-nid16112026/>
- `lb1119` <https://www.lanacion.com.ar/usa/how-major-us-stock-indexes-fared-thursday-11192026-nid19112026/>
- `lb1123` <https://www.lanacion.com.ar/usa/how-major-us-stock-indexes-fared-monday-11232026-nid23112026/>
- `lb1210` <https://www.lanacion.com.ar/usa/how-major-us-stock-indexes-fared-thursday-12102026-nid10122026/>
- `lb1215` <https://www.lanacion.com.ar/usa/how-major-us-stock-indexes-fared-tuesday-12152026-nid15122026/>
- `lb1217` <https://www.lanacion.com.ar/usa/how-major-us-stock-indexes-fared-thursday-12172026-nid17122026/>
- `levetf` <https://economist.co.kr/article/view/ecn202607060025>
- `min1028` <https://www.federalreserve.gov/monetarypolicy/fomcminutes20261028.htm>
- `min1209` <https://www.federalreserve.gov/monetarypolicy/fomcminutes20261209.htm>
- `nv8k` <https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000082/nvidiaannouncesceotransiti.htm>, <https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000090/nov23pressrelease.htm>
- `nvq3` <https://nvidianews.nvidia.com/news/nvidia-announces-financial-results-for-third-quarter-fiscal-2027>
- `r1210` <https://www.zawya.com/en/capital-markets/wall-street-tumbles-around-3-as-ai-fears-jolt-tech-more-rate-hikes-seen-2908906>
- `samq3` <https://news.samsung.com/kr/%EC%82%BC%EC%84%B1%EC%A0%84%EC%9E%90-2026%EB%85%84-3%EB%B6%84%EA%B8%B0-%EC%8B%A4%EC%A0%81-%EB%B0%9C%ED%91%9C>
- `soxdef2` <https://en.wikipedia.org/wiki/PHLX_Semiconductor_Sector>
- `v_cap0622` <https://v.daum.net/v/20260622161416550>
- `v_cb0304` <https://news.mtn.co.kr/news-detail/2026030411330999735>
- `v_cb1106` <https://biz.sbs.co.kr/amp/article/20000344699>
- `v_sampre` <https://news.samsungsemiconductor.com/kr/%EC%82%BC%EC%84%B1%EC%A0%84%EC%9E%90-2026%EB%85%84-3%EB%B6%84%EA%B8%B0-%EC%9E%A0%EC%A0%95%EC%8B%A4%EC%A0%81-%EB%B0%9C%ED%91%9C/>
- `v_twse` <https://www.twse.com.tw/rwd/zh/TAIEX/MI_5MINS_HIST?date=20261201&response=json>
- `yr1` <https://www.nocutnews.co.kr/news/6628194>
- `yr2` <https://etoday.co.kr/news/view/2665437>
- `yr3` <https://fnnews.com/news/202612291835484732>
