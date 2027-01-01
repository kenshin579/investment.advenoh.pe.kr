---
title: "코로나 팬데믹 - 33일의 폭락과 148일의 회복"
description: "2020년 봄 S&P 500이 33일 만에 33.9% 내리고 저점에서 148일 만에 고점을 되찾는 동안 국채, 금, 원유, 원/달러, 업종별 주식이 어떻게 움직였는지 정리한다."
date: 2026-08-01
update: 2027-01-01
category: History
tags:
  - 코로나
  - 팬데믹
  - 양적완화
event:
  kind: drawdown
  peak: 2020-02
  trough: 2020-03
  label: 코로나
  summary: 코로나19가 번지면서 S&P 500이 33일 만에 33.9% 내렸다. 3월 중순에는 국채와 금까지 함께 팔렸고, 연준과 정부의 조치가 잇달아 나왔다. 고점을 되찾은 것은 저점에서 148일 뒤다.
  peakClose: 2020-02-19 3386.15
  troughClose: 2020-03-23 2237.40
  headlineDrawdown: -33.9   # 일별 종가 2020-02-19 3386.15 → 2020-03-23 2237.40 = -33.92%
  # S&P 500 과 같은 두 날짜의 종가. 나스닥 9817.18 → 6860.67 = -30.12% (FRED NASDAQCOM), 코스피 2210.34 → 1482.46 = -32.93% (한국은행 802Y001)
  nasdaqDaily: -30.1
  kospiDaily: -32.9
stub: false
---

2020년 2월 19일 사상 최고치였던 S&P 500은 33일 뒤인 3월 23일까지 33.9% 내렸다. 3월에만 거래가 네 번 중단됐고, 연준이 정책금리를 0~0.25%로 내린 다음 날 하루에 12.0% 내렸다. 3월 중순에는 안전하다고 여기던 국채와 금까지 함께 팔렸다. 미국의 침체는 두 달로 끝났고 S&P 500은 저점에서 148일 만에 고점을 되찾았지만, 일자리를 되찾기까지는 2년이 넘게 걸렸다. 배당이 몇 해 끊기는 것만으로 이만큼 내릴 수 있는지, 연준의 어떤 조치가 시장에 닿았는지, 한국의 주가와 원/달러는 어땠는지를 일별 자료와 연구로 따라가 본다.

<!-- blog html -->

# 참고 자료

- 시장 동요를 정리한 보고서: [금융안정위원회 2020년 11월](https://www.fsb.org/wp-content/uploads/P171120-2.pdf), [연준 금융안정보고서 2020년 5월](https://www.federalreserve.gov/publications/files/financial-stability-report-20200515.pdf)
- 거래 중단 네 번: [시장 전체 거래 중단 실무단 보고서](https://www.nyse.com/publicdocs/nyse/markets/nyse/Report_of_the_Market-Wide_Circuit_Breaker_Working_Group.pdf) (뉴욕증권거래소)
- 연준 발표: [3월 3일](https://www.federalreserve.gov/newsevents/pressreleases/monetary20200303a.htm), [3월 15일 금리](https://www.federalreserve.gov/newsevents/pressreleases/monetary20200315a.htm), [3월 17일 기업어음](https://www.federalreserve.gov/newsevents/pressreleases/monetary20200317a.htm), [3월 17일 증권사](https://www.federalreserve.gov/newsevents/pressreleases/monetary20200317b.htm), [3월 18일 머니마켓펀드](https://www.federalreserve.gov/newsevents/pressreleases/monetary20200318a.htm), [3월 19일 통화스와프](https://www.federalreserve.gov/newsevents/pressreleases/monetary20200319b.htm), [3월 23일 매입](https://www.federalreserve.gov/newsevents/pressreleases/monetary20200323a.htm), [3월 23일 회사채](https://www.federalreserve.gov/newsevents/pressreleases/monetary20200323b.htm), [4월 9일](https://www.federalreserve.gov/newsevents/pressreleases/monetary20200409a.htm)
- 연준의 2020년 회의와 통화스와프 설명: [2020년 회의 목록](https://www.federalreserve.gov/monetarypolicy/fomchistorical2020.htm), [중앙은행 통화스와프](https://www.federalreserve.gov/monetarypolicy/bst_liquidityswaps.htm)
- 첫 그림과 배당 선물: [Gormsen, Koijen: Coronavirus](https://www.nber.org/system/files/working_papers/w27387/w27387.pdf) (2020)
- 위험 프리미엄과 실질금리로 나눈 2020년 주가: [Knox, Vissing-Jorgensen](https://www.federalreserve.gov/econres/feds/files/2022014pap.pdf) (2022)
- 분석가의 이익 전망과 할인율: [Landier, Thesmar](https://www.nber.org/system/files/working_papers/w27160/w27160.pdf) (2020)
- 연준의 발표와 주가: [Cox, Greenwald, Ludvigson](https://www.nber.org/system/files/working_papers/w27784/w27784.pdf) (2020)
- 회사채 시장과 연준: [Haddad, Moreira, Muir](https://www.nber.org/system/files/working_papers/w27168/w27168.pdf) (2020)
- 2020년 봄의 국채 시장: [Vissing-Jorgensen](https://www.nber.org/system/files/working_papers/w29128/w29128.pdf) (2021)
- 신문이 적은 급등락의 까닭: [Baker 등](https://www.nber.org/system/files/working_papers/w26945/w26945.pdf) (2020)
- 침체 기간: [NBER 2021년 7월 19일 발표](https://www.nber.org/news/business-cycle-dating-committee-announcement-july-19-2021)
- 세계보건기구: [코로나19 대응 연표](https://www.who.int/news/item/29-06-2020-covidtimeline), [1월 30일 비상사태 선언](https://www.who.int/news/item/30-01-2020-statement-on-the-second-meeting-of-the-international-health-regulations-%282005%29-emergency-committee-regarding-the-outbreak-of-novel-coronavirus-%282019-ncov%29), [3월 11일 발언](https://www.who.int/news-room/speeches/item/who-director-general-s-opening-remarks-at-the-media-briefing-on-covid-19---11-march-2020)
- 미국의 유럽발 입국 제한: [대통령 포고 9993호, 2020년 3월 11일](https://www.federalregister.gov/documents/2020/03/16/2020-05578/suspension-of-entry-as-immigrants-and-nonimmigrants-of-certain-additional-persons-who-pose-a-risk-of)
- 미국 고용과 재정: [노동통계국 2020년 4월 고용 상황](https://www.bls.gov/news.release/archives/empsit_05082020.htm), [노동부 3월 26일 실업수당 발표](https://oui.doleta.gov/press/2020/032620.pdf), [의회예산국의 CARES 법 추산](https://www.cbo.gov/publication/56334) (바로잡은 1조 7천억 달러), [그 글의 보관된 사본](https://web.archive.org/web/2020/https://www.cbo.gov/publication/56334), [4월 16일의 첫 추산](https://legistorm.com/reports/view/cbo/19187/CARES_Act_Public_Law_116_136.html) (1조 8천억 달러. 레지스톰이 옮겨 둔 요약)
- 원유 선물: [상품선물거래위원회 직원 중간 보고서](https://www.cftc.gov/media/5296/InterimStaffReportNYMEX_WTICrudeOil/download) (2020)
- 한국은행: [3월 16일 기준금리 인하](https://www.bok.or.kr/eng/bbs/E0000634/view.do?nttId=10057026&menuNo=400069), [5월 28일 기준금리 인하](https://www.bok.or.kr/eng/bbs/B0000308/view.do?nttId=10058439&menuNo=400380)
- 서울 외환시장의 원/달러 종가: [한국은행 경제통계시스템](https://ecos.bok.or.kr/) (통계표 3.1.1.3, 원/달러 종가 15:30)
- 금융위원회: [3월 13일 공매도 금지](https://www.fsc.go.kr/no010101/74200)
- 한국 시장 기사: [뉴시스 3월 16일 기준금리](https://www.newsis.com/view/NISX20200316_0000957725), [뉴시스 3월 19일 거래 중단](https://mobile.newsis.com/view/NISX20200319_0000962201), [머니투데이 3월 19일 통화스와프](https://www.mt.co.kr/economy/2020/03/19/2020031922462010005), [매일신문 3월 20일 원/달러](https://www.imaeil.com/page/view/2020032022025247391), [뉴시스 3월 23일](https://www.newsis.com/view/NISX20200323_0000965871), [YTN 3월 23일](https://www.ytn.co.kr/_ln/0102_202003232155210131)
- 변동성 지수 설명: [시카고옵션거래소](https://www.cboe.com/tradable_products/vix/)
- FRED 금리와 연준: [10년물 국채](https://fred.stlouisfed.org/series/DGS10), [목표 범위 위쪽](https://fred.stlouisfed.org/series/DFEDTARU), [목표 범위 아래쪽](https://fred.stlouisfed.org/series/DFEDTARL), [연준 총자산](https://fred.stlouisfed.org/series/WALCL)
- FRED 경기와 물가: [신규 실업수당 청구](https://fred.stlouisfed.org/series/ICSA), [실업률](https://fred.stlouisfed.org/series/UNRATE), [일자리](https://fred.stlouisfed.org/series/PAYEMS), [실질 국내총생산](https://fred.stlouisfed.org/series/GDPC1), [성장률(연율)](https://fred.stlouisfed.org/series/A191RL1Q225SBEA), [소비자물가](https://fred.stlouisfed.org/series/CPIAUCSL)
- FRED 환율과 원유: [원/달러](https://fred.stlouisfed.org/series/DEXKOUS), [서부텍사스유 현물](https://fred.stlouisfed.org/series/DCOILWTICO)
- 지수 시세: Yahoo Finance 일별 종가 [S&P 500](https://finance.yahoo.com/quote/%5EGSPC/history/), [나스닥](https://finance.yahoo.com/quote/%5EIXIC/history/), [다우](https://finance.yahoo.com/quote/%5EDJI/history/), [코스피](https://finance.yahoo.com/quote/%5EKS11/history/), [VIX](https://finance.yahoo.com/quote/%5EVIX/history/), [달러지수](https://finance.yahoo.com/quote/DX-Y.NYB/history/), [금 선물](https://finance.yahoo.com/quote/GC%3DF/history/)
- 1929년의 고점과 거래일: [Yardeni Research: S&P 500 약세장 표](https://archive.yardeni.com/pub/sp500corrbeartables.pdf) (1929년 9월 7일 31.92), [MeasuringWorth: Daily Closing Value of the Dow Jones Average](https://www.measuringworth.com/datasets/DJA/) (토요일이 들어 있다)
- 펀드 시세: Yahoo Finance 일별 값 [SPY](https://finance.yahoo.com/quote/SPY/history/), [TLT](https://finance.yahoo.com/quote/TLT/history/), [LQD](https://finance.yahoo.com/quote/LQD/history/), [HYG](https://finance.yahoo.com/quote/HYG/history/)
- 업종별 펀드: [XLK](https://finance.yahoo.com/quote/XLK/history/), [XLV](https://finance.yahoo.com/quote/XLV/history/), [XLY](https://finance.yahoo.com/quote/XLY/history/), [XLC](https://finance.yahoo.com/quote/XLC/history/), [XLP](https://finance.yahoo.com/quote/XLP/history/), [XLB](https://finance.yahoo.com/quote/XLB/history/), [XLI](https://finance.yahoo.com/quote/XLI/history/), [XLF](https://finance.yahoo.com/quote/XLF/history/), [XLRE](https://finance.yahoo.com/quote/XLRE/history/), [XLU](https://finance.yahoo.com/quote/XLU/history/), [XLE](https://finance.yahoo.com/quote/XLE/history/)
