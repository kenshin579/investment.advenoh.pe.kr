---
title: "2023년 장기금리 상승 - 연준이 멈춘 뒤 4.98%까지 오른 10년물"
description: "2023년 7월 마지막 금리 인상 뒤 미국 10년물 금리가 4.98%까지 오른 까닭을 기간 프리미엄으로 나눠 보고, 88일 동안 10.3% 내린 S&P 500과 11월의 되돌림, 한국의 금리, 주가, 원/달러를 정리한다."
date: 2027-01-01
category: History
tags:
  - 장기금리
  - 미국 국채
  - 기간 프리미엄
  - 연준
event:
  kind: drawdown
  peak: 2023-07
  trough: 2023-10
  label: 2023 금리 상승
  summary: 연준이 금리 인상을 멈춘 뒤에도 미국 10년물 금리가 4.98%까지 올랐고 S&P 500은 88일 동안 10.3% 내렸다. 금리가 11월부터 내리면서 주가는 저점에서 35일 만에 고점을 되찾았다.
  peakClose: 2023-07-31 4588.96
  troughClose: 2023-10-27 4117.37
  headlineDrawdown: -10.3   # 일별 종가 2023-07-31 4588.96 → 2023-10-27 4117.37 (Yahoo Finance ^GSPC)
  # S&P 500 과 같은 두 날짜의 종가. 나스닥 14346.02 → 12643.01 (FRED NASDAQCOM), 코스피 2632.58 → 2302.81 (한국은행 802Y001)
  nasdaqDaily: -11.9
  kospiDaily: -12.5
stub: false
---

2023년 7월 26일 연준은 정책금리를 5.25~5.50%로 올렸고, 2024년 9월에 내릴 때까지 그대로 두었다. 그런데 미국 10년물 국채의 금리는 그날 3.86%에서 10월 19일 4.98%까지 올랐고, S&P 500은 7월 31일부터 10월 27일까지 10.3% 내렸다. 같은 기간 만기가 20년 넘게 남은 국채를 담은 펀드도 이자를 더해 14.9%를 잃었다. 11월 들어 금리가 내리자 S&P 500은 저점에서 35일 만에 고점을 되찾았다. 정책금리가 그대로인데 장기 금리가 왜 올랐는지, 기간 프리미엄은 무엇이고 얼마나 올랐는지, 국채 발행과 신용등급 강등과 경기의 몫을 자료마다 어떻게 보는지, 한국은 어땠는지를 일별 자료와 연준, 국제결제은행, 한국은행, 논문으로 따라가 본다.

<!-- blog html -->

# 참고 자료

- 상승과 하락을 다섯 방법으로 나눈 노트: [연준 The Treasury Tantrum of 2023](https://www.federalreserve.gov/econres/notes/feds-notes/the-treasury-tantrum-of-2023-20240903.html) (Diercks, Asnani, 2024년 9월 3일)
- 국제결제은행 분기보고서: [2023년 9월](https://www.bis.org/publ/qtrpdf/r_qt2309a.htm), [2023년 12월](https://www.bis.org/publ/qtrpdf/r_qt2312a.htm)
- 연준 성명: [2023년 7월 26일](https://www.federalreserve.gov/newsevents/pressreleases/monetary20230726a.htm), [9월 20일](https://www.federalreserve.gov/newsevents/pressreleases/monetary20230920a.htm), [11월 1일](https://www.federalreserve.gov/newsevents/pressreleases/monetary20231101a.htm), [12월 13일](https://www.federalreserve.gov/newsevents/pressreleases/monetary20231213a.htm)
- 연준 의사록: [10월 31일~11월 1일](https://www.federalreserve.gov/monetarypolicy/fomcminutes20231101.htm), [12월 12~13일](https://www.federalreserve.gov/monetarypolicy/fomcminutes20231213.htm)
- 연준 위원들의 전망표: [2023년 6월](https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20230614.htm), [9월](https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20230920.htm), [12월](https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20231213.htm)
- 연준의 보유 자산 축소 계획과 금융안정보고서: [2022년 5월 4일](https://www.federalreserve.gov/newsevents/pressreleases/monetary20220504b.htm), [2023년 10월 금융안정보고서](https://www.federalreserve.gov/publications/files/financial-stability-report-20231020.pdf)
- 연설과 기자회견: [로건 댈러스 연은 총재 10월 9일](https://www.dallasfed.org/news/speeches/logan/2023/lkl231009), [제퍼슨 부의장 10월 9일](https://www.federalreserve.gov/newsevents/speech/jefferson20231009a.htm), [파월 의장 10월 19일](https://www.federalreserve.gov/newsevents/speech/powell20231019a.htm), [파월 의장 11월 1일 회견](https://www.federalreserve.gov/mediacenter/files/FOMCpresconf20231101.pdf), [페를리 뉴욕 연은 11월 16일](https://www.newyorkfed.org/newsevents/speeches/2023/per231116)
- 미국 재무부의 차입 예상: [2023년 7월 31일](https://home.treasury.gov/news/press-releases/jy1662), [10월 30일](https://home.treasury.gov/news/press-releases/jy1851)
- 미국 재무부의 분기 차입 계획: [2023년 5월 3일](https://fraser.stlouisfed.org/files/docs/publications/treaspr/2023/2023-05-03_jy1460.pdf), [8월 2일](https://home.treasury.gov/news/press-releases/jy1671), [11월 1일](https://home.treasury.gov/news/press-releases/jy1864), [2024년 1월 31일](https://home.treasury.gov/news/press-releases/jy2062), [2026년 11월 4일](https://home.treasury.gov/news/press-releases/sb0678)
- 국채 공급과 금리를 잰 논문: [Bi, Phillot, Zubairy](https://www.nber.org/system/files/working_papers/w35098/w35098.pdf) (2026), [Hartley, Rigon](https://hoover-s3-website.s3.us-west-2.amazonaws.com/s3fs-public/research/docs/26112-Hartley-Rigon.pdf) (2026)
- 기간 프리미엄이 오른 까닭을 나눈 글: [Pallara, Rossi, Venditti](https://econbrowser.com/archives/2023/12/guest-contribution-long-term-yields-the-term-premium-and-us-monetary-policy) (이탈리아은행, Econbrowser, 2023년 12월 4일)
- 신용등급 강등과 재무장관의 말: [PBS가 실은 AP통신 2023년 8월 1일](https://www.pbs.org/newshour/economy/u-s-credit-rating-cut-to-aa-by-fitch-citing-debt-and-political-divisions), [스포크스맨리뷰가 실은 블룸버그 2023년 10월 26일](https://www.spokesman.com/stories/2023/oct/26/yellen-says-yield-surge-is-due-to-strong-economy-n)
- 미국 통계 발표: [3분기 국내총생산 속보](https://www.bea.gov/news/2023/gross-domestic-product-third-quarter-2023-advance-estimate), [9월 고용](https://web.archive.org/web/2023/https://www.bls.gov/news.release/archives/empsit_10062023.htm), [10월 고용](https://web.archive.org/web/2024/https://www.bls.gov/news.release/archives/empsit_11032023.htm), [10월 소비자물가](https://web.archive.org/web/2024/https://www.bls.gov/news.release/archives/cpi_11142023.htm) (뒤의 셋은 인터넷 아카이브에 보관된 사본)
- 기간 프리미엄 자료: [뉴욕 연은](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs), [김·라이트 모형](https://fred.stlouisfed.org/series/THREEFYTP10) (FRED)
- 한국은행: [금융안정보고서 2023년 12월](https://www.bok.or.kr/portal/bbs/P0000593/view.do?nttId=10081414&menuNo=200068), [경제통계시스템](https://ecos.bok.or.kr/) (국고채 10년, 원/달러 종가 15:30, 기준금리, 코스피)
- 한국과 미국의 장기 금리: [한국은행 이슈노트 제2023-25호](https://www.bok.or.kr/portal/bbs/P0002353/view.do?nttId=10079453&menuNo=200433) (2023년 9월), [한국은행 경제연구 제2026-15호 영문 초록](https://www.bok.or.kr/eng/bbs/B0000196/view.do?nttId=11064888&menuNo=400067) (2026년 9월)
- 공매도: [금융위원회 2023년 11월 5일](https://www.fsc.go.kr/no010101/81013), [금융위원회 2025년 3월 재개](https://fsc.go.kr/po010101/84216), [뉴시스 2023년 11월 6일](https://www.newsis.com/view/NISX20231106_0002511058)
- FRED 금리: [3개월](https://fred.stlouisfed.org/series/DGS3MO), [2년](https://fred.stlouisfed.org/series/DGS2), [10년](https://fred.stlouisfed.org/series/DGS10), [30년](https://fred.stlouisfed.org/series/DGS30), [10년 실질금리](https://fred.stlouisfed.org/series/DFII10), [10년 기대 물가](https://fred.stlouisfed.org/series/T10YIE), [목표 범위 위쪽](https://fred.stlouisfed.org/series/DFEDTARU), [30년 주택담보대출](https://fred.stlouisfed.org/series/MORTGAGE30US)
- FRED 경기와 지수: [소비자물가](https://fred.stlouisfed.org/series/CPIAUCNS), [성장률(연율)](https://fred.stlouisfed.org/series/A191RL1Q225SBEA), [원/달러](https://fred.stlouisfed.org/series/DEXKOUS), [나스닥](https://fred.stlouisfed.org/series/NASDAQCOM)
- 지수 시세: Yahoo Finance 일별 종가 [S&P 500](https://finance.yahoo.com/quote/%5EGSPC/history/), [다우](https://finance.yahoo.com/quote/%5EDJI/history/), [러셀 2000](https://finance.yahoo.com/quote/%5ERUT/history/), [닛케이 225](https://finance.yahoo.com/quote/%5EN225/history/), [VIX](https://finance.yahoo.com/quote/%5EVIX/history/), [달러지수](https://finance.yahoo.com/quote/DX-Y.NYB/history/), [금 선물](https://finance.yahoo.com/quote/GC%3DF/history/)
- 국채 펀드: Yahoo Finance 일별 값 [TLT](https://finance.yahoo.com/quote/TLT/history/), [IEF](https://finance.yahoo.com/quote/IEF/history/), [SHY](https://finance.yahoo.com/quote/SHY/history/)
- 업종별 펀드: [XLK](https://finance.yahoo.com/quote/XLK/history/), [XLV](https://finance.yahoo.com/quote/XLV/history/), [XLY](https://finance.yahoo.com/quote/XLY/history/), [XLC](https://finance.yahoo.com/quote/XLC/history/), [XLP](https://finance.yahoo.com/quote/XLP/history/), [XLB](https://finance.yahoo.com/quote/XLB/history/), [XLI](https://finance.yahoo.com/quote/XLI/history/), [XLF](https://finance.yahoo.com/quote/XLF/history/), [XLRE](https://finance.yahoo.com/quote/XLRE/history/), [XLU](https://finance.yahoo.com/quote/XLU/history/), [XLE](https://finance.yahoo.com/quote/XLE/history/)
