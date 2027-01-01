---
title: "대공황 - 신용으로 부풀린 시장이 무너지기까지"
description: "1929년 대공황에서 S&P 500이 일별 종가로 어떻게 86.2% 하락했고, 그동안 은행과 금리, 채권은 어떻게 움직였는지 정리한다."
date: 2026-08-01
update: 2027-01-01
category: History
tags:
  - 대공황
  - 금본위제
  - 연준
event:
  kind: drawdown
  peak: 1929-09
  trough: 1932-06
  label: 대공황
  summary: 신용으로 부풀린 주식시장이 3년 가까이 하락했고, 지수의 값이 고점을 되찾는 데는 25년이 걸렸다.
  # 일별 종가 1929-09-07 31.92 → 1932-06-01 4.40 = -86.22% (Yardeni Research 약세장 표. 고점이 토요일이라 Yahoo 자료에는 없다). 자동 계산은 월평균이라 -84.76% 가 나온다
  peakClose: 1929-09-07 31.92
  troughClose: 1932-06-01 4.40
  headlineDrawdown: -86.2
stub: false
---

1929년 9월부터 1932년 6월까지 S&P 500은 일별 종가로 86.2% 내렸다. 그 길에 다우지수로 재어 20% 넘는 반등이 다섯 번 있었다. 1930년부터 1933년까지 은행 9,096곳이 영업을 멈췄고, 소비자물가는 1933년 3월까지 27% 내렸다. 빌린 돈으로 산 주식이 왜 위험했는지, 은행과 금본위제가 불황을 어떻게 키웠는지, 본전을 되찾는 데 정말 25년이 걸렸는지를 일별 시세와 연준의 기록으로 따라가 본다.

<!-- blog html -->

# 참고 자료

- 연준 역사 자료: [1929년 주식시장 붕괴](https://www.federalreservehistory.org/essays/stock-market-crash-of-1929), [대공황](https://www.federalreservehistory.org/essays/great-depression), [1930~31년 은행 위기](https://www.federalreservehistory.org/essays/banking-panics-1930-31), [1931~33년 은행 위기](https://www.federalreservehistory.org/essays/banking-panics-1931-33), [1933년 은행 휴업](https://www.federalreservehistory.org/essays/bank-holiday-of-1933)
- 연준 역사 자료: [루스벨트의 금 정책](https://www.federalreservehistory.org/essays/roosevelts-gold-program), [금준비법](https://www.federalreservehistory.org/essays/gold-reserve-act), [1933년 은행법(글래스·스티걸법)](https://www.federalreservehistory.org/essays/glass-steagall-act)
- 벤 버냉키의 강연: [Money, Gold, and the Great Depression](https://www.federalreserve.gov/boarddocs/speeches/2004/200403022/default.htm) (2004), [프리드먼의 아흔 번째 생일에](https://www.federalreserve.gov/boarddocs/speeches/2002/20021108/default.htm) (2002)
- 연준 회보: [1937년 9월호의 은행 영업 정지 통계](https://fraser.stlouisfed.org/files/docs/publications/FRB/1930s/frb_091937.pdf), [1931년 11월호의 재할인율 변경](https://fraser.stlouisfed.org/files/docs/publications/FRB/1930s/frb_111931.pdf)
- 증거금: [NBER: 1929년 4분기 증권사 대출과 예금](https://www.nber.org/system/files/chapters/c0627/c0627.pdf), [Rappoport, White: Was There a Bubble in the 1929 Stock Market?](https://www.nber.org/system/files/working_papers/w3612/w3612.pdf) (1991), [Borowiecki, Dzielinski, Tepper: The Great Margin Call](https://kjb.staff.sdu.dk/pdfs/Great%20Margin%20Call.%20KJ%20Borowiecki,%20M%20Dzielinski%20and%20A%20Tepper.%20EHR,%202022.pdf) (2022)
- FRED: [뉴욕 연방준비은행 재할인율](https://fred.stlouisfed.org/series/M13009USM156NNBR), [소비자물가](https://fred.stlouisfed.org/series/CPIAUCNS), [영업을 멈춘 은행](https://fred.stlouisfed.org/series/M09036USM155NNBR), [산업생산](https://fred.stlouisfed.org/series/INDPRO), [장기 국채 금리](https://fred.stlouisfed.org/series/LTGOVTBD), [3~6개월 국채 금리](https://fred.stlouisfed.org/series/M1329AUSM193NNBR), [Baa 회사채 금리](https://fred.stlouisfed.org/series/BAA)
- 시세: [Yahoo Finance S&P 500 일별 종가](https://finance.yahoo.com/quote/%5EGSPC/history/), [로버트 실러의 월별 자료](http://www.econ.yale.edu/~shiller/data.htm) (지수, 배당, 물가), [다모다란 교수: 1928년부터의 자산별 연 수익률](https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/histretSP.html)
- 다우지수 일별 종가: [MeasuringWorth: Daily Closing Value of the Dow Jones Average](https://www.measuringworth.com/datasets/DJA/). 토요일 종가가 들어 있다
- S&P 500의 토요일 종가와 하루 등락률: [Yardeni Research: S&P 500 약세장 표](https://archive.yardeni.com/pub/sp500corrbeartables.pdf) (1929년 9월 7일 31.92), [Schwert: Stock Volatility and the Crash of 87](https://www.nber.org/system/files/working_papers/w2954/w2954.pdf) (1989, 표 1), [위키백과: S&P 500 하루 등락률 순위](https://en.wikipedia.org/wiki/List_of_largest_daily_changes_in_the_S%26P_500_Index)
- [Silber: Why Did FDR's Bank Holiday Succeed?](https://www.newyorkfed.org/medialibrary/media/research/epr/09v15n1/0907silb.pdf) (2009), 1933년 3월 15일 거래 재개
- [미국 인구조사국: 경제활동인구조사의 역사](https://www.census.gov/programs-surveys/cps/about/history-of-the-cps.html). 달마다 하는 실업 조사는 1940년에 시작
- [NBER 경기순환 기준일](https://www.nber.org/research/data/us-business-cycle-expansions-and-contractions). 정점 1929년 8월, 저점 1933년 3월
- [위키백과: S&P 500](https://en.wikipedia.org/wiki/S%26P_500). 1957년 3월 4일 500개 회사로 늘어난 날짜
- [위키백과: Bank of United States](https://en.wikipedia.org/wiki/Bank_of_United_States). 민간 은행이었다는 설명
