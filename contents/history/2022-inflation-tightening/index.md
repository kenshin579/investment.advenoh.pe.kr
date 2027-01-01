---
title: "인플레이션과 긴축 - 40년 만의 물가 상승과 급격한 금리 인상"
description: "40년 만의 물가 상승에 맞서 급격한 긴축을 단행하며 주식과 채권이 동시에 하락한 2022년을 정리한다."
date: 2026-08-01
update: 2027-01-01
category: History
tags:
  - 인플레이션
  - 긴축
  - 금리인상
event:
  kind: drawdown
  peak: 2022-01
  trough: 2022-10
  label: 인플레이션·긴축
  summary: 40년 만의 물가 상승에 맞선 급격한 긴축으로, 주식과 채권이 동시에 하락했다.
  peakClose: 2022-01-03 4796.56
  troughClose: 2022-10-12 3577.03
  headlineDrawdown: -25.4   # 일간 종가 2022-01-03 4796.56 → 2022-10-12 3577.03 (Yahoo Finance ^GSPC)
  # S&P 500 과 같은 두 날짜의 종가. 나스닥 15832.80 → 10417.10 = -34.21% (FRED NASDAQCOM), 코스피 2988.77 → 2202.47 = -26.31% (한국은행 802Y001. Yahoo 에는 2022-01-03 이 빠져 있다)
  nasdaqDaily: -34.2
  kospiDaily: -26.3
stub: false
---

2022년 한 해에 미국 주식은 18%, 10년물 국채는 17.8% 잃었다. 1928년부터의 기록에서 둘이 함께 손실을 낸 해는 다섯 번뿐이고, 국채가 그만큼 잃은 해는 없었다. 그동안 물가와 금리, 채권과 금이 어떻게 움직였는지 날마다의 시세와 연준 자료로 따라가 본다.

<!-- blog html -->

# 참고 자료

- FRED: [소비자물가](https://fred.stlouisfed.org/series/CPIAUCNS), [근원 물가](https://fred.stlouisfed.org/series/CPILFESL), [상품](https://fred.stlouisfed.org/series/CUSR0000SACL1E), [에너지](https://fred.stlouisfed.org/series/CPIENGSL), [식품](https://fred.stlouisfed.org/series/CPIUFDSL), [서비스](https://fred.stlouisfed.org/series/CUSR0000SASLE), [휘발유](https://fred.stlouisfed.org/series/GASREGW), [서부텍사스유](https://fred.stlouisfed.org/series/WTISPLC). 물가 발표일은 [ALFRED](https://alfred.stlouisfed.org/series?seid=CPIAUCNS)의 날짜별 기록으로 확인했다
- FRED: [정책금리 목표 범위](https://fred.stlouisfed.org/series/DFEDTARU), [10년물](https://fred.stlouisfed.org/series/DGS10), [실질금리](https://fred.stlouisfed.org/series/DFII10), [기대 물가](https://fred.stlouisfed.org/series/T10YIE), [통화량(M2)](https://fred.stlouisfed.org/series/M2SL), [원/달러](https://fred.stlouisfed.org/series/DEXKOUS)
- FRED: [실업률](https://fred.stlouisfed.org/series/UNRATE), [실업자 수](https://fred.stlouisfed.org/series/UNEMPLOY), [빈 일자리](https://fred.stlouisfed.org/series/JTSJOL), [일자리 수](https://fred.stlouisfed.org/series/PAYEMS), [시간당 임금](https://fred.stlouisfed.org/series/CES0500000003), [성장률](https://fred.stlouisfed.org/series/A191RL1Q225SBEA)
- Yahoo Finance 일별 시세: [S&P 500](https://finance.yahoo.com/quote/%5EGSPC/history/), [나스닥](https://finance.yahoo.com/quote/%5EIXIC/history/), [코스피](https://finance.yahoo.com/quote/%5EKS11/history/), [금 선물](https://finance.yahoo.com/quote/GC%3DF/history/), [달러 인덱스](https://finance.yahoo.com/quote/DX-Y.NYB/history/), ETF(SPY, AGG, TLT, DBC, GLD)
- [다모다란 교수: 1928년부터의 자산별 연 수익률](https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/histretSP.html). 주식, 10년물, 3개월 국채
- 연준: [정책금리 변경 기록](https://www.federalreserve.gov/monetarypolicy/openmarket.htm)과 [2002년까지의 기록](https://www.federalreserve.gov/monetarypolicy/openmarket_archive.htm), [2021년 12월 전망표](https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20211215.htm)
- 연준 의사록: 2022년 [6월](https://www.federalreserve.gov/monetarypolicy/fomcminutes20220615.htm), [7월](https://www.federalreserve.gov/monetarypolicy/fomcminutes20220727.htm), [9월](https://www.federalreserve.gov/monetarypolicy/fomcminutes20220921.htm), [11월](https://www.federalreserve.gov/monetarypolicy/fomcminutes20221102.htm), [12월](https://www.federalreserve.gov/monetarypolicy/fomcminutes20221214.htm), [2026년 12월](https://www.federalreserve.gov/monetarypolicy/fomcminutes20261209.htm)
- 파월 의장의 잭슨홀 연설: [2021년](https://www.federalreserve.gov/newsevents/speech/powell20210827a.htm), [2022년](https://www.federalreserve.gov/newsevents/speech/powell20220826a.htm)
- 물가의 원인: 샌프란시스코 연준 [2022년 글](https://www.frbsf.org/research-and-insights/publications/economic-letter/2022/06/how-much-do-supply-and-demand-drive-inflation/)과 [2025년 글](https://www.frbsf.org/research-and-insights/publications/economic-letter/2025/06/is-demand-or-supply-more-important-for-inflation/), [버냉키·블랑샤르(2023) 요약](https://www.brookings.edu/articles/what-caused-the-u-s-pandemic-era-inflation)
- 주식과 채권: [연준 연구자의 글](https://www.federalreserve.gov/econres/notes/feds-notes/government-bonds-safe-haven-property-and-inflationary-pressures-20261016.html) (Li, Yoldas, 2026), [유럽중앙은행 금융안정보고서](https://www.ecb.europa.eu/press/financial-stability-publications/fsr/focus/2022/html/ecb.fsrbox202211_02~7abb48e333.en.html) (2022년 11월)
- 금: [시카고 연준: What Drives Gold Prices?](https://www.chicagofed.org/publications/chicago-fed-letter/2021/464) (2021)
- 영국: [영란은행: 2022년 국채 시장 개입](https://www.bankofengland.co.uk/quarterly-bulletin/2023/2023/financial-stability-buy-sell-tools-a-gilt-market-case-study). 실리콘밸리은행: [연준 검토 보고서 요약](https://www.federalreserve.gov/publications/2023-april-svb-executive-summary.htm)
- 한국: [한국은행 기준금리 추이](https://www.bok.or.kr/portal/singl/baseRate/list.do?dataSeCd=01&menuNo=200643), [서울신문: 첫 0.50%p 인상](https://m.seoul.co.kr/news/economy/2022/07/13/20220713500037), [이코노미스트: 레고랜드 어음 부도](https://economist.co.kr/article/view/ecn202210260033), [서울신문: 50조 원 유동성 공급](https://m.seoul.co.kr/news/2022/10/23/20221023500062)
- 침체: [NBER 경기순환 기준일](https://www.nber.org/research/data/us-business-cycle-expansions-and-contractions)과 [정하는 방법](https://www.nber.org/research/business-cycle-dating/business-cycle-dating-procedure-frequently-asked-questions), [필라델피아 연준 전문가 조사](https://www.philadelphiafed.org/surveys-and-data/real-time-data-research/spf-q4-2022) (2022년 4분기), [미국 경제분석국: 2022년 2분기 첫 발표](https://www.bea.gov/news/2022/gross-domestic-product-second-quarter-2022-advance-estimate)
