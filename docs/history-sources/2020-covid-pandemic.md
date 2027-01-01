# 코로나 팬데믹 - 33일의 폭락과 148일의 회복

글은 `contents/history/2020-covid-pandemic/` 에 있다. 적는 법과 이름의 뜻은 [README](README.md)에 있다.

## 문장마다의 근거

### 첫 그림
- 앞으로 10년 배당이 주가의 20%쯤, 2020년 6월 논문 | gk "we can sum the dividend prices over the first 10 years and find that this accounts for about 20% of the value of the stock market". knox 도 "the first 10 years of dividends account for less than 20% of total stock value"
- S&P 500 33일, −33.9% | data 2020-02-19 3386.15 → 2020-03-23 2237.40, −33.92%
- 2년 −4.4, 10년 −20.0, 할인율 1%p −29.8, 둘 다(2년, 1%p) −34.1, 할인율 2년만 1%p −1.8, 100년 뒤 몫 10.74 | data price(). q = 0.8^(1/10), 기준 할인율 7%는 가정(5%·10%로 놓아도 1%p에 −30.1·−29.2)
- 비율로 작아진다, 할인율이 계속 그대로라는 것은 단순하게 놓은 것이라고 그림 옆 글에 밝힘
### 용어
- 할인율 = 안전한 금리 + 위험 프리미엄 | gk 식과 knox "real yield curve and the equity risk premium"
- 거래 중단 7%, 15분 | mwcb "7% (Level 1) … would halt market-wide trading for 15 minutes". 13%·20% 단계가 더 있으나 그때 쓰이지 않아 적지 않음
- 변동성 지수 | cboe "measure of market expectations of near-term volatility conveyed by S&P 500 Index (SPX) option prices"
- 통화스와프 | swapdef "the foreign central bank sells a specified amount of its currency to the Federal Reserve in exchange for dollars", "enter into a binding agreement for a second transaction"
- 목표 범위 | fed0303, fed0315a "target range for the federal funds rate"
### 숫자로 요약
- −33.9%, 148일, 2020-08-18 3389.78, +51.5% | data
- 2개월, NBER 기록에서 가장 짧다 | nber21 "The recession lasted two months, which makes it the shortest US recession on record"
- 14.8%, 1948년부터 가장 높다 | data(UNRATE 전체 최고)
- 자산별 막대 세 기간(내릴 때 2/19~3/23, 되찾을 때 3/23~8/18, 2019말~2020말) | data o['as']. 지수는 값만, TLT·LQD·HYG 는 수정 종가, 금은 GC=F, 원유는 DCOILWTICO. 코스피 2020년은 12-30 까지
- 서부텍사스유 +83.8%, 2월 19일보다 −19.5% | data. 코스피 1-22→3-19 −35.7% | data
### 2월 24일부터
- 1월 30일 국제적 공중보건 비상사태 | phe "The Director-General declared that the outbreak of 2019-nCoV constitutes a PHEIC", who1
- 1월 하순까지 눈여겨보지 않음(새 바이러스 소식), 아시아를 중심으로 세계 주가가 내렸다 되오름, 2월 19일 미국·유럽 대륙 사상 최고 | fsb "Financial markets took little notice of these developments until late January", "declined on concerns about the virus, but then recovered in response to easing concerns about the spread of the virus in China", "In the US and continental Europe, stock markets reached record highs on 19 February"
- 2월 21일 이탈리아 북부 봉쇄 | fsb "On 21 February, Italian authorities announced local lockdowns in the Northern Italian towns"
- 2-24 −3.35%, 1-02~2-21 35거래일에 2.5% 넘는 날 0, 2-24~3-24 22거래일에 18 | data. baker "there were 22 trading days and 18 market jumps" 와 같다
- 거래 중단 시각 9:34:13, 9:35:44, 9:30:01, 12:56:17, 동부 시각, 9시 30분 개장 | mwcb
- 그날 등락 −7.60 −9.51 −11.98 −5.18, VIX 54.46 75.47 82.69 76.45 | data. VIX 82.69 는 1990-01-02 뒤 일별 종가 최고(다음 80.86, 2008-11-20)
- 베이커 등 여섯 명, 1900년부터, 2.5%, 다음 날 신문, 1,100번 넘게 0건, 스페인 독감도, 27번 가운데 23 또는 24 | baker "spanning 120 years and more than 1,100 jumps … attributed not a single daily stock market jump to infectious disease outbreaks", "even the Spanish Flu fails to register", "there were 27 jumps. Next-day newspaper accounts attribute 23 or 24 of them"
- 가장 그럴듯한 설명 | baker "Our preferred explanation stresses mandatory business closures, other restrictions on commercial activity, and voluntary social distancing … in a service-oriented economy"
### 3월 중순
- 두 국면 | fsb "In the first phase (flight to safety) … investors sold riskier assets and bought less risky ones, as often happens in periods of stress. In the second, more acute phase (dash for cash), which took place in mid-March, investors sold risky as well as relatively safe assets in an attempt to obtain cash"
- 자산 표 | data Z 의 A·B·C. 달러지수는 DX-Y.NYB
- 10년물 1.56 → 0.54 → 1.18, 3-16 0.73, 1962년부터 그때까지 최저, 2020년 최저 8-04 0.52 | data(DGS10)
- 누가 팔았나 | vj "driven by liquidity needs of mutual funds, foreign official agencies, and hedge funds", "foreigners, mutual funds, and the household sector (which includes hedge funds) … $287B, $266B, and $196B respectively … in 2020Q1"
- 5월 금융안정보고서 | fsr05 "market depth for longer-dated securities in both Treasury cash and futures markets dropped to record-low levels"
- 15일 발표, 실제 매입이 낮췄다 | vj "Treasury-QE worked more via purchases than announcements", "Fed purchases were causal for reducing Treasury yields"
- 하루 400억, 700억 달러 안팎 | vj "around $40B/day on March 13, 16, 17 and 18, before increasing to around $70B/day from March 19 to April 1"
### 금리
- 예정에 없던 회의 두 번 | fomc2020 "March 2 (unscheduled) Meeting … Statement (Released March 3, 2020)", "March 15 (unscheduled) Meeting"
- 조치가 3월 16일이 든 주에 몰림 | fsb "Most of these actions were taken in the week beginning 16 March"
- 목표 범위 | DFEDTARL/U, fed0303, fed0315a. 3-03 −2.81%, 3-16 −11.98% | data
- 국채 5,000억 이상, 주택저당증권 2,000억 이상 | fed0315a "at least $500 billion … at least $200 billion"
- 3-17 기업어음 기구(fed0317a), 프라이머리 딜러 기구(fed0317b), 3-18 머니마켓펀드 기구(fed0318)
- 3-19 아홉 중앙은행 | fed0319
- 3-23 “필요한 만큼” | fed0323a "in the amounts needed". 회사채 기구, 상장지수펀드 포함 | fed0323b. −2.93%, 다음 날 +9.38% | data
- CARES | cbo(보관 사본) "enacted … March 27", "increase federal deficits by about $1.7 trillion over the 2020-2030 period", "financial assistance totaling more than $2 trillion … some of that assistance is in the form of loan guarantees", "This letter is a revision of those dated April 16, 2020, and April 23, 2020, to correct an error". 첫 추산 1조 8천억 | v_cares4 "about $1.8 trillion over the 2020-2030 period"
- 4-09 2조 3천억 | fed0409 "up to $2.3 trillion in loans"
- 연준 자산 4.16(2-26) → 7.17(6-10), 105일 | data(WALCL)
- 유럽중앙은행 7,500억 유로, 3-18 | fsb "€750 billion asset purchase programme"
### 장면
- 23거래일, 103거래일, 각 날의 S&P 500·VIX·10년물 | data
- 1 우한 1월 23일 봉쇄 | fsb. 다음 날 −1.77% | data
- 2 중국 확산 걱정이 누그러짐 | fsb
- 3 2-24~28 한 주 −11.5% | data(2-21→2-28)
- 4 감산 합의 실패, 사우디 증산, 브렌트 30%까지 | mwcb "oil prices 'collapsed' after Saudi Arabia announced plans to boost output, with Brent crude dropping as much as 30%", fsb "the OPEC+ countries failed to reach an agreement on output cuts". 이탈리아 전국 봉쇄 | fsb "On 9 March, Italy … introduced a restrictive lockdown throughout the country"
- 5 팬데믹, 114개국 11만 8천 명, 4,291명 | who2. 미국의 입국 제한 3-11 | v_eo "The entry into the United States … of all aliens who were physically present within the Schengen Area during the 14-day period preceding their entry … is hereby suspended", "the Schengen Area comprises 26 European states"
- 6 1초, 마지막 35분, 트럼프의 말 | mwcb "SPX started falling in the final 35 minutes of the trading day after President Trump said the virus 'may not be under control until July or August'". 1987-10-19 뒤로 가장 큼 | data 순위, fsb "the worst one day drop since Black Monday in 1987"
- 7 0.64%p | data, vj "increased by 64 bps from March 9 to 18". 금 선물 1477.3, 3월 최저 종가 | data
- 8 당시 보도 | cox "news reports on the market reaction expressed a belief that the Fed's actions would be insufficient in the absence of additional fiscal support"
- 9 다섯 건 가운데 하나 | cox "March 17 at 10:45am, March 20th at 10:00am, April 9th at 8:30am, April 27th at 4:30pm, and April 30th at 10:00am". 신용이 낮은 회사채 | haddad "April 9th, in contrast, had a large effect on both investment-grade and high-yield". +24.7% | data
- 10 실업률 8.4, 3.5 | data
### 침체와 일자리
- 328만 3천, 앞선 기록 69만 5천(1982년 10월) | dol0326(보관 사본) "was 3,283,000 … The previous high was 695,000 in October of 1982"
- 613만 7천(4-04 주), 291만 4천(3-21 주) | data(ICSA, 2026-12-26 까지의 자료)
- 2,187만, −14.4%, 2022년 6월 | data(PAYEMS). −7.9%, 연율 −28.0·34.9, 1947년부터 최저·최고 | data(GDPC1, A191RL1Q225SBEA)
- 실업률 분류 | bls04(보관 사본) "it is apparent that not all such workers were so classified … would have been almost 5 percentage points higher than reported (on a not seasonally adjusted basis)", "no ad hoc actions are taken to reclassify survey responses"
- NBER 2021-07-19, 1980년 상반기 여섯 달, 평소 수준이라는 결론은 아님 | nber21 "the committee did not conclude that the economy has returned to operating at normal capacity"
### 업종
- 열한 펀드의 세 기간, 되찾은 날 | data o['sec'] 와 화면 출력(수정 종가). 가장 이른 날 2020-06-08(건강관리·임의소비재), 가장 늦은 날 2021-04-20, 316일
- 2020년 기술 +43.6, 에너지 −32.7 | data
### 원유
- 쿠싱에서 실제 원유, 끝나기 하루 전, 17.73·−40.32·−37.63, 오후 2시 8분, 1983년 뒤 처음 | cftc "April 20 was the May Contract's penultimate day", "between approximately 2:08 p.m. ET", "first time since the inception of the WTI Contract in 1983"
- 배경, 50% → 76% | cftc "An oversupplied global oil market faced an unprecedented reduction in demand", "about 50% of capacity in mid-March to approximately 76% of capacity by April 17"
- 근본 원인을 가려내지 않음 | cftc "nor does this Report identify the root cause(s) of any price movement"
- 나머지 계약은 모두 플러스, 21일 10.01 | cftc "All other expirations in the WTI Contract settled at positive prices on April 20"
- 970만 배럴, 4-13 발표, 5-01 시작 | cftc
- 현물 63.27(1-06), −36.98(4-20) | data(DCOILWTICO)
### 한국
- 코스피 2267.25(1-22) → 1457.64(3-19) −35.7%, 1,500 밑은 2009-07-23 뒤 처음 | data
- 1,285.7원, 40원 | mt319, imaeil320 "11년 만에 가장 높은 수준에서 마감". 통화스와프가 그날 밤 | imaeil320 "한국시간으로 3월 19일 늦은 저녁 체결됐다"
- 3-13 두 시장이 함께 중단, 처음 | fsc_ban "증시개장 이후 최초로 양 시장에서", newsis313. 공매도 금지 3-16~9-15 | fsc_ban
- 3-16 1.25 → 0.75, 임시 회의 2008년 10월 뒤 처음 | bok0316, newsis_bok
- 3-19 다시 함께 중단 | newsis319. 600억 달러 | fed0319
- 3-20 +7.44%, 1,246.5원(−39.2) | data, newsis323. 3-23 −5.34%, 20원 올라 1,266.5 | data, ytn323
- 5-28 0.50% | bok0528
- 8-04 2279.97, 11-23 에 2018-01-29 2598.19 를 넘음, 연말 2873.47, +30.8% | data
- 환율 그래프는 DEXKOUS(뉴욕 정오). 3-19 1250.86, 3-23 1267.25(2020년 최고), 12-04 1081.85(최저) | data
### 연구자들
- 고름센·코이언 30% | gk "For the stock market to decline by 30% only due to revised growth expectations, the shock to future dividends needs to be large and highly persistent". 7년, 할인율 | gk "dividends paid out more than 7 years from today – must have dropped by more than the value of the near-future dividends … the drop must come from discount rates. Hence … discount rates initially increased substantially"
- 녹스·비싱예르겐센 | knox "increased from 2.6% to 15.7%", "contributed -14.3 percentage points to the stock return up to March 18 (which was -26%)", "a fall in long-term real yields drove a strong positive return for 2020 as a whole"
- 랑디에·테스마르 | landier "progressively been reduced by 16%", "10% in mid-February, to 13% at the end of March, back down to their initial level in mid-May", "explain all of the decrease in equity values between January 2020 and mid May 2020, but they do not explain shorter term movements"
- 하다드 7% | haddad "raised investment grade bond prices by 7% on announcement". 볼 수 없다 | haddad "we do not observe the counterfactual"
- 콕스 다섯 건 8% | cox "collectively associated with gains of approximately 8% in the S&P 500". 증거 없음 | cox "We find no evidence that conventional monetary policy announcements …". 3-23 아침 | cox "nor news of the creation of three new facilities … on March 23 at 8:00am, are associated with a significantly higher opening price". 1,010억 | cox "sums to $101 billion" (7-31). 심리 | cox "more reflective of sentiment than substance"
- FSB | fsb "Absent central bank intervention, it is highly likely that the stress in the financial system would have worsened significantly"
- 3월 24일 재정 | gk "News about fiscal stimulus around March 24 boosts the stock market and long-term growth"
### 되찾은 날
- 표 네 줄, 그래프 | data. 배당까지 8-10(SPY 수정 종가), 물가까지 셈해도 8-18·8-10(CPIAUCSL 2월 259.25, 8월 259.316) | data
- 최고치에서 −20% 넘기까지 16거래일, 1987년 38거래일 | data ep. 1929년은 토요일이 야후 자료에 없다. 고점 9-07(토) 31.92(1929-great-depression 기록의 v_yardeni)에서 10-28 22.74까지 다우지수 날짜(dow_daily_1920_1955)로 42거래일 | src/v_calc2.py
### 투자자의 눈·헷갈리는 점·떠올려 보기
- 3-16 → 3-23 −6.2% | data. 3-13 +9.29, 3-24 +9.38 | data. 나머지는 앞 절과 같은 근거
- 나스닥 −10.1% | data 8567.37(2-28) → 7700.10(3-31)
- 연준이 산다고 한 것 | fed0315a, fed0323a, fed0323b
### 자료마다 다른 것
- 1.2%p → −33.7% | data. 1,000곳 | landier "retain the top 1000 by total market capitalization"
- 14.7% | bls04. 33.7% | cox. 1,245.00원 | imaeil320
- 펀드 값과 담은 채권의 값 | haddad "Liquid bond ETFs traded at a large discount to their NAV, more so for Treasuries, municipal bonds, and investment-grade corporate"
- 타임라인 표의 코스피 −32.9%: 2020-02-19 2,210.34 → 2020-03-23 1,482.46 = −32.93% | 한국은행 802Y001, kospi_daily

## 글을 쓰지 않은 쪽이 다시 맞춘 기록

계산은 `src/v_calc.py`, `v_calc2.py`, `v_calc3.py`(따로 쓴 코드). 새로 받은 원문은 `src/v_*.txt`. 고친 자리는 `src/v_edit.py`, `v_edit2.py` 에 전과 후가 그대로 있다.

### 틀려서 고친 것
- 20% 내리기까지 "그다음이 1929년의 30거래일, 1987년의 38거래일" → "그다음이 1987년의 38거래일이고, 토요일에도 거래소가 열렸던 1929년은 42거래일" | 야후 자료에는 1929년의 토요일이 없어 고점과 거래일 수가 둘 다 어긋났고, 차례까지 바뀌어 있었다. 고점 9/7(토) 31.92(1929-great-depression 기록의 v_yardeni "9/7/1929 11/13/1929 31.92 17.66"), 80%는 25.54, 10/24 25.75·10/26(토) 25.94 는 그 위, 10/28 22.74 에서 처음 밑으로. 그사이 다우지수 날짜(dow_daily_1920_1955) 42일. 1929년 글의 고점과도 맞는다. 16거래일이 가장 짧다는 말은 그대로 맞다(1929년 다음의 사상 최고치는 1954년이라 다른 토요일 문제는 없다)
- CARES "의회예산국은 처음 계산에서 1조 7천억" → "예비 추산에서", `#differ` 에 첫 추산 1조 8천억을 적음 | cbo "This letter is a revision of those dated April 16, 2020, and April 23, 2020, to correct an error", v_cares4(첫 추산) "about $1.8 trillion over the 2020-2030 period". `fixes.md` 의 같은 말도 고침
- "금융시장이 1월 하순까지 이 소식을" → "새 바이러스 소식을" | 바로 앞 문장이 1월 30일 선언이라 앞뒤가 맞지 않았다. fsb "took little notice of these developments until late January" 의 these developments 는 1월 9~19일의 바이러스 소식
- "아시아 주식이 한때 내렸지만" → "아시아를 중심으로 세계 주가가" | fsb "Global equity markets, especially in Asia, declined"
- "미국은 유럽연합에서 오는 여행을 막겠다고" → "최근 2주 사이 유럽 26개국에 머문 외국인의 입국을 막기로" | v_eo(포고 9993호) "aliens who were physically present within the Schengen Area during the 14-day period", "26 European states". 논문의 EU 라는 말은 정확하지 않다
- 콕스 등의 다섯 발표 "30분 동안" → "짧은 시간(장중이면 30분) 동안" | cox "unless the announcement occurred outside of trading hours, in which case we use the most recent closing price and the price 20 minutes after the opening bell". 4/9 8:30, 4/27 16:30 은 장이 닫힌 때
- "물가까지 셈해도 날짜는 그대로다" → 계절 조정한 물가일 때라고 밝히고, 조정하지 않은 물가로는 8월 12일이라고 더함 | CPIAUCSL 259.25→259.316, CPIAUCNS 258.678→259.918
- "다른 조치도(연준이) 3월 16일이 든 주에 몰려" → "금융안정위원회에 따르면 주요 중앙은행의 조치는 대부분" | fsb "Major central banks introduced a total of 14 different measures … Most of these actions were taken in the week beginning 16 March"
- 3월 13일 "함께 중단" → "코스닥과 코스피의 거래가 차례로 중단" | newsis313 코스닥 9시 4분, 코스피 10시 43분. 19일은 newsis319 "같은 시간" 이라 "동시에"

### 원문보다 세거나 까닭처럼 읽혀 누그러뜨린 것
- `#fed` 첫 문단에 "발표와 주가를 날짜대로 나란히 적은 것이고, 발표가 주가를 움직였다는 뜻은 아니다" 를 더함
- `event.summary` "조치가 이어진 뒤 … 되찾았다" → "조치가 잇달아 나왔다. 고점을 되찾은 것은 저점에서 148일 뒤다". 퍼센트는 33.9 하나뿐
- "연준만으로는 모자란다는 근거" → "연준의 힘이 뚜렷하지 않다는 근거" | 아래 세 항목은 효과를 찾지 못했다는 내용이다
- "2020년 6월에 잰 것으로는 20%쯤" → "6월에 낸 논문의 셈으로는" | gk 6쪽 "we can sum the dividend prices over the first 10 years and find that this accounts for about 20%". 어느 날 값인지는 적혀 있지 않다
- 이탈리아가 "봉쇄했다" → "봉쇄한다고 발표했다"(본문, 장면 3) | fsb "announced local lockdowns". gk 는 22일로 적음
- 녹스 등 "쟀다" → "추정했다" | knox "We estimate"
- 국채 "5,000억 달러 넘게" → "이상" | fed0315a "at least". "대출 기구" → "자금 지원 기구"(기업어음 기구는 어음을 사들인다)
- 환율 그림 설명 "발표한 뒤의 값이라 1,250.9원" → "3월 19일의 값은 발표한 뒤에 잰 것" | 까닭이 아니라 때만
- "배당을 다시 투자했다면" → SPY 펀드로 셈한 값이라고 밝힘

### 근거를 더 단단하게 한 것
- 서울 외환시장 종가: 한국은행 경제통계시스템 731Y003(종가 15:30) 3/18 1,245.7, 3/19 1,285.7, 3/20 1,246.5, 3/23 1,266.5 | v_ecos. 20일의 1,245.0원은 매일신문 본문의 값이고, 같은 기사 사진 설명은 1,246.5원
- "11년 만에" → "2009년 7월 14일(1,293원) 뒤로" | v_ecos. 그사이는 DEXKOUS 최고가 1,270.6(2009-07-15)이라 1,285.7 을 넘은 날이 없다
- 세계보건기구 3/11 발언은 지금 누리집의 새 주소로 읽음(v_who11b, 200). 노동통계국은 원래 주소가 열려 같은 구절을 확인했고, 노동부는 oui.doleta.gov 의 PDF 로 328만 3천·69만 5천을 확인(v_dol_oui). 참고 자료 주소를 모두 바꿈
- 이름의 원어를 더함: Baker, Cox·Greenwald·Ludvigson, Haddad·Moreira·Muir, Landier·Thesmar, Knox
- 참고 자료에 더한 것: 포고 9993호, 한국은행 경제통계시스템, 야데니 표, MeasuringWorth, CBO 첫 추산
- `#differ` 에 더함: 베이커 등은 2/24~4/30 을 27번으로 셌지만 이 글의 종가로는 28번 | v_calc

### 확인해서 맞았던 것 (요점)
- 그래프에 들어간 값 전부(data.json 의 모든 줄)를 원자료와 맞춤: 다른 값 0개. 막대, 업종, 장면의 값도 같음
- 첫 그림: 2년 −4.36, 10년 −20.0, 1%p −29.75, 둘 다 −34.06, 2년만 1%p −1.82, 100년 뒤 10.74, 1.2%p −33.70. 화면의 식과 따로 더한 값이 같다. 처음 할인율을 5·10%로 놓아도 1%p 에 −30.1·−29.2
- 기록: VIX 82.69(1990~), 실업률 14.8(1948~), 국내총생산 −28.0·34.9(1947~), 10년물 0.54(1962~ 그때까지), 청구 613만 7천(1967~), 12.0% 는 1987-10-19 뒤 가장 큼, 코스피 1,500 밑은 2009-07-23 뒤 처음
- 거래 중단 시각(mwcb)과 종가 등락률, 1987년·금융위기 글과 어긋나는 곳 없음
- 국채 매도 2,870·2,660·1,960억 달러는 2020년 1분기(vj 2·10쪽). 하루 매입 400억·700억도 같음
- 하다드 등: 3/23 발표에 투자등급 회사채 값 +7%. 까닭은 글에 적지 않았고 그대로 둠
- 원유, NBER, 한국은행, 금융위원회, 통화스와프

### 확신이 덜한 것
- 의회예산국의 바로잡은 추산(1조 7천억)은 글쓴이가 받아 둔 웨이백 사본(src/cbo.txt)으로만 읽었다. 확인하는 동안 웨이백이 503 을 되풀이했고 cbo.gov 는 자동 접속을 막는다(403). 참고 자료에 원래 주소와 보관본을 둘 다 적었다
- 1929년 9월 7일의 31.92 는 야데니 표 하나가 근거다(1929년 글과 같은 근거)
- 논문은 모두 초고다. 학술지에 실린 글은 보지 않았고, 글에도 그렇게 적혀 있다

## 예전 글에서 고친 것

- 제목 "33일 만의 폭락과 그보다 빠른 회복" → 내리는 데 33일(23거래일), 저점에서 되찾는 데 148일(103거래일)이 걸렸다. 회복이 더 느리다 → data(sp500_daily)
- "나스닥 낙폭은 −10.1%로 S&P 500(−19.1%)의 절반 수준", "나스닥은 덜 빠지고" → −10.1%는 2월 말(8567.37)과 3월 말(7700.10)을 견준 월말 값이고 −19.1%는 월평균이라 재는 법이 서로 다르다. 일별 종가로는 나스닥 −30.1%, S&P 500 −33.9%다 → data
- "금이 움직이지 않았다, −0.06%" → 2월 말과 3월 말을 견준 값이다. 일별 선물 종가는 3월 9일까지 4.2% 오르고 18일까지 11.8% 내린 뒤 다시 올랐다 → raw/gold_fut
- "채권은 조용했다, 1.13%에서 0.70%로 0.43%p" → 월말 값이다. 일별로는 2-19 1.56% → 3-09 0.54%(1962년 뒤 그때까지 최저) → 3-18 1.18% → 3-23 0.76%로 크게 흔들렸다. 국채 시장이 제대로 돌아가지 않은 것이 이 사건의 큰 줄기다 → DGS10, fsb, fsr05, vj
- "2020년: 1.5%에서 제로까지 2주", "월평균 1.58%에서 0.05%" → 목표 범위로 적는다. 1.50~1.75% → 1.00~1.25%(3-03 발표) → 0~0.25%(3-15 발표) → DFEDTARL/U, fed0303, fed0315a
- CARES "2조 달러가 넘는 규모" → 의회예산국의 예비 추산(4월 16일의 1조 8천억 달러를 바로잡은 값)으로 재정적자를 늘리는 몫은 1조 7천억 달러쯤이고, 2조 달러는 대출 보증까지 더한 지원 규모다 → cbo
- "이번에는 폭락과 동시였다", "머뭇거림이 없었다" → 평가다. 적지 않았다. 3월 15일 발표 다음 날 주가는 12.0% 내렸다는 사실만 적었다
- "이 사건이 짧았던 건 대응이 빨랐기 때문", "낙폭의 깊이보다 대응의 속도가 회복 기간을 더 잘 설명한다" → 근거가 없다. 콕스 등은 금리 인하와 국채 매입 발표가 주가를 받쳤다는 증거를 찾지 못했다 → cox. 가져오지 않음
- "소프트웨어와 이커머스는 오히려 수요가 늘었기 때문" → 근거를 찾지 못해 가져오지 않음
- "2020년에 쏟아부은 유동성은 2022년의 물가로 돌아온다" → 갈리는 해석이라 가져오지 않음
- 다른 사건과 견준 회복·낙폭 표(대공황 −84.8% 등)는 재는 법이 섞여 있어 가져오지 않음
- "고점에서 세면 6개월, 저점에서 세면 5개월" → 일별로 181일, 148일. 틀리지 않아 날수로 바꿔 적음

## 원문 이름과 주소

- `baker` <https://www.nber.org/system/files/working_papers/w26945/w26945.pdf>
- `bls04` <https://web.archive.org/web/2020/https://www.bls.gov/news.release/archives/empsit_05082020.htm>
- `bok0316` <https://www.bok.or.kr/eng/bbs/E0000634/view.do?nttId=10057026&menuNo=400069>
- `bok0528` <https://www.bok.or.kr/eng/bbs/B0000308/view.do?nttId=10058439&menuNo=400380>
- `cbo` <https://web.archive.org/web/2020/https://www.cbo.gov/publication/56334>
- `cboe` <https://www.cboe.com/tradable_products/vix/>
- `cftc` <https://www.cftc.gov/media/5296/InterimStaffReportNYMEX_WTICrudeOil/download>
- `cox` <https://www.nber.org/system/files/working_papers/w27784/w27784.pdf>
- `dol0326` <https://web.archive.org/web/2020/https://www.dol.gov/newsroom/releases/eta/eta20200326>
- `fed0303` <https://www.federalreserve.gov/newsevents/pressreleases/monetary20200303a.htm>
- `fed0315a` <https://www.federalreserve.gov/newsevents/pressreleases/monetary20200315a.htm>
- `fed0317a` <https://www.federalreserve.gov/newsevents/pressreleases/monetary20200317a.htm>
- `fed0317b` <https://www.federalreserve.gov/newsevents/pressreleases/monetary20200317b.htm>
- `fed0318` <https://www.federalreserve.gov/newsevents/pressreleases/monetary20200318a.htm>
- `fed0319` <https://www.federalreserve.gov/newsevents/pressreleases/monetary20200319b.htm>
- `fed0323a` <https://www.federalreserve.gov/newsevents/pressreleases/monetary20200323a.htm>
- `fed0323b` <https://www.federalreserve.gov/newsevents/pressreleases/monetary20200323b.htm>
- `fed0409` <https://www.federalreserve.gov/newsevents/pressreleases/monetary20200409a.htm>
- `fomc2020` <https://www.federalreserve.gov/monetarypolicy/fomchistorical2020.htm>
- `fsb` <https://www.fsb.org/wp-content/uploads/P171120-2.pdf>
- `fsc_ban` <https://www.fsc.go.kr/no010101/74200>
- `fsr05` <https://www.federalreserve.gov/publications/files/financial-stability-report-20200515.pdf>
- `gk` <https://www.nber.org/system/files/working_papers/w27387/w27387.pdf>
- `haddad` <https://www.nber.org/system/files/working_papers/w27168/w27168.pdf>
- `imaeil320` <https://www.imaeil.com/page/view/2020032022025247391>
- `knox` <https://www.federalreserve.gov/econres/feds/files/2022014pap.pdf>
- `landier` <https://www.nber.org/system/files/working_papers/w27160/w27160.pdf>
- `mt319` <https://www.mt.co.kr/economy/2020/03/19/2020031922462010005>
- `mwcb` <https://www.nyse.com/publicdocs/nyse/markets/nyse/Report_of_the_Market-Wide_Circuit_Breaker_Working_Group.pdf>
- `nber21` <https://www.nber.org/news/business-cycle-dating-committee-announcement-july-19-2021>
- `newsis313` <https://www.newsis.com/view/NISX20200313_0000955099>
- `newsis319` <https://mobile.newsis.com/view/NISX20200319_0000962201>
- `newsis323` <https://www.newsis.com/view/NISX20200323_0000965871>
- `newsis_bok` <https://www.newsis.com/view/NISX20200316_0000957725>
- `phe` <https://www.who.int/news/item/30-01-2020-statement-on-the-second-meeting-of-the-international-health-regulations-(2005)-emergency-committee-regarding-the-outbreak-of-novel-coronavirus-(2019-ncov)>
- `swapdef` <https://www.federalreserve.gov/monetarypolicy/bst_liquidityswaps.htm>
- `v_cares4` <https://legistorm.com/reports/view/cbo/19187/CARES_Act_Public_Law_116_136.html>
- `v_dol_oui` <https://oui.doleta.gov/press/2020/032620.pdf>
- `v_ecos` <https://ecos.bok.or.kr/api/StatisticSearch/sample/json/kr/1/10/731Y003/D/{기간}/0000003>
- `v_eo` <https://www.federalregister.gov/documents/2020/03/16/2020-05578/suspension-of-entry-as-immigrants-and-nonimmigrants-of-certain-additional-persons-who-pose-a-risk-of>
- `v_who11b` <https://www.who.int/news-room/speeches/item/who-director-general-s-opening-remarks-at-the-media-briefing-on-covid-19---11-march-2020>
- `v_yardeni` <https://archive.yardeni.com/pub/sp500corrbeartables.pdf>
- `vj` <https://www.nber.org/system/files/working_papers/w29128/w29128.pdf>
- `who1` <https://www.who.int/news/item/29-06-2020-covidtimeline>
- `who2` <https://web.archive.org/web/2020/https://www.who.int/dg/speeches/detail/who-director-general-s-opening-remarks-at-the-media-briefing-on-covid-19---11-march-2020>
- `ytn323` <https://www.ytn.co.kr/_ln/0102_202003232155210131>
