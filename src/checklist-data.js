export const checklistData = {
  "sourceSet": [
    {
      "id": "S1",
      "name": "NHS Hospital bag checklist",
      "url": "https://www.nhs.uk/best-start-in-life/pregnancy/preparing-for-labour-and-birth/hospital-bag-checklist/"
    },
    {
      "id": "S2",
      "name": "Parents C-section hospital bag checklist",
      "url": "https://www.parents.com/pregnancy/giving-birth/cesarean/c-section-hospital-bag-checklist/"
    },
    {
      "id": "S3",
      "name": "Parents when to pack hospital bag",
      "url": "https://www.parents.com/pregnancy/giving-birth/preparing-for-labor/pregnant-when-to-pack-your-hospital-bag/"
    },
    {
      "id": "S4",
      "name": "Verywell Family baby hospital delivery checklist",
      "url": "https://www.verywellfamily.com/baby-checklist-what-to-pack-for-hospital-delivery-284588"
    },
    {
      "id": "S5",
      "name": "Glamour hospital bag checklist",
      "url": "https://www.glamour.com/story/hospital-bag-checklist"
    },
    {
      "id": "S6",
      "name": "Parents newborn essentials",
      "url": "https://www.parents.com/baby/gear/registries-buying-guides/essential-baby-gear/"
    },
    {
      "id": "S7",
      "name": "Parents diaper bag checklist",
      "url": "https://www.parents.com/diaper-bag-checklist-8411162"
    },
    {
      "id": "S8",
      "name": "Allure postpartum recovery items",
      "url": "https://www.allure.com/story/best-postpartum-kit-for-mothers"
    }
  ],
  "items": [
    {
      "id": "mom-documents",
      "nameKo": "산모수첩/신분증/입원 서류",
      "importance": "required",
      "categories": [
        "hospital_bag"
      ],
      "conditions": [
        "all"
      ],
      "sourceFrequency": 3,
      "sourceIds": [
        "S1",
        "S2",
        "S5"
      ],
      "summary": "입원 접수와 병원 확인에 필요해요.",
      "detail": "산모수첩, 신분증, 진료카드, 보험 관련 서류, 병원 안내문을 한 폴더에 모아두면 접수할 때 덜 당황해요.",
      "checkTip": "병원에서 요청한 서류가 따로 있는지 확인해 주세요."
    },
    {
      "id": "phone-long-charger",
      "nameKo": "휴대폰/긴 충전 케이블",
      "importance": "required",
      "categories": [
        "hospital_bag",
        "postpartum_center"
      ],
      "conditions": [
        "all"
      ],
      "sourceFrequency": 5,
      "sourceIds": [
        "S1",
        "S2",
        "S3",
        "S5",
        "S7"
      ],
      "summary": "입원 중 연락과 기록에 계속 써요.",
      "detail": "병실 콘센트가 침대에서 멀 수 있어 긴 케이블이나 보조배터리가 편해요. 제왕절개 후에는 움직임이 불편할 수 있어 더 유용해요.",
      "checkTip": "2m 이상 케이블이나 보조배터리를 챙기면 좋아요."
    },
    {
      "id": "toiletries",
      "nameKo": "세면도구",
      "importance": "required",
      "categories": [
        "hospital_bag",
        "postpartum_center"
      ],
      "conditions": [
        "all"
      ],
      "sourceFrequency": 5,
      "sourceIds": [
        "S1",
        "S2",
        "S3",
        "S5",
        "S7"
      ],
      "summary": "입원과 조리원 생활에 기본으로 필요해요.",
      "detail": "칫솔, 치약, 샴푸, 바디워시, 세안제, 빗, 데오드란트, 기초화장품처럼 매일 쓰는 물건을 작은 파우치에 넣어두세요.",
      "checkTip": "병원/조리원 제공 품목을 확인하면 짐을 줄일 수 있어요."
    },
    {
      "id": "comfortable-nursing-clothes",
      "nameKo": "편한 잠옷/수유 가능한 옷",
      "importance": "required",
      "categories": [
        "hospital_bag",
        "postpartum_center"
      ],
      "conditions": [
        "all",
        "breastfeeding",
        "mixed_feeding",
        "c_section"
      ],
      "sourceFrequency": 5,
      "sourceIds": [
        "S1",
        "S2",
        "S3",
        "S5",
        "S8"
      ],
      "summary": "산후 회복과 수유를 편하게 해줘요.",
      "detail": "앞이 열리거나 품이 넉넉한 옷이 좋아요. 제왕절개라면 절개 부위를 누르지 않는 옷을 우선하세요.",
      "checkTip": "병원복 제공 여부와 조리원 세탁 가능 여부를 확인해 주세요."
    },
    {
      "id": "slippers-shower-shoes",
      "nameKo": "슬리퍼/샤워화",
      "importance": "required",
      "categories": [
        "hospital_bag",
        "postpartum_center"
      ],
      "conditions": [
        "all"
      ],
      "sourceFrequency": 3,
      "sourceIds": [
        "S1",
        "S2",
        "S5"
      ],
      "summary": "병실과 샤워실 이동에 필요해요.",
      "detail": "붓기 때문에 발이 불편할 수 있어 신고 벗기 쉬운 슬리퍼가 좋아요. 미끄럼 방지 제품이면 더 안전해요.",
      "checkTip": "조리원 실내화 규정이 있는지 확인해 주세요."
    },
    {
      "id": "maternity-pads",
      "nameKo": "산모패드/오버나이트 생리대",
      "importance": "required",
      "categories": [
        "hospital_bag",
        "postpartum_center"
      ],
      "conditions": [
        "all"
      ],
      "sourceFrequency": 4,
      "sourceIds": [
        "S1",
        "S5",
        "S8",
        "S2"
      ],
      "summary": "출산 후 오로 관리에 필요해요.",
      "detail": "출산 후에는 자연분만과 제왕절개 모두 출혈이 이어질 수 있어 흡수력이 좋은 산모패드나 큰 생리대가 필요해요.",
      "checkTip": "병원 제공량이 충분한지 먼저 확인하면 중복 구매를 줄일 수 있어요."
    },
    {
      "id": "postpartum-underwear",
      "nameKo": "산모용 속옷/일회용 팬티",
      "importance": "required",
      "categories": [
        "hospital_bag",
        "postpartum_center"
      ],
      "conditions": [
        "all",
        "c_section"
      ],
      "sourceFrequency": 3,
      "sourceIds": [
        "S1",
        "S8",
        "S2"
      ],
      "summary": "산모패드를 고정하고 회복 중 편해요.",
      "detail": "출산 직후에는 넉넉하고 편한 속옷이 좋아요. 제왕절개라면 절개 부위를 누르지 않는 하이웨이스트나 메쉬 팬티를 추천해요.",
      "checkTip": "병원에서 메쉬 팬티를 제공하는지 확인해 주세요."
    },
    {
      "id": "nursing-bra-pads",
      "nameKo": "수유브라/수유패드",
      "importance": "required",
      "categories": [
        "hospital_bag",
        "postpartum_center",
        "feeding"
      ],
      "conditions": [
        "breastfeeding",
        "mixed_feeding"
      ],
      "sourceFrequency": 4,
      "sourceIds": [
        "S1",
        "S5",
        "S6",
        "S8"
      ],
      "summary": "모유 또는 혼합 수유 계획이면 우선 챙겨요.",
      "detail": "수유 접근이 쉬운 브라와 샘 방지 패드는 초반 수유와 유즙 분비에 도움이 돼요.",
      "checkTip": "모유 계획이 미정이어도 1세트 정도는 있으면 대응이 쉬워요."
    },
    {
      "id": "water-bottle-snacks",
      "nameKo": "물병/간식",
      "importance": "optional",
      "categories": [
        "hospital_bag",
        "postpartum_center"
      ],
      "conditions": [
        "all"
      ],
      "sourceFrequency": 4,
      "sourceIds": [
        "S1",
        "S2",
        "S3",
        "S7"
      ],
      "summary": "대기와 회복 중 편의성이 커요.",
      "detail": "빨대가 있는 물병은 누워 있거나 움직이기 불편할 때 편해요. 간식은 보호자와 함께 먹기 좋은 소포장으로 준비하세요.",
      "checkTip": "수술 예정이면 금식 시간 안내를 병원 기준으로 따라야 해요."
    },
    {
      "id": "lip-balm-hair-tie",
      "nameKo": "립밤/머리끈",
      "importance": "optional",
      "categories": [
        "hospital_bag"
      ],
      "conditions": [
        "all"
      ],
      "sourceFrequency": 3,
      "sourceIds": [
        "S1",
        "S2",
        "S7"
      ],
      "summary": "작지만 분만과 입원 중 자주 찾게 돼요.",
      "detail": "건조한 병실과 긴 대기 시간에 립밤이 유용하고, 머리끈은 분만과 수유 때 편해요.",
      "checkTip": "작은 파우치에 넣어 침대 옆에 두면 좋아요."
    },
    {
      "id": "personal-medicine",
      "nameKo": "개인 복용약",
      "importance": "required",
      "categories": [
        "hospital_bag"
      ],
      "conditions": [
        "all"
      ],
      "sourceFrequency": 2,
      "sourceIds": [
        "S1",
        "S7"
      ],
      "summary": "평소 복용 중인 약은 의료진 확인이 필요해요.",
      "detail": "복용 중인 약과 영양제가 있다면 목록을 정리하고, 실제 복용은 병원 지시에 따라야 해요.",
      "checkTip": "약 이름과 용량을 메모해 두세요."
    },
    {
      "id": "glasses",
      "nameKo": "안경/렌즈용품",
      "importance": "required",
      "categories": [
        "hospital_bag"
      ],
      "conditions": [
        "all",
        "c_section"
      ],
      "sourceFrequency": 3,
      "sourceIds": [
        "S1",
        "S2",
        "S3"
      ],
      "summary": "렌즈 사용자라면 안경을 꼭 챙겨요.",
      "detail": "제왕절개나 응급 상황에서는 렌즈 제거가 필요할 수 있어 안경이 있으면 안전하고 편해요.",
      "checkTip": "렌즈 케이스와 보존액도 함께 챙기세요."
    },
    {
      "id": "csection-loose-bottoms",
      "nameKo": "제왕절개용 넉넉한 하의",
      "importance": "required",
      "categories": [
        "hospital_bag",
        "postpartum_center"
      ],
      "conditions": [
        "c_section"
      ],
      "sourceFrequency": 2,
      "sourceIds": [
        "S2",
        "S8"
      ],
      "summary": "절개 부위를 누르지 않는 옷이 좋아요.",
      "detail": "제왕절개 후에는 지퍼나 허리밴드가 절개 부위에 닿으면 불편할 수 있어 넉넉한 원피스나 하이웨이스트 하의를 추천해요.",
      "checkTip": "퇴원복도 같은 기준으로 준비하세요."
    },
    {
      "id": "csection-belly-band",
      "nameKo": "복대/복부 지지대",
      "importance": "optional",
      "categories": [
        "hospital_bag",
        "postpartum_center"
      ],
      "conditions": [
        "c_section"
      ],
      "sourceFrequency": 1,
      "sourceIds": [
        "S8"
      ],
      "summary": "제왕절개 회복 때 도움이 될 수 있어요.",
      "detail": "기상과 이동 시 복부 지지가 편할 수 있지만, 착용 여부는 의료진에게 확인하는 것이 좋아요.",
      "checkTip": "병원에서 권하는 제품이나 착용 시점을 먼저 확인하세요."
    },
    {
      "id": "vaginal-perineal-care",
      "nameKo": "회음부 케어 용품",
      "importance": "required",
      "categories": [
        "hospital_bag",
        "postpartum_center"
      ],
      "conditions": [
        "vaginal_birth"
      ],
      "sourceFrequency": 2,
      "sourceIds": [
        "S8",
        "S5"
      ],
      "summary": "자연분만 후 통증과 위생 관리에 도움돼요.",
      "detail": "회음부 세척병, 아이스팩, 위치하젤 패드, 좌욕/스프레이 등은 자연분만 후 붓기와 따가움을 줄이는 데 도움이 될 수 있어요.",
      "checkTip": "병원 제공 여부와 사용 가능 시점을 확인해 주세요."
    },
    {
      "id": "baby-car-seat",
      "nameKo": "신생아 카시트",
      "importance": "required",
      "categories": [
        "hospital_bag",
        "home"
      ],
      "conditions": [
        "all"
      ],
      "sourceFrequency": 5,
      "sourceIds": [
        "S1",
        "S3",
        "S4",
        "S6",
        "S5"
      ],
      "summary": "퇴원 이동에 꼭 필요해요.",
      "detail": "퇴원 전 차량에 설치해 두고 사용법을 익혀두세요. 두꺼운 외투를 입힌 채 카시트를 채우면 안전하지 않을 수 있어요.",
      "checkTip": "출산 전에 설치와 각도, 하네스 조절을 연습해 주세요."
    },
    {
      "id": "baby-going-home-outfit",
      "nameKo": "아기 퇴원복",
      "importance": "required",
      "categories": [
        "hospital_bag"
      ],
      "conditions": [
        "all"
      ],
      "sourceFrequency": 3,
      "sourceIds": [
        "S1",
        "S3",
        "S4"
      ],
      "summary": "퇴원할 때 입힐 옷이에요.",
      "detail": "계절에 맞고 갈아입히기 쉬운 옷으로 준비하세요. 탯줄 부위가 불편하지 않은 디자인이 좋아요.",
      "checkTip": "사진용 옷보다 입히기 쉬운 옷을 우선하세요."
    },
    {
      "id": "baby-clothes",
      "nameKo": "배냇저고리/바디수트/내의",
      "importance": "required",
      "categories": [
        "hospital_bag",
        "home"
      ],
      "conditions": [
        "all"
      ],
      "sourceFrequency": 4,
      "sourceIds": [
        "S1",
        "S4",
        "S5",
        "S6"
      ],
      "summary": "신생아 기본 옷으로 여러 벌 필요해요.",
      "detail": "토하거나 기저귀가 새는 일이 잦아 여벌이 필요해요. 집에서는 세탁 주기에 맞춰 적정 수량을 준비하세요.",
      "checkTip": "신생아 사이즈와 0-3개월 사이즈를 섞어 준비하면 좋아요."
    },
    {
      "id": "baby-hat-socks-mittens",
      "nameKo": "아기 모자/양말/손싸개",
      "importance": "required",
      "categories": [
        "hospital_bag",
        "home",
        "seasonal"
      ],
      "conditions": [
        "all",
        "winter"
      ],
      "sourceFrequency": 3,
      "sourceIds": [
        "S1",
        "S4",
        "S5"
      ],
      "summary": "체온 유지와 긁힘 방지에 도움돼요.",
      "detail": "신생아는 체온 조절이 서툴 수 있어 계절에 맞춰 모자와 양말을 준비하세요. 손싸개는 긁힘 방지에 쓸 수 있어요.",
      "checkTip": "병원에서 모자를 제공하는 경우도 있어요."
    },
    {
      "id": "diapers",
      "nameKo": "신생아 기저귀",
      "importance": "required",
      "categories": [
        "hospital_bag",
        "home"
      ],
      "conditions": [
        "all"
      ],
      "sourceFrequency": 5,
      "sourceIds": [
        "S1",
        "S4",
        "S5",
        "S6",
        "S7"
      ],
      "summary": "입원과 집에서 모두 기본으로 필요해요.",
      "detail": "병원에서 제공하는 경우가 많지만 집에서는 충분히 필요해요. 신생아는 하루에도 여러 번 기저귀를 갈아요.",
      "checkTip": "병원/조리원 제공 여부와 아기 체중에 맞는 사이즈를 확인하세요."
    },
    {
      "id": "wipes-cotton",
      "nameKo": "물티슈/탈지면",
      "importance": "required",
      "categories": [
        "hospital_bag",
        "home"
      ],
      "conditions": [
        "all"
      ],
      "sourceFrequency": 4,
      "sourceIds": [
        "S1",
        "S6",
        "S7",
        "S4"
      ],
      "summary": "기저귀 교체와 간단한 닦임에 필요해요.",
      "detail": "신생아 피부가 민감할 수 있어 무향 제품이나 병원에서 권하는 방식으로 준비하세요.",
      "checkTip": "조리원에서 특정 제품을 제공하는지 확인해 주세요."
    },
    {
      "id": "swaddle-blanket",
      "nameKo": "속싸개/담요/스와들",
      "importance": "required",
      "categories": [
        "hospital_bag",
        "home"
      ],
      "conditions": [
        "all"
      ],
      "sourceFrequency": 5,
      "sourceIds": [
        "S1",
        "S4",
        "S5",
        "S6",
        "S7"
      ],
      "summary": "안정감과 이동, 수유 보조에 자주 써요.",
      "detail": "얇은 속싸개나 머슬린 담요는 수유, 트림, 외출, 사진 촬영에도 활용돼요. 수면 중에는 안전 수면 기준을 우선하세요.",
      "checkTip": "잠자리에는 느슨한 담요를 두지 않는 것이 좋아요."
    },
    {
      "id": "burp-cloths-muslin",
      "nameKo": "손수건/거즈/머슬린",
      "importance": "required",
      "categories": [
        "hospital_bag",
        "home",
        "feeding"
      ],
      "conditions": [
        "all"
      ],
      "sourceFrequency": 3,
      "sourceIds": [
        "S1",
        "S6",
        "S7"
      ],
      "summary": "수유와 트림, 침 닦기에 자주 써요.",
      "detail": "수유 후 토하거나 침을 흘릴 때 자주 사용해 여러 장 있으면 좋아요.",
      "checkTip": "세탁이 쉬운 소재로 준비하세요."
    },
    {
      "id": "bottles",
      "nameKo": "젖병",
      "importance": "required",
      "categories": [
        "feeding",
        "home",
        "postpartum_center"
      ],
      "conditions": [
        "formula",
        "mixed_feeding"
      ],
      "sourceFrequency": 3,
      "sourceIds": [
        "S4",
        "S5",
        "S6"
      ],
      "summary": "분유 또는 혼합 수유 계획이면 필요해요.",
      "detail": "아기마다 맞는 젖꼭지가 다를 수 있어 처음부터 너무 많이 사기보다 소량으로 시작하는 편이 좋아요.",
      "checkTip": "병원/조리원 젖병 제공 정책을 확인해 주세요."
    },
    {
      "id": "formula",
      "nameKo": "분유",
      "importance": "required",
      "categories": [
        "feeding",
        "home",
        "postpartum_center"
      ],
      "conditions": [
        "formula",
        "mixed_feeding"
      ],
      "sourceFrequency": 2,
      "sourceIds": [
        "S4",
        "S7"
      ],
      "summary": "분유 또는 혼합 수유 계획이면 준비해요.",
      "detail": "병원과 조리원에서 제공하는 브랜드가 다를 수 있어, 집에서 쓸 제품은 소아과나 병원 안내를 참고해 정하세요.",
      "checkTip": "신생아용인지 확인하고 개봉 후 보관법을 지켜주세요."
    },
    {
      "id": "bottle-cleaning",
      "nameKo": "젖병솔/세제/소독 용품",
      "importance": "required",
      "categories": [
        "feeding",
        "home"
      ],
      "conditions": [
        "formula",
        "mixed_feeding",
        "breastfeeding"
      ],
      "sourceFrequency": 1,
      "sourceIds": [
        "S6"
      ],
      "summary": "젖병과 유축 용품 세척에 필요해요.",
      "detail": "분유 수유뿐 아니라 유축을 할 때도 세척과 소독 동선이 필요해요.",
      "checkTip": "소독 방식은 제품 설명과 병원 안내를 따르세요."
    },
    {
      "id": "nursing-pillow",
      "nameKo": "수유쿠션",
      "importance": "optional",
      "categories": [
        "feeding",
        "home",
        "postpartum_center"
      ],
      "conditions": [
        "breastfeeding",
        "mixed_feeding"
      ],
      "sourceFrequency": 2,
      "sourceIds": [
        "S4",
        "S5"
      ],
      "summary": "수유 자세를 잡는 데 도움돼요.",
      "detail": "초반 수유 시간이 길어질 수 있어 팔과 허리를 지지해 주면 편해요. 조리원에 비치된 경우도 많아요.",
      "checkTip": "조리원 제공 여부를 확인하세요."
    },
    {
      "id": "breast-pump",
      "nameKo": "유축기",
      "importance": "optional",
      "categories": [
        "feeding",
        "home"
      ],
      "conditions": [
        "breastfeeding",
        "mixed_feeding"
      ],
      "sourceFrequency": 2,
      "sourceIds": [
        "S5",
        "S6"
      ],
      "summary": "모유 수유 상황에 따라 필요할 수 있어요.",
      "detail": "젖몸살 완화, 수유량 조절, 보호자 수유 준비 등에 도움이 될 수 있어요. 처음부터 고가 제품을 사기보다 대여나 조리원 사용 가능 여부를 확인하세요.",
      "checkTip": "조리원 유축기 사용 가능 여부를 확인하세요."
    },
    {
      "id": "milk-storage-bags",
      "nameKo": "모유저장팩",
      "importance": "optional",
      "categories": [
        "feeding",
        "home"
      ],
      "conditions": [
        "breastfeeding",
        "mixed_feeding"
      ],
      "sourceFrequency": 1,
      "sourceIds": [
        "S8"
      ],
      "summary": "유축 모유 보관이 필요할 때 써요.",
      "detail": "유축을 자주 하거나 복귀/외출 계획이 있으면 준비하면 좋아요.",
      "checkTip": "보관 시간과 해동 기준은 의료진/제품 안내를 따르세요."
    },
    {
      "id": "nipple-cream",
      "nameKo": "젖꼭지 크림",
      "importance": "optional",
      "categories": [
        "feeding",
        "hospital_bag",
        "home"
      ],
      "conditions": [
        "breastfeeding",
        "mixed_feeding"
      ],
      "sourceFrequency": 3,
      "sourceIds": [
        "S5",
        "S6",
        "S8"
      ],
      "summary": "초기 수유 통증 관리에 도움될 수 있어요.",
      "detail": "수유나 유축 초반에 피부가 민감해질 수 있어 보습과 보호용으로 준비하면 좋아요.",
      "checkTip": "수유 전 닦아야 하는 제품인지 확인하세요."
    },
    {
      "id": "safe-sleep-space",
      "nameKo": "아기침대/요람과 단단한 매트리스",
      "importance": "required",
      "categories": [
        "home"
      ],
      "conditions": [
        "all"
      ],
      "sourceFrequency": 2,
      "sourceIds": [
        "S6",
        "S4"
      ],
      "summary": "집에서 안전하게 재우기 위한 기본 준비예요.",
      "detail": "아기는 단단한 매트리스가 있는 안전한 잠자리에서 재우고, 베개·두꺼운 이불·인형은 두지 않는 것이 좋아요.",
      "checkTip": "침구 세트보다 안전한 수면 공간을 우선하세요."
    },
    {
      "id": "crib-sheets-mattress-pad",
      "nameKo": "핏시트/방수패드",
      "importance": "required",
      "categories": [
        "home"
      ],
      "conditions": [
        "all"
      ],
      "sourceFrequency": 1,
      "sourceIds": [
        "S6"
      ],
      "summary": "아기 잠자리 세탁과 관리를 쉽게 해줘요.",
      "detail": "기저귀가 새거나 토할 수 있어 여벌 시트가 있으면 밤중 교체가 쉬워요.",
      "checkTip": "매트리스에 꼭 맞는 시트를 사용하세요."
    },
    {
      "id": "sleep-sack",
      "nameKo": "수면조끼/슬립색",
      "importance": "optional",
      "categories": [
        "home",
        "seasonal"
      ],
      "conditions": [
        "all",
        "winter"
      ],
      "sourceFrequency": 1,
      "sourceIds": [
        "S6"
      ],
      "summary": "느슨한 이불 대신 쓸 수 있어요.",
      "detail": "잠자리에는 느슨한 담요보다 몸에 입히는 수면조끼가 안전 수면에 더 적합할 수 있어요.",
      "checkTip": "계절과 실내 온도에 맞는 두께를 고르세요."
    },
    {
      "id": "baby-bath-tub",
      "nameKo": "아기욕조",
      "importance": "required",
      "categories": [
        "home"
      ],
      "conditions": [
        "all"
      ],
      "sourceFrequency": 1,
      "sourceIds": [
        "S6"
      ],
      "summary": "집에서 목욕시킬 때 필요해요.",
      "detail": "신생아 목욕이 익숙하지 않을 때 아기욕조가 있으면 자세를 잡기 쉬워요.",
      "checkTip": "탯줄이 떨어지기 전 목욕 방식은 병원 안내를 따르세요."
    },
    {
      "id": "baby-wash",
      "nameKo": "베이비워시/샴푸",
      "importance": "required",
      "categories": [
        "home"
      ],
      "conditions": [
        "all"
      ],
      "sourceFrequency": 1,
      "sourceIds": [
        "S6"
      ],
      "summary": "아기 피부에 맞는 세정제가 필요해요.",
      "detail": "신생아 피부는 민감할 수 있어 아기 전용 순한 제품을 준비하세요.",
      "checkTip": "향이 강한 제품은 피하는 편이 좋아요."
    },
    {
      "id": "baby-towels-washcloths",
      "nameKo": "아기 타월/목욕 손수건",
      "importance": "required",
      "categories": [
        "home"
      ],
      "conditions": [
        "all"
      ],
      "sourceFrequency": 1,
      "sourceIds": [
        "S6"
      ],
      "summary": "목욕 후 닦고 감싸는 데 필요해요.",
      "detail": "부드럽고 흡수력이 좋은 타월과 손수건을 준비하세요.",
      "checkTip": "세탁 후 먼지가 적은 소재가 좋아요."
    },
    {
      "id": "thermometer",
      "nameKo": "아기 체온계",
      "importance": "required",
      "categories": [
        "home"
      ],
      "conditions": [
        "all"
      ],
      "sourceFrequency": 1,
      "sourceIds": [
        "S6"
      ],
      "summary": "열이 날 때 확인하는 기본 안전용품이에요.",
      "detail": "신생아는 컨디션 변화를 말로 표현할 수 없어 체온계가 꼭 필요해요. 발열 기준과 대처는 소아과 안내를 따르세요.",
      "checkTip": "사용법을 미리 익혀두세요."
    },
    {
      "id": "baby-nail-clipper",
      "nameKo": "아기 손톱가위/손톱깎이",
      "importance": "required",
      "categories": [
        "home",
        "hospital_bag"
      ],
      "conditions": [
        "all"
      ],
      "sourceFrequency": 2,
      "sourceIds": [
        "S4",
        "S6"
      ],
      "summary": "아기가 얼굴을 긁지 않도록 관리해요.",
      "detail": "신생아 손톱은 빨리 자라서 얼굴을 긁을 수 있어요. 아기 전용 제품을 쓰면 더 안전해요.",
      "checkTip": "잠들었을 때 자르면 움직임이 적어 편해요."
    },
    {
      "id": "nasal-aspirator",
      "nameKo": "콧물흡입기",
      "importance": "optional",
      "categories": [
        "home"
      ],
      "conditions": [
        "all"
      ],
      "sourceFrequency": 1,
      "sourceIds": [
        "S6"
      ],
      "summary": "코막힘이 있을 때 도움이 될 수 있어요.",
      "detail": "신생아는 코가 막히면 불편해할 수 있어 필요 시 사용할 수 있어요.",
      "checkTip": "사용 전 소아과나 제품 안내를 확인하세요."
    },
    {
      "id": "diaper-cream",
      "nameKo": "기저귀크림",
      "importance": "optional",
      "categories": [
        "home",
        "diaper_bag"
      ],
      "conditions": [
        "all"
      ],
      "sourceFrequency": 2,
      "sourceIds": [
        "S7",
        "S8"
      ],
      "summary": "기저귀 발진이 생겼을 때 도움돼요.",
      "detail": "엉덩이가 빨갛게 올라오거나 오래 외출할 때 대비용으로 있으면 좋아요.",
      "checkTip": "심한 발진은 소아과에 문의하세요."
    },
    {
      "id": "diaper-bag",
      "nameKo": "기저귀가방",
      "importance": "optional",
      "categories": [
        "diaper_bag",
        "home"
      ],
      "conditions": [
        "all"
      ],
      "sourceFrequency": 2,
      "sourceIds": [
        "S6",
        "S7"
      ],
      "summary": "외출 준비물을 한 번에 챙기기 좋아요.",
      "detail": "기저귀, 물티슈, 여벌옷, 수유용품, 비닐봉투, 보호자 물품을 구분해서 넣기 좋으면 외출이 편해요.",
      "checkTip": "내부 수납이 많은 가벼운 가방이 좋아요."
    },
    {
      "id": "plastic-bags",
      "nameKo": "비닐봉투/지퍼백",
      "importance": "optional",
      "categories": [
        "diaper_bag",
        "home"
      ],
      "conditions": [
        "all"
      ],
      "sourceFrequency": 1,
      "sourceIds": [
        "S7"
      ],
      "summary": "젖은 옷이나 사용한 기저귀를 담기 좋아요.",
      "detail": "외출 중 오염된 옷, 손수건, 기저귀를 분리해 담을 때 유용해요.",
      "checkTip": "냄새 차단 봉투도 선택지예요."
    },
    {
      "id": "winter-baby-outerwear",
      "nameKo": "겨울 외출담요/우주복",
      "importance": "required",
      "categories": [
        "seasonal",
        "home",
        "hospital_bag"
      ],
      "conditions": [
        "winter"
      ],
      "sourceFrequency": 2,
      "sourceIds": [
        "S1",
        "S4"
      ],
      "summary": "겨울 출산이면 퇴원과 외출 때 필요해요.",
      "detail": "추운 날씨에는 외출담요나 우주복이 필요할 수 있어요. 단, 카시트 하네스 아래에는 두꺼운 외투를 입히지 않는 것이 좋아요.",
      "checkTip": "카시트에는 얇게 입히고 위에 담요를 덮는 방식이 안전해요."
    },
    {
      "id": "summer-light-clothes",
      "nameKo": "여름용 얇은 옷/얇은 속싸개",
      "importance": "required",
      "categories": [
        "seasonal",
        "home",
        "hospital_bag"
      ],
      "conditions": [
        "summer"
      ],
      "sourceFrequency": 1,
      "sourceIds": [
        "S1"
      ],
      "summary": "더운 계절에는 얇고 통기성 좋은 준비물이 좋아요.",
      "detail": "여름에는 얇은 옷과 속싸개를 기본으로 준비하고, 병원/조리원 냉방에 대비해 가벼운 겉싸개도 있으면 좋아요.",
      "checkTip": "실내 냉방과 외부 기온을 함께 고려하세요."
    }
  ]
};
