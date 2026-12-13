

import { useEffect, useRef, useState } from 'react'
import type { MenuId } from '../App'

type Spot = {
  id: string
  name: string
  region: string
  category: string
  description: string
  lat: number
  lon: number
  image?: string
  wiki?: string
}

type Position = {
  lat: number
  lon: number
}

type Route = {
  distance: number
  duration: number
  geometry: {
    coordinates: number[][]
  }
}

const spotData = `
1|서울숲|서울|자연|숲과 산책로를 활용한 인물 및 자연 촬영|37.5446|127.037
2|낙산공원|서울|야경|성곽과 도시의 야경을 담기 좋은 장소|37.5805|127.0075
3|경복궁|서울|건축|한국 전통 건축과 궁궐 풍경|37.5796|126.977
4|북촌한옥마을|서울|건축|전통 한옥과 골목 풍경|37.5826|126.983
5|올림픽공원|서울|인물|넓은 잔디와 나무를 활용한 인물 촬영|37.5209|127.1215
6|남산서울타워|서울|야경|서울 도심의 파노라마와 야경|37.5512|126.9882
7|광안리해수욕장|부산|야경|광안대교와 바다를 배경으로 촬영|35.1532|129.1187
8|감천문화마을|부산|스냅|알록달록한 건물과 골목 사진|35.0975|129.0106
9|해운대해수욕장|부산|풍경|해변과 도시가 어우러지는 풍경|35.1587|129.1604
10|성산일출봉|제주|풍경|일출과 제주의 자연 경관|33.4581|126.9425
11|섭지코지|제주|자연|해안 절벽과 바다 풍경|33.4239|126.9302
12|한라산|제주|자연|산악 풍경과 계절별 자연 촬영|33.3617|126.5292
13|전주한옥마을|전북|건축|전통 한옥과 한복 인물 촬영|35.815|127.153
14|첨성대|경북|건축|역사 유적과 계절별 꽃 풍경|35.8347|129.219
15|동궁과 월지|경북|야경|전통 건축과 연못에 비치는 야경|35.8345|129.2266
16|세종호수공원|세종|풍경|호수와 일몰을 활용한 풍경 촬영|36.4965|127.2706
17|한밭수목원|대전|자연|꽃과 나무를 활용한 자연 및 인물 촬영|36.3676|127.3886
18|경포해변|강원|풍경|동해의 바다와 일출 촬영|37.8057|128.9088
19|순천만습지|전남|자연|갈대밭과 습지의 자연 풍경|34.885|127.509
20|수원화성|경기|건축|성곽과 전통 건축물 촬영|37.288|127.014
+001|창덕궁|서울|건축|궁궐과 전통 정원|37.5794|126.9911
+002|덕수궁|서울|건축|고궁과 근대 건축|37.5658|126.9751
+003|반포한강공원|서울|야경|한강과 다리의 야경|37.5108|126.9958
+004|하늘공원|서울|풍경|억새밭과 도심 전망|37.5685|126.8858
+005|선유도공원|서울|자연|정원과 옛 정수장 구조물|37.5434|126.9004
+006|청계천|서울|스냅|도심 하천과 산책로|37.5691|126.9787
+007|해동용궁사|부산|건축|바다를 배경으로 한 사찰|35.1884|129.2233
+008|태종대|부산|풍경|해안 절벽과 바다 전망|35.0526|129.0871
+009|흰여울문화마을|부산|스냅|해안 골목과 바다|35.0783|129.0441
+010|송도해수욕장|부산|풍경|해변과 해안 풍경|35.0769|129.0172
+011|오륙도 스카이워크|부산|풍경|섬과 바다 전망|35.1006|129.1225
+012|동백섬|부산|자연|해안 산책로와 나무|35.1531|129.1519
+013|다대포해수욕장|부산|풍경|넓은 해변과 일몰|35.0469|128.9655
+014|용두산공원|부산|야경|부산타워와 도심 전망|35.1009|129.0324
+015|민락수변공원|부산|야경|광안대교와 해안 야경|35.1538|129.1287
+016|남한산성|경기|건축|성곽과 산자락|37.4788|127.1805
+017|두물머리|경기|풍경|두 강이 만나는 물안개 풍경|37.5331|127.3107
+018|아침고요수목원|경기|자연|계절 꽃과 정원|37.7449|127.3522
+019|헤이리 예술마을|경기|스냅|개성 있는 건축과 골목|37.7905|126.6992
+020|행주산성|경기|건축|역사 유적과 한강 전망|37.59610775|126.8287118
+021|일산호수공원|경기|풍경|호수와 산책로|37.6506|126.7697
+022|광교호수공원|경기|야경|호수에 비치는 도시 불빛|37.2838|127.0643
+023|물의정원|경기|자연|강변 꽃밭과 산책길|37.5610|127.3090
+024|용인 한국민속촌|경기|건축|전통 가옥과 생활문화|37.2595|127.1185
+025|안산 대부도 방아머리해변|경기|풍경|서해 해변과 노을|37.2945|126.5723
+026|시흥 갯골생태공원|경기|자연|갯골과 염생식물|37.3903|126.7807
+027|송도 센트럴파크|인천|야경|수로와 고층 건물의 반영|37.3930|126.6370
+028|인천 차이나타운|인천|스냅|이국적인 거리와 건축|37.4756|126.6172
+029|송월동 동화마을|인천|스냅|다채로운 벽화와 골목|37.4785|126.6194
+030|월미도|인천|야경|바다와 놀이공원 불빛|37.4727|126.5963
+031|을왕리해수욕장|인천|풍경|서해의 해변과 일몰|37.4476|126.3717
+032|소래습지생태공원|인천|자연|풍차와 갈대 습지|37.4132|126.7498
+033|강화 전등사|인천|건축|숲과 사찰 건축|37.6326|126.4849
+034|강화 고려궁지|인천|건축|역사 유적과 전통 건물|37.7494|126.4846
+035|인천 자유공원|인천|풍경|항구 전망과 산책로|37.4768|126.6217
+036|인천대공원|인천|자연|숲길과 계절별 꽃|37.4563|126.7533
+037|아라뱃길 아라마루 전망대|인천|풍경|수로와 전망 시설|37.5633|126.7179
+038|무의도 하나개해수욕장|인천|풍경|해안과 모래사장|37.3866|126.4131
+039|엑스포과학공원|대전|건축|한빛탑과 현대적 조형물|36.3767|127.3864
+040|엑스포다리|대전|야경|갑천과 교량의 조명|36.3709|127.3895
+041|대청호 오백리길 명상정원|대전|풍경|호수와 수변 풍경|36.3749|127.4884
+042|장태산자연휴양림|대전|자연|메타세쿼이아 숲|36.2148|127.3409
+043|유림공원|대전|인물|꽃밭과 녹지|36.3609|127.3592
+044|우암사적공원|대전|건축|전통 건축과 연못|36.3484|127.4536
+045|계족산 황톳길|대전|자연|숲과 산책로|36.4010|127.4404
+046|대전 오월드|대전|스냅|정원과 테마 시설|36.2882|127.3977
+047|보문산 전망대|대전|풍경|대전 시내 전망|36.3085|127.4215
+048|소제동 카페거리|대전|스냅|옛 철도 관사와 골목|36.3327|127.4398
+049|뿌리공원|대전|풍경|유등천과 공원 풍경|36.2851|127.3890
+050|수성못|대구|야경|호수와 도심 야경|35.8278|128.6170
+051|앞산전망대|대구|풍경|대구 도심 파노라마|35.8183|128.5827
+052|대구수목원|대구|자연|꽃과 정원 풍경|35.8006|128.5231
+053|김광석 다시그리기 길|대구|스냅|벽화와 골목 스냅|35.8607|128.6076
+054|서문시장|대구|스냅|전통시장과 거리 풍경|35.8690|128.5803
+055|계산성당|대구|건축|근대 성당 건축|35.8670|128.5883
+056|동화사|대구|건축|팔공산 사찰 풍경|35.9922|128.7035
+057|국채보상운동기념공원|대구|인물|도심 공원과 녹지|35.8685|128.6028
+058|이월드 83타워|대구|야경|타워와 도시 전망|35.8534|128.5645
+059|달성습지|대구|자연|습지와 철새 풍경|35.8272|128.4772
+060|강정보 디아크|대구|건축|강변의 독특한 현대 건축|35.8403|128.4654
+061|대명유수지|대구|자연|갈대와 습지 풍경|35.8176|128.4888
+062|국립아시아문화전당|광주|건축|현대 건축과 열린 광장|35.1467|126.9194
+063|양림동 역사문화마을|광주|스냅|근대 건축과 골목|35.1376|126.9140
+064|펭귄마을|광주|스냅|재활용 예술과 골목|35.1389|126.9147
+065|무등산 증심사|광주|건축|산속 사찰과 숲|35.1267|126.9775
+066|광주호 호수생태원|광주|자연|호숫가 식생과 산책로|35.1865|127.0021
+067|중외공원|광주|자연|숲과 문화시설|35.1859|126.8906
+068|5·18기념공원|광주|풍경|녹지와 기념 공간|35.1519|126.8580
+069|광주공원|광주|스냅|도심 녹지와 역사 경관|35.1441|126.9089
+070|푸른길공원|광주|인물|옛 철길을 따라 이어지는 녹지|35.1460|126.9290
+071|운천저수지|광주|야경|도심 호수와 반영|35.1482|126.8585
+072|송산유원지|광주|자연|황룡강과 넓은 잔디|35.1632|126.7458
+073|광주패밀리랜드|광주|스냅|놀이시설과 공원 풍경|35.2228|126.8940
+074|대왕암공원|울산|풍경|소나무 숲과 해안 바위|35.4911|129.4413
+075|태화강 국가정원|울산|자연|강변 정원과 대나무 숲|35.5485|129.2965
+076|간절곶|울산|풍경|동해 일출과 등대|35.3595|129.3615
+077|장생포 고래문화마을|울산|스냅|옛 마을과 항구 분위기|35.5038|129.3778
+078|울산대공원|울산|인물|넓은 정원과 산책로|35.5278|129.2905
+079|일산해수욕장|울산|풍경|모래사장과 해안 풍경|35.4942|129.4310
+080|진하해수욕장|울산|풍경|해변과 명선도 전망|35.3845|129.3465
+081|외고산 옹기마을|울산|스냅|옹기와 전통 마을|35.4342|129.2802
+082|반구대 암각화|울산|자연|하천과 역사 유적 주변 풍경|35.6036|129.1798
+083|석남사|울산|건축|산림과 사찰 건축|35.6179|129.0199
+084|슬도|울산|풍경|등대와 해안 바위|35.4777|129.4313
+085|울산대교 전망대|울산|야경|항구와 교량 전망|35.5007|129.4036
+086|국립세종수목원|세종|자연|계절 꽃과 온실|36.4948|127.2860
+087|세종중앙공원|세종|인물|넓은 잔디와 산책로|36.4868|127.2720
+088|이응다리|세종|야경|금강과 원형 보행교|36.4778|127.2913
+089|방축천 수변공원|세종|야경|도심 하천과 조명|36.5047|127.2635
+090|고복자연공원|세종|자연|저수지와 산책길|36.6050|127.2470
+091|베어트리파크|세종|자연|수목원과 정원|36.6683|127.2591
+092|합강공원|세종|풍경|두 하천이 만나는 풍경|36.5125|127.3240
+093|영평사|세종|건축|사찰과 계절 꽃|36.4555|127.2391
+094|밀마루전망대|세종|풍경|세종시 도시 전망|36.5058|127.2522
+095|비암사|세종|건축|숲속 전통 사찰|36.6070|127.1910
+096|세종전통시장|세종|스냅|조치원 시장과 거리 풍경|36.5994|127.3005
+097|남이섬|강원|자연|가로수길과 강변 풍경|37.7914|127.5251
+098|소양강 스카이워크|강원|풍경|강과 교량 전망|37.8933|127.7288
+099|정동진해변|강원|풍경|동해 일출과 해변|37.6918|129.0347
+100|안목해변|강원|스냅|해변과 커피거리|37.7722|128.9481
+101|오죽헌|강원|건축|전통 건축과 정원|37.7794|128.8784
+102|설악산 소공원|강원|자연|산악 경관과 숲|38.1720|128.4903
+103|속초해수욕장|강원|풍경|동해와 모래사장|38.1909|128.6010
+104|속초 영금정|강원|풍경|해안 정자와 파도|38.2137|128.6027
+105|대관령 양떼목장|강원|풍경|초원과 산악 풍경|37.6884|128.7540
+106|월정사|강원|건축|전나무 숲과 사찰|37.7301|128.5934
+107|묵호 논골담길|강원|스냅|항구 골목과 벽화|37.5538|129.1199
+108|청남대|충북|풍경|대청호와 정원|36.4591|127.4915
+109|청주 상당산성|충북|건축|성곽과 산림|36.6717|127.5433
+110|수암골|충북|스냅|벽화와 도심 골목|36.6450|127.4976
+111|청주 문암생태공원|충북|자연|잔디와 생태 산책로|36.6735|127.4422
+112|청주 국립현대미술관|충북|건축|산업 유산을 활용한 미술관|36.6570|127.4928
+113|충주 탄금대|충북|풍경|남한강과 소나무 숲|36.9891|127.9042
+114|충주 중앙탑사적공원|충북|건축|석탑과 수변 풍경|37.0284|127.8596
+115|제천 의림지|충북|풍경|오래된 저수지와 숲|37.1732|128.2125
+116|제천 청풍문화재단지|충북|건축|전통 건축과 호수 전망|37.0005|128.1677
+117|단양 도담삼봉|충북|풍경|남한강의 독특한 바위 봉우리|36.9859|128.3448
+118|단양 만천하스카이워크|충북|풍경|강과 산의 파노라마|36.9660|128.3385
+119|보은 법주사|충북|건축|속리산 사찰 건축|36.5417|127.8330
+120|공주 공산성|충남|건축|금강과 백제 성곽|36.4630|127.1270
+121|공주 무령왕릉과 왕릉원|충남|건축|백제 역사 유적과 녹지|36.4611|127.1125
+122|부여 궁남지|충남|자연|연꽃과 연못 정자|36.2667|126.9143
+123|부여 부소산성|충남|자연|숲길과 역사 유적|36.2875|126.9130
+124|아산 외암민속마을|충남|건축|전통 가옥과 돌담길|36.7310|127.0152
+125|천안 독립기념관|충남|건축|기념 건축과 녹지|36.7830|127.2230
+126|예산 예당호 출렁다리|충남|풍경|호수와 보행교|36.6340|126.8045
+127|서산 해미읍성|충남|건축|읍성과 전통 경관|36.7134|126.5472
+128|태안 꽃지해수욕장|충남|풍경|바위섬과 서해 일몰|36.5013|126.3353
+129|태안 신두리 해안사구|충남|자연|모래언덕과 해안 식생|36.8390|126.1975
+130|보령 대천해수욕장|충남|풍경|서해 해변과 노을|36.3113|126.5090
+131|서천 국립생태원|충남|자연|생태 정원과 온실|36.0282|126.7244
+132|전주 경기전|전북|건축|전통 건축과 대나무 길|35.8150|127.1492
+133|전주 덕진공원|전북|자연|연꽃과 호수 산책로|35.8488|127.1209
+134|전주 자만벽화마을|전북|스냅|벽화와 골목길|35.8133|127.1565
+135|군산 경암동 철길마을|전북|스냅|옛 철길과 복고풍 거리|35.9811|126.7350
+136|군산 선유도|전북|풍경|섬과 해변 풍경|35.8072|126.4157
+137|군산 은파호수공원|전북|야경|호수와 물빛다리|35.9550|126.6846
+138|고창 학원농장|전북|풍경|계절별 넓은 밭 풍경|35.3951|126.5578
+139|고창읍성|전북|건축|전통 성곽과 숲|35.4337|126.7024
+140|정읍 내장산|전북|자연|계절 산림과 단풍|35.4973|126.8900
+141|남원 광한루원|전북|건축|누각과 연못|35.4038|127.3808
+142|부안 채석강|전북|풍경|층층이 쌓인 해안 암석 전망|35.6259|126.4678
+143|순천만국가정원|전남|자연|다채로운 정원과 꽃|34.9278|127.5008
+144|여수 오동도|전남|자연|동백나무 숲과 바다|34.7443|127.7668
+145|여수 돌산공원|전남|야경|교량과 항구 야경|34.7291|127.7421
+146|여수 향일암|전남|건축|바다를 내려다보는 사찰|34.5920|127.8031
+147|담양 죽녹원|전남|자연|울창한 대나무 숲|35.3252|126.9867
+148|담양 메타세쿼이아길|전남|인물|길게 이어지는 가로수길|35.3218|127.0050
+149|보성 대한다원|전남|풍경|곡선이 아름다운 녹차밭|34.7156|127.0798
+150|목포 갓바위|전남|풍경|해안 암석과 물결|34.7929|126.4290
+151|목포 유달산|전남|풍경|항구와 도심 전망|34.7890|126.3745
+152|강진 백련사|전남|건축|동백 숲과 사찰|34.5761|126.7465
+153|해남 땅끝마을|전남|풍경|남쪽 해안과 전망|34.2980|126.5265
+154|경주 불국사|경북|건축|전통 사찰과 석탑|35.7900|129.3320
+155|경주 석굴암|경북|건축|산중 역사 유적과 경관|35.7947|129.3492
+156|경주 대릉원|경북|자연|고분과 나무가 어우러진 풍경|35.8391|129.2107
+157|경주 월정교|경북|야경|전통 교량과 수면 반영|35.8298|129.2184
+158|경주 보문호|경북|풍경|보문관광단지 호수와 산책로|35.843673|129.2869659
+159|안동 하회마을|경북|건축|전통 마을과 낙동강|36.5396|128.5194
+160|안동 월영교|경북|야경|목조 다리와 호수 야경|36.5852|128.7610
+161|영주 부석사|경북|건축|산자락과 고찰 건축|36.9983|128.6870
+162|포항 호미곶|경북|풍경|동해 일출과 바다 전망|36.0776|129.5680
+163|포항 영일대해수욕장|경북|야경|해변과 영일대 정자|36.0610|129.3807
+164|진주 진주성|경남|건축|남강과 성곽 풍경|35.1901|128.0786
+165|진주 경상남도수목원|경남|자연|수목과 계절 정원|35.1599|128.2976
+166|창원 주남저수지|경남|자연|습지와 철새 풍경|35.3128|128.6633
+167|창원 여좌천|경남|인물|하천 산책길과 벚꽃|35.1572|128.6617
+168|통영 동피랑 벽화마을|경남|스냅|벽화와 항구 전망|34.8465|128.4270
+169|통영 미륵산|경남|풍경|한려수도의 섬 전망|34.8126|128.4209
+170|거제 바람의언덕|경남|풍경|초원과 바다 전망|34.7432|128.6647
+171|거제 신선대|경남|풍경|해안 바위와 바다|34.7397|128.6605
+172|남해 독일마을|경남|건축|이국적인 건물과 바다|34.8014|128.0390
+173|남해 가천 다랭이마을|경남|풍경|계단식 밭과 해안 경관|34.7264|127.8940
+174|합천 해인사|경남|건축|가야산과 전통 사찰|35.8027|128.0980
+175|김해 봉리단길|경남|스냅|골목과 작은 상점 풍경|35.2312|128.8750
+176|용두암|제주|풍경|제주 해안의 화산암|33.5160|126.5118
+177|함덕해수욕장|제주|풍경|맑은 바다와 모래사장|33.5432|126.6697
+178|협재해수욕장|제주|풍경|해변과 비양도 전망|33.3940|126.2391
+179|한림공원|제주|자연|아열대 식물과 정원|33.3896|126.2398
+180|비자림|제주|자연|오래된 비자나무 숲|33.4856|126.8103
+181|사려니숲길|제주|자연|울창한 숲과 산책길|33.4325|126.6265
+182|정방폭포|제주|풍경|바다로 떨어지는 폭포 전망|33.2447|126.5717
+183|천지연폭포|제주|자연|폭포와 계곡 식생|33.2472|126.5540
+184|산방산|제주|풍경|화산 지형과 해안 전망|33.2412|126.3135
`

const initialSpots: Spot[] = spotData.trim().split(/\r?\n/).map((line) => {
  const [
    id = '',
    name = '',
    region = '',
    category = '',
    description = '',
    lat = '',
    lon = '',
  ] = line.split('|')

  return {
    id: id.startsWith('+') ? `photo-spot-${id.slice(1)}` : id,
    name,
    region,
    category,
    description,
    lat: Number(lat),
    lon: Number(lon),
  }
})

const categories = [
  '전체', '풍경', '자연', '야경', '인물', '건축', '스냅',
]

const regions = [
  '전체', '서울', '경기', '인천', '부산', '대전',
  '대구', '광주', '울산', '세종', '강원', '충북',
  '충남', '전북', '전남', '경북', '경남', '제주',
]

const FAVORITES_KEY = 'photoshoot-favorite-spots'

let kakaoPromise: Promise<any> | null = null

function loadKakao(): Promise<any> {
  const win = window as Window & { kakao?: any }

  if (win.kakao?.maps?.services) {
    return Promise.resolve(win.kakao)
  }

  if (kakaoPromise) return kakaoPromise

  kakaoPromise = new Promise((resolve, reject) => {
    const key = import.meta.env.VITE_KAKAO_MAP_KEY

    if (!key) {
      reject(new Error('카카오맵 API 키가 없습니다.'))
      return
    }

    const ready = () => {
      if (!win.kakao?.maps) {
        reject(new Error('카카오맵 연결 실패'))
        return
      }

      win.kakao.maps.load(() => resolve(win.kakao))
    }

    if (win.kakao?.maps) {
      ready()
      return
    }

    const existing = document.querySelector<HTMLScriptElement>(
      'script[src*="dapi.kakao.com/v2/maps/sdk.js"]'
    )

    if (existing) {
      existing.addEventListener('load', ready, { once: true })
      existing.addEventListener(
        'error',
        () => reject(new Error('카카오맵 연결 실패')),
        { once: true }
      )
      return
    }

    const script = document.createElement('script')

    script.src =
      `https://dapi.kakao.com/v2/maps/sdk.js?appkey=${key}&libraries=services&autoload=false`

    script.async = true
    script.dataset.kakaoMaps = 'true'
    script.onload = ready
    script.onerror = () =>
      reject(new Error('카카오맵 SDK 연결 실패'))

    document.head.appendChild(script)
  })

  kakaoPromise = kakaoPromise.catch((error) => {
    kakaoPromise = null
    throw error
  })

  return kakaoPromise
}

async function getWikiInfo(name: string) {
  const aliases: Record<string, string[]> = {
    '남산서울타워': ['N서울타워', '남산타워', 'N Seoul Tower'],
    '경포해변': ['경포해수욕장', '경포대', 'Gyeongpo Beach'],
    '순천만습지': ['순천만', '순천만 자연생태공원', 'Suncheon Bay'],
    '광안리해수욕장': ['광안리해수욕장', 'Gwangalli Beach'],
    '해운대해수욕장': ['해운대해수욕장', 'Haeundae Beach'],
    '세종호수공원': ['세종호수공원', 'Sejong Lake Park'],
    '동궁과 월지': ['경주 동궁과 월지', 'Donggung Palace and Wolji Pond'],
    '서울숲': ['서울숲', 'Seoul Forest'],
  }

  const names = [...new Set([name, ...(aliases[name] || [])])]

  let fallback: {
    image?: string
    description?: string
    wiki?: string
  } | null = null

  for (const title of names) {
    try {
      const language = /^[a-zA-Z]/.test(title) ? 'en' : 'ko'

      const params = new URLSearchParams({
        action: 'query',
        titles: title,
        redirects: '1',
        prop: 'pageimages|extracts|info',
        piprop: 'thumbnail',
        pilicense: 'free',
        pithumbsize: '900',
        exintro: '1',
        explaintext: '1',
        exsentences: '3',
        inprop: 'url',
        format: 'json',
        origin: '*',
      })

      const response = await fetch(
        `https://${language}.wikipedia.org/w/api.php?${params}`
      )

      if (!response.ok) continue

      const data = await response.json()

      const pages = Object.values(
        data.query?.pages || {}
      ) as Array<{
        missing?: string
        title?: string
        thumbnail?: { source: string }
        extract?: string
        fullurl?: string
      }>

      const page = pages[0]

      if (!page || page.missing !== undefined) continue

      const result = {
        image: page.thumbnail?.source,
        description: language === 'ko' ? page.extract : undefined,
        wiki: page.fullurl,
      }

      if (result.image) return result

      fallback = fallback || result
    } catch {
      continue
    }
  }

  return fallback
}

function readFavorites(): Spot[] {
  try {
    const data = JSON.parse(
      localStorage.getItem(FAVORITES_KEY) || '[]'
    )

    return Array.isArray(data) ? data : []
  } catch {
    return []
  }
}

function SpotsPage(
  _props: { onMove: (menu: MenuId) => void }
) {
  const [spots, setSpots] = useState<Spot[]>(initialSpots)
  const [favorites, setFavorites] = useState<Spot[]>(readFavorites)

  const [selected, setSelected] = useState<Spot | null>(null)
  const [query, setQuery] = useState('')
  const [region, setRegion] = useState('전체')
  const [category, setCategory] = useState('전체')
  const [favoriteOnly, setFavoriteOnly] = useState(false)
  const [visibleCount, setVisibleCount] = useState(12)

  const [loading, setLoading] = useState(false)
  const [notice, setNotice] = useState('')
  const [mapError, setMapError] = useState('')

  const [origin, setOrigin] = useState<Position | null>(null)
  const [originName, setOriginName] = useState('')
  const [originQuery, setOriginQuery] = useState('')

  const [routes, setRoutes] = useState<Route[]>([])
  const [routeIndex, setRouteIndex] = useState(0)
  const [routeLoading, setRouteLoading] = useState(false)
  const [routeError, setRouteError] = useState('')

  const mapRef = useRef<HTMLDivElement>(null)
  const mapObject = useRef<any>(null)
  const mapApi = useRef<any>(null)
  const overlays = useRef<any[]>([])

  const selectedRoute = routes[routeIndex]

  // 초기 명소 사진과 소개 불러오기
  useEffect(() => {
    let cancelled = false

    async function loadImages() {
      for (let i = 0; i < initialSpots.length; i += 4) {
        if (cancelled) return

        const batch = initialSpots.slice(i, i + 4)

        const results = await Promise.all(
          batch.map(async (spot) => {
            try {
              const info = await getWikiInfo(spot.name)
              return { id: spot.id, info }
            } catch {
              return { id: spot.id, info: null }
            }
          })
        )

        if (cancelled) return

        setSpots((old) =>
          old.map((spot) => {
            const result = results.find(
              (item) => item.id === spot.id
            )

            if (!result?.info) return spot

            return {
              ...spot,
              image: result.info.image,
              wiki: result.info.wiki,
              description:
                result.info.description || spot.description,
            }
          })
        )
      }
    }

    void loadImages()

    return () => {
      cancelled = true
    }
  }, [])

  // 관심 명소 저장
  useEffect(() => {
    try {
      localStorage.setItem(
        FAVORITES_KEY,
        JSON.stringify(favorites)
      )
    } catch {
      setNotice('관심 명소를 저장하지 못했습니다.')
    }
  }, [favorites])

  function isFavorite(spot: Spot) {
    return favorites.some(
      (item) => item.id === spot.id
    )
  }

  function toggleFavorite(spot: Spot) {
    setFavorites((old) =>
      old.some((item) => item.id === spot.id)
        ? old.filter((item) => item.id !== spot.id)
        : [...old, spot]
    )
  }

  // 카카오 장소 검색
  async function searchKakao() {
    const keyword = query.trim() ||
      `${region === '전체' ? '' : region} ${category === '전체' ? '관광명소' : category + ' 명소'}`.trim()

    setLoading(true)
    setNotice('')

    try {
      const kakao = await loadKakao()
      const places = new kakao.maps.services.Places()

      const results = await new Promise<any[]>((resolve, reject) => {
        places.keywordSearch(
          keyword,
          (data: any[], status: string) => {
            if (status === kakao.maps.services.Status.OK) {
              resolve(data)
            } else if (
              status === kakao.maps.services.Status.ZERO_RESULT
            ) {
              resolve([])
            } else {
              reject(new Error('장소 검색에 실패했습니다.'))
            }
          },
          { size: 15 }
        )
      })

      if (!results.length) {
        setNotice('검색된 장소가 없습니다.')
        return
      }

      const found: Spot[] = results.map((item) => ({
        id: `kakao-${item.id}`,
        name: item.place_name,
        region: (item.address_name || '기타').split(' ')[0],
        category: category === '전체' ? '검색 명소' : category,
        description:
          item.road_address_name ||
          item.address_name ||
          '카카오 장소 검색 결과',
        lat: Number(item.y),
        lon: Number(item.x),
      }))

      setSpots((old) => {
        const merged = new Map(
          old.map((spot) => [spot.id, spot])
        )

        found.forEach((spot) => {
          merged.set(spot.id, spot)
        })

        return Array.from(merged.values())
      })

      setQuery('')
      setRegion('전체')
      setCategory('전체')
      setFavoriteOnly(false)
      setVisibleCount((value) => value + found.length + 12)
      setNotice(`${found.length}개의 검색 결과를 추가했습니다.`)

      const enriched = await Promise.all(
        found.map(async (spot) => {
          try {
            const info = await getWikiInfo(spot.name)

            return info
              ? {
                  ...spot,
                  image: info.image,
                  wiki: info.wiki,
                }
              : spot
          } catch {
            return spot
          }
        })
      )

      setSpots((old) =>
        old.map((spot) =>
          enriched.find((item) => item.id === spot.id) || spot
        )
      )
    } catch (error) {
      setNotice(
        error instanceof Error
          ? error.message
          : '명소 검색 실패'
      )
    } finally {
      setLoading(false)
    }
  }

  // 명소 선택 후 지도 표시
  useEffect(() => {
    if (!selected) return

    let cancelled = false
    const container = mapRef.current

    setMapError('')
    mapObject.current = null

    async function initMap() {
      try {
        const kakao = await loadKakao()

        if (cancelled || !container || !selected) return

        const position = new kakao.maps.LatLng(
          selected.lat,
          selected.lon
        )

        const map = new kakao.maps.Map(container, {
          center: position,
          level: 4,
        })

        mapApi.current = kakao
        mapObject.current = map

        const marker = new kakao.maps.Marker({
          map,
          position,
        })

        overlays.current = [marker]

        const label = document.createElement('div')
        label.textContent = selected.name
        label.style.cssText =
          'padding:8px 12px;color:#17140f;background:#fff;border-radius:6px;font-size:13px;'

        const info = new kakao.maps.InfoWindow({
          content: label,
        })

        info.open(map, marker)

        overlays.current.push({
          setMap: () => info.close(),
        })

        if (origin) {
          drawRoute(map, kakao, origin, selectedRoute)
        }
      } catch {
        if (!cancelled) {
          setMapError('카카오 지도를 불러오지 못했습니다.')
        }
      }
    }

    void initMap()

    return () => {
      cancelled = true

      overlays.current.forEach((item) => item.setMap(null))
      overlays.current = []

      mapObject.current = null
      container?.replaceChildren()
    }
  }, [selected])

  function drawRoute(
    map: any,
    kakao: any,
    start: Position,
    route?: Route
  ) {
    if (!selected) return

    overlays.current.forEach((item) => item.setMap(null))
    overlays.current = []

    const startPoint = new kakao.maps.LatLng(
      start.lat,
      start.lon
    )

    const endPoint = new kakao.maps.LatLng(
      selected.lat,
      selected.lon
    )

    const startMarker = new kakao.maps.Marker({
      map,
      position: startPoint,
      title: '출발지',
    })

    const endMarker = new kakao.maps.Marker({
      map,
      position: endPoint,
      title: selected.name,
    })

    overlays.current.push(startMarker, endMarker)

    const bounds = new kakao.maps.LatLngBounds()

    bounds.extend(startPoint)
    bounds.extend(endPoint)

    if (route) {
      const path = route.geometry.coordinates.map(
        ([lon, lat]) => {
          const point = new kakao.maps.LatLng(lat, lon)
          bounds.extend(point)
          return point
        }
      )

      const line = new kakao.maps.Polyline({
        map,
        path,
        strokeWeight: 6,
        strokeColor: '#357be8',
        strokeOpacity: 0.9,
        strokeStyle: 'solid',
      })

      overlays.current.push(line)
    }

    map.setBounds(bounds)
  }

  // 실제 자동차 경로 API
  useEffect(() => {
    if (!selected || !origin) return

    const controller = new AbortController()

    async function loadRoute() {
      if (!selected || !origin) return

      setRouteLoading(true)
      setRouteError('')
      setRoutes([])
      setRouteIndex(0)

      try {
        const coordinates =
          `${origin.lon},${origin.lat};${selected.lon},${selected.lat}`

        const response = await fetch(
          `https://router.project-osrm.org/route/v1/driving/${coordinates}?overview=full&geometries=geojson&alternatives=true&steps=false`,
          { signal: controller.signal }
        )

        if (!response.ok) {
          throw new Error('경로 API 연결 실패')
        }

        const data = await response.json()

        if (data.code !== 'Ok' || !data.routes?.length) {
          throw new Error('자동차 이동 경로를 찾지 못했습니다.')
        }

        const result: Route[] = data.routes

        result.sort((a, b) => a.duration - b.duration)

        if (!controller.signal.aborted) {
          setRoutes(result)
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setRouteError(
            error instanceof Error
              ? error.message
              : '경로 검색 실패'
          )
        }
      } finally {
        if (!controller.signal.aborted) {
          setRouteLoading(false)
        }
      }
    }

    void loadRoute()

    return () => controller.abort()
  }, [selected, origin])

  useEffect(() => {
    if (
      selected &&
      origin &&
      mapObject.current &&
      mapApi.current
    ) {
      drawRoute(
        mapObject.current,
        mapApi.current,
        origin,
        selectedRoute
      )
    }
  }, [selectedRoute, origin, selected])

  // 현재 위치 조회
  function getCurrentLocation() {
    setRouteError('')

    if (!navigator.geolocation) {
      setRouteError('현재 위치 기능을 지원하지 않습니다.')
      return
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setOrigin({
          lat: position.coords.latitude,
          lon: position.coords.longitude,
        })

        setOriginName('현재 위치')
      },
      () => {
        setRouteError(
          '위치 권한을 허용하거나 출발지를 직접 입력해 주세요.'
        )
      },
      {
        enableHighAccuracy: false,
        timeout: 10000,
        maximumAge: 60000,
      }
    )
  }

  // 출발지 직접 검색
  async function searchOrigin() {
    if (!originQuery.trim()) return

    setRouteError('')

    try {
      const kakao = await loadKakao()
      const places = new kakao.maps.services.Places()

      places.keywordSearch(
        originQuery.trim(),
        (results: any[], status: string) => {
          if (
            status !== kakao.maps.services.Status.OK ||
            !results.length
          ) {
            setRouteError('출발지를 찾지 못했습니다.')
            return
          }

          const result = results[0]

          setOrigin({
            lat: Number(result.y),
            lon: Number(result.x),
          })

          setOriginName(result.place_name)
        }
      )
    } catch {
      setRouteError('출발지 검색 실패')
    }
  }

  function openSpot(spot: Spot) {
    setRoutes([])
    setRouteIndex(0)
    setRouteError('')
    setSelected(spot)

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  function formatDuration(seconds: number) {
    const minutes = Math.round(seconds / 60)
    const hours = Math.floor(minutes / 60)

    return hours > 0
      ? `${hours}시간 ${minutes % 60}분`
      : `${minutes}분`
  }

  const sourceSpots = favoriteOnly
    ? favorites.map(
        (item) =>
          spots.find((spot) => spot.id === item.id) || item
      )
    : spots

  const filtered = sourceSpots.filter((spot) => {
    const matchesRegion =
      region === '전체' || spot.region.includes(region)

    const matchesCategory =
      category === '전체' || spot.category === category

    const keyword = query.trim().toLowerCase()

    const matchesQuery =
      !keyword ||
      `${spot.name} ${spot.region} ${spot.category}`
        .toLowerCase()
        .includes(keyword)

    return matchesRegion && matchesCategory && matchesQuery
  })

  return (
    <section className="ps-spots">
      <style>{`
        .ps-spots {
          width: 100%;
          color: #f4eee1;
          padding: 10px 0 30px;
        }

        .ps-spots button,
        .ps-spots input,
        .ps-spots select {
          font-family: inherit;
          font-size: 13px;
        }

        .ps-spots button {
          border: 1px solid #594b34;
          background: #252117;
          color: #e6d5b4;
          border-radius: 8px;
          padding: 10px 15px;
          cursor: pointer;
        }

        .ps-spots button:hover {
          border-color: #d4ad6b;
          background: #393020;
        }

        .ps-spots button:disabled {
          opacity: .5;
          cursor: wait;
        }

        .ps-spots button.ps-active {
          background: #d5ad6b;
          color: #17140f;
          border-color: #d5ad6b;
          font-weight: 700;
        }

        .ps-spots input,
        .ps-spots select {
          min-width: 0;
          padding: 12px;
          border: 1px solid #514633;
          border-radius: 8px;
          background: #171510;
          color: #f5eddb;
          outline: none;
        }

        .ps-spots a {
          color: #dfbd7d;
          text-decoration: none;
        }

        .ps-spots a:hover {
          text-decoration: underline;
        }

        .ps-spots-hero {
          padding: 26px;
          border: 1px solid #403829;
          border-radius: 12px;
          background: linear-gradient(135deg,#292318,#17140f);
          margin-bottom: 18px;
        }

        .ps-spots-hero small {
          color: #c9a86a;
          letter-spacing: 3px;
          font-size: 10px;
        }

        .ps-spots-hero h2 {
          margin: 12px 0;
          color: #f6efe0;
          font-size: 26px;
        }

        .ps-spots-hero p {
          color: #aaa18f;
          font-size: 13px;
        }

        .ps-spots-toolbar {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
          margin-bottom: 12px;
        }

        .ps-spots-toolbar input {
          flex: 1;
          min-width: 140px;
        }

        .ps-spots-tabs,
        .ps-spots-filters {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
          margin: 14px 0;
        }

        .ps-spots-count {
          color: #a89d88;
          font-size: 12px;
          margin: 20px 0 12px;
        }

        .ps-spots-grid {
          display: grid;
          grid-template-columns: repeat(3,minmax(0,1fr));
          gap: 15px;
        }

        .ps-spot-card {
          position: relative;
          overflow: hidden;
          border: 1px solid #403829;
          border-radius: 10px;
          background: #1c1912;
          transition: transform .2s,border-color .2s;
        }

        .ps-spot-card:hover {
          transform: translateY(-3px);
          border-color: #a88b55;
        }

        .ps-spot-open {
          width: 100%;
          display: block;
          text-align: left;
          border: 0 !important;
          padding: 0 !important;
          border-radius: 0 !important;
          background: transparent !important;
        }

        .ps-spot-photo {
          position: relative;
          height: 190px;
          overflow: hidden;
          background: #29261e;
        }

        .ps-spot-photo img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .ps-spot-no-photo {
          display: grid;
          place-items: center;
          height: 100%;
          color: #a99a7d;
          font-size: 12px;
          background: linear-gradient(145deg,#302b20,#181610);
        }

        .ps-spot-tag {
          position: absolute;
          left: 12px;
          top: 12px;
          background: rgba(0,0,0,.75);
          color: #f3d59b;
          border-radius: 20px;
          padding: 5px 10px;
          font-size: 11px;
        }

        .ps-spots button.ps-heart {
          position: absolute;
          top: 10px;
          right: 10px;
          width: 38px;
          height: 38px;
          padding: 0;
          border-radius: 50%;
          background: rgba(15,14,10,.8);
          color: #f0cd8b;
          font-size: 23px;
        }

        .ps-spot-body {
          padding: 17px;
        }

        .ps-spot-body h3 {
          color: #f4ecdb;
          margin: 0 0 6px;
          font-size: 19px;
        }

        .ps-spot-body small {
          color: #c6a66c;
          font-size: 11px;
        }

        .ps-spot-body p {
          color: #aaa18f;
          font-size: 12px;
          line-height: 1.7;
          margin: 10px 0;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .ps-spot-credit {
          display: block;
          padding: 0 17px 12px;
          font-size: 10px;
        }

        .ps-spot-more {
          display: block;
          margin: 24px auto;
          min-width: 180px;
        }

        .ps-spot-detail {
          border: 1px solid #403829;
          border-radius: 12px;
          overflow: hidden;
          background: #191711;
          margin-top: 16px;
        }

        .ps-detail-photo {
          width: 100%;
          height: 300px;
          object-fit: cover;
          display: block;
        }

        .ps-detail-body {
          padding: 24px;
        }

        .ps-detail-title {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          margin-bottom: 12px;
        }

        .ps-detail-title h2 {
          color: #e9c98c;
          font-size: 30px;
          margin: 0;
        }

        .ps-detail-body p {
          color: #b8af9d;
          font-size: 14px;
          line-height: 1.8;
        }

        .ps-detail-section {
          margin-top: 18px;
          padding: 20px;
          border: 1px solid #403829;
          border-radius: 12px;
          background: #191711;
        }

        .ps-detail-section h3 {
          margin: 0 0 16px;
          color: #e8cc97;
          font-size: 18px;
        }

        .ps-spot-map {
          width: 100%;
          height: 440px;
          border-radius: 9px;
          overflow: hidden;
          background: #29261f;
        }

        .ps-route-metrics {
          display: grid;
          grid-template-columns: repeat(2,minmax(0,1fr));
          gap: 12px;
          margin: 16px 0;
        }

        .ps-route-metrics div {
          padding: 20px;
          background: #292319;
          border-radius: 8px;
          border: 1px solid #51432e;
        }

        .ps-route-metrics small {
          display: block;
          color: #b4a68b;
          font-size: 12px;
        }

        .ps-route-metrics strong {
          display: block;
          color: #edcd90;
          font-size: 25px;
          margin-top: 10px;
        }

        .ps-spot-notice {
          padding: 13px;
          margin: 10px 0;
          border-radius: 7px;
          background: #2a2419;
          color: #dfc38e;
          font-size: 12px;
        }

        .ps-spot-links {
          display: grid;
          grid-template-columns: repeat(2,minmax(0,1fr));
          gap: 10px;
        }

        .ps-spot-links a {
          padding: 16px;
          border: 1px solid #4c402d;
          border-radius: 8px;
          background: #252017;
          font-size: 13px;
        }

        @media(max-width:1100px) {
          .ps-spots-grid {
            grid-template-columns: repeat(2,minmax(0,1fr));
          }
        }

        @media(max-width:650px) {
          .ps-spots-grid {
            grid-template-columns: 1fr;
          }

          .ps-spot-photo {
            height: 210px;
          }

          .ps-spot-map {
            height: 320px;
          }

          .ps-detail-photo {
            height: 220px;
          }

          .ps-detail-body,
          .ps-detail-section {
            padding: 15px;
          }

          .ps-route-metrics strong {
            font-size: 20px;
          }
        }
      `}</style>

      {!selected ? (
        <>
          <div className="ps-spots-hero">
            <small>PHOTO SPOTS</small>

            <h2>나만의 촬영 명소를 발견하세요.</h2>

            <p>
              전국의 아름다운 풍경과 사진 촬영 장소를 탐색합니다.
            </p>
          </div>

          <div className="ps-spots-tabs">
            <button
              className={!favoriteOnly ? 'ps-active' : ''}
              onClick={() => {
                setFavoriteOnly(false)
                setQuery('')
                setCategory('전체')
                setRegion('전체')
              }}
            >
              전체 촬영 명소
            </button>

            <button
              className={favoriteOnly ? 'ps-active' : ''}
              onClick={() => {
                setFavoriteOnly(true)
                setQuery('')
                setCategory('전체')
                setRegion('전체')
              }}
            >
              ♥ 관심 명소 ({favorites.length})
            </button>
          </div>

          <div className="ps-spots-toolbar">
            <select
              value={region}
              onChange={(event) =>
                setRegion(event.target.value)
              }
            >
              {regions.map((item) => (
                <option key={item} value={item}>
                  {item === '전체' ? '전국' : item}
                </option>
              ))}
            </select>

            <input
              placeholder="촬영 명소 또는 지역 검색"
              value={query}
              onChange={(event) =>
                setQuery(event.target.value)
              }
              onKeyDown={(event) => {
                if (event.key === 'Enter') {
                  void searchKakao()
                }
              }}
            />

            <button
              className="ps-active"
              disabled={loading}
              onClick={searchKakao}
            >
              {loading ? '검색 중...' : 'API 명소 검색'}
            </button>
          </div>

          <div className="ps-spots-filters">
            {categories.map((item) => (
              <button
                key={item}
                className={
                  category === item ? 'ps-active' : ''
                }
                onClick={() => {
                  setCategory(item)
                  setVisibleCount(12)
                }}
              >
                {item}
              </button>
            ))}
          </div>

          {notice && (
            <div className="ps-spot-notice">
              {notice}
            </div>
          )}

          <div className="ps-spots-count">
            {favoriteOnly ? '관심 명소' : '촬영 명소'}
            {' '}
            {filtered.length}개
          </div>

          <div className="ps-spots-grid">
            {filtered.slice(0, visibleCount).map((spot) => (
              <article
                className="ps-spot-card"
                key={spot.id}
              >
                <button
                  className="ps-spot-open"
                  onClick={() => openSpot(spot)}
                >
                  <div className="ps-spot-photo">
                    {spot.image ? (
                      <img
                        src={spot.image}
                        alt={spot.name}
                        loading="lazy"
                      />
                    ) : (
                      <div className="ps-spot-no-photo">
                        사진 자료 없음
                      </div>
                    )}

                    <span className="ps-spot-tag">
                      {spot.category}
                    </span>
                  </div>

                  <div className="ps-spot-body">
                    <h3>{spot.name}</h3>

                    <small>
                      {spot.region} · {spot.category}
                    </small>

                    <p>{spot.description}</p>

                    <small>명소 자세히 보기 →</small>
                  </div>
                </button>

                <button
                  className="ps-heart"
                  aria-label={
                    isFavorite(spot)
                      ? '관심 명소 해제'
                      : '관심 명소 추가'
                  }
                  onClick={() => toggleFavorite(spot)}
                >
                  {isFavorite(spot) ? '♥' : '♡'}
                </button>

                {spot.wiki && (
                  <a
                    className="ps-spot-credit"
                    href={spot.wiki}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Wikipedia · 자료 출처
                  </a>
                )}
              </article>
            ))}
          </div>

          {!filtered.length && (
            <div className="ps-spot-notice">
              {favoriteOnly
                ? '등록된 관심 명소가 없습니다.'
                : '조건에 맞는 명소가 없습니다. API 명소 검색을 이용해 주세요.'}
            </div>
          )}

          {visibleCount < filtered.length && (
            <button
              className="ps-spot-more"
              onClick={() =>
                setVisibleCount((value) => value + 12)
              }
            >
              촬영 명소 더 보기
            </button>
          )}
        </>
      ) : (
        <>
          <button
            onClick={() => {
              setSelected(null)
              setRoutes([])
            }}
          >
            ← 촬영 명소 목록
          </button>

          <article className="ps-spot-detail">
            {selected.image && (
              <img
                className="ps-detail-photo"
                src={selected.image}
                alt={selected.name}
              />
            )}

            <div className="ps-detail-body">
              <div className="ps-detail-title">
                <h2>{selected.name}</h2>

                <button
                  className={
                    isFavorite(selected) ? 'ps-active' : ''
                  }
                  onClick={() => toggleFavorite(selected)}
                >
                  {isFavorite(selected)
                    ? '♥ 관심 명소'
                    : '♡ 관심 명소 추가'}
                </button>
              </div>

              <p>
                {selected.region} · {selected.category}
              </p>

              <p style={{ marginTop: 12 }}>
                {selected.description}
              </p>

              {selected.wiki && (
                <a
                  href={selected.wiki}
                  target="_blank"
                  rel="noreferrer"
                >
                  Wikipedia 자료 보기
                </a>
              )}
            </div>
          </article>

          <div className="ps-detail-section">
            <h3>명소 위치 및 추천 경로</h3>

            <div className="ps-spots-toolbar">
              <button
                className="ps-active"
                onClick={getCurrentLocation}
              >
                ◎ 현재 위치에서 출발
              </button>

              <input
                placeholder="출발지 직접 입력"
                value={originQuery}
                onChange={(event) =>
                  setOriginQuery(event.target.value)
                }
                onKeyDown={(event) => {
                  if (event.key === 'Enter') {
                    void searchOrigin()
                  }
                }}
              />

              <button onClick={searchOrigin}>
                경로 검색
              </button>
            </div>

            {originName && (
              <p style={{ fontSize: 13, color: '#c6b48f' }}>
                출발: {originName} → 도착: {selected.name}
              </p>
            )}

            {routeLoading && (
              <div className="ps-spot-notice">
                자동차 이동 경로를 계산하고 있습니다.
              </div>
            )}

            {routeError && (
              <div className="ps-spot-notice">
                {routeError}
              </div>
            )}

            {selectedRoute && (
              <>
                <div className="ps-route-metrics">
                  <div>
                    <small>예상 자동차 이동 시간</small>
                    <strong>
                      {formatDuration(selectedRoute.duration)}
                    </strong>
                  </div>

                  <div>
                    <small>이동 거리</small>
                    <strong>
                      {(selectedRoute.distance / 1000).toFixed(1)}
                      {' '}km
                    </strong>
                  </div>
                </div>

                <div className="ps-spots-tabs">
                  {routes.map((route, index) => (
                    <button
                      key={index}
                      className={
                        routeIndex === index ? 'ps-active' : ''
                      }
                      onClick={() => setRouteIndex(index)}
                    >
                      {index === 0
                        ? '추천 경로'
                        : `대체 경로 ${index}`}
                      {' · '}
                      {formatDuration(route.duration)}
                    </button>
                  ))}
                </div>
              </>
            )}

            <div
              ref={mapRef}
              className="ps-spot-map"
            />

            {mapError && (
              <div className="ps-spot-notice">
                {mapError}
              </div>
            )}

            <p style={{
              color: '#9f9685',
              fontSize: 11,
              marginTop: 10,
            }}>
              경로 제공: OSRM / OpenStreetMap.
              실시간 교통 상황은 반영되지 않습니다.
            </p>

            <div className="ps-spots-tabs">
              <a
                href={
                  `https://map.kakao.com/link/to/${encodeURIComponent(selected.name)},${selected.lat},${selected.lon}`
                }
                target="_blank"
                rel="noreferrer"
              >
                카카오맵 길찾기 열기 ↗
              </a>
            </div>
          </div>

          <div className="ps-detail-section">
            <h3>촬영 후기 및 관련 웹사이트</h3>

            <div className="ps-spot-links">
              <a
                href={`https://search.naver.com/search.naver?where=blog&query=${encodeURIComponent(selected.name + ' 사진 촬영 명소')}`}
                target="_blank"
                rel="noreferrer"
              >
                네이버 블로그 촬영 후기 ↗
              </a>

              <a
                href={`https://www.google.com/search?q=${encodeURIComponent(selected.name + ' 사진 촬영 명소')}`}
                target="_blank"
                rel="noreferrer"
              >
                Google 촬영 정보 검색 ↗
              </a>

              <a
                href={`https://www.google.com/search?tbm=isch&q=${encodeURIComponent(selected.name + ' 풍경 사진')}`}
                target="_blank"
                rel="noreferrer"
              >
                촬영 사진 참고하기 ↗
              </a>

              <a
                href={`https://search.daum.net/search?q=${encodeURIComponent(selected.name + ' 출사지')}`}
                target="_blank"
                rel="noreferrer"
              >
                다음 출사지 정보 ↗
              </a>
            </div>
          </div>

          <div className="ps-detail-section">
            <h3>추천 촬영 설정</h3>

            <p style={{
              fontSize: 13,
              color: '#c5b89d',
              lineHeight: 1.9,
            }}>
              {selected.category === '야경'
                ? '삼각대를 사용할 경우 F8 · ISO 100부터 시작하고, 현장 밝기에 맞게 셔터스피드를 조절하세요.'
                : selected.category === '인물'
                ? 'F2.8 · 1/250초 · ISO 100부터 시작하고, 피사체와 배경의 거리를 조절하세요.'
                : 'F8 · ISO 100부터 시작하고, 빛의 방향과 현장 밝기에 맞춰 셔터스피드를 조절하세요.'}
            </p>
          </div>
        </>
      )}
    </section>
  )
}

export default SpotsPage
