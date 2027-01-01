# 닷컴 버블 붕괴 - 나스닥이 77.9% 내리고 15년 만에 값을 되찾기까지

글은 `contents/history/2000-dotcom-bubble/` 에 있다. 적는 법과 이름의 뜻은 [README](README.md)에 있다.

## 문장마다의 근거

> 확인하면서 바뀐 문장과 근거는 verify.md 에 있다. 아래에서 드롱과 매긴의 8.1%, 캠벨과 실러의 "2001년 초 80%", 185.4%/18.7% 는 본문에서 빠졌거나 바뀌었다.
## 근거 (src/ 안의 .txt 파일. data = `python3 2000-dotcom-bubble/data.py` 를 $H 에서 돌리면 숫자가 모두 나온다)
### 첫 그림
- 시스코 80.0625달러(2000-03-27), 222배 | data(mkt/csco.csv, 분할 반영 종가 ÷ 0.36); csco2000pr "Actual net income for fiscal 2000 was $2.67 billion or $0.36 per share"
- 주당순이익 3.7배(0.36 → 1.33), 주가 −71.2%(2010-07-30 23.07), PER 17배 | csco2010 "FY 2010 Earnings per Share: $1.33 GAAP"; data. 2000년 3월 뒤로 시스코 주식 분할은 없었다(csco2000pr 은 이미 2대 1 분할을 반영)
- 해마다 14.0%, 본전 27.2% | data. (1.33/0.36)^(1/10), (222.4/20)^(1/10)
- S&P 500 2000년 3월 28.3배, 이익 50.95 → 60.93 해마다 1.8%, 지수 월평균 −20.1% | data(실러 월별)
- 605배, 31.3% | ofek Table 2 "All 942,967 27,429 (5,750) (9,888) 0.0568 1,557 605"; "distribution of earnings growth over a 10-year period from 1951-1998 … At the most extreme distribution tail they report (i.e., at 98%), the growth rates are 31.3% and 22.6%"
- PER 20배는 역사적으로 높은 편 | ofek "For an historically high P/E ratio of 20"
### 용어
- 나스닥은 기술주 비중이 크다 | mpr0102 "the tech-heavy Nasdaq was down nearly 40 percent"
- 보호예수 대개 180일 | ofek "the majority of lock-up periods last 180 days"
- PER, CAPE, 공모, 첫날 수익률, 공매도 | 일반 정의. CAPE 는 data.py 의 계산식과 같다. 첫날 수익률은 ritter 의 정의(공모가 → 첫날 종가)
### 숫자로 요약
- 나스닥 5,048.62 → 1,114.11 −77.9%, 2015-04-23 5,056.06 | data(nasdaq 일별)
- S&P 500 1,527.46 → 776.76 −49.1% | data(sp500 일별)
- 1999년 476개 회사, 71.2% | ritter Table 1 "1999 476 71.2% 57.4% 37.5%"
- 세 해 수익률 아홉 줄 | data(damodaran_raw 의 2000·2001·2002년을 곱함, 나스닥은 1999-12-31 → 2002-12-31, 물가는 CPIAUCNS 1999-12 → 2002-12)
- 소형주는 가장 작은 10%, 집값은 지수 | 다모다란 파일의 설명(Small cap, bottom decile / Case-Shiller)
### 매출 274억 달러인 기업들
- 9,430억 달러, 274억 달러, 99억 달러 적자 | ofek Table 2(백만 달러). 시가총액은 2000년 2월, 매출은 1999년 자료
- 미국 상장기업 전체의 6% | ofek "By February 2000, the internet sector equaled 6% of the market capitalization of all U.S. public companies"
- 일반 업종만큼 이익을 남긴다고 가정 | ofek "Target earnings are calculated by multiplying the average Earnings/Sales ratio for all firms in the matching non-internet industry by aggregate sales"
- 10년 동안 40.6% | ofek "even if investors required no return on the internet sector, earnings growth would have to range between 12.0% (for 30 years) to 40.6% (for 10 years) at a target P/E of 20"
- CAPE 1999-12 44.2, 1929-09 32.6, 평균 17.4, 1881-01~2023-07 에서 가장 높음 | data(실러 월별, 전체에서 셈)
- 닷컴 이름 74%, 인터넷 사업의 정도와 상관없음 | roseabs "cumulative abnormal returns on the order of 74 percent for the 10 days surrounding the announcement day", "similar across all firms, regardless of the firm's level of involvement with the Internet". 초록만 읽음(#differ 에 적음)
- 쓰리콤과 팜 | lamont "3Com shareholders would receive about 1.5 shares of Palm for every share of 3Com", "Palm closed at $95.06 a share, implying that the price of 3Com should have jumped to at least $145 … Instead, 3Com fell to $81.81", "shorting costs … allows prices to be wrong". 날짜 2000-03-02 도 lamont
### 공모주
- 856개, 74%, 78%, 1980년대 19%, 1990~98년 32% | ritter Table 9 "1980-1989 2,047 1 29% 19%", "1990-1998 3,616 0 34% 32%", "1999-2000 856 0 74% 78%"
- 공모 전 1년 | ritter Figure 2 "Percentage of IPOs with Negative Trailing 12-month Earnings (EPS)"
- 그래프, 1999년과 2000년이 1980~2026년에서 가장 높음 | data(ritter Table 1 을 읽어 47년을 셈: 71.2, 56.3, 48.9(2022))
- 5달러보다 싼 공모는 빠짐 | ritter "IPOs with an offer price below $5.00 per share, unit offers, ADRs … " 제외
- 3년 −47.6%, −60.1% | ritter Table 19 "1999 476 71.2% 22.1% -47.6%", "2000 380 56.4% -52.9% -60.1%". 첫날 종가부터 셈한 표
- 380곳 → 80곳 | ritter Table 1
### 금리
- 그린스펀 1996-12-05 | gs1996 "But how do we know when irrational exuberance has unduly escalated asset values, which then become subject to unexpected and prolonged contractions as they have in Japan over the past decade?"
- 그날부터 고점까지 288.3% | data(1,300.12 → 5,048.62)
- 여섯 번 4.75 → 6.5, 2001년 열한 번 → 1.75 | omo 의 날짜 표; data(DFEDTAR)
- 2000년 2월 발표문의 까닭 | fomc000202 "increases in demand will continue to exceed the growth in potential supply … Such trends could foster inflationary imbalances"
- 고점은 네 번째(2000-02-02)와 다섯 번째(2000-03-21) 사이, 나스닥 91.1%, S&P 500 13.0% | data(1999-06-29 종가 → 2000-03-10)
- 첫 인하 전날부터 저점까지 −51.4%, −39.5% | data(2001-01-02 → 2002-10-09)
- 거품은 꺼진 뒤에야 알아봄, 거의 틀림없이 환상 | gs2002 "it was very difficult to definitively identify a bubble until after the fact--that is, when its bursting confirmed its existence"; "The notion that a well-timed incremental tightening could have been calibrated to prevent the late 1990s bubble is almost surely an illusion"
- 캠벨과 실러의 증언, 80%, 경고 유지 | campbell "On December 3, 1996, we testified before the Federal Reserve Board", "has increased by 80% above its value when we testified", "our original testimony and article are even more relevant today"
### 열 장면 (지수, 낙폭, 금리, 실업률은 모두 data 가 날짜마다 찍는다)
- 2년 7개월, 20% 넘는 반등 네 번, 반등 표 | data("꺾인 점", 일별 종가로 20% 기준)
- 1: 84.8%, 1999년 85.6%, 1972~2026년에서 가장 높음 | data(해마다 연말 종가로 셈: 85.6, 56.9(1991), 50.0(2003)). 금리는 6월과 8월에 두 번 올린 뒤
- 2: 1994년 말의 6.7배 | data. 31% | bn2 "when the Nasdaq peaked in March 2000, hedge funds had devoted 31% of their stock portfolio to this segment"
- 3: −9.67%, 1987-10-19(−11.35%) 뒤로 하루에 가장 큰 하락, 한 주 −25.3% | data. 까닭 | mpr0102 "investors grew more concerned about the lofty valuations of some sectors and the prospect of higher interest rates"
- 4: +35.1%, 5월 23일 3,164.55, S&P 500 −1.1% | data. 까닭 | mpr0102 "supported by the decline in market interest rates and the continued strength of earnings growth in the second quarter"
- 5: +14.17%, 1971년 뒤로 하루에 가장 큰 상승(다음은 2025-04-09 12.16%), −46.4% | data. 까닭 | fomc010103 "further weakening of sales and production, and in the context of lower consumer confidence"
- 6: −67.5%, 41.2% | data. 까닭 | mpr0107 "stock prices declined in February and March in reaction to profit warnings and weak economic data". 침체 3월 시작 | nber
- 7: −16.1%(9월 10일 → 21일) | data. 거래 재개 9월 17일 | fedhist911; 3.0% | fomc010917
- 8: +44.7% | data. 까닭 | mpr0202 "On the perception that the worst for the technology sector would soon pass, share prices of firms in technology industries jumped sharply". NBER 발표 2003-07-17 | nber2003
- 9: S&P 500 797.70 | data. 7월 보고서 | mpr0207 "sobering guidance on sales and earnings prospects … combined with mounting questions about corporate accounting practices, worries about threats of domestic terrorism, and escalating geopolitical tensions, have taken a considerable toll on equity prices since the end of March". 월드컴 7월 21일 | wcomct. 서명 7월 30일 | soxwh
- 10: 1996-12-05 보다 −14.3%, 2003년 말까지 +79.8%, 침체 끝나고 열한 달 | data, nber
### 기술주와 가치주
- 가치주의 뜻과 나누는 법 | fr6 "3 portfolios formed on the ratio of book equity to market equity (BE/ME)". 기술 업종의 범위 | frind, frsic5(HiTec: 사무 기기와 전화·방송)
- 185.4%, 18.7%, 표의 열 줄, 그래프의 299·66·140·89.2 | data(raw/ff 의 월별 수익률을 곱함)
- 회사 표 다섯 줄 | data(mkt/*.csv. 고점은 1999~2000년 최고 종가, 저점은 2002년 말까지의 최저, 되찾은 날은 그 뒤 처음 고점을 넘은 날)
### 경제
- 침체 2001-03~2001-11, 10년 확장 | nber, nber2001 "The expansion lasted exactly 10 years"
- 일자리 −263만 5천(132,788 → 130,153천), 2005-02 회복, 실업률 3.8 → 6.3, 5.5 | data(PAYEMS, UNRATE)
- 첨단 제조업 40% | gs2002 "capacity in high-tech manufacturing industries rose more than 40 percent in 2000 … the pace of increased demand … fell short"
- 통신 장비 20%, 30% | mpr0202 "moving from increases of more than 20 percent on average from 1998 to 2000 to a decline of more than 30 percent last year"
- 가계 재산 | mpr0102 "lopped more than $1-3/4 trillion from household wealth"; mpr0202 "through the first three quarters of 2001 is estimated to have wiped out nearly $3-1/2 trillion … about $1-1/4 trillion was restored by the stock market rally in the fourth quarter"
- 9월 11일 | mpr0202 "caused stock markets to shut down and to remain closed for the rest of that week. Trading resumed … on Monday, September 17"; fedhist911 "cut the target for the federal funds rate by 50 basis points before the opening of business on Monday, September 17"; −6.8% 는 data
- 엔론 2001-12-02 | enronhrg "On December 2, 2001, Enron Corporation filed for protection from its creditors under Chapter 11". 월드컴 2002-07-21 | wcomct. 자산 633억, 1,039억 | ust2002 "WorldCom Inc., with a reported $103.9 billion in assets; Enron Corp., which reported $63.3 billion"
- 사베인스·옥슬리법 | soxwh "CEOs and chief financial officers must personally vouch for the truth and fairness of their companies' disclosures", "the accounting profession will be regulated by an independent board"
### 한국
- 코스닥 2,834.40, 607.0, 4.7배, 324.71 −88.5%, 261.19, 1,226.18, 43.3%, 2026년 말까지 되찾지 못함 | data(mkt/kosdaq.csv 네이버 + kosdaq_y.csv 야후, 2026-12-30 까지); kq1 "2000년 3월 10일 코스닥 지수는 2834.4포인트(종가 기준)로 역대 최고치 … 장중을 포함하면 2925.5포인트"
- 코스피 1,059.04 → 468.76 −55.7%, 2005-07-14 회복 | data(야후 일별)
- 연준이 적은 한국 | mpr0102 "a sharp fall in Korean equity prices over the course of the year, as well as continued difficulties with the process of financial and corporate sector restructuring, tended to depress consumer and business confidence"
### 되찾기
- 2007-05-30, 배당 포함 2006-10-23 | data(일별, ^SP500TR 은 2000-03-24 값을 넘은 날)
- 배당과 물가 2013-03, 그 전 최고 99.2(2007-10), 나스닥 값만 2015-04, 물가 빼고 2018-01 | data(월평균, 2000-03 = 100, CPIAUCNS)
### 버블 논쟁
- 낙관과 공매도 제약 | ofek "optimistic investors overwhelm pessimistic ones", "short sale restrictions force the pessimistic investors out of the market"
- 3,000억 달러 | ofek "By late Spring of 2000, over $300 billion of shares had been unlocked"
- 정황 증거, 증명 못 함 | ofek "Although this explanation is circumstantial, it provides a cohesive explanation … Unfortunately, we cannot prove this hypothesis definitively"
- 파스토르와 베로네시 | pastor "Not necessarily. The fundamental value of a firm increases with uncertainty about average future profitability, and this uncertainty was unusually high in the late 1990s … high but plausible"; "the downward revision in Nasdaq's expected profits might account for most of the dramatic decline in Nasdaq's M/B ratio in 2000"
- 헤지펀드 53곳, 31%와 21%, 보유량을 먼저 줄임 | bn2 "This process leaves us with 53 hedge fund managers", "31% … 21% in the market portfolio", "On a stock-by-stock basis, they started to cut back their holdings before prices collapsed". "이 기술주"는 매출에 견준 값이 가장 비싼 나스닥 묶음(high P/S segment). 제목은 초록 "hedge funds did not exert a correcting force"
- 타이거 | bn2 "In 1999, Tiger eliminated virtually all investments in this segment", "in the final quarter of 1999, the fund lost about 25% of its assets through withdrawals … announced the fund's liquidation in March 2000, just when prices of technology stocks started to tumble"
- 드롱과 매긴 | delong "buying, holding, and reinvesting in the NASDAQ index when Alan Greenspan made his 'irrational exuberance' speech … a real return of 8.1% per year", "little sign that the aggregate U.S. stock market was in any way in a significant bubble until 1998 or so"
- 소식 하나를 찾지 못함 | ofek "we could find no particular single event that could have caused the drop"
### 투자자의 눈, 헷갈리기 쉬운 점, 퀴즈
- 모두 위 절의 숫자를 다시 쓴 것. 21개월(2001-01-03 → 2002-10-09), 소비재 −10.7%와 제조·에너지 −11.4% | data
- −70.9% | data(4,572.83 2000-03-31 → 1,329.75 2002-10-31)
### 자료마다 다른 것
- 0.53달러 151배, 회계연도 끝 7월 29일 | csco2000pr "Pro forma net income, which excludes the effects of acquisition charges … $0.53 per share", "period ending July 29, 2000"; data
- 27일과 7일(연준), 27일과 6일(직접 셈) | mpr0102 "twenty-seven days during 2000 … by at least 5 percent … only seven days from 1990 to 1999"; data
- 실러 파일의 이익은 2023-06 까지 | $H/data/shiller.csv 마지막 줄들
- 타임라인 표의 −77.6%: 나스닥 2000-03-24 4,963.03 → 2002-10-09 1,114.11 = −77.55% | NASDAQCOM

## 글을 쓰지 않은 쪽이 다시 맞춘 기록

다시 계산한 코드: vf/a.py(지수·장면·금리), vf/b.py(CAPE·자산·프렌치·회사), vf/c.py(일자리·한국·되찾기). 고치기 전 파일: vf/*.before.*

### 틀려서 고친 것
- 캠벨·실러: "2001년 초에도 S&P 500은 물가를 빼고 그때보다 80% 높았다" → "2000년 3월 평균이 물가를 빼고 증언한 달보다 80% 높았다. 두 사람은 2001년 초에 쓴 글에서 그 경고가 이제 더 들어맞는다고 했다" | 실러 월별 자료로 1996-12 대비 2001-01 은 +62.8%, 2000-03 은 +79.8%. 논문의 80%는 2000년 자료다. campbell.txt "are even more relevant today"
- 드롱·매긴: "물가를 빼고 해마다 8.1%를 벌었다" → 본문에서 숫자를 빼고, #differ 에 차이를 적음 | 나스닥 1996-12-05 1,300.12 → 2005-10-03 2,155.43, 물가를 빼고 해마다 3.2%(배당 제외). 배당으로 5%p 차이를 메울 수 없다. 논문은 강연 때 지수가 "42% of its current value" 라고도 적었는데 실제는 60%다
- "1998년 1월부터 2000년 2월까지 185.4%, 18.7%. 그 뒤로는 반대가 됐다" → "2000년 3월까지 199.3%, 17.2%. 2000년 4월부터 2002년 9월까지는 반대였다" | 프렌치 자료에서 2000년 3월에도 기술 업종은 더 올랐고 작은 가치주는 내렸다. 그래프의 고점 299(2000년 3월)와도 어긋났다

### 오해할 수 있어 고친 것
- 시스코 "그 회계연도에 번 주당순이익의 222배" → "넉 달 뒤에 끝난 회계연도의 주당순이익 0.36달러로 나누면 222배" | csco2000pr "period ending July 29, 2000", "$0.36 per share". page.js 첫 설명에도 "2000년 7월에 끝난 회계연도"
- 닷컴 이름 "발표일 앞뒤 열흘 동안 … 74% 안팎 더 올랐다" → "발표일을 사이에 둔 열흘 동안의 초과 수익률을 더하면 74% 안팎" + 초과 수익률의 뜻 | roseabs "cumulative abnormal returns on the order of 74 percent for the 10 days surrounding the announcement day". 조사한 기간과 견준 기준은 초록에 없어 #differ 에 적음
- 그린스펀 인용: "끌어올렸는지, 그래서 … 맞게 될지를" → "끌어올려, 그 값이 … 겪게 되는 때를" | gs1996 "how do we know when irrational exuberance has unduly escalated asset values, which then become subject to unexpected and prolonged contractions"
- "첫 인상 전날부터 고점까지 나스닥 91.1%, S&P 500 13.0%" → S&P 500 은 3월 24일 고점까지라고 적음 | 3월 10일까지로 재면 S&P 500 은 3.2%. 3월 24일은 다섯 번째 인상(3월 21일) 뒤다
- 파스토르·베로네시 마지막 줄 "이익이 무너져 기대가 낮아지자 값도 내렸다" → "이익률이 무너져 기대가 낮아졌다고 보면 값이 내린 것도 설명할 수 있다" | pastor "only illustrative … might account for most". 첫 줄의 "가능성의 몫이 커서다"도 풀어 씀 | "a firm with some probability of failing and some probability of becoming the next Microsoft is very valuable"
- "판단이 맞아도 버틸 수 있어야 했다"(교훈) → "기술주를 피하고도 고점 무렵 청산한 펀드가 있었다", "타이거는 먼저 문을 닫았다" → "고점 무렵 문을 닫았다" | bn2 "announced the fund's liquidation in March 2000"
- 3년 수익률에 "그 전에 상장이 끝난 회사는 그때까지" | ritter "to the earlier of the three-year anniversary price, the delisting price"
- 기술 업종 "컴퓨터 같은 사무 기기와 전화·방송" → 소프트웨어를 넣음 | frsic5 "7370-7372 computer programming and data processing"
- 4월 14일 "1987년 10월 19일 뒤로 하루에 가장 많이" → "그때까지 1987년 10월 19일 다음으로 많이" | -9.67%, -11.35%. 2020-03-16 이 더 크다
- "전날 종가보다 51.4%" → "금리를 내리기 전날 종가보다", "지난해 7월" → "2000년 7월 17일", 일자리에 "농업 제외", 통신 장비에 "기업들이", "넓은 지수" → "시장 전체의 주가", 물가를 뺀 날짜는 월평균, "실제 숫자를 넣어 보기" → "자료에 나온 숫자를 넣어 보기"(605배와 31.3%는 실제 실적이 아니다)
- 코스닥 2,834.40 이 2004년 1월 26일의 10배 조정 뒤 숫자라는 것을 #differ 에 적음(그 전 숫자로 283.44) | v_kqency "2004년 1월 26일부터 100 포인트를 1,000 포인트로 상향 조정하여 발표하였고 이전 자료에도 모두 소급"
- index.md 참고 자료: 빠진 야후 코스닥, 프렌치의 시장 전체·1개월 국채, 코스닥 10배 조정의 출처를 넣음

### 맞는 것을 확인한 것
- 나스닥·S&P 500 고점·저점·되찾은 날, 반등 네 번, 열 장면의 숫자, 금리 여섯 번·열한 번, 1999년 85.6%, 하루 등락 기록: 모두 맞음. 나스닥은 FRED NASDAQCOM 과도 같음
- 나스닥에 배당을 넣은 듯이 적은 문장 없음. 배당 포함 S&P 500 은 2000-03-24 값으로 재도, 2000-09-01 고점으로 재도 2006-10-23
- CAPE, 세 해 수익률, 프렌치 열 줄, 회사 다섯 곳, 일자리·실업률, 코스닥(네이버로 2026년 고점까지 다시 받음)·코스피, 첫 그림의 계산: 맞음. 그래프 자료(data.json)도 따로 계산한 값과 같음
- 오펙·리처드슨, 러몬트·세일러, 브루너마이어·나겔, 리터, 연준 보고서, NBER, 9·11, 엔론·월드컴(633억·1,039억 달러), 사베인스·옥슬리법: 원문과 맞음
- summary 의 퍼센트는 49.1 하나(headlineDrawdown 과 같음)

### 확신이 덜한 것
- 닷컴 이름 74%: 논문 전문을 열지 못했다(SSRN 403, 다른 사본은 비어 있음)
- 엔론·월드컴의 자산은 법무부 연방관재인 보고서가 옮긴 신고액이다

## 예전 글에서 고친 것

- 나스닥 낙폭 "-70.9%" → 2000년 3월 말과 2002년 10월 말의 값으로 잰 것이다. 일별 종가로는 2000-03-10 5,048.62 → 2002-10-09 1,114.11, −77.9% → data.py. 같은 표의 S&P 500 −49.1% 는 일별이라 재는 법이 섞여 있었다
- "14년이 넘게", "원금을 회복한 건 2014년이다" → 일별 종가로 2015년 4월 23일(5,056.06), 15년 1개월이다 → data.py
- "코스피 -26.7%", "S&P 500의 절반 수준" → 코스피는 2000-01-04 1,059.04 에서 2001-09-17 468.76 까지 55.7% 내려 S&P 500 보다 더 내렸다. 코스닥은 88.5% 내렸다 → data.py
- "외환위기 저점에서 회복하는 국면이었기 때문"에 코스피가 덜 빠졌다 → 덜 빠지지 않았다. 까닭도 근거를 찾지 못했다 → 위와 같음, mpr0102
- "정책금리 선이 계속 내려간다. 5.85%에서 1.75%까지" → 나스닥 고점 뒤에도 2000-03-21 과 05-16 에 더 올려 6.5% 가 됐고, 2001-01-03 부터 내렸다(열한 번은 맞다) → omo, DFEDTAR
- 주식은 침체가 끝난 "그 뒤로도 1년 반을 더 빠졌지만" → 침체의 끝 2001년 11월에서 저점 2002년 10월까지 11개월이다 → nber, data.py
- "시장 전체가 무너진 게 아니라 특정 섹터가 무너졌고" → 미국 주식 전체도 2000-04~2002-09 에 배당을 넣고 44.9% 내렸다. 다만 작은 가치주는 19.1% 올랐다 → 프렌치 자료
- "실적 없는 성장 서사가 처음으로 값을 치렀다"(summary) → "처음"의 근거가 없다. summary 를 고쳤다
- "2000년 봄에 벌어진 일은 단순했다. 현금이 떨어진 회사들이 하나씩 문을 닫기 시작했고" → 근거를 찾지 못했다. 연준은 높은 값과 금리 걱정을, Ofek·Richardson 은 보호예수 해제를 들었고 소식 하나를 찾지 못했다고 적었다 → mpr0102, ofek
- 10년물이 내린 것이 "주식에서 빠져나온 돈이 채권으로 갔다"는 것 → 근거를 찾지 못해 뺐다
- 금의 오름을 "통화 완화가 그 출발점이었다"고 한 것 → 근거를 찾지 못해 뺐다. 월말 금값의 최저는 1999-08 254.8달러로 금리를 내리기 전이다(2001-03 은 257.7) → data/의 금 월말 값
- "디플레이션이 없었다는 건 … 통로가 그만큼 좁았다는 뜻" → 근거를 찾지 못해 뺐다
- "페이지뷰나 가입자 수로 기업가치를 설명하는 지표들" → 읽은 자료에서 확인하지 못해 뺐다
- 참고: "닷컴을 붙이는 것만으로 주가가 뛰던 시기" 는 Cooper 등(2001)의 초록(74%)으로 근거를 달아 살렸다. 금 14.5%(276→317)는 월말 값으로 맞다

## 원문 이름과 주소

- `bn2` <https://www.princeton.edu/~markus/research/papers/hedgefunds_bubble.pdf>
- `campbell` <https://www.nber.org/system/files/working_papers/w8221/w8221.pdf>
- `csco2000pr` <https://newsroom.cisco.com/c/r/newsroom/en/us/a/y2000/m08/cisco-systems-reports-fourth-quarter-earnings.html>
- `csco2010` <https://newsroom.cisco.com/c/r/newsroom/en/us/a/y2010/m08/cisco-reports-fourth-quarter-and-fiscal-year-2010-earnings.html>
- `delong` <https://www.nber.org/system/files/working_papers/w12011/w12011.pdf>
- `enronhrg` <https://www.govinfo.gov/content/pkg/CHRG-107hhrg80682/pdf/CHRG-107hhrg80682.pdf>
- `fedhist911` <https://www.federalreservehistory.org/essays/september-11>
- `fomc000202` <https://www.federalreserve.gov/boarddocs/press/general/2000/20000202/default.htm>
- `fomc010103` <https://www.federalreserve.gov/boarddocs/press/general/2001/20010103/default.htm>
- `fomc010917` <https://www.federalreserve.gov/boarddocs/press/general/2001/20010917/default.htm>
- `fr6` <https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/Data_Library/six_portfolios.html>
- `frind` <https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/Data_Library/det_5_ind_port.html>
- `frsic5` <https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/ftp/Siccodes5.zip>
- `gs1996` <https://www.federalreserve.gov/boarddocs/speeches/1996/19961205.htm>
- `gs2002` <https://www.federalreserve.gov/boarddocs/speeches/2002/20020830/default.htm>
- `kq1` <https://economist.co.kr/article/view/ecn201607170004>
- `lamont` <https://www.nber.org/system/files/working_papers/w8302/w8302.pdf>
- `mkt/kosdaq.csv, kosdaq_y.csv` 코스닥 일별 종가. 네이버와 Yahoo Finance
- `mpr0102` <https://www.federalreserve.gov/boarddocs/hh/2001/february/ReportSection2.htm>
- `mpr0107` <https://www.federalreserve.gov/boarddocs/hh/2001/july/ReportSection2.htm>
- `mpr0202` <https://www.federalreserve.gov/boarddocs/hh/2002/february/reportsection2.htm>
- `mpr0207` <https://www.federalreserve.gov/boarddocs/hh/2002/july/ReportSection2.htm>
- `nber` <https://www.nber.org/research/data/us-business-cycle-expansions-and-contractions>
- `nber2001` <https://www.nber.org/news/business-cycle-dating-committee-announcement-november-26-2001>
- `nber2003` <https://www.nber.org/news/business-cycle-dating-committee-announcement-july-17-2003>
- `ofek` <https://www.nber.org/system/files/working_papers/w8630/w8630.pdf>
- `omo` <https://www.federalreserve.gov/monetarypolicy/openmarket_archive.htm>
- `pastor` <https://www.nber.org/system/files/working_papers/w10581/w10581.pdf>
- `ritter` <https://site.warrington.ufl.edu/ritter/files/IPO-Statistics.pdf>
- `roseabs` <https://ideas.repec.org/a/bla/jfinan/v56y2001i6p2371-2388.html>
- `soxwh` <https://georgewbush-whitehouse.archives.gov/news/releases/2002/07/20020730.html>
- `ust2002` <https://www.justice.gov/sites/default/files/ust/legacy/2015/03/19/ar2002.pdf>
- `v_kqency` <https://encykorea.aks.ac.kr/Article/E0068518>
- `wcomct` <https://www.nysb.uscourts.gov/worldcom-inc-bankruptcy-information>
