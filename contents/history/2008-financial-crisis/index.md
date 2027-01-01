---
title: "글로벌 금융위기 - 미국 집값이 꺾이고 전 세계 신용이 얼어붙기까지"
description: "2008년 글로벌 금융위기에서 S&P 500이 고점 대비 57% 하락하는 동안 금·기준금리·국채가 어떻게 움직였는지 정리한다."
date: 2026-08-01
update: 2027-01-01
category: History
tags:
  - 금융위기
  - 리먼브라더스
  - 서브프라임
event:
  kind: drawdown
  peak: 2007-10
  trough: 2009-03
  label: 금융위기
  summary: 서브프라임 손실에서 시작된 위기가 리먼 파산 뒤 전 세계로 번지며 신용이 얼어붙었다.
  peakClose: 2007-10-09 1565.15
  troughClose: 2009-03-09 676.53
  headlineDrawdown: -56.8   # 일간 종가 2007-10-09 1565.15 → 2009-03-09 676.53
  # S&P 500 과 같은 두 날짜의 종가. 나스닥 2803.91 → 1268.64 = -54.75% (FRED NASDAQCOM), 코스피 2014.13 → 1071.73 = -46.79% (한국은행 802Y001)
  nasdaqDaily: -54.8
  kospiDaily: -46.8
stub: false
---

2007년 10월 9일부터 2009년 3월 9일까지 S&P 500은 일별 종가로 56.8% 내렸다. 미국 집값은 2006년 7월부터 2012년 2월까지 27% 내렸고, 2008년부터 2013년까지 은행 489곳이 파산했다. 신용이 낮은 사람에게 내준 대출을 묶은 증권에서 손실이 어떻게 번졌는지, 자기 돈이 적고 빌린 돈이 짧은 회사들이 왜 먼저 흔들렸는지, 그동안 국채와 금과 원/달러 환율은 어떻게 움직였는지를 일별 시세와 금융위기조사위원회, 연준의 기록으로 따라가 본다.

<!-- blog html -->

# 참고 자료

- 미국 금융위기조사위원회: [The Financial Crisis Inquiry Report](https://www.govinfo.gov/content/pkg/GPO-FCIC/pdf/GPO-FCIC.pdf) (2011). 반대 의견 두 편이 함께 실려 있다
- 연준 역사 자료: [서브프라임 위기](https://www.federalreservehistory.org/essays/subprime-mortgage-crisis), [대침체와 그 이후](https://www.federalreservehistory.org/essays/great-recession-and-its-aftermath), [대침체](https://www.federalreservehistory.org/essays/great-recession-of-200709), [개별 회사 지원](https://www.federalreservehistory.org/essays/support-for-specific-institutions), [대출 프로그램](https://www.federalreservehistory.org/essays/fed-credit-programs), [도드·프랭크법](https://www.federalreservehistory.org/essays/dodd-frank-act)
- 연준 발표: [2007년 9월 18일 금리 인하](https://www.federalreserve.gov/newsevents/pressreleases/monetary20070918a.htm), [2008년 9월 16일 AIG 대출](https://www.federalreserve.gov/newsevents/pressreleases/other20080916a.htm), [10월 8일 여섯 중앙은행의 공동 인하](https://www.federalreserve.gov/newsevents/pressreleases/monetary20081008a.htm), [10월 29일 한국 등과의 통화스와프](https://www.federalreserve.gov/newsevents/pressreleases/monetary20081029b.htm), [11월 25일 증권 매입](https://www.federalreserve.gov/newsevents/pressreleases/monetary20081125b.htm), [12월 16일 0~0.25%](https://www.federalreserve.gov/newsevents/pressreleases/monetary20081216b.htm), [2009년 3월 18일 매입 확대](https://www.federalreserve.gov/newsevents/pressreleases/monetary20090318a.htm), [5월 7일 은행 19곳 점검 결과](https://www.federalreserve.gov/newsevents/pressreleases/bcreg20090507a.htm), [기준금리 목표의 변경 기록](https://www.federalreserve.gov/monetarypolicy/openmarket.htm)
- 벤 버냉키의 연설과 증언: [2008년 10월 7일](https://www.federalreserve.gov/newsevents/speech/bernanke20081007a.htm), [2009년 8월 21일](https://www.federalreserve.gov/newsevents/speech/bernanke20090821a.htm), [2010년 1월 3일](https://www.federalreserve.gov/newsevents/speech/bernanke20100103a.htm), [2010년 9월 2일 금융위기조사위원회 증언](https://www.federalreserve.gov/newsevents/testimony/bernanke20100902a.htm)
- 증권의 실제 손실: [Ospina, Uhlig: Mortgage-Backed Securities and the Financial Crisis of 2008: a Post Mortem](https://www.nber.org/system/files/working_papers/w24509/w24509.pdf) (2018), [Cordell, Huang, Williams: Collateral Damage](https://www.philadelphiafed.org/-/media/frbp/assets/working-papers/2011/wp11-30r.pdf) (2012)
- 원인과 리먼 논쟁: [Taylor: The Financial Crisis and the Policy Responses](https://www.nber.org/system/files/working_papers/w14631/w14631.pdf) (2009), [Ball: The Fed and Lehman Brothers](https://www.nber.org/system/files/working_papers/w22410/w22410.pdf) (2016)
- 한국: [Kyungsoo Kim: Global Financial Crisis and the Korean Economy](https://www.frbsf.org/economic-research/files/Panel_Kim.pdf), [국제결제은행: 한국의 외환스와프 시장 대응](https://www.bis.org/publ/qtrpdf/r_qt1006e.htm) (2010, 요약만 읽음), [한국은행 기준금리 추이](https://www.bok.or.kr/portal/singl/baseRate/list.do?dataSeCd=01&menuNo=200643), [정책브리핑: 한미 통화스와프](https://www.korea.kr/briefing/policyBriefingView.do?newsId=148658723)
- 전미경제연구소(NBER): [경기순환 기준일](https://www.nber.org/research/data/us-business-cycle-expansions-and-contractions), [2008년 12월 1일 발표](https://www.nber.org/news/business-cycle-dating-committee-announcement-december-1-2008), [2010년 9월 20일 발표](https://www.nber.org/news/business-cycle-dating-committee-announcement-september-20-2010)
- 연방예금보험공사(FDIC): [파산한 은행 자료](https://api.fdic.gov/banks/failures?filters=RESTYPE%3AFAILURE%20AND%20FAILYR%3A%5B2001%20TO%202016%5D&fields=FAILYR&agg_by=FAILYR&limit=10000&format=json), [자산이 큰 차례](https://api.fdic.gov/banks/failures?filters=RESTYPE%3AFAILURE&fields=NAME%2CFAILDATE%2CQBFASSET&sort_by=QBFASSET&sort_order=DESC&limit=4&format=json)
- FRED: [케이스·실러 전국 집값 지수](https://fred.stlouisfed.org/series/CSUSHPINSA), [10년 만기 국채 금리](https://fred.stlouisfed.org/series/DGS10), [Baa 회사채 금리](https://fred.stlouisfed.org/series/DBAA), 기준금리 목표([2008년 12월 15일까지](https://fred.stlouisfed.org/series/DFEDTAR), [그 뒤의 위쪽 값](https://fred.stlouisfed.org/series/DFEDTARU)), [TED 스프레드](https://fred.stlouisfed.org/series/TEDRATE), [30년 만기 주택담보대출 금리](https://fred.stlouisfed.org/series/MORTGAGE30US), [연준 자산](https://fred.stlouisfed.org/series/WALCL)
- FRED: [소비자물가](https://fred.stlouisfed.org/series/CPIAUCNS), [실업률](https://fred.stlouisfed.org/series/UNRATE), [일자리 수](https://fred.stlouisfed.org/series/PAYEMS), [실질 국내총생산](https://fred.stlouisfed.org/series/GDPC1), [은행 파산 수](https://fred.stlouisfed.org/series/BKFTTLA641N), [서부텍사스유](https://fred.stlouisfed.org/series/DCOILWTICO), [원/달러 환율](https://fred.stlouisfed.org/series/DEXKOUS)
- 지수 시세: Yahoo Finance 일별 종가 [S&P 500](https://finance.yahoo.com/quote/%5EGSPC/history/), [나스닥](https://finance.yahoo.com/quote/%5EIXIC/history/), [코스피](https://finance.yahoo.com/quote/%5EKS11/history/), [닛케이](https://finance.yahoo.com/quote/%5EN225/history/), [항셍](https://finance.yahoo.com/quote/%5EHSI/history/), [VIX](https://finance.yahoo.com/quote/%5EVIX/history/)
- 펀드 시세: Yahoo Finance 일별 값 [SPY](https://finance.yahoo.com/quote/SPY/history/), [GLD](https://finance.yahoo.com/quote/GLD/history/), [TLT](https://finance.yahoo.com/quote/TLT/history/), [XLF](https://finance.yahoo.com/quote/XLF/history/)
- [로버트 실러의 월별 자료](http://www.econ.yale.edu/~shiller/data.htm) (지수, 배당, 물가), 금의 월말 값은 [LBMA](https://www.lbma.org.uk/prices-and-data/precious-metal-prices)
