# 1937년 불황 - 회복이 끝나기 전에 다시 온 침체

글은 `contents/history/1937-roosevelt-recession/` 에 있다. 적는 법과 이름의 뜻은 [README](README.md)에 있다.

## 문장마다의 근거

주소는 src 파일의 첫 줄과 index.md 의 참고 자료에 있다. frbYYMM = 연준 회보 YY년 MM월호
### 첫 그림
- 은행은 예금의 일정 비율을 연준에 맡긴다, 도시와 예금 종류에 따라 다르다 | velde "The quantity of required reserves depended on the total amount of demand deposits … or time deposits that a bank held, as well as its location"
- 세 번에 걸쳐 두 배 | w16688 표 1, velde 표 2
- 준비금 67억 7,300만 = 3,378+2,147+1,248, 의무 46억 1,900만 = 2,371+1,492+756 (1937-01-27, 19.5%일 때) | frb3702 98쪽. 연준의 계산(+33⅓% 뒤 남는 돈 615)과 첫 그림의 614가 맞는다
- 평균 비율 12.6%, 8.4% | frb3608 616쪽. "12 to 1" → "8 to 1"
- 13%일 때 남는 돈 36.9억, 26%일 때 6.1억 | data. 다른 비율은 같은 배로, 현금 유출 없음, 남겨 두려는 돈은 가정(본문에 밝힘)
- "연구자들이 다투는 것도 이 대목" | w16688 "The significance of doubling reserve requirements in 1936-37 remains an unsettled question", 아래 #debate
### 용어
- 남는 준비금 = "Reserves above the required amount are excess reserves … it could potentially increase its demand deposits" | velde
- 본원통화 = 현금 + 준비금 | w16688 식 (2)
- 금 불태화 | w17595 "The certificate would then become part of the monetary base … However, with sterilization, instead of …"
- 재할인율, 뉴욕 | FRED M13009USM156NNBR
### 숫자로 요약
- −54.5% 18.68→8.50 | data −54.497, v_yardeni(1929 폴더) "3/6/1937 3/31/1938 18.68 8.50 -54.5 390"
- 13개월, 1937-05~1938-06 | nber
- 산업생산 −32.5% (1937-05→1938-05) | INDPRO 8.2672→5.5824. fedhist 는 32%
- 실업률 20.0%(1938-06), 11.0%(1937-07, 10.97) | M0892AUSM156SNBR
- 자산별 수익률 | damodaran_raw 1937, 1938. 두 해는 곱해서 계산. 소비자물가는 CPIAUCNS 12월끼리
- 금 35달러 | w17595 "purchased all gold inflows at $35 per ounce"
### 고점은 1929년보다 41% 낮은 자리
- 4.40(1932-06-01)→18.68 4.2배, 1929-09-07 31.92 에서 −41.5% | data 4.245배, −41.479. 31.92 는 v_yardeni
- '대공황 속의 침체' | fedhist "recession within [the] Depression", w17595 "recession within a depression"
- 산업생산이 1936년 12월에 1929년 7월(정점)을 넘음 | INDPRO 11월 98.6, 12월 101.7 (1929-07=100). 그달 실업률 12.78
- 도매물가 +10.9% (1936-06→1937-04) | PPIACO 10.949
- 금 유입, 준비금, 물가를 올릴 위험 | w17595 5쪽 "gold continued to pour in from abroad and banks continued to accumulate large excess reserves, which Treasury and Federal Reserve officials viewed as an increasing risk of inflation"
### 지급준비율
- 1935년 12월 33억 달러 | frb3608 "about $3,300,000,000 in December 1935"
- 1935년 은행법, 1917년 비율의 두 배까지 | velde 주 6·8, frb3702 (이사회 발표문: 법의 한도까지 다 올림)
- 표의 비율과 날짜 | w16688 표 1, velde 표 2, frb3608, frb3702, frb3805(1938-04-16). 큰 도시 60곳 | velde 주 7 "60 reserve cities"
- "불황이 시작된 뒤로 이어 온 손쉬운 자금 정책을 뒤집는 것이 아니다" | frb3608 "It does not constitute a reversal of the easy money policy which has been pursued by the System since the beginning of the depression"
- 쓰이지 않을 때 묶는 편이 낫다 | frb3608 "far better to sterilize a part of these superfluous reserves while they are still unused than to permit a credit structure to be erected upon them"
- 뉴욕 회원은행 대출 +21.2%(3,528→4,276), 국채 −23.8%(4,763→3,630), 1936-06~1937-06 | velde
- 장기 국채 2.22%(1936-12), 2.78%(1937-04-01) | frb3805 "compared with the low of 2.22 percent in December 1936 and the high of 2.78 percent on April 1, 1937"
### 금
- 금 증서를 맡기면 본원통화가 는다 | w17595 "Normally, it would print gold certificates … and deposit them in a Federal Reserve account"
- 12월 24일부터 | frb3702, frb3805. 국채를 팔아 마련한 돈 | frb3701
- 남는 준비금 29억(1936-07) → 7억(1937-08) | M14189USM144NNBR 2,904 → 733. 빌린 돈을 뺀 값이라는 것은 FRED 설명
- 묶어 둔 금 달마다, 1937-08 말 1,335.7 | w17595 부록
- 본원통화 한 해 17%쯤, 통화량 12%쯤, 멈춤과 감소 | w17595 (1934~36, 1937년 초 멈추고 연말에 감소)
- 14억 달러, 본원통화의 10% | w17595 "At its peak, in early September 1937 … $1.4 billion … 10 percent of the monetary base as of December 1936"
### 재정
- 표 | FYFR, FYONET, FYFSD, FYFSGDA188S (백만 달러: 1936 3,923/8,228/−4,304/5.07, 1937 5,387/7,580/−2,193/2.36, 1938 6,751/6,840/−89/0.10, 1939 6,295/9,141/−2,846/3.05)
- 거부권을 넘어 | w17595 주 2 "In 1936, over President Roosevelt's veto, Congress enacted a large veterans bonus"
- 17억 6,000만 달러, 320만 명, 12억 달러(6~7월), GDP 2.1% | hausman "In June 1936, the government issued 1.76 billion of cashable bonds to 3.2 million veterans", "$1.2 billion were redeemed for cash in June and July 1936", "2.1 percent of 1936 GDP"
- 사회보장세 1%씩, 1937-01-01 | velde "The Social Security tax rate was 2 percent, with half paid by the employer", romertax
- 5만 달러 넘는 소득의 세율, 소득세 수입 +66%, 사회보장세는 덜 큼 | velde "grew by 66 percent from 1936 to 1937", "unchanged for income brackets below $50,000, but were increased above that threshold", "of lesser quantitative importance"
### 열 장면 (S&P 값·고점에서는 모두 data)
- 1 1936-07-14 발표, 8/15 영업 끝난 뒤, 30억, 14억 5,000만 | frb3608 "required reserves will be increased by $1,450,000,000". 재무부에 알리지 않음 | w17595 "Without informing the Treasury"
- 2 12/21 발표, 24일부터 | frb3701, frb3702. 1/30 두 번 더 | frb3702. 남는 준비금 20억(12월 2,039) | M14189
- 3 다우 고점 3/10 194.40 | data. 3/15 국채 금리, 전화 | velde "prompting the Secretary of the Treasury to get on the phone and complain to Eccles … that the Fed had bungled the increase in reserve requirements". 도매물가 +10.2% | PPIACO 1937-03 전년비 10.22. 닷새 뒤 = 3/1→3/6
- 4 5/1(토) 26% | 위 표. 산업생산 정점 1937-05 | INDPRO 8.2672(1936~38년에 가장 높음). 준비금 9억(911), 실업률 11.23
- 5 6/28 15.12→8/13 17.27 +14.2%, 다우 8/14 190.02 | data. 8/21 애틀랜타·시카고, 8/27 뉴욕 1.5→1 | frb3709 이사회 설명 "demands … augmented by seasonal requirements, particularly with relation to crop movements", "promote the continuance of recovery", 재할인율 표. 준비금 7억(733), 실업률 11.14
- 6 9/13 성명, 3억 달러, 계절 수요 | frb3710 "release approximately $300,000,000 of gold". 경기 대응이 아니었다, 10월에 다시 묶음 | w17595 "to meet seasonal demand for currency, not to address the economic downturn. It resumed sterilization in October"
- 7 다우 −7.75% (136.30→125.73) | data, 1934~1955년 하루 하락 1위(두 번째는 1940-05-14 −6.80). 증거금 55→40, 10/27 결정, 11/1 시행 | frb3711
- 8 다우 98.95 | data. 2/14 분기 1억 달러 | frb3803 "additions to the gold stock up to $100,000,000 in any one quarter … will not be placed in the inactive gold account". 금 유입이 적음 | w17595(1938년 봄·여름 "gold inflows did not resume in significant amounts until the crisis over Czechoslovakia"), frb3803(1~2월 약 4,000만 달러). 실업률 18.49, Baa 6.30 | FRED 1938-03
- 9 20억 6,200만 + 9억 5,000만 | fireside. 계정 폐지, 4/16 인하, 준비금 1,666→2,491 | frb3805. 다우 4/14 116.82→4/16 +3.58% (4/15 는 거래가 없다) | data
- 10 62.2%, 이듬해 4/8까지 −26.2% | v_yardeni "3/31/1938 11/9/1938 8.50 13.79 62.2", "11/9/1938 4/8/1939 13.79 10.18 -26.2". 체코 위기와 금 | w17595 "until the crisis over Czechoslovakia in September led to fears of war and capital flight from Europe". 준비금 33억(3,269), 실업률 17.14
### 반등
- 막대 아홉 개, −49.1%, 20% 넘는 반등 없음 | data swings(다우, 10%와 20%). 1937년 여름 고점보다 −2.3%(190.02/194.40)
- 1929~32년에는 다섯 번 | 1929 폴더 facts.md, 다시 계산해 같은 값
### 산업생산
- 1929-07부터 2년 만에 −32.5%(1931-07), 1939-10에 1937-05를 넘음(9월 101.0, 10월 106.1 대 105.4) | INDPRO
- 실업률은 민간 조사 기관(National Industrial Conference Board)의 어림 | FRED M0892A 설명. 구호 일자리를 빼면 낮다 | fishback "14 to 19 percent including work relief workers, and 9.1 to 12.5 without them"
- 실질 GDP −3.3% | GDPCA. 10% | fedhist
- 그래프 이름표 105, 71, 92(1937-04), 81(1938-08) | data
### 채권
- 네 금리 1937-02→04: 국채 2.54→2.83, Aaa 3.22→3.42, Baa 4.53→4.84, 3개월 0.15→0.56. 1938-04: 2.66, 3.30, 6.47, 0.09. 차이 1.99→3.81 | LTGOVTBD, AAA, BAA, TB3MS
### 원인
- 논쟁이 이어진다 | fedhist "there is an ongoing debate about which policy played the greater contractionary role"
- 프리드먼·슈워츠, 조심하려고 쌓은 준비금 | w16688 "banks built up substantial reserve balances in excess of legal requirements during the Depression as a precaution against bank runs"
- 칼로미리스 등 | w16688 "reserve requirements were not binding on bank reserve demand", "little if any effect on the money multiplier and the supplies of money and credit"
- 금도 못지않게 | fedhist 의 인용 "no less important". 어윈 10%, 재무부 책임 | w17595 "As much as a 10 percent increase in the monetary base in 1937 was prevented", "largely responsible". 길 | w17595 초록 "appears to have worked through lower asset (equity) prices and higher interest rates"
- 로머 2½%, 겹침 | romer2009cea 6~7쪽. 어윈, 재정 | w17595 "generally believed to have been a contributing factor … but one that is far from being able to explain the severity of the downturn"
- 벨드 모형 | velde "do not explain the timing of the downturn but do account well for its severity and most of the recovery", "the economy should have peaked in late 1936"
- 오하니언 | velde 에 인용 "these higher wages played a significant role". 70% | velde "most of that increase (70 percent) had taken place before the Supreme Court handed down its decision on April 12, 1937". 몫이 작다 | velde "Wages explain little of the downturn"
- 하우스먼 | hausauto 초록
- 2008년 뒤 관심 | fedhist "until the 2008 crisis rekindled interest in mid-recovery contractions". 로머 강연 2009-03-09, 경제자문위원회 | romer2009cea 첫 쪽, 8쪽 "before government takes away its crucial lifeline". 에번스 | fedhist 의 인용 "the Fed prematurely withdrew accommodation"
### 본전
- 1946-04(110개월), 1943-07(77), 1945-04(98), 값으로 마지막 밑돈 달 1950-07(배당 1944-02, 물가까지 1949-07) | data, shiller.csv
### 투자자의 눈, 헷갈리는 점, 떠올려 보기
- 재할인율 1.5%(1934-02~1937-08) | M13009 1934-01 2.0, 02 1.52, 03 1.5 … 1937-08 1.42, 09 1.0
- 8/14→이듬해 3/31 다우 −47.9% | 98.95/190.02. 1942-04-28 7.47 | data
- 1938년 평균 19% 안팎 | romer2009cea "reaching 19% in 1938", fishback. 12.5% | fishback, w17595
- 1937-05-05 8억 8,700만, 28% | velde
- 퀴즈 답은 위 절의 사실만 쓴다
### 자료마다 다른 것
- 13.91(1938-10-10) 앞뒤 12.85·12.84, 다우 149.75→149.55 | data.py 주석
- S&P 500 1957-03-04 | 1929 폴더의 위키백과 자료
- 11% | w17595. 분기 통계는 뒤에 어림한 것 | velde "official NIPA data are not available on a quarterly basis", "regression-based interpolation"
- 세 번째 | fedhist "third-worst". 두 번째 | w17595 주 1 "Romer (1988) casts serious doubt on this view"
- 1936년 6월 말 | fedhist "in late June 1936"
- 로머(1994) 8월 | velde "Romer identifies August 1937 as the start of the recession"
- 9월 27일 | velde 34쪽, 8월 27일 | frb3709 재할인율 표

## 글을 쓰지 않은 쪽이 다시 맞춘 기록

계산은 내가 쓴 v_calc.py, v_calc2.py 로 data/*.csv 에서 다시 했다. 글쓴이의 data.py 는 견주는 데만 썼다.

### 고친 것 (전 → 후 | 근거)
- "미국 은행은 … 맡겨 두어야 했다" → "연준에 가입한 미국 은행은 …". 용어의 지급준비율에도 "연준에 가입한 은행(회원은행)에만 붙었다"를 더함 | w16688 "minimum reserve balances that member banks were required to hold", velde "In June 1936, member banks represented 70 percent of all bank deposits". 회원은행이라는 말이 풀이 없이 나오던 것도 함께 해결
- "주가의 고점과 저점은 해의 중간에 있어" → "해가 바뀌는 때가 아니라 3월에 있어" | 1937-03-06, 1938-03-31
- 칼로미리스 등 "남는 준비금이 충분해 … 행동을 바꾸지 않았다" → "은행이 스스로 두려던 준비금이 의무로 묶이는 돈보다 많아서" | w16688 식 (4)와 초록 "reserve requirements were not binding on bank reserve demand". 논점은 남은 양이 아니라 은행이 스스로 두려던 양이다
- 퀴즈 답 "남는 준비금이 은행에 꼭 필요한 것이었느냐 … 필요했다면, 넉넉했다면" → "비율이 오른 뒤 은행이 줄어든 여유를 다시 채우려 했느냐"와 두 쪽의 주장 | w16688 5쪽의 프리드먼·슈워츠 인용 "banks sought to restore their excess reserve positions", 위의 식 (4). 앞의 답은 글쓴이의 풀이였다
- 어윈 "본원통화가 늘어나는 것을 10%까지 막았고" → "불태화가 없었다면 … 많게는 10% 더 늘었을 것이고" | w17595 "As much as a 10 percent increase in the monetary base in 1937 was prevented". 뜻이 거꾸로 읽힐 수 있었다
- 오하니언 "큰 몫" → "상당한 몫", 노동관계법에 "노동조합의 교섭력을 키운"을 더함 | velde "played a significant role", "to increase the bargaining power of unions"
- 연준 역사 자료 "정점에서 저점까지 실질 GDP가 10%" → "이 침체에서 10%". #differ 에는 어윈의 기간(1937년 2분기~1938년 1분기)을 적음 | fedhist 에는 "Real GDP fell 10 percent"뿐이고 정점·저점이라는 말이 없다. w17595 "between the second quarter of 1937 and the first quarter of 1938"
- "연구자들이 다투는 것은 지급준비율 인상, 금 불태화, 정부의 세금과 지출" → 임금과 자동차 값을 더함 | 같은 글의 #debate 에 여섯 갈래가 있어 앞뒤가 맞지 않았다
- 장면 9 "지출, 금, 지급준비율을 한꺼번에 되돌렸다" → "지출을 늘리고, 금을 풀고, 지급준비율을 낮췄다", "지급준비율을 세 번째 인상 전과 비슷한 수준으로" | velde 표 2(26 → 22.75%, 처음은 13%), w17595 "only partially rolled back"
- 실업률 설명 "일한 사람을 빼고 센 통계" → "실업자에서 뺀 통계" | fishback 23쪽. 모집단에서 뺀 것으로 읽힐 수 있었다
- 원인 절 끝에 "프리드먼과 슈워츠의 책, 오하니언의 증언, 에번스의 연설은 다른 글에 인용된 대목으로, 하우스먼의 논문은 초록으로 읽었다"를 더함 | 맨 아래 #differ 에만 있어 본문에서는 원문을 본 것처럼 읽혔다
- #differ 에 더함: 본원통화 17%·통화량 12%(w17595 5쪽, 9쪽)가 같은 논문의 표 2에는 11.5%·8.2%(1934-02~1936-11)라는 것
- #differ 에 더함: 야데니 표에서 온 토요일 값이 둘 더 있다는 것(1929-09-07 31.92, 1939-04-08까지 −26.2%), 네드 데이비스 리서치의 표도 1937-03-06~1938-03-31 −54.50% 라는 것 | src/v_hartford.txt. 18.67(3월 10일)이면 −54.47% 라 18.68 과 맞는다
- index.md 참고 자료에 Hartford Funds 의 약세장 표를 더함

### 다시 재어 맞은 것
- S&P 500: −54.50, −41.48, 4.245배, 장면 열 개의 값과 등락률, +62.2, 1942-04-28 7.47. 야후에는 토요일이 0개
- 다우(토요일 포함): 194.40(3/10)→98.95(3/31) −49.10, 10% 넘는 반등 4번, 20% 넘는 반등 0번(1929~32년 5번), 8/14 고점보다 −2.25, 이후 −33.8·−47.9, 10/18 −7.75(1934~1955년 1위, 1920년부터는 6위), 1938-04-16 +3.58
- 산업생산, 실업률, 도매물가, 금리 넷, 재정 표, 남는 준비금, 묶어 둔 금 달마다, 자산 수익률, 본전 세 가지(110·77·98달)
- 첫 그림: 36.9·21.5·13.8·6.1억 달러. 연준 회보 1937년 2월호 98쪽의 표(2,154 / 1,384 / 615)와 맞는다. 남겨 두려는 돈을 뺀 예금의 여유도 설명과 같다
- 지급준비율의 날짜와 비율, 발표문 인용, 금 불태화의 시작과 끝, 재할인율, 증거금: 연준 회보 여덟 호의 원문

### 확신이 덜한 것
- S&P 500 의 3월 6일 18.68: 루솔드의 표는 3월 5일 18.6 으로 적는다(src/v_wealth.txt). 다우는 3월 10일이 고점이다. 3월 10일의 18.67 을 써도 −54.5% 는 같다
- 1938년 10월 10일 야후 값을 뺀 것은 앞뒤 날과 다우를 본 판단이다. 본문에 밝혀 두었다
- FRED 시리즈 주소는 curl 로는 열리지 않는다(응답 없음). M0892A 와 M14189 는 다른 방법으로 열어 설명을 확인했고, 나머지는 같은 이름의 자료를 받은 것으로만 확인했다

## 예전 글에서 고친 것

- "S&P 500은 45.39% 빠졌다"(낙폭의 기준을 안 밝힘) → 월평균이다. 일별 종가로는 1937-03-06 18.68 → 1938-03-31 8.50, −54.5% → Yardeni 표, 야후 일별 시세
- "1936년 6월 말부터 금 유입분을 불태화" → 1936년 12월 24일부터다. 연준 역사 자료의 6월이 다른 자료와 어긋난다 → 연준 회보 1937년 1·2월호와 1938년 5월호, 어윈(2011), 벨드(2009), 칼로미리스 등(2011)
- "1937년엔 물가가 오히려 낮았는데도 먼저 조였다" → 물가는 오르고 있었다. 도매물가는 1937년 3월 1년 전보다 +10.2%, 소비자물가는 3월 +3.6%, 5월 +5.1% → FRED PPIACO, CPIAUCNS
- "이 침체를 만든 긴축의 실제 수단", "되돌리자 불황이 끝났다", "너무 일찍 조이면 어떻게 되는지 보여주는 사례다" → 원인은 아직 갈린다. 지급준비율 인상이 은행의 행동을 바꾸지 않았다는 연구도 있다. 누구의 설명인지 밝혀 적었다 → 칼로미리스 등, 어윈, 벨드, 연준 역사 자료
- "(재할인율) 인하는 이미 벌어진 침체에 대한 뒤늦은 대응이었을 뿐" → 연준은 그때 회복을 이어 가고 수확철의 자금 수요를 돕는 조치라고 설명했다 → 연준 회보 1937년 9월호
- "1935년 세입법에 따른 증세까지 겹쳤다" → 높은 소득의 세율 인상은 1935년 법에 있었지만 1936년 세입법으로 처음 적용됐다 → Romer, Romer(2012), 벨드(2009)
- "1938년부터 1942년까지 실질 산출은 49% 늘었다" → 예전 통계로 어림한 값이다. 지금의 정부 통계로는 +64.5%라 쓰지 않았다 → FRED GDPCA
- "1937년 2월 수준을 되찾은 건 1946년 4월, 9.2년 뒤" → 값만 잰 것이다. 배당을 다시 투자하면 1943년 7월, 물가까지 셈하면 1945년 4월이다. 값은 그 뒤에도 다시 밑돌아 마지막으로 밑돈 달이 1950년 7월이다 → 실러 자료로 계산
- "실업률은 다시 20%까지" → 정부의 구호 일자리에서 일한 사람을 빼면 1938년 평균 12.5%다 → Neumann 등(2010), 어윈(2011)
- "이 타임라인에서 회복 도중에 다시 무너진 건 이 사건이 유일하다" → 다른 사건에서 세어 보지 않은 말이라 뺐다
- 제목 "회복이 끝나기 전에 조인 결과" → 다툼이 있는 원인을 단정해 "회복이 끝나기 전에 다시 온 침체"로 바꿨다

## 원문 이름과 주소

- `fedhist` <https://www.federalreservehistory.org/essays/recession-of-1937-38>
- `fireside` <https://teachingamericanhistory.org/document/fireside-chat-on-the-recession/>
- `fishback` <https://econweb.ucsd.edu/~vramey/Fishback_2010_jeh.pdf>
- `frb3608` <https://fraser.stlouisfed.org/files/docs/publications/FRB/1930s/frb_081936.pdf>
- `frb3701` <https://fraser.stlouisfed.org/files/docs/publications/FRB/1930s/frb_011937.pdf>
- `frb3702` <https://fraser.stlouisfed.org/files/docs/publications/FRB/1930s/frb_021937.pdf>
- `frb3709` <https://fraser.stlouisfed.org/files/docs/publications/FRB/1930s/frb_091937.pdf>
- `frb3710` <https://fraser.stlouisfed.org/files/docs/publications/FRB/1930s/frb_101937.pdf>
- `frb3711` <https://fraser.stlouisfed.org/files/docs/publications/FRB/1930s/frb_111937.pdf>
- `frb3803` <https://fraser.stlouisfed.org/files/docs/publications/FRB/1930s/frb_031938.pdf>
- `frb3805` <https://fraser.stlouisfed.org/files/docs/publications/FRB/1930s/frb_051938.pdf>
- `hausauto` <https://ideas.repec.org/a/cup/jechis/v76y2016i02p427-477_00.html>
- `hausman` <https://websites.umich.edu/~hausmanj/BEHL_working_paper.pdf>
- `nber` <https://www.nber.org/research/data/us-business-cycle-expansions-and-contractions>
- `romer2009cea` <https://eml.berkeley.edu/%7Ecromer/CEA/Lessons_from_the_Great_Depression_for_Economic_Recovery_in_2009.pdf>
- `romertax` <https://eml.berkeley.edu/~cromer/Reprints/Interwar/A%20Narrative%20Analysis%20of%20Interwar%20Tax%20Changes%20November%202012.pdf>
- `v_hartford` <https://www.hartfordfunds.com/practice-management/client-conversations/managing-volatility/bear-markets.html>
- `v_wealth` <https://wealthmanagement.com/wealth-management-industry-trends/the-bear-facts>
- `v_yardeni` <https://archive.yardeni.com/pub/sp500corrbeartables.pdf>
- `velde` <https://www.chicagofed.org/~/media/publications/economic-perspectives/2009/ep-4qtr2009-part2-velde-pdf.pdf>
- `w16688` <https://www.nber.org/system/files/working_papers/w16688/w16688.pdf>
- `w17595` <https://www.nber.org/system/files/working_papers/w17595/w17595.pdf>
