# 유럽 재정위기 - 나라마다 갈라진 국채 금리와 미국 신용등급 강등

글은 `contents/history/2011-european-debt-crisis/` 에 있다. 적는 법과 이름의 뜻은 [README](README.md)에 있다.

## 문장마다의 근거

### 첫 그림·용어
- 이탈리아 2011년 빚 119.3%, 평균 금리 4.0%, 성장률 2.5%, 기초재정수지 +1.1% | data '이탈리아 2011'. 평균 금리 = 이자(D41PAY) ÷ 지난해 말 빚. 성장률은 명목 국내총생산(물가 포함). src/es_debt, es_debt_eur, es_int, es_gdp
- 이탈리아 2012년 4.2 / −1.5 / +2.1 | data '이탈리아 2012'
- 단추의 10년물 7.1%(이탈리아), 1.9%(독일)는 2011년 11월 월평균 | data IRLTLT01ITM156N 7.05709, IRLTLT01DEM156N 1.87409. 모든 빚에 이 금리를 문다고 놓은 가정이라고 단추 글자에 적음
- 식과 결과(126.2, 182.0, 171.5, 101.8), 비율을 그대로 두는 흑자 (r−g)/(1+g)×빚 | data '첫 그림'. 드 그라우웨의 S ≥ (r−g)D 와 같은 뜻 | degrauwe "Primary surplus needed to stabilize debt"
- 국채 금리가 뛰어도 이자는 천천히 오른다 | bis1112f "it would take a long time for elevated yields to translate into significant additional debt service costs"
- S&P 의 가장 높은 등급 AAA, 그다음 AA+ | sp_text2 "to ‘AA+’ from ‘AAA’", crs_sp "extremely strong capacity"
### 숫자로 요약
- −19.4% 1363.61 → 1099.23 | data 'S&P' −19.39. 2009-03-09~2011-10-03 최고와 2011-04-29~2012-12-31 최저로 셈
- 8월 8일 −6.7%(−6.66) | data '8/8'
- 그리스 2012-02 29.24%, 2009-10 4.57% | data 'GR'
- −53.5% | autopsy2 "amounting to 15 per cent of the old debt’s face value", "31.5 per cent of the old debt’s face value" → 100 − 46.5. 표에도 "46.5"
- 2011년 수익률 16.0 / 12.3 / 2.1 / 0.1 / −3.9 | data '다모다란 2011' 16.04, 12.26, 2.10, 0.05, −3.89
- 금 +8.9%(1405.5 → 1531), 물가 +3.0%(2.96), 코스피 −11.0, 유로스톡스 50 −17.5, 아테네 −51.9 | data
### 그리스
- 새 정부, 3.7 → 12.5, 한도 3% | esm_gr "projected to be around 12.5% of gross domestic product", "four times the maximum threshold of 3%"
- 10월 21일 통보, 2008년 5.0 → 7.7 | com2010 "for 2008 was revised from 5.0% of GDP", "planned deficit ratio for 2009 from 3.7% of GDP (the figure reported in spring) to 12.5% of GDP"
- 2010-04-22 13.6%, 2010-11 15.4% | esm_gr "Eurostat reported a Greek 2009 deficit of 13.6%", "Eurostat in November 2010 putting it at 15.4% of GDP"
- 지금 통계도 15.4 | data EL 수지 2009 −15.4
- 잘못된 자료, 회계 규칙을 지키지 않음 | com2010 "incorrect data, and non-respect of accounting rules"
- 정치적 압력과 선거 주기 | com2010 "subject to political pressures and electoral cycles"
- 2010년 4월 7.8% | data GR 2010-04 7.83; esm_gr "average 7.8% in April". 4월 23일 요청 | esm_gr "A day later, the Greek government finally applied for help"
- 5월 2일 800억 + IMF 300억 | esm_gr "up to a total amount of €80 billion", "the IMF put up an additional €30 billion"
- 7,500억 유로, IMF 2,500억 | esm_750 "the IMF would kick in another €250 billion", "the €750 billion first bulwark came into existence"
- ECB 국채 매입 시작 | ecb_smp "To conduct interventions in the euro area public and private debt securities markets"
### 갈라진 금리
- 2005년 차이 그리스 0.23, 스페인 0.03 / 2012-02 27.4 | data '독일과의 차이'
- 그래프의 29.2, 13.9(2012-01), 7.1(2011-11), 6.8(2012-07) | data
- 아일랜드 2007 흑자 0.3, 빚 24.0, 2010 적자 32.2 | data IE
- 은행 빚 보증 4,400억 | esm_ire "covering up to €440 billion of customer deposits". 은행 지원이 적자를 키움 | esm_ire "‘very substantial spike’ in the fiscal deficit"
- 2010-10-18 도빌 합의 | esm_ire "private investors shouldn’t be immune from losses in future sovereign debt crises". 금리 치솟음 | esm_ire "Government borrowing rates skyrocketed in Ireland"
- 11월 21일 요청 | esm_ire "wrote to Trichet on 21 November". 850억, 175억 | esm_ire "The package envisaged €85 billion in assistance, of which Ireland itself provided €17.5 billion"
- 포르투갈 11.2%, 9%, 4월 7일, 5월 16일, 780억 | esm_por "after multiple revisions, reach a record 11.2% of GDP in 2010", "with yields on the benchmark 10-year bond at 9%", "On 7 April, the caretaker government asked for assistance", "until 16 May – to formally approve", "covered up to €78 billion in financing"
- 2012-01 13.9% | data PT 최고 13.85; esm_por "would average 13.9% in January 2012"
### 원인
- 2007년 표 | data 나라별 '빚' '수지' '경상수지'(es_ca). 지원을 받은 다섯 나라 | esm_symbol "rescue funding to five of the euro area’s 19 member states". 스페인은 은행 몫 | esm_spain "Spain requested a programme for its banks"
- 쇼이블레 | schauble "it is an undisputable fact that excessive state spending has led to unsustainable levels of debt and deficits", "fiscal consolidation and improved competitiveness"
- 볼드윈 등 16명(이름을 세었다) | voxeu "should not be thought of as a government debt crisis in its origin", "big capital flows from EZ core nations like Germany, France, and the Netherland to EZ periphery nations like Ireland, Portugal, Spain and Greece", "‘sudden stop’ in cross-border lending", "Belgium and Italy sailed into the Crisis with public debts of about 100% of GDP and yet did not end up with Troika programmes"
- 드 그라우웨 89 대 72, 2%p | degrauwe "(89% versus 72%)", "this difference amounted to 200 basis points"
- 스스로 다스리지 못하는 돈, 자기실현 | degrauwe "issue debt in a currency over which they have no control", "the country has become insolvent because investors fear insolvency"
- 그리스는 이미 갚을 수 없는 상태였다고 볼 수 있다 | degrauwe "one can argue that the Greek government was insolvent"
### 2011년 여름
- 두 나라의 빚이 훨씬 크다 | bis_ar12 "two much larger debtors"
- 심해진 까닭 셋 | bis_ar12 "demanded private sector involvement in reducing Greece’s debt burden", "growth was beginning to falter", "heightened investors’ focus on fiscal sustainability"
- ECB 1.00 → 1.50, 물가의 위쪽 위험 | ecb_rates; ecb_pc0407 "upside risks to price stability", ecb_pc0707 "upside risks to price stability"
- 7월 21일 1,090억, 370억, 예외적 해법 | eu0721en "an estimated 109 billion euro", "the private sector is estimated at 37 billion euro", "requires an exceptional and unique solution"
- 8월 4일 6.2%, 까닭, 되풀이된 매도 | bis1109f "4 August, yields on Italian and Spanish government bonds spiked to 6.2%", "on concerns over growth and the limited size of the EFSF", "bondholders selling in anticipation of future losses in their portfolios"
- 8월 7일 발표 | ecb_110807 "the ECB will actively implement its Securities Markets Programme". 2011-08-07 은 일요일(달력)
- 8월 8일 첫 매입, 220억, 1%p 넘게 내려 5% 밑 | bis1109f "purchases of Italian and Spanish government bonds for the first time", "at €22 billion in the week ending 12 August, represented the largest intervention to date", "declined by over 100 basis points to settle below 5%"
- 8월 12일 공매도 | bis1109f "Selective bans on short selling are introduced in four euro area countries"
- 몇 주 만에 다시 올랐다 | bis_ar12 "but resumed their climb after just a few weeks". 이탈리아 11월 7.06 최고 | data IT(2001~2014 최고)
- 머니마켓펀드 20% | bis1109f "the 10 largest prime MMMFs cut back their European bank holdings by 20%"
### 미국
- 예산통제법 8월 2일, 그날까지 | bca; bis1109f "the day that the US Treasury had estimated its ability to borrow would otherwise have been exhausted"
- GAO 13억 달러 | gao "about $1.3 billion in fiscal year 2011"
- 8월 5일 AAA → AA+ | sp_text2 "On Aug. 5, 2011, Standard & Poor’s Ratings Services lowered its long-term sovereign credit rating". 금요일(달력). 처음 | crs_sp "the historically unprecedented downgrade"
- 까닭 둘 | sp_text2 "our view on the rising public debt burden and our perception of greater policymaking uncertainty"
- 2조 달러 착오, 인정하고 바꾸지 않음 | treas_archive "based on a $2 trillion mistake"; crs_sp "but declined to reconsider the rating change"
- S&P 1119.46, 2008-12-01 뒤 최대 | data '8/8 이보다 큰 하락'. 10년물 2.58 → 2.40 | data
- 7월 말~8월 초 하락의 까닭, 강등 뒤 더 내림 | min0809 "reportedly reflecting recent weaker-than-expected economic data releases, and they declined further after the August 5 announcement"
- 강등을 재정 긴축으로 읽음 | bis1109f "as increasing the urgency of fiscal consolidation, which would weigh on medium-term growth", "contributed to a fall of over 6% in the S&P 500 Index on the next business day"
- 안전하다고 여겨지는 자산 수요 | bis1109f "Fears of recession in some mature economies and serious strains in the euro area sovereign bond markets increased the demand for traditional safe haven assets", "Ten-year yields on US, German and Swiss government debt fell below 2%"
- 강제 매도 적음 | bis1109f "as mandates to hold only AAA-rated securities are very rare", "federal regulators held constant the risk weight"
- 무디스 8월 2일 | crs_sp "confirmed the AAA rating for Treasury securities but assigned a". 피치 8월 16일(화요일) | fitch "Fitch affirmed on Tuesday the United States's AAA rating"
- 8월 9일 | fomc0809 "exceptionally low levels for the federal funds rate at least through mid-2013"
- 9월 21일 | fomc0921 "$400 billion of Treasury securities with remaining maturities of 6 years to 30 years". 9월 22일 1.72, 1962년 뒤 최저 | data '10년물 2011-09-22 까지 최저'
### 장면 (주가, 10년물, 원/달러, VIX 는 모두 data)
- 전체: 7월 22일 −1.4%, 8월 8일까지 −16.8%(거래일 11) | kit/lib 로 셈(chg 2011-07-22 → 2011-08-08)
- 1 2009-03 저점 뒤 최고 | data. 포르투갈 4월 요청 | esm_por
- 2 2분기 성장률이 예상보다 약함, 7월 29일 | bis1109f "growth in the second quarter was weaker than expected". 불안이 풀림 | bis1109f "Once the debt ceiling was raised, these effects quickly dissipated"
- 3 VIX 32.00 → 48.00, 2011년 최고 | data
- 4 BIS 가 주가를 올렸다고 적음 | bis1109f "longer-term interest rates and boosted US and international equity prices". 10일 −4.42, 11일 +4.63 | data
- 5 금리 차이 0.10%p | bis1112f "Treasury yields fell by 10 basis points on the day of the announcement". 이틀 −6.0 | 9월 20일 → 22일
- 6 장중 1074.77, 원/달러 1,197.50 최고 | data
- 7 정상회의 세 가지, 세계 시장 상승 | bis1112f "pronged approach combining debt relief for Greece, leveraging of the", "triggered a sizeable rally in global financial markets"
- 8 청산소, 5%, 576bp | bis1112f "UK-based clearing house to raise margin requirements, Italian 10-year bonds lost 5% in value as yields soared to 576 basis points above the German bund"
- 9 여섯 중앙은행, 0.5%p | fedswap, ecb_swap "50 basis points"; bis1112f "triggered a market rally on 30 November"
- 10 301일, 저점에서 24.2% | data. 아홉 나라 | esm_symbol "downgrading nine euro area countries"
### 그리스 국채 교환
- 50%, 120% | eu1026 "a voluntary bond exchange with a nominal discount of 50%", "an objective of reaching 120% by 2020"
- 국민투표 10월 31일, 11월 3일, 10일 | esm1 "surprised everyone on 31 October 2011 by calling for a referendum", "Papandreou called off the referendum on 3 November", "On 10 November, Papandreou formally resigned"
- 2월 21일, 새 국채 2023~2042, 이자 2~4.3% | autopsy2 "On February 21, 2012, Greece and the steering committee announced", "maturing between 2023 and 2042", "with annual coupons between 2 and 4.3 per cent"
- 밀린 이자와 GDP 증권 | autopsy2 "A GDP-linked security", "Compensation for any accrued interest"
- 59~65% | autopsy2 "the present value haircut was in the range of 59 – 65 per cent"
- 2월 23일 법, 3분의 2, 전체를 묶음 | autopsy2 "a consent threshold of two-thirds of the face-value taking part in the vote", "rather than bond-by-bond"
- 82.5%, 1,992억, 96.9%, 64억, 전액 상환 | autopsy2 "82.5 per cent of the €177.3 billion", "total participation of €199.2 billion, or 96.9 per cent", "Holders of €6.4 billion in face value held out", "repaid the holdouts in full (as of this writing in March 2013"
- ECB·중앙은행 제외 | autopsy2 "excluded the bond holdings of the ECB"
- 빚 3,562억 → 3,051억, 175.1 → 164.1 | data '그리스 빚', EL. 실질 GDP −27.0(es_real), 실업률 9.8 → 27.8(es_une) | data
### ECB
- 금리 1.50 → 1.25 → 1.00 | ecb_rates
- 3년 대출, 전액 배정, 담보 | ecb_ltro "with a maturity of 36 months", "fixed rate tender procedures with full allotment", "collateral availability". 523곳 4,892억 | ecb_ar2011 "523 counterparties participated for a total amount of €489.2 billion". 5,295억 | ecb_ar2011 "29 February 2012, provided €529.5 billion". 800곳 | ltro2 "the second LTRO had 800 banks"
- 스페인 6월 25일, 1,000억, 410억 | esm_spain "On 25 June, Spain requested a programme for its banks", "a financing envelope of up to €100 billion", "used only around €41 billion"
- 드라기 | ecb_draghi "Within our mandate, the ECB is ready to do whatever it takes to preserve the euro. And believe me, it will be enough."
- 9월 6일 | ecb_omt "strict and effective conditionality", "with a maturity of between one and three years", "No ex ante quantitative limits are set"
- 스페인 6.80 → 5.92 → 4.14 | data ES
- ECB 의 평가, 아직 안 씀 | ecb_ar2012 "OMTs have not yet been activated", "helped to alleviate tensions in financial markets"
- 볼드윈 등의 고비 | voxeu "The corner was only turned in the summer of 2012 with the decision to set up a banking union and the"
### 되찾기·한국·금
- 지수 표 | data '2011년 …', '되찾기'. 코스피 8월 1일 → 9일 −17.1%, 거래일 6 | data
- 신흥국 매도 | bis_ar12 "international investors started selling emerging market bonds and equities"
- 외국인 순매도 | kr_sep "1조8천662억원", "5조9천245억원", 9월 22일까지 "이달 들어 22일까지", "금융감독원과 한국거래소에 따르면"
- 원/달러 1,049.20 → 1,197.50, 14.1% | data
- 한일 130억 → 700억 | seoul "한·일 통화스와프 규모 130억 달러", "한·일 통화스와프 700억 달러"; boj1019 "from three billion US dollars equivalent to thirty billion US dollars equivalent". 한중 | newstomato "기존 1800억위안에서 3600억위안"
- 금 1,535.5 → 1,813.5(+18.1) → 1,620(−10.7), 다시 넘은 달 2020-07 1,964.9 | data, data/series.json
- 금 기록과 안전자산 수요 | bis1109f "the price of gold set new historic records"
### 투자자·헷갈림·떠올려 보기
- S&P 500 2010년 말 1257.64, 2011년 말 1257.60 | data
- 장중 1370.58 → 1074.77 = −21.58 | data '장중'(src/gspc_ohlc.json). 월평균 −12.29 | data '월평균'
- 그리스 졸업 2018년 8월 | esm_symbol "in August 2018, Greece exited its ESM programme"
- 2012년 말 2,180억, 이탈리아 1,028억(액면) | ecb_smpend "218.0", "102.8"
- NBER 2009-06 ~ 2020-02 | nber
### 자료마다 다른 것
- 스페인 2011년 69.5, 이탈리아 2012년 식 124.1 대 실제 126.1, 8월 평균 5.27·5.25 | data
- 초록 58~65 | autopsy2 "exchange was 58-65 per cent"
- 금 12.0%(다모다란 12.02) 대 8.9% | data

## 글을 쓰지 않은 쪽이 다시 맞춘 기록

숫자는 `src/v_calc.py`(시세·금리·환율·금), `src/v_es.py`(유로스타트)로 따로 다시 계산했다. 고치기 전 파일은 `src/v_before/`. 새로 받은 원문은 `src/v_*.txt`.

### 고친 것 (전 → 후 | 근거)
#### 틀렸거나 자료와 어긋난 것
- 막대 유로스톡스 50 −17.5% → −17.1% | 야후 자료에 2010-12-31 값이 없어 12-30(2807.04)에서 쟀던 것. STOXX 발표 "EURO STOXX 50 Index 2316.55 … -17.05%" (v_stoxx). 표 아래 설명, `#differ`, 참고 자료에도 적음
- 스페인 2012년 7월 6.80% → 6.79%(본문, 그래프 이름표) | 그래프를 짚으면 6.79%로 나와 서로 달랐다. ECB 원자료 6.794 (v_ecb_irs_ES.csv), FRED 6.795
- 장면 첫 화면 "7월 22일까지는 고점보다 1.4% 낮은 자리였다" → "7월 22일에는 …" | 6월 15일 1265.42로 고점보다 7.2% 낮았다 (sp500_daily)
- 외국인 "9월에도 22일까지 1조 8,662억 원어치를 더 팔았다" → "9월에는 그 액수가 1조 3,140억 원" | 9월 한 달 전체 집계가 더 적다. v_nt1004 "1조3140억원을 순매도", v_nd1030 "9월(1조3천165억원)"(채권 포함)
- BIS 설명 "팔자 값이 내려 또 팔게 되는 일" → "팔자 값이 더 출렁이고 위험이 커 보여 또 팔게 되는 일" | bis1109f "thereby raising volatility and perceived risk, which led to further selling"
- 국채 금리가 내린 까닭: 하루(8월 8일)의 설명처럼 읽혔다 → "5월 말부터 9월 초까지를 돌아보면서", "이 기간에 … 10년물 금리가 모두 2% 밑으로" | bis1109f "covers the period to 8 September 2011", "Ten-year yields on US, German and Swiss government debt fell below 2%", 그래프의 견준 날 25 May 2011. 떠올려 보기 답도 같이
- 포르투갈 적자 11.2% → "ESM의 기록으로 … 11.2%(2026년 10월 통계로는 11.4%)" | esm_por, es_debt PT 2010 −11.4

#### 자료보다 세게 말한 것
- "미국의 등급을 내린 것은 처음이었다" → "S&P가 미국에 매긴 장기 등급을 내린 것은 이때가 처음이다" | sp_text2, crs_sp "historically unprecedented downgrade"
- h3 "은행의 빚을 떠안았다" → "은행에 들어간 돈으로 적자가 불어났다" | esm_ire 는 보증과 적자를 말한다
- h3 "시장에서 9%를 물게 됐다" → "10년물 금리가 9%까지 올랐다" | esm_por "yields on the benchmark 10-year bond at 9%" (시장 금리이지 나라가 낸 이자가 아니다)
- h2 "ECB가 국채를 사겠다고 하기까지" → "새 국채 매입 계획을 내놓기까지" | 2010년 5월부터 이미 사고 있었다. index.md 머리말도 같이
- index.md "등급을 내리자 … 함께 내렸다" → "내렸고, …" | 금리가 내린 것을 강등의 결과처럼 이었다
- 장면 2 "빚을 갚지 못할 수 있다는 걱정은 풀렸다. 그러나" → 단기 금융시장의 긴장이 곧 풀렸다 | bis1109f 는 money market 의 긴장을 두고 "these effects quickly dissipated"
- 장면 4 제목 "두겠다고 했다" → "적어도 … 둘 것으로 본다고 했다" | fomc0809 "at least through mid-2013"
- 첫 그림 "119.3%가 10년 뒤 126.2%가 된다" → "세 값이 그대로면 …", 설명에 "실제로 일어난 일과는 다르다" | 계산을 이탈리아의 앞날처럼 읽을 수 있었다
- 쇼이블레: "시장이 어떤 몫을 했든"을 넣음 | schauble "Whatever role the markets may have played …"
- "진원지가 아닌 한국" → "유로존 밖의 한국"
- 빚의 비율이 낮던 나라: "이 셋 가운데"를 넣고 비율이 높던 그리스도 받았다고 적음 | 표의 104.6%

#### 읽기 쉽게, 뜻이 뚜렷하게
- 50·53.5·59~65%가 재는 것이 다르다고 먼저 적고 목표·실제 액면·그때의 가치로 나눔 | eu1026, autopsy2
- 첫 문단에 기초재정수지, 요약에 액면의 뜻, 그리스 "실질" → "물가를 뺀"
- 단추의 7.1%·1.9%가 2011년 11월 평균이라고 밝힘. 빚에 무는 금리를 어떻게 셈했는지 `#differ` 에 적음
- 드 그라우웨의 89% 대 72%는 2011년 값이라 "그해의"를 넣음 | degrauwe "in 2011 as a percent of GDP"
- 머니마켓펀드: 피치의 집계, 은행 등에 빌려주는(prime) 펀드라고 밝힘 | bis1109f "Fitch Ratings reports that the 10 largest prime MMMFs"
- VIX "종가로는", 장면 6 "그날" → "10월 4일", 장면 7 "민간이 가진"
- 원/달러는 뉴욕 정오의 값이라고 `#differ` 에 적음

### 덜 확실하다고 한 것의 결과
- 쇼이블레: 서로 다른 블로그 두 곳(schauble, schauble2)이 같은 글을 싣고 모두 파이낸셜타임스라고 적음. 날짜는 2011-09-05. 본문에 옮긴 말이 모두 있다. FT 원문은 열지 못함
- 한일 700억 달러: 일본은행 2012-10 발표(v_boj1210)에 30억→300억(원·엔), 기존 100억(CMI), 새 300억이 모두 있다. 합치면 130억→700억. v_joongang 도 같음
- 한중: v_adb(아시아개발은행) "KRW38 trillion–CNY180 billion to KRW64 trillion–CNY360 billion", v_cb2, v_kjd2(한국은행 발표를 옮김)도 같음. 두 중앙은행의 원문은 찾지 못함
- 강등의 시각: 본문, 장면, 그래프 이름표, index.md 어디에도 시각이나 "장 마감 뒤"를 말하거나 비추는 곳이 없다
- 아테네 지수: "2020년 말까지 못 되찾음"과 `#differ` 뿐이고 지금을 말하는 곳이 없다

### 확인했지만 덜 확실한 것
- 외국인 8월 순매도 5조 9,245억 원은 기사 한 곳(kr_sep)뿐이다. 코스피 시장만 센 4조 8,938억(v_mt), 주식과 채권을 합한 5조 7,905억(v_nd1030)과 크기는 맞는다. `#differ` 에 적음
- 처음으로 이탈리아·스페인 국채를 산 날: BIS 분기보고서 8월 8일, 2012년 연차보고서의 그래프 설명은 8월 5일. 8월 8일로 두고 `#differ` 에 적음
- 2011년 유로스톡스 50의 −17.05%는 STOXX 보고서를 옮겨 실은 곳에서 읽음

### 다른 글과
- 대공황 −86.2, 금융위기 −56.8, 볼커 −27.1 을 말하는 문장이 이 글에 없다. 2009년 3월 저점, 2008년 12월 1일 하락은 sp500_daily 로 다시 셈. 어긋난 곳 없음

### 점검
- build 와 check pc ph dk: `결과: 통과`. 링크는 모두 열림(GAO 보관본은 한꺼번에 부르면 429 가 나올 때가 있다)

## 예전 글에서 고친 것

- 미국이 강등된 것은 "그 협상 과정 자체를 문제 삼았다" → S&P 는 늘어나는 빚의 부담과 정책 결정의 불확실성, 두 가지를 들었다 → src/sp_text2
- 예산통제법이 "세수를 늘리는 합의"라는 뜻으로 읽힘 → 법에는 세금을 올리는 조항이 없다 → sp_text2 "The act contains no measures to raise taxes"
- 8월 2일이 강등 "나흘 전" → 사흘 전이다(8월 2일 화요일, 5일 금요일)
- "강등당한 자산으로 오히려 돈이 몰렸다", "시장이 산 건 등급이 아니라 그 순간 가장 확실한 유동성" → 근거 없는 해석. BIS 와 연준 회의록이 말한 까닭만 적음 → bis1109f, min0809
- 재무부가 밝힌 2조 달러 착오, 무디스·피치가 등급을 내리지 않은 것이 빠져 있었다 → treas_archive, crs_sp, fitch
- "한국을 미국보다 더 빠졌다고 할지는 잣대 차이" → 같은 일별 종가로 재면 코스피 −25.9%, S&P 500 −19.4% 로 한국이 더 깊다. 월평균 한국과 일별 미국을 견준 것이 잘못이다 → kospi_daily
- "회복은 고점에서 9개월" → 일별 종가로 2012년 2월 24일, 301일(거의 열 달). 9개월은 월평균이다. 코스피는 2017년 5월 4일까지 6년 걸렸다
- "정작 가장 크게 흔들린 자산은 강등당한 미국 국채" → 2011년에 가장 크게 움직인 것이 아니다. 아테네 지수 −51.9%, 유로스톡스 50 −17.5%, 미국 10년물 +16.0%
- "10월 26일 민간 채권단이 원금의 약 50%를 손실로 떠안는" 합의로 끝남 → 50% 는 추진하기로 한 몫이고, 실제 교환은 2012년 3월에 액면 53.5%, 현재가치로 59~65% → eu1026, autopsy2
- 2차 구제금융의 틀을 10월 26일에 정한 것처럼 적음 → 7월 21일에 먼저 1,090억 유로로 정했고 10월에 다시 고쳤다 → eu0721en, eu1026
- ECB 의 3년 대출이 "사실상 무제한" → 담보를 내야 하고, 그 안에서 신청한 만큼 배정했다 → ecb_ltro
- ECB 가 2011년 4월과 7월에 금리를 올렸다가 11월과 12월에 내린 것, 8월의 국채 매입이 빠져 있었다 → ecb_rates, ecb_110807
- 금이 "8월 1,813.5달러까지 올라 고점 대비 18%를 웃돌았다" → 고점이 아니라 5월 말(1,536.5달러)보다 18.0% 높다
- 9월에 금이 내린 까닭을 "유동성이 급해지면 금도 팔린다"로 적음 → 확인한 근거가 없어 까닭을 적지 않음
- 대공황 낙폭 −84.8% → 지금 대공황 글은 일별 종가 −86.2%. 볼커 쇼크 −19.4% 는 월평균이고 일별로는 −27.1%
- "대응의 속도와 성격이 회복 기간을 갈랐다", "위기가 국경을 넘으면 어디로 튈지는 매번 다르다" → 근거 없는 맺음말이라 뺌

## 원문 이름과 주소

- `autopsy2` <https://www.economic-policy.org/wp-content/uploads/2013/04/zettelmeyer.pdf>
- `bca` <https://www.congress.gov/112/plaws/publ25/PLAW-112publ25.pdf>
- `bis1109f` <https://web.archive.org/web/2013id_/http://www.bis.org/publ/qtrpdf/r_qt1109a.pdf>
- `bis1112f` <https://web.archive.org/web/2012id_/http://www.bis.org/publ/qtrpdf/r_qt1112a.pdf>
- `bis_ar12` <https://www.bis.org/publ/arpdf/ar2012e2.pdf>
- `boj1019` <https://www.boj.or.jp/en/intl_finance/cooperate/rel111019a.htm>
- `com2010` <https://ec.europa.eu/eurostat/documents/4187653/6404656/COM_2010_report_greek/c8523cfa-d3c1-4954-8ea1-64bb11e59b3a>
- `crs_sp` <https://www.everycrsreport.com/reports/R41955.html>
- `degrauwe` <https://cdn.ceps.eu/wp-content/uploads/2011/05/WD%20346%20De%20Grauwe%20on%20Eurozone%20Governance.pdf>
- `ecb_110807` <https://www.ecb.europa.eu/press/pr/date/2011/html/pr110807.en.html>
- `ecb_ar2011` <https://www.ecb.europa.eu/pub/pdf/annrep/ar2011en.pdf>
- `ecb_ar2012` <https://www.ecb.europa.eu/pub/pdf/annrep/ar2012en.pdf>
- `ecb_draghi` <https://www.ecb.europa.eu/press/key/date/2012/html/sp120726.en.html>
- `ecb_ltro` <https://www.ecb.europa.eu/press/pr/date/2011/html/pr111208_1.en.html>
- `ecb_omt` <https://www.ecb.europa.eu/press/pr/date/2012/html/pr120906_1.en.html>
- `ecb_pc0407` <https://www.ecb.europa.eu/press/pressconf/2011/html/is110407.en.html>
- `ecb_pc0707` <https://www.ecb.europa.eu/press/pressconf/2011/html/is110707.en.html>
- `ecb_rates` <https://www.ecb.europa.eu/stats/policy_and_exchange_rates/key_ecb_interest_rates/html/index.en.html>
- `ecb_smp` <https://www.ecb.europa.eu/press/pr/date/2010/html/pr100510.en.html>
- `ecb_smpend` <https://www.ecb.europa.eu/press/pr/date/2013/html/pr130221_1.en.html>
- `ecb_swap` <https://www.ecb.europa.eu/press/pr/date/2011/html/pr111130.en.html>
- `es_ca` 유로스타트 <https://ec.europa.eu/eurostat/databrowser/view/bop_gdp6_q/default/table?lang=en>
- `es_debt, es_debt_eur` 유로스타트 <https://ec.europa.eu/eurostat/databrowser/view/gov_10dd_edpt1/default/table?lang=en>
- `es_gdp, es_real` 유로스타트 <https://ec.europa.eu/eurostat/databrowser/view/nama_10_gdp/default/table?lang=en>
- `es_int` 유로스타트 <https://ec.europa.eu/eurostat/databrowser/view/gov_10a_main/default/table?lang=en>
- `es_une` 유로스타트 <https://ec.europa.eu/eurostat/databrowser/view/une_rt_a/default/table?lang=en>
- `esm1` <https://www.esm.europa.eu/publications/safeguarding-euro/bailout-bail-towards-new-programme-greece>
- `esm_750` <https://www.esm.europa.eu/publications/safeguarding-euro/%E2%82%AC750-billion-weekend-efsf-born>
- `esm_gr` <https://www.esm.europa.eu/publications/safeguarding-euro/runaway-train-greece-sounds-alarm>
- `esm_ire` <https://www.esm.europa.eu/publications/safeguarding-euro/testing-efsf-case-ireland>
- `esm_por` <https://www.esm.europa.eu/publications/safeguarding-euro/crisis-spreads-portugal-second-call-aid>
- `esm_spain` <https://www.esm.europa.eu/publications/safeguarding-euro/spain-banks-esm-first-programme>
- `esm_symbol` <https://www.esm.europa.eu/publications/safeguarding-euro/defending-symbol-euro-here-stay>
- `eu0721en` <https://web.archive.org/web/2012id_/http://www.consilium.europa.eu/uedocs/cms_data/docs/pressdata/en/ec/123978.pdf>
- `eu1026` <https://web.archive.org/web/2012id_/http://www.consilium.europa.eu/uedocs/cms_data/docs/pressdata/en/ec/125644.pdf>
- `fedswap` <https://www.federalreserve.gov/newsevents/pressreleases/monetary20111130a.htm>
- `fitch` <https://www.govexec.com/federal-news/2011/08/fitch-affirms-us-aaa-credit-rating/34672>
- `fomc0809` <https://www.federalreserve.gov/newsevents/pressreleases/monetary20110809a.htm>
- `fomc0921` <https://www.federalreserve.gov/newsevents/pressreleases/monetary20110921a.htm>
- `gao` <https://web.archive.org/web/2012id_/http://www.gao.gov/assets/600/592832.pdf>
- `gspc_ohlc` S&P 500 의 하루 고가와 저가. Yahoo Finance
- `kr_sep` <https://biz.newdaily.co.kr/site/data/html/2011/09/23/2011092310002.amp.html>
- `ltro2` <https://www.ecb.europa.eu/press/pressconf/2012/html/is120308.en.html>
- `min0809` <https://www.federalreserve.gov/monetarypolicy/fomcminutes20110809.htm>
- `nber` <https://www.nber.org/research/data/us-business-cycle-expansions-and-contractions>
- `newstomato` <https://newstomato.com/ReadNews.aspx?no=195540>
- `schauble` <https://thegreekcrisis.blogspot.com/2011/09/why-austerity-is-only-cure-for-eurozone.html>
- `schauble2` <https://www.goodreads.com/author_blog_posts/1523806-why-austerity-is-only-cure-for-the-eurozone?tab=author>
- `seoul` <https://www.seoul.co.kr/news/politics/2011/10/20/20111020006018>
- `sp_text2` <https://www.housingwire.com/articles/full-text-sp-downgrades-us-debt-rating/>
- `sudden` <https://www.bruegel.org/sites/default/files/wp_attachments/pc_2012_06_Eurozone_mergler_JPF_cover_logo_update2.pdf>
- `treas_archive` <https://web.archive.org/web/20110808id_/http://www.treasury.gov/connect/blog/Pages/Just-the-Facts-SPs-2-Trillion-Mistake.aspx>
- `v_adb` <https://asianbondsonline.adb.org/documents/abm/abm_nov_2011_policy_regulatory_developments.pdf>
- `v_boj1210` <https://www.boj.or.jp/en/intl_finance/cooperate/rel121009f.htm>
- `v_cb2` <https://www.centralbanking.com/central-banking/news/2120263/korea-china-renew-currency-swap-deal>
- `v_joongang` <https://www.koreajoongangdaily.com/business/korea-and-japan-vastly-expand-currency-swaps/10047140>
- `v_kjd2` <https://www.koreajoongangdaily.com/business/koreachina-currency-swaps-raised/11209813>
- `v_mt` <https://www.mt.co.kr/hotissue/3059>
- `v_nd1030` <https://biz.newdaily.co.kr/site/data/html/2011/10/30/2011103010006.amp.html>
- `v_nt1004` <https://newstomato.com/ReadNews.aspx?no=190404>
- `v_stoxx` <https://mondovisione.com/news/stoxx-monthly-index-report-2011-in-review-201212>
- `voxeu` <https://web.archive.org/web/2016id_/http://voxeu.org/article/ez-crisis-consensus-narrative>
