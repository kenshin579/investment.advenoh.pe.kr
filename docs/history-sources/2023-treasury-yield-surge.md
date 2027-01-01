# 2023년 장기금리 상승 - 연준이 멈춘 뒤 4.98%까지 오른 10년물

글은 `contents/history/2023-treasury-yield-surge/` 에 있다. 적는 법과 이름의 뜻은 [README](README.md)에 있다.

## 문장마다의 근거

src/ 안의 파일, data = data.py 계산. 숫자는 모두 이 코드로 셈했다. src/y_*.csv 는 야후 일별 시세로 둘째 칸이 이자·배당까지 넣은 수정 종가, src/ecos.csv 는 한국은행 경제통계시스템, src/acm_daily.csv 는 뉴욕 연은이 내려받게 한 acm.xls 의 일별 값.

### 첫 그림
- 금리 = 예상 정책금리의 평균 + 기간 프리미엄 | logan "A term interest rate can be broadly decomposed into the expected average level of overnight rates plus a term premium", perli 도 같은 설명
- 2022년 3월에 시작, 2023년 7월 26일로 끝 | data DFEDTARU 2022-03-17 0.50, 2023-07-27 5.50, 다음 변화는 2024-09-19 5.00. fomc0726 "raise the target range for the federal funds rate to 5-1/4 to 5-1/2 percent"
- 3.86 → 4.98, S&P −10.3 | data
- 시작 5.375 는 5.25~5.50의 가운데, 2.5 는 sep06 장기 전망 중간값 "Longer run … 2.5" | 2년에 걸쳐 내린다는 것은 단순하게 놓은 가정이라고 그림 옆 글에 밝힘
- 1년 더 두면 0.29%p = (5.375−2.5)/10 | data. 4.4년·0.93 → 4.98, 0.5년·2.05 → 4.98, 2.05/0.93 = 2.2배
- 참고: 로건이 전한 7월 설문의 10년 평균은 "just under 3 percent", 기간 프리미엄 80bp. 첫 그림의 평균 2.93 과 가깝다(본문에는 적지 않음)
- 연준 안팎에서 따져 본 물음 | logan, perli, min11, yellen 모두 이 나눔을 다룸

### 용어
- 기간 프리미엄 | bis2312 "the excess return that investors demand for holding long-term bonds over short-term bonds"; 볼 수 없다 perli "unobservable term premiums"
- 국채의 값과 금리 | 2022년 글(b2022.html)에 설명이 있어 링크
- 분기 차입 계획 | bor07, ref08, ref11
- 양적긴축 | fedbal "Beginning on June 1", "initially be set at $30 billion per month and after three months will increase to $60 billion per month". 주택저당증권도 줄임

### 숫자로 요약
- −10.3%, 88일, 4.98%, 2007-07-19 5.04%, 35일 | data
- 55~99% | data: tantrum 표 2의 기간 프리미엄 ÷ (기간 프리미엄 + 예상). 뉴욕 연은 99, 크리스텐센·루드부시 88, 김·라이트 61, 선형회귀 55, 블루칩 92
- 자산별 막대 세 기간 | data o['as']. 지수는 값만, TLT·IEF·SHY 는 수정 종가, 금은 GC=F, 달러지수는 DX-Y.NYB

### 2년물은 0.32%p, 10년물은 1.12%p
- 첫 인하 2024년 9월 | data DFEDTARU 2024-09-19 5.00
- 만기별 표와 두 구간(7/26~9/20: 2년 0.30, 10년 0.49. 9/20~10/19: 2년 0.02, 10년 0.63) | data (DGS3MO, DGS2, DGS10, DGS30, DFII10)
- 실질 0.99, 기대 물가 2.36→2.49 | data (DFII10, T10YIE). tantrum 표 5 도 오른 것은 대부분 실질
- 1년 물가 6월 3.0, 9월 3.7 | data CPIAUCNS
- "가까운 앞날의 정책금리 예상이 거의 그대로" | 2년물이 0.02%p 오른 것으로 적음. min11 "the market-implied path for the federal funds rate through 2024 declined slightly"

### 다섯 방법 모두
- 다섯 방법과 표 | tantrum 표 2·3 (7/26→10/19, 10/19→연말). 저자 Diercks·Asnani, 2024-09-03
- 앞의 셋은 연준 안에서 나온 연구가 바탕 | tantrum 각주 7 "these are based on work originating from the Federal Reserve System". 선형회귀 "Simple linear regression of Blue Chip surveys onto the level, slope, and curvature of the yield curve"
- 금리만 쓰는 모형은 기간 프리미엄을 크게 | tantrum "Both of the yields-only models appeared to attribute a greater share of the rise in yields to term premiums. In contrast, the survey-based models attributed relatively more to a rise in expectations"; 기울기 계수 1.30, 0.97
- 설문은 부풀려졌을 것, 늦게 올랐다 | tantrum "the Blue Chip survey-based term premium likely overstated the rise in the term premium, as expectations from the survey did not rise until well after yields started coming back down"
- 로건 절반 넘게 | logan "My back-of-the-envelope estimates … more than half of the total increase in long-dated yields since the July FOMC reflects rising term premiums"
- 의사록 직원 분석 대부분 | min11 "the bulk of the increase since July in the 10-year nominal Treasury yield could be attributed to a higher term premium"
- 페를리 | perli "on average, they suggest that term premiums accounted for the bulk of the change … with only a modest fraction attributable to policy expectations"
- 그래프(월말)와 일별 −0.70 → 10/20 0.46, 2015-07-15 뒤 최고, 평균 1.42, 1984-05 월말 5.21, 2020-07 월말 −1.38 | data (acm_daily.csv, 1961-06-14~2026-12-30)
- 금융안정보고서 | fsr10 "increased but remained low relative to its long-run history"
- 10월 19일 높이 0.39, 2.00 | tantrum 표 1

### 까닭은 여럿이고
- 나눠 잰 자료를 찾지 못했다 | 읽은 자료(tantrum, bis2309, bis2312, min09, min11, min12, logan, perli, jefferson, nber35098, hartley, bokfsr, fsr10)에 까닭별 %p 없음. 찾지 못했다고만 적음
- 1조 70억, 2,740억 | bor07 "expects to borrow $1.007 trillion … $274 billion higher than announced in May 2023"
- 1,030억, 960억 | ref08 "offering $103 billion", ref05 "offering $96 billion"(3년 40, 10년 35, 30년 21)
- 차츰 더 늘려야 | ref08 "further gradual increases will likely be necessary in future quarters"
- BIS: 예상 밖, 이때부터 | bis2312 "Estimates of the term premium began rising back in August, when the US Treasury surprised market participants with plans for a large increase in the supply of long-maturity securities"
- 양적긴축·발행·불확실성 | tantrum "fueled by the combination of quantitative tightening, greater Treasury issuance, and heightened uncertainty about the economic outlook"
- 로건: 여러 요인 가운데 하나 | logan "one factor among the many", "reductions in expectations for the Federal Reserve's asset holdings"
- 불확실성 | min11 직원 보고 "stronger-than-expected economic data seemed to increase the uncertainty regarding how long policy rates might need to remain high"
- 주식과 채권 | bis2312 상자글 A "switched sign in mid-2021", "investors will require a higher term premium", "has contributed to the recent increase in bond yields by pushing up the term premium"
- 전망표 4.6 → 5.1 | sep06, sep09 의 2024년 중간값
- 9/20 뒤 빨라짐 | bis2312 "The rise in long-term yields accelerated following the 20 September FOMC meeting, as market participants came to expect that policy rates would stay high for longer"
- 김·라이트 0.44 | tantrum 표 2
- 피치 | pbs(AP) 2023-08-01, "cut one notch to AA+ from AAA", "expected increase in government debt over the next three years", "steady deterioration in standards of governance over the past two decades"
- BIS 9월 | bis2309 "several, almost concurrent announcements fuelled investor unease", "almost concurrent with the downgrade". 몫을 잰 숫자 없음
- 강등이 나오지 않는다 | tantrum, logan, perli, min11 에서 Fitch·downgrade·credit rating 을 찾아 0건
- 일본은행 7/28, 일본 투자기관 | bokfsr 각주 1 "일본은행의 YCC 유연화 조치(7.28일) 등으로 미 국채 최대 투자국인 일본 장기투자기관들의 투자축소 우려가 부각"
- 두 갈래 | tantrum 첫머리 "the rise in yields was primarily driven by an increase in term premiums". min11 "Many participants … driven primarily or substantially by a rise in the term premiums", "Participants generally viewed factors such as a fiscal outlook that suggested greater future supply … and increased uncertainty", "Some participants … expectations for a higher path of the federal funds rate in light of the surprising resilience of the economy or a possible rise in the neutral policy rate"
- 옐런 | yellen "I don't think much of that is connected", "largely a reflection of the resilience people are seeing in the economy"; 기사 "Many bond market participants have pointed to the sharp increase in the federal deficit as being a key factor"
- 제퍼슨 | jefferson "In part, the upward movement in real yields may reflect … the underlying momentum of the economy is stronger than previously recognized", "can arise from changes in investor's attitudes toward risk and uncertainty"
- 맨 끝의 로건 | logan "If long-term interest rates remain elevated because of higher term premiums, there may be less need to raise the fed funds rate. However, to the extent that strength in the economy is behind the increase … the FOMC may need to do more"

### 열 장면
- 숫자(종가, 금리, 변동성 지수, 거래일) | data
- 1 | fomc0726, DFEDTARU. 2 | data 연초→고점 +19.5, 사상 최고치보다 −4.3, bor07. 3 | pbs, ref08, 10년물 8/2 +0.03, 8/3 +0.12, 8/4 −0.15
- 4 | fomc0920 동결, sep06·sep09, 9/21 10년 +0.14, S&P −1.64. 5 | blsjob10 "rose by 336,000 in September"
- 6 | powell1019 "Financial conditions have tightened significantly in recent months, and longer-term bond yields have been an important driving factor"
- 7 | bea3q 10월 26일 발표, 4.9%. MORTGAGE30US 10/26 7.79, 그만큼 높던 마지막 주가 2000-11-10
- 8 | ref11, fomc1101, pc11 "it does not appear that an expectation of higher near-term policy rates is causing the increase in longer-term rates". 아침(8시 30분)과 오후 | nber35098 그림 2
- 9 | blscpi "unchanged in October", "3.2 percent". 10 | data

### 금리가 오르면
- 만기별 값 | data px(): 반년 이자, 액면 기준 4%→5%. 2023년 실제 금리로 −0.6, −8.7, −17.9 (남은 만기가 줄어드는 것은 넣지 않음)
- TLT −17.5 | data 수정 종가 7/26→10/19
- 제퍼슨 | jefferson "lead investors to discount cash flows associated with longer-term investments at higher rates. This reduces the value of the stock market"
- 이익 예상은 올랐다 | bis2312 "higher discount rates weighed on US equity valuations, even as expected earnings per share actually rose"
- 의사록 | min11 "Because earnings expectations had held up well … likely took place largely through valuations"
- 33일 가운데 20일, 25일 가운데 10일, 10월 6일 | v/recalc.py (그대로인 날 3일. 채권시장만 쉰 10월 9일 때문에 이틀 치가 되는 10월 9·10일은 뺐다. data.py 의 출력은 빼기 전 값인 26일·11일이다)
- 업종 | data o['sec']. 의사록 min11 "interest rate-sensitive sectors, such as real estate and utilities, underperformed the broader market" (회의 사이 기간)

### 11월 14일까지
- 4.88 → 4.44, 12/27 3.79 | data
- 7,760억, 760억 적음 | bor10 "$776 billion … $76 billion lower than announced in July 2023"
- 1,120억, 20억·10억, 한 분기 더 | ref11 "offering $112 billion", "10-year note by $2 billion and the 30-year bond by $1 billion", "one additional quarter of increases". 8월 30억·20억 | ref08
- 0.05%p쯤 | hartley "This shift lowered long-term yields by about 5 basis points"(장중 짧은 시간)
- 성명에 금융 여건 | fomc1101 "Tighter financial and credit conditions"(9월은 "Tighter credit conditions")
- 15만, 33만 6천 | blsjob11, blsjob10
- −0.19 는 3/10 −0.23 뒤 가장 큼 | data 2023년 하루 낙폭 순서
- 12/13 | fomc1213, sep12 의 2024년 중간값 4.6
- 3분의 2, 3분의 1, 지표 해석 | min12 "about two-thirds of the decline … about one-third", "investors appeared to interpret incoming data as reducing risks of prolonged inflation pressures"
- 네 모형 가운데 셋 | tantrum "three out of the four models put greater weight on expectations for the decline than they did for the rise"
- 비·필로·주바이리 | nber35098 부록 A.4.1 "surprised the market and led to large increases in yields", "led to large declines in yields". 월스트리트저널 재인용 "the difference between what Wall Street had anticipated and what Treasury delivered was small. But investors embraced what they saw as the underlying message"
- 30억씩 | hartley "issuance was $3 billion lower than expected for each of the three long-term maturities"
- 2024-01-31, 2026-11-04 | ref0124 "does not anticipate needing to make any further increases … for at least the next several quarters", 10년 42·30년 25. ref1126 10년 42·30년 25 (2026-12-31에 확인)

### 한국
- 기준금리 1월부터 3.50 | src/base_monthly.txt (ECOS 722Y001 월별 2022-12 3.25, 2023-01~12 3.50)
- 국고채 3.66, 4.39, 3.18 | data ecos.csv ktb10. 연중 최고치와 까닭 | bokfsr "국고채금리는 미국채금리 움직임에 영향받아 급등하였다가 큰 폭 하락", "10월 하순 연중 최고치(10.26일 3년물 4.10%, 10년물 4.39%)"
- 0.40%p 가운데 0.22%p쯤 | v_bok2023 (이슈노트 제2023-25호 원문, 그림 18) "상승폭 40bp 중… 약 22bp(56%)"
- 2026년 분석 | v_bok2026 (경제연구 제2026-15호 영문 초록). 기사 herald2026 도 같은 내용
- 코스피 두 날짜 −12.5, 제 고점 −14.6, 원/달러 1,274.6 → 1,363.5 | data
- 외국인 석 달 | bokfsr "8월 이후 3개월 연속 주식과 채권자금이 모두 순유출"
- 11월 반등 | bokfsr "반도체 업황 개선 기대가 형성되고, 미 고용지표 둔화 등으로 긴축 우려가 완화되며 상당폭 반등"
- 공매도 | fsc81013 "11월 6일부터 … 전면 금지(11.5 임시금융위원회 의결)", newsis1106 5.66%, 25.1원, 1,297.3원. 재개 fsc84216 "3월 31일부터 공매도를 전면 재개"

### 되찾기
- 표와 날 수, 2024-01-19, 2026년 말까지 저점을 다시 깨지 않음 | data
- 2024-09-16 3.63, 2026-09-15 5.00, 10-05 5.31 | data DGS10. 나눔 4.60+0.45, 4.32+0.96 | acm_daily (이자를 나눠 주지 않는 국채로 바꾼 금리라 더한 값이 DGS10 과 조금 다르다). S&P 7,773.95/4,117.37 = +88.8%. TLT 값 77.11, 82.77

### 남긴 것, 헷갈리기 쉬운 것, 확인해 보기
- 모두 위의 숫자. 0.51 = 0.9624 − 0.4474. 사흘 3.9% | data 10/31→11/3
- 나흘 전 일본은행 = 7/28 과 8/1

### 자료마다 다른 숫자
- 1.14, 0.56 | data: acm_daily 0.4474+0.6952, THREEFYTP10 0.6589−0.1016
- 두 몫의 합이 다른 까닭 | tantrum 표 1 아래 "The values in this table are for zero-coupon yields"
- 4.9 → 4.5 | bea3q, data A191RL1Q225SBEA (2026년 12월에 받은 값)
- 1,362.94 | data DEXKOUS
- 연설·노트의 면책 | tantrum 각주 *, logan, perli

## 글을 쓰지 않은 쪽이 다시 맞춘 기록

본문·그림 문장·장면·`index.md`를 문장마다 원문이나 내 계산(`v/recalc.py`, `data.py`를 쓰지 않고 `data/`의 원자료로 다시 셈)과 견줬다. 적힌 꼴은 `전 → 후 | 근거`.

### 틀렸거나 자료보다 세게 말해서 고친 것

1. 금리가 내린 날 "26일 가운데 11일뿐" → "25일 가운데 10일" | 채권시장만 쉰 10월 9일 때문에 10월 6일→10일의 이틀 치가 하루로 섞여 있었다. 10월 9·10일을 빼고 다시 셈: 오름 33(주가 내림 20), 내림 25(주가 오름 10), 그대로 3. 뺀 것은 `#differ`에 적었다
2. `index.md` 머리말 "인상은 더 없었다" → "2024년 9월에 내릴 때까지 그대로 두었다" | DFEDTARU: 2026-09-17, 2026-12-10에 다시 올랐다
3. `index.md` description "S&P 500이 내린 까닭을 기간 프리미엄으로 나눠" → 금리가 오른 까닭을 나누는 것으로 | 본문이 나눈 것은 금리다
4. #curve "(2024년 9월까지) 그 사이 만기가 짧은 국채의 금리는 조금 움직였고" → "7월 26일부터 10월 19일까지 … 조금, … 크게 올랐다" | 2년물은 2023-12-29에 이미 4.23%로 내려 "그 사이"가 틀렸다
5. 그림 설명 "코스피는 앞날의 값" → "바로 앞 거래일의 값" | 뜻이 거꾸로 읽혔다
6. "이번에는 이익 전망이 나빠져서 내린 것이 아니었다" → 지움 | 단정. bis2312 "higher discount rates weighed on US equity valuations, even as expected earnings per share actually rose"와 min11 문장만 남김
7. h2 "저마다의 몫을 나눠 잰 자료는 찾지 못했다" → "하나하나의 몫을 잰 자료는 찾지 못했다". 머리 문장은 "오른 1.12%p를 국채 발행이나 강등 같은 까닭 하나하나로 나눠 잰 것은 없었다. 국채 발행 계획이 나온 직후의 움직임만 잰 논문은 뒤에 적었다" | 묶어서 나눈 글이 있었다. v_econbrowser(이탈리아은행 팔라라·로시·벤디티, 2023-12-04) "These shocks jointly account for more than three quarters of the term premium surge". 이 문단을 새로 넣었다. 발표 직후를 잰 것은 hartley, nber35098
8. 11월 의사록의 직원 분석 "대부분이 기간 프리미엄이라는" → "대부분을 기간 프리미엄으로 볼 수 있다는 … 먼 앞날의 정책금리 예상도 몫이 있을 수 있다고 덧붙였다" | min11 "could be attributed … though higher policy expectations at longer horizons could also have played a role"
9. 로건: "그 크기와 얼마나 이어질지는 확실하지 않다고 했다"를 더함 | logan "the size and persistence of the contribution are subject to uncertainty"
10. 회의 참석자들이 "든 배경" → "보탬이 됐을 것으로 꼽은 것" | min11 "as likely having contributed"
11. 양적긴축 "밀어 올렸다고 봤다" → "밀어 올렸을 것으로 봤다" | tantrum "term premiums likely rose"
12. 강등, BIS가 "소식 가운데 하나로 적었다" → "국채 발행 증액, 일본은행의 정책 변화, 강등이 거의 겹쳐 나와 투자자의 불안을 키웠고 미국 국채를 팔게 했다고 적었다. 셋의 몫을 나누지는 않았다" | bis2309 "several, almost concurrent announcements fuelled investor unease and led to a sell-off". 헷갈리기 쉬운 것의 답도 같이 고침
13. 11월 1일 성명 "금융 여건이 경제를 누를 것이라는 말이 더해졌다" → "‘빡빡해진 신용 여건’은 ‘빡빡해진 금융과 신용 여건’으로 바뀌었다" | fomc0920 "Tighter credit conditions", fomc1101 "Tighter financial and credit conditions"
14. 장면 8의 파월 말 → "가까운 앞날에 정책금리가 더 오를 것이라는 예상이 장기 금리를 올린 것 같지는 않다" | pc11 "it does not appear that an expectation of higher near-term policy rates is causing the increase in longer-term rates"
15. 한국은행 2023년 9월: 기사의 "50% 넘음·10% 수준" → "7월 19일~8월 21일에 오른 0.40%p 가운데 0.22%p쯤" + "만기가 긴 국채는 기간 프리미엄을 통해 함께 움직이는 것으로 보인다" | 원문을 받음. v_bok2023(이슈노트 제2023-25호) "상승폭 40bp 중 절반을 상회하는 약 22bp(56%)"
16. 한국은행 2026년 9월: 기사 → 초록 원문으로 | v_bok2026(경제연구 제2026-15호). 통로는 "기간 프리미엄보다 앞으로의 중앙은행 정책에 대한 예상". 15번과 통로를 다르게 본 것이 드러나게 적었다

### 빠진 조건이나 뜻을 채운 것

17. 첫 그림 설명 "3.86%에 맞춘 값이다" → "맞추려고 고른 값이고, 그날의 기간 프리미엄을 잰 것은 아니다" | 그날의 모형값은 −0.70%(뉴욕 연은), 0.10%(김·라이트)로 0.93%와 다르다
18. 요약 칸 "연구자들이 견준 다섯 방법의 값이다" → "다섯 방법을 견준 표로 계산했다" | tantrum 표 2에서 1.16/1.17=99%, 0.64/1.17=55%. 퍼센트는 표에 없고 셈한 값이다
19. 선형회귀 "높이와 기울기" → "높이, 기울기, 휜 정도" | tantrum "level, slope, and curvature"
20. 페를리에 "7월 초부터 10월 말까지"를 밝힘 | perli "From the beginning of July to the end of October"
21. 12월 의사록의 3분의 2·3분의 1이 "11월 회의 뒤로 내린 폭"임을 밝힘 | min12 "over the intermeeting period"
22. 비·필로·주바이리: 재는 방법(발표 앞뒤 국채 선물)과 "경제 지표나 연준의 결정이 나왔을 때와 비슷한 크기"를 더함 | nber35098 "similar in magnitude to the reactions following macroeconomic data release and the FOMC decision"
23. 공매도에 "모든 상장 종목", "시장조성자 등의 예외만 두고"를 더함 | fsc81013
24. "한국은행은 11월의 반등을" → "코스피의 11월 반등을" | bokfsr
25. `#differ`: 뉴욕 연은 모형의 두 값을 더한 5.05%·5.29%가 4.98%·5.31%와 다른 까닭, 이탈리아은행 저자와 한국은행 이슈노트도 저자 의견임을 더함 | v_bok2023 "한국은행의 공식견해가 아니라"
26. 투자자 칸 제목 "같은 금리라도 속은 달랐다" → "금리가 비슷해도 모형이 나눈 몫은 달랐다" | 4.98%와 5.31%는 같지 않고, 나눔은 모형값이다
27. h2 "절반 넘게를" → "절반 넘는 몫을" | 말 다듬기
28. 참고 자료: 금융안정보고서를 다른 누리집 사본에서 한국은행 주소로, 기사 둘을 한국은행 원문 둘로 바꾸고 Econbrowser 글을 더함

### 화면

29. 기간 프리미엄 그래프의 이름표 "2023년 10월"이 폰에서 2009~2011년 선을 덮음 → "2023년"으로 줄이고 점 위로 옮김

### 확인했고 그대로 둔 것

- 첫 그림 네 조합 3.86/4.15/4.98/4.98, 1년 더 높게 두면 +0.29%p. 내 셈과 같다
- 만기별 금리와 오른 폭, 지수별 고점·저점·회복일, 자산·업종 막대, 채권 값, 2026년 값, 국고채, 원/달러가 모두 원자료와 같다. 코스피는 한국은행 802Y001을 따로 받아 견줬다
- 1조 70억/2,740억, 1,030억/960억(ref05 "offering $96 billion"), 1,120억, 7,760억/760억, 2024-01-31·2026-11-04의 420억/250억
- 디어크스·아스나니, 로건, 페를리, 11월 의사록에 강등이 나오지 않는다는 문장: fitch·downgrade·credit rating 0건
- `event` 값과 summary의 4.98%, 10.3%. 다른 글 링크는 2022년 글 하나이고, 가리킨 설명이 그 글에 있다. 2024·2025년 글의 사건을 말하는 문장은 없다

### 확신이 덜한 것

- 피치의 강등 까닭은 AP 기사로만 확인했다(발표문이 열리지 않음). 본문에도 적혀 있다
- 한국은행 2026년 9월 논문은 초록만 읽었다. 본문에도 적혀 있다
- 옐런의 말은 블룸버그 기사로, 월스트리트저널 기사는 논문(nber35098)이 옮긴 글로 봤다
- "하나하나로 나눠 잰 것은 없었다"는 이 글이 읽은 자료 안에서의 말이다. 더 있을 수 있다
- `data.py`가 찍는 날마다 셈은 아직 26일·11일이다. 본문에 쓰지 않는 출력이라 두었고 `facts.md`에 까닭을 적었다

## 원문 이름과 주소

- `bea3q` <https://www.bea.gov/news/2023/gross-domestic-product-third-quarter-2023-advance-estimate>
- `bis2309` <https://www.bis.org/publ/qtrpdf/r_qt2309a.htm>
- `bis2312` <https://www.bis.org/publ/qtrpdf/r_qt2312a.htm>
- `blscpi` <https://web.archive.org/web/2024/https://www.bls.gov/news.release/archives/cpi_11142023.htm>
- `blsjob10` <https://web.archive.org/web/2023/https://www.bls.gov/news.release/archives/empsit_10062023.htm>
- `blsjob11` <https://web.archive.org/web/2024/https://www.bls.gov/news.release/archives/empsit_11032023.htm>
- `bokfsr` <https://www.smallake.kr/wp-content/uploads/2023/12/금융안정보고서2023년-12월.pdf>
- `bor07` <https://home.treasury.gov/news/press-releases/jy1662>
- `bor10` <https://home.treasury.gov/news/press-releases/jy1851>
- `fedbal` <https://www.federalreserve.gov/newsevents/pressreleases/monetary20220504b.htm>
- `fitch` <https://www.fitchratings.com/research/sovereigns/fitch-downgrades-united-states-long-term-ratings-to-aa-from-aaa-outlook-stable-01-08-2023>
- `fomc0726` <https://www.federalreserve.gov/newsevents/pressreleases/monetary20230726a.htm>
- `fomc0920` <https://www.federalreserve.gov/newsevents/pressreleases/monetary20230920a.htm>
- `fomc1101` <https://www.federalreserve.gov/newsevents/pressreleases/monetary20231101a.htm>
- `fomc1213` <https://www.federalreserve.gov/newsevents/pressreleases/monetary20231213a.htm>
- `fsc81013` <https://www.fsc.go.kr/no010101/81013>
- `fsc84216` <https://fsc.go.kr/po010101/84216>
- `fsr10` <https://www.federalreserve.gov/publications/files/financial-stability-report-20231020.pdf>
- `hartley` <https://hoover-s3-website.s3.us-west-2.amazonaws.com/s3fs-public/research/docs/26112-Hartley-Rigon.pdf>
- `herald2026` <https://biz.heraldcorp.com/article/10879315>
- `jefferson` <https://www.federalreserve.gov/newsevents/speech/jefferson20231009a.htm>
- `logan` <https://www.dallasfed.org/news/speeches/logan/2023/lkl231009>
- `min09` <https://www.federalreserve.gov/monetarypolicy/fomcminutes20230920.htm>
- `min11` <https://www.federalreserve.gov/monetarypolicy/fomcminutes20231101.htm>
- `min12` <https://www.federalreserve.gov/monetarypolicy/fomcminutes20231213.htm>
- `nber35098` <https://www.nber.org/system/files/working_papers/w35098/w35098.pdf>
- `newsis1106` <https://www.newsis.com/view/NISX20231106_0002511058>
- `pbs` <https://www.pbs.org/newshour/economy/u-s-credit-rating-cut-to-aa-by-fitch-citing-debt-and-political-divisions>
- `pc11` <https://www.federalreserve.gov/mediacenter/files/FOMCpresconf20231101.pdf>
- `perli` <https://www.newyorkfed.org/newsevents/speeches/2023/per231116>
- `powell1019` <https://www.federalreserve.gov/newsevents/speech/powell20231019a.htm>
- `ref0124` <https://home.treasury.gov/news/press-releases/jy2062>
- `ref05` <https://fraser.stlouisfed.org/files/docs/publications/treaspr/2023/2023-05-03_jy1460.pdf>
- `ref08` <https://home.treasury.gov/news/press-releases/jy1671>
- `ref11` <https://home.treasury.gov/news/press-releases/jy1864>
- `ref1126` <https://home.treasury.gov/news/press-releases/sb0678>
- `sep06` <https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20230614.htm>
- `sep09` <https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20230920.htm>
- `sep12` <https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20231213.htm>
- `tantrum` <https://www.federalreserve.gov/econres/notes/feds-notes/the-treasury-tantrum-of-2023-20240903.html>
- `v_bok2023` <https://www.bok.or.kr/fileSrc/portal/7d55b6ed372183be6595dd75a17a1ac6/1/202309111144473170.pdf>
- `v_bok2026` <https://www.bok.or.kr/eng/bbs/B0000196/view.do?nttId=11064888&menuNo=400067&relate=Y&depth=600341&programType=newsDataEng>
- `v_econbrowser` <https://econbrowser.com/?p=50549>
- `yellen` <https://www.spokesman.com/stories/2023/oct/26/yellen-says-yield-surge-is-due-to-strong-economy-n>
