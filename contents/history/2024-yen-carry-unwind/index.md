---
title: "엔 캐리 청산 - 닛케이 12.4% 급락과 S&P 500의 45일 회복"
description: "2024년 8월 5일 닛케이가 하루에 12.4% 내리고 VIX가 65를 넘기까지의 차례와, 엔 캐리 거래가 얼마나 몫을 했는지를 두고 갈리는 설명과 추정을 정리한다."
date: 2027-01-01
category: History
tags:
  - 엔 캐리
  - 일본은행
  - 변동성
  - 엔달러
event:
  kind: drawdown
  peak: 2024-07
  trough: 2024-08
  label: 엔 캐리 청산
  summary: 7월부터 엔이 비싸지고 기술주가 내리던 가운데 일본은행의 금리 인상과 약한 미국 고용 발표가 이어졌다. S&P 500은 20일 동안 8.5% 내렸고, 저점에서 45일 만에 고점을 되찾았다.
  peakClose: 2024-07-16 5667.20
  troughClose: 2024-08-05 5186.33
  headlineDrawdown: -8.5   # 일별 종가 2024-07-16 5667.20 → 2024-08-05 5186.33 (Yahoo Finance ^GSPC)
  # S&P 500 과 같은 두 날짜의 종가. 나스닥 18509.34 → 16200.08 (FRED NASDAQCOM), 코스피 2866.09 → 2441.55 (한국은행 802Y001)
  nasdaqDaily: -12.5
  kospiDaily: -14.8
stub: false
---

2024년 8월 5일 월요일, 닛케이225가 하루에 12.4%, 코스피가 8.8%, S&P 500이 3.0% 내렸다. 변동성 지수(VIX)는 미국 장이 열리기 전에 65.73까지 뛰었다가 38.57로 끝났다. 금리가 낮은 엔을 빌려 다른 나라 자산에 넣는 엔 캐리 거래가 한꺼번에 풀린 것이 까닭으로 꼽혔지만, 그 크기와 몫을 두고는 국제결제은행, 국제통화기금, 연준, 일본은행, 한국은행 연구자들의 설명이 조금씩 다르다. 엔과 기술주, 일본은행 결정, 미국 고용 발표가 어떤 차례로 움직였는지, 일본과 한국이 왜 더 깊게 내렸는지, 되찾는 데 얼마나 걸렸는지를 일별 자료와 원문으로 따라가 본다.

<!-- blog html -->

# 참고 자료

- 국제결제은행: [Aquilina, Lombardi, Schrimpf, Sushko: 2024년 8월의 시장 혼란과 캐리 거래 청산](https://www.bis.org/publications/bulletin-90-market-turbulence-and-carry-trade-unwind-august-2024.pdf) (2024년 8월 27일), [Todorov, Vilkov: 2024년 8월 VIX 급등](https://www.bis.org/publications/bulletin-95-anatomy-vix-spike-august-2024.pdf) (2024년 10월 29일), [분기보고서 2024년 9월](https://www.bis.org/publ/qtrpdf/r_qt2409a.htm)
- 국제통화기금: [세계금융안정보고서 2024년 10월 1장](https://www.elibrary.imf.org/display/book/9798400277573/CH001.xml) (상자글 1.3)
- 연준: [금융안정보고서 2024년 11월](https://www.federalreserve.gov/publications/files/financial-stability-report-20241122.pdf), [2024년 9월 회의 의사록](https://www.federalreserve.gov/monetarypolicy/fomcminutes20240918.htm), [7월 31일 성명](https://www.federalreserve.gov/newsevents/pressreleases/monetary20240731a.htm), [9월 18일 성명](https://www.federalreserve.gov/newsevents/pressreleases/monetary20240918a.htm)
- 유럽중앙은행: [금융안정보고서 2024년 11월](https://www.ecb.europa.eu/press/financial-stability-publications/fsr/html/ecb.fsr202411~dd60fc02c3.en.html)
- 일본은행 설명: [금융안정보고서 2024년 10월](https://www.boj.or.jp/en/research/brp/fsr/data/fsr241024a.pdf) (상자글 1), [우치다 부총재 하코다테 강연, 8월 7일](https://www.boj.or.jp/en/about/press/koen_2024/data/ko240807a1.pdf)
- 일본은행 결정문: [2024년 3월 19일](https://www.boj.or.jp/en/mopo/mpmdeci/mpr_2024/k240319a.pdf), [2024년 7월 31일](https://www.boj.or.jp/en/mopo/mpmdeci/mpr_2024/k240731a.pdf), [2025년 1월 24일](https://www.boj.or.jp/en/mopo/mpmdeci/mpr_2025/k250124a.pdf), [2025년 12월 19일](https://www.boj.or.jp/en/mopo/mpmdeci/mpr_2025/k251219a.pdf), [2026년 6월 16일](https://www.boj.or.jp/en/mopo/mpmdeci/mpr_2026/k260616a.pdf), [2026년 9월 18일](https://www.boj.or.jp/en/mopo/mpmdeci/mpr_2026/k260918a.pdf), [2026년 12월 18일](https://www.boj.or.jp/en/mopo/mpmdeci/mpr_2026/k261218a.pdf)
- 우에다 총재의 국회 답변: [참의원 재정금융위원회, 2024년 8월 23일](https://kokkai.ndl.go.jp/txt/121314370X00120240823/30)
- 일본 재무성: [외환시장 개입 실적 2024년 7~9월](https://www.mof.go.jp/english/policy/international_policy/reference/feio/quarter/2024_3Qe.html)
- 일본 금융청: [2024년 8월 초 일본 주식시장 분석](https://www.fsa.go.jp/en/about/fsaanalyticalnotes/20250108/01.pdf), [요약](https://www.fsa.go.jp/en/about/fsaanalyticalnotes/20250108/summary_e.pdf) (2025년 1월)
- 한국은행: [김의진 등, BOK 이슈노트 제2024-27호](https://www.bok.or.kr/portal/bbs/P0002353/view.do?nttId=10087065&menuNo=200433) (엔 캐리 수익률과 청산 가능 규모)
- 한국 시장: [금융위원회 8월 5일 회의](https://www.fsc.go.kr/eng/pr020101/82812), [뉴시스 8월 5일 마감](https://www.newsis.com/view/NISX20240805_0002838711), [뉴스1 8월 5일 마감](https://v.daum.net/v/20240805163230715), [블록미디어에 실린 뉴시스 기사: 한국은행의 증시 변동성 보고서](https://www.blockmedia.co.kr/archives/674800)
- 미국 고용: [노동통계국 2024년 7월 고용 상황](https://web.archive.org/web/2024/https://www.bls.gov/news.release/archives/empsit_08022024.htm) (보관된 사본)
- 크기 추정을 전한 기사: [로이터(킷코 게재) 8월 6일](https://www.kitco.com/news/off-the-wire/2024-08-06/unwind-massive-yen-funded-carry-has-room-go-analysts-say), [블룸버그(포천 게재) 8월 8일](https://fortune.com/2024/08/08/75-carry-trade-blamed-recent-stock-meltdown-unwound-jpmorgan/), [한겨레 8월 13일](https://v.daum.net/v/20240813152512155), [파이낸셜타임스(아이리시타임스 게재) 8월 11일](https://www.irishtimes.com/business/2024/08/11/market-gyrations-reflect-fears-about-the-unwinding-of-qe)
- 도이체방크의 20조 달러: [더 블라인드 스폿에 길게 옮겨진 원문](https://the-blindspot.com/spot-markets-live-14-11-23-tesla-japanese-carry-trade-catalonia/), [채널뉴스아시아 기사를 옮긴 블로그](https://climateerinvest.blogspot.com/2023/11/japans-government-debt-is-us20-trillion.html) (모두 2023년 11월 14일)
- 엔 선물 포지션: [미국 상품선물거래위원회 공개 자료](https://publicreporting.cftc.gov/resource/6dca-aqww.json?cftc_contract_market_code=097741) (투기적 거래와 작은 거래, 1986~2026년)
- FRED 환율과 금리: [엔/달러](https://fred.stlouisfed.org/series/DEXJPUS), [2년물 국채](https://fred.stlouisfed.org/series/DGS2), [목표 범위 위쪽](https://fred.stlouisfed.org/series/DFEDTARU), [목표 범위 아래쪽](https://fred.stlouisfed.org/series/DFEDTARL)
- FRED 경기와 지수: [일자리](https://fred.stlouisfed.org/series/PAYEMS), [실업률](https://fred.stlouisfed.org/series/UNRATE), [성장률(연율)](https://fred.stlouisfed.org/series/A191RL1Q225SBEA), [나스닥](https://fred.stlouisfed.org/series/NASDAQCOM)
- 지수 시세: Yahoo Finance 일별 종가 [S&P 500](https://finance.yahoo.com/quote/%5EGSPC/history/), [닛케이225](https://finance.yahoo.com/quote/%5EN225/history/), [코스피](https://finance.yahoo.com/quote/%5EKS11/history/), [코스닥](https://finance.yahoo.com/quote/%5EKQ11/history/), [VIX](https://finance.yahoo.com/quote/%5EVIX/history/), [필라델피아 반도체](https://finance.yahoo.com/quote/%5ESOX/history/), [대만 가권](https://finance.yahoo.com/quote/%5ETWII/history/), [STOXX 600](https://finance.yahoo.com/quote/%5ESTOXX/history/)
- 다른 자산 시세: Yahoo Finance 일별 값 [TLT](https://finance.yahoo.com/quote/TLT/history/), [금 선물](https://finance.yahoo.com/quote/GC%3DF/history/), [비트코인](https://finance.yahoo.com/quote/BTC-USD/history/)
