---
title: "닷컴 버블 붕괴 - 나스닥이 77.9% 내리고 15년 만에 값을 되찾기까지"
description: "2000년 닷컴 버블 붕괴에서 나스닥이 일별 종가로 77.9% 내리는 동안 인터넷 기업의 값과 공모주, 금리, 가치주와 기술주, 코스닥이 어떻게 움직였는지 정리한다."
date: 2026-08-01
update: 2027-01-01
category: History
tags:
  - 닷컴버블
  - 나스닥
  - 밸류에이션
event:
  kind: drawdown
  peak: 2000-03
  trough: 2002-10
  label: 닷컴 버블
  summary: 기술주 값이 무너지며 S&P 500이 49.1% 내렸다. 기술주의 비중이 큰 나스닥은 낙폭이 더 컸고, 값을 되찾는 데 S&P 500은 7년, 나스닥은 15년이 걸렸다.
  peakClose: 2000-03-24 1527.46
  troughClose: 2002-10-09 776.76
  headlineDrawdown: -49.1   # 일간 종가 2000-03-24 1527.46 → 2002-10-09 776.76
  # S&P 500 과 같은 두 날짜의 종가. 나스닥 4963.03 → 1114.11 = -77.55% (FRED NASDAQCOM), 코스피 889.24 → 619.94 = -30.28% (한국은행 802Y001)
  nasdaqDaily: -77.6
  kospiDaily: -30.3
stub: false
---

2000년 2월 미국에 상장된 인터넷 기업들의 시가총액은 모두 9,430억 달러였다. 이 기업들의 1999년 매출은 274억 달러였고 순이익은 적자였다. 나스닥은 2000년 3월 10일 5,048.62에서 꺾여 2002년 10월 9일 1,114.11까지 77.9% 내렸고, 2015년 4월에야 값을 되찾았다. 이익이 3.7배로 자란 시스코의 주가는 왜 내렸는지, 연준이 금리를 내리기 시작한 뒤에도 얼마나 더 내렸는지, 그동안 어떤 주식은 올랐는지, 정말 버블이었는지를 두고 연구자들이 어떻게 갈리는지를 논문과 연준의 기록, 일별 자료로 따라가 본다.

<!-- blog html -->

# 참고 자료

- 그린스펀의 강연: [1996년 12월 5일](https://www.federalreserve.gov/boarddocs/speeches/1996/19961205.htm) (비이성적 과열), [2002년 8월 30일](https://www.federalreserve.gov/boarddocs/speeches/2002/20020830/default.htm)
- 연준의 금리 결정: [목표 금리가 바뀐 날](https://www.federalreserve.gov/monetarypolicy/openmarket_archive.htm), 발표문 [2000년 2월 2일](https://www.federalreserve.gov/boarddocs/press/general/2000/20000202/default.htm), [2000년 5월 16일](https://www.federalreserve.gov/boarddocs/press/general/2000/20000516/default.htm), [2001년 1월 3일](https://www.federalreserve.gov/boarddocs/press/general/2001/20010103/default.htm), [2001년 9월 17일](https://www.federalreserve.gov/boarddocs/press/general/2001/20010917/default.htm)
- 연준이 의회에 낸 통화정책 보고서: [2001년 2월](https://www.federalreserve.gov/boarddocs/hh/2001/february/ReportSection2.htm), [2001년 7월](https://www.federalreserve.gov/boarddocs/hh/2001/july/ReportSection2.htm), [2002년 2월](https://www.federalreserve.gov/boarddocs/hh/2002/february/reportsection2.htm), [2002년 7월](https://www.federalreserve.gov/boarddocs/hh/2002/july/ReportSection2.htm)
- 연준 역사 자료: [2001년 9월 11일](https://www.federalreservehistory.org/essays/september-11)
- NBER: [경기순환 기준일](https://www.nber.org/research/data/us-business-cycle-expansions-and-contractions), [2001년 11월 26일 발표](https://www.nber.org/news/business-cycle-dating-committee-announcement-november-26-2001), [2003년 7월 17일 발표](https://www.nber.org/news/business-cycle-dating-committee-announcement-july-17-2003)
- 인터넷 기업의 값과 보호예수: [Ofek, Richardson: DotCom Mania](https://www.nber.org/system/files/working_papers/w8630/w8630.pdf) (2001)
- 버블이 아니었을 수 있다는 논문: [Pástor, Veronesi: Was There a Nasdaq Bubble in the Late 1990s?](https://www.nber.org/system/files/working_papers/w10581/w10581.pdf) (2004)
- 쓰리콤과 팜: [Lamont, Thaler: Can the Market Add and Subtract?](https://www.nber.org/system/files/working_papers/w8302/w8302.pdf) (2001)
- 이름을 닷컴으로 바꾼 회사: [Cooper, Dimitrov, Rau: A Rose.com by Any Other Name](https://ideas.repec.org/a/bla/jfinan/v56y2001i6p2371-2388.html) (2001, 초록)
- 헤지펀드: [Brunnermeier, Nagel: Hedge Funds and the Technology Bubble](https://www.princeton.edu/~markus/research/papers/hedgefunds_bubble.pdf) (2004)
- 1996년 연준 증언과 그 뒤: [Campbell, Shiller: Valuation Ratios and the Long-Run Stock Market Outlook](https://www.nber.org/system/files/working_papers/w8221/w8221.pdf) (2001)
- 1996년의 나스닥: [DeLong, Magin: A Short Note on the Size of the Dot-Com Bubble](https://www.nber.org/system/files/working_papers/w12011/w12011.pdf) (2006)
- 공모주: [제이 리터 교수의 통계](https://site.warrington.ufl.edu/ritter/files/IPO-Statistics.pdf) (2026년 12월판)
- 시스코 실적 발표: [2000 회계연도](https://newsroom.cisco.com/c/r/newsroom/en/us/a/y2000/m08/cisco-systems-reports-fourth-quarter-earnings.html), [2010 회계연도](https://newsroom.cisco.com/c/r/newsroom/en/us/a/y2010/m08/cisco-reports-fourth-quarter-and-fiscal-year-2010-earnings.html)
- 엔론과 월드컴: [엔론 하원 청문회 기록](https://www.govinfo.gov/content/pkg/CHRG-107hhrg80682/pdf/CHRG-107hhrg80682.pdf), [월드컴 사건을 맡은 법원의 안내](https://www.nysb.uscourts.gov/worldcom-inc-bankruptcy-information), [미국 법무부 연방관재인 2002년 보고서](https://www.justice.gov/sites/default/files/ust/legacy/2015/03/19/ar2002.pdf) (신고한 자산)
- 사베인스·옥슬리법: [2002년 7월 30일 서명식 기록](https://georgewbush-whitehouse.archives.gov/news/releases/2002/07/20020730.html)
- 업종과 가치주의 수익률: 케네스 프렌치 교수의 [업종 다섯 묶음](https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/Data_Library/det_5_ind_port.html), [크기와 장부 재산으로 나눈 여섯 묶음](https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/Data_Library/six_portfolios.html), [시장 전체와 1개월 만기 국채](https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/Data_Library/f-f_factors.html)
- 코스닥: [이코노미스트, 2016년 7월 17일](https://economist.co.kr/article/view/ecn201607170004) (고점), [한국민족문화대백과사전: 코스닥지수](https://encykorea.aks.ac.kr/Article/E0068518) (2004년의 10배 조정)
- FRED: [연방기금금리 목표](https://fred.stlouisfed.org/series/DFEDTAR), [10년물 금리](https://fred.stlouisfed.org/series/DGS10), [소비자물가](https://fred.stlouisfed.org/series/CPIAUCNS), [실업률](https://fred.stlouisfed.org/series/UNRATE), [일자리](https://fred.stlouisfed.org/series/PAYEMS)
- 시세: Yahoo Finance 일별 종가 [나스닥 종합지수](https://finance.yahoo.com/quote/%5EIXIC/history/), [S&P 500](https://finance.yahoo.com/quote/%5EGSPC/history/), [배당 포함 S&P 500](https://finance.yahoo.com/quote/%5ESP500TR/history/), [코스피](https://finance.yahoo.com/quote/%5EKS11/history/), [시스코](https://finance.yahoo.com/quote/CSCO/history/), [아마존](https://finance.yahoo.com/quote/AMZN/history/), [마이크로소프트](https://finance.yahoo.com/quote/MSFT/history/), [오라클](https://finance.yahoo.com/quote/ORCL/history/), [퀄컴](https://finance.yahoo.com/quote/QCOM/history/)
- 시세: [네이버 금융 코스닥](https://finance.naver.com/sise/sise_index.naver?code=KOSDAQ), [야후 파이낸스 코스닥](https://finance.yahoo.com/quote/%5EKQ11/history/), [로버트 실러의 월별 자료](http://www.econ.yale.edu/~shiller/data.htm) (지수, 배당, 이익, 물가), [다모다란 교수: 1928년부터의 자산별 연 수익률](https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/histretSP.html)
