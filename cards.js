/*
 * Korea Pointing Cards — card data (cards.js)
 * ------------------------------------------------------------
 * Pure static data. No network, no build step.
 * Layout of one card:
 *   { id, cat, ko, en, ja, zh, romaja, flag? }
 *   - ko     : the big Korean text shown to staff (main)
 *   - en/ja/zh : meaning/translation shown in small text for the traveler
 *   - romaja : romanised Korean pronunciation (Revised Romanization)
 *   - flag   : "allergy" adds the Korean allergy notice in Show Staff mode
 *
 * UI languages: en (default), ja (日本語), zh (繁體中文)
 * Korean text is always the staff-facing content on each card.
 * Verified / edited: 2026-12-31
 */
(function () {
  "use strict";

  var DATA = {
    meta: {
      name: "Korea Pointing Cards",
      version: 1,
      updated: "2026-12-31",
      defaultLang: "en",
      languages: ["en", "ja", "zh"]
    },

    categories: [
      {
        id: "basic",
        icon: "🖐️",
        ko: "기본 표현",
        en: "Essentials",
        ja: "基本フレーズ",
        zh: "基本用語"
      },
      {
        id: "restaurant",
        icon: "🍽️",
        ko: "식당 주문·요청",
        en: "Restaurant",
        ja: "レストラン",
        zh: "餐廳"
      },
      {
        id: "allergy",
        icon: "⚠️",
        ko: "알레르기·식이 제한",
        en: "Allergies & Diet",
        ja: "アレルギー・食事制限",
        zh: "過敏與飲食限制"
      },
      {
        id: "shopping",
        icon: "🛍️",
        ko: "쇼핑·택스리펀",
        en: "Shopping & Tax Refund",
        ja: "ショッピング・免税還付",
        zh: "購物與退稅"
      },
      {
        id: "cafe",
        icon: "☕",
        ko: "카페·편의점",
        en: "Cafe & Convenience Store",
        ja: "カフェ・コンビニ",
        zh: "咖啡廳與便利商店"
      },
      {
        id: "transport",
        icon: "🚕",
        ko: "교통·택시",
        en: "Transport & Taxi",
        ja: "交通・タクシー",
        zh: "交通與計程車"
      },
      {
        id: "pharmacy",
        icon: "💊",
        ko: "약국·응급",
        en: "Pharmacy & Emergency",
        ja: "薬局・救急",
        zh: "藥局與緊急狀況"
      }
    ],

    cards: [
      /* ---------------- basic : 기본 표현 ---------------- */
      {
        id: "basic-01", cat: "basic",
        ko: "안녕하세요.",
        en: "Hello.",
        ja: "こんにちは。",
        zh: "你好。",
        romaja: "Annyeonghaseyo"
      },
      {
        id: "basic-02", cat: "basic",
        ko: "감사합니다.",
        en: "Thank you.",
        ja: "ありがとうございます。",
        zh: "謝謝。",
        romaja: "Gamsahamnida"
      },
      {
        id: "basic-03", cat: "basic",
        ko: "실례합니다.",
        en: "Excuse me.",
        ja: "すみません。",
        zh: "不好意思。",
        romaja: "Sillyehamnida"
      },
      {
        id: "basic-04", cat: "basic",
        ko: "영어 하실 수 있나요?",
        en: "Can you speak English?",
        ja: "英語は話せますか？",
        zh: "你會說英語嗎？",
        romaja: "Yeong-eo hasil su innayo?"
      },
      {
        id: "basic-05", cat: "basic",
        ko: "천천히 말씀해 주세요.",
        en: "Could you speak slowly, please?",
        ja: "ゆっくり話してください。",
        zh: "請說慢一點。",
        romaja: "Cheoncheonhi malsseumhae juseyo"
      },
      {
        id: "basic-06", cat: "basic",
        ko: "여기에 적어 주세요.",
        en: "Could you write it down here, please?",
        ja: "ここに書いてください。",
        zh: "請寫在這裡。",
        romaja: "Yeogie jeogeo juseyo"
      },
      {
        id: "basic-07", cat: "basic",
        ko: "화장실이 어디예요?",
        en: "Where is the restroom?",
        ja: "トイレはどこですか？",
        zh: "洗手間在哪裡？",
        romaja: "Hwajangsiri eodiyeyo?"
      },
      {
        id: "basic-08", cat: "basic",
        ko: "사진 좀 찍어 주세요.",
        en: "Could you take a photo for us, please?",
        ja: "写真を撮ってもらえますか？",
        zh: "可以幫我們拍張照嗎？",
        romaja: "Sajin jom jjigeo juseyo"
      },
      {
        id: "basic-09", cat: "basic",
        ko: "이거 뭐라고 써 있어요?",
        en: "What does it say here?",
        ja: "ここに何と書いてありますか？",
        zh: "這裡寫的是什麼？",
        romaja: "Igeo mworago sseo isseoyo?"
      },

      /* ---------------- restaurant : 식당 주문·요청 ---------------- */
      {
        id: "rest-01", cat: "restaurant",
        ko: "물 한 잔 주세요.",
        en: "A glass of water, please.",
        ja: "お水を一杯ください。",
        zh: "請給我一杯水。",
        romaja: "Mul han jan juseyo"
      },
      {
        id: "rest-02", cat: "restaurant",
        ko: "물 좀 더 주세요.",
        en: "More water, please.",
        ja: "お水をもう少しください。",
        zh: "請再給我一些水。",
        romaja: "Mul jom deo juseyo"
      },
      {
        id: "rest-03", cat: "restaurant",
        ko: "앞접시 좀 주세요.",
        en: "Could we have some small plates, please?",
        ja: "小皿をください。",
        zh: "請給我們一些小盤子。",
        romaja: "Apjeopsi jom juseyo"
      },
      {
        id: "rest-04", cat: "restaurant",
        ko: "이거 포장해 주세요.",
        en: "This one to go, please.",
        ja: "これを持ち帰りでお願いします。",
        zh: "這個請幫我打包。",
        romaja: "Igeo pojanghae juseyo"
      },
      {
        id: "rest-05", cat: "restaurant",
        ko: "덜 맵게 해 주세요.",
        en: "Less spicy, please.",
        ja: "辛さ控えめでお願いします。",
        zh: "請做少辣一點。",
        romaja: "Deol maepge hae juseyo"
      },
      {
        id: "rest-06", cat: "restaurant",
        ko: "안 맵게 해 주세요.",
        en: "Not spicy at all, please.",
        ja: "辛くしないでください。",
        zh: "請做成完全不辣。",
        romaja: "An maepge hae juseyo"
      },
      {
        id: "rest-07", cat: "restaurant",
        ko: "소스는 따로 주세요.",
        en: "Sauce on the side, please.",
        ja: "ソースは別にしてください。",
        zh: "醬料請另外放。",
        romaja: "Soseuneun ttaro juseyo"
      },
      {
        id: "rest-08", cat: "restaurant",
        ko: "여기요!",
        en: "Excuse me! (calling a server)",
        ja: "すみません！",
        zh: "不好意思！（叫服務人員）",
        romaja: "Yeogiyo!"
      },
      {
        id: "rest-09", cat: "restaurant",
        ko: "메뉴 추천해 주세요.",
        en: "What do you recommend?",
        ja: "おすすめを教えてください。",
        zh: "請推薦菜色。",
        romaja: "Menyu chucheonhae juseyo"
      },
      {
        id: "rest-10", cat: "restaurant",
        ko: "1인분만 주세요.",
        en: "Just one portion, please.",
        ja: "一人前だけください。",
        zh: "請給我一人的份量。",
        romaja: "Il-inbun-man juseyo"
      },
      {
        id: "rest-11", cat: "restaurant",
        ko: "물은 셀프인가요?",
        en: "Is water self-service?",
        ja: "お水はセルフですか？",
        zh: "水是自取的嗎？",
        romaja: "Mureun selpeuingayo?"
      },
      {
        id: "rest-12", cat: "restaurant",
        ko: "계산서 주세요.",
        en: "The bill, please.",
        ja: "お会計をお願いします。",
        zh: "請給我帳單。",
        romaja: "Gyesanseo juseyo"
      },
      {
        id: "rest-13", cat: "restaurant",
        ko: "카드로 계산할게요.",
        en: "I'll pay by card.",
        ja: "カードで払います。",
        zh: "我要用信用卡付款。",
        romaja: "Kadeuro gyesanhalgeyo"
      },
      {
        id: "rest-14", cat: "restaurant",
        ko: "이거 뭐예요?",
        en: "What is this?",
        ja: "これは何ですか？",
        zh: "這是什麼？",
        romaja: "Igeo mwoyeyo?"
      },

      /* ---------------- allergy : 알레르기·식이 제한 ---------------- */
      {
        id: "aller-01", cat: "allergy", flag: "allergy",
        ko: "저는 땅콩 알레르기가 있어요. 땅콩이 들어갔나요?",
        en: "I'm allergic to peanuts. Does this contain peanuts?",
        ja: "ピーナッツアレルギーがあります。ピーナッツは入っていますか？",
        zh: "我對花生過敏。這個含有花生嗎？",
        romaja: "Jeoneun ttangkong allereugiga isseoyo. Ttangkongi deureogannayo?"
      },
      {
        id: "aller-02", cat: "allergy", flag: "allergy",
        ko: "갑각류 알레르기가 있어요. 새우나 게가 들어갔나요?",
        en: "I'm allergic to shellfish. Does this contain shrimp or crab?",
        ja: "甲殻類アレルギーがあります。エビやカニは入っていますか？",
        zh: "我對甲殼類過敏。這個含有蝦或蟹嗎？",
        romaja: "Gapgangnyu allereugiga isseoyo. Saeuna ge-ga deureogannayo?"
      },
      {
        id: "aller-03", cat: "allergy", flag: "allergy",
        ko: "계란 알레르기가 있어요. 계란이 들어갔나요?",
        en: "I'm allergic to eggs. Does this contain egg?",
        ja: "卵アレルギーがあります。卵は入っていますか？",
        zh: "我對蛋過敏。這個含有蛋嗎？",
        romaja: "Gyeran allereugiga isseoyo. Gyerani deureogannayo?"
      },
      {
        id: "aller-04", cat: "allergy", flag: "allergy",
        ko: "우유 알레르기가 있어요. 유제품이 들어갔나요?",
        en: "I'm allergic to milk. Does this contain dairy?",
        ja: "牛乳アレルギーがあります。乳製品は入っていますか？",
        zh: "我對牛奶過敏。這個含有乳製品嗎？",
        romaja: "Uyu allereugiga isseoyo. Yujepumi deureogannayo?"
      },
      {
        id: "aller-05", cat: "allergy", flag: "allergy",
        ko: "밀가루 알레르기가 있어요. 밀이 들어갔나요?",
        en: "I'm allergic to wheat. Does this contain wheat?",
        ja: "小麦アレルギーがあります。小麦は入っていますか？",
        zh: "我對小麥過敏。這個含有小麥嗎？",
        romaja: "Milgaru allereugiga isseoyo. Miri deureogannayo?"
      },
      {
        id: "aller-06", cat: "allergy", flag: "allergy",
        ko: "견과류 알레르기가 있어요. 견과류가 들어갔나요?",
        en: "I'm allergic to tree nuts. Does this contain nuts?",
        ja: "ナッツアレルギーがあります。ナッツは入っていますか？",
        zh: "我對堅果過敏。這個含有堅果嗎？",
        romaja: "Gyeongwaryu allereugiga isseoyo. Gyeongwaryuga deureogannayo?"
      },
      {
        id: "aller-07", cat: "allergy", flag: "allergy",
        ko: "돼지고기를 못 먹어요. 돼지고기가 들어갔나요?",
        en: "I can't eat pork. Does this contain pork?",
        ja: "豚肉が食べられません。豚肉は入っていますか？",
        zh: "我不能吃豬肉。這個含有豬肉嗎？",
        romaja: "Dwaejigogireul mot meogeoyo. Dwaejigogiga deureogannayo?"
      },
      {
        id: "aller-08", cat: "allergy", flag: "allergy",
        ko: "소고기를 못 먹어요. 소고기가 들어갔나요?",
        en: "I can't eat beef. Does this contain beef?",
        ja: "牛肉が食べられません。牛肉は入っていますか？",
        zh: "我不能吃牛肉。這個含有牛肉嗎？",
        romaja: "Sogogireul mot meogeoyo. Sogogiga deureogannayo?"
      },
      {
        id: "aller-09", cat: "allergy", flag: "allergy",
        ko: "저는 채식주의자예요. 고기·생선이 없나요?",
        en: "I'm vegetarian. Is there anything without meat or fish?",
        ja: "ベジタリアンです。肉や魚を使わない料理はありますか？",
        zh: "我吃素。有不含肉和魚的餐點嗎？",
        romaja: "Jeoneun chaesikjuuijayeyo. Gogi saengseoni eomnayo?"
      },
      {
        id: "aller-10", cat: "allergy", flag: "allergy",
        ko: "비건이에요. 고기·생선·달걀·유제품·꿀을 먹지 않아요.",
        en: "I'm vegan. I don't eat meat, fish, eggs, dairy or honey.",
        ja: "ビーガンです。肉・魚・卵・乳製品・はちみつは食べられません。",
        zh: "我是純素者。不吃肉、魚、蛋、乳製品和蜂蜜。",
        romaja: "Bigeonieyo. Gogi saengseon dalgyal yujepum kkureul meokji anayo."
      },
      {
        id: "aller-11", cat: "allergy", flag: "allergy",
        ko: "고기나 생선 육수가 들어갔나요?",
        en: "Does it contain meat or fish broth?",
        ja: "肉や魚の出汁は入っていますか？",
        zh: "這個含有肉湯或魚湯嗎？",
        romaja: "Gogina saengseon yuksuga deureogannayo?"
      },
      {
        id: "aller-12", cat: "allergy", flag: "allergy",
        ko: "조리할 때 같은 도구를 쓰나요? 교차 오염이 걱정돼요.",
        en: "Do you use the same utensils when cooking? I'm worried about cross-contamination.",
        ja: "同じ調理器具を使いますか？コンタミネーションが心配です。",
        zh: "料理時會用到同樣的器具嗎？我擔心交叉污染。",
        romaja: "Jorihal ttae gateun dogureul sseunayo? Gyocha oyeomi geokjeongdwaeyo."
      },
      {
        id: "aller-13", cat: "allergy", flag: "allergy",
        ko: "심한 알레르기라 조금도 먹을 수 없어요.",
        en: "My allergy is severe — I can't eat even a little.",
        ja: "重いアレルギーなので、少しも食べられません。",
        zh: "我的過敏很嚴重，一點點都不能吃。",
        romaja: "Simhan allereugira jogeumdo meogeul su eopseoyo."
      },

      /* ---------------- shopping : 쇼핑·택스리펀 ---------------- */
      {
        id: "shop-01", cat: "shopping",
        ko: "택스리펀(즉시환급) 되나요?",
        en: "Do you offer tax refunds (immediate refund)?",
        ja: "免税払い戻し（即時還付）はできますか？",
        zh: "可以辦理退稅（現場即時退稅）嗎？",
        romaja: "Taekseu ripeon (jeuksi hwangeup) doenayo?"
      },
      {
        id: "shop-02", cat: "shopping",
        ko: "영수증 주세요.",
        en: "Receipt, please.",
        ja: "レシートをください。",
        zh: "請給我收據。",
        romaja: "Yeongsujeung juseyo"
      },
      {
        id: "shop-03", cat: "shopping",
        ko: "면세 서류 좀 주세요.",
        en: "Could you give me the tax-refund paperwork, please?",
        ja: "免税の書類をください。",
        zh: "請給我退稅文件。",
        romaja: "Myeonse seoryu jom juseyo"
      },
      {
        id: "shop-04", cat: "shopping",
        ko: "여권 확인이 필요한가요?",
        en: "Do you need to see my passport?",
        ja: "パスポートの確認は必要ですか？",
        zh: "需要看我的護照嗎？",
        romaja: "Yeogwon hwagini piryohangayo?"
      },
      {
        id: "shop-05", cat: "shopping",
        ko: "이거 새 상품 있나요?",
        en: "Do you have a new (unopened) one?",
        ja: "これの新品はありますか？",
        zh: "這個有全新的嗎？",
        romaja: "Igeo sae sangpum innayo?"
      },
      {
        id: "shop-06", cat: "shopping",
        ko: "봉투 주세요.",
        en: "A bag, please.",
        ja: "袋をください。",
        zh: "請給我袋子。",
        romaja: "Bongtu juseyo"
      },
      {
        id: "shop-07", cat: "shopping",
        ko: "이거 얼마예요?",
        en: "How much is this?",
        ja: "これはいくらですか？",
        zh: "這個多少錢？",
        romaja: "Igeo eolmayeyo?"
      },
      {
        id: "shop-08", cat: "shopping",
        ko: "다른 사이즈 있나요?",
        en: "Do you have another size?",
        ja: "別のサイズはありますか？",
        zh: "有其他尺寸嗎？",
        romaja: "Dareun saijeus innayo?"
      },
      {
        id: "shop-09", cat: "shopping",
        ko: "다른 색깔 있나요?",
        en: "Do you have another color?",
        ja: "別の色はありますか？",
        zh: "有其他顏色嗎？",
        romaja: "Dareun saekkkal innayo?"
      },
      {
        id: "shop-10", cat: "shopping",
        ko: "입어봐도 돼요?",
        en: "Can I try this on?",
        ja: "試着してもいいですか？",
        zh: "可以試穿嗎？",
        romaja: "Ibeobwado dwaeyo?"
      },
      {
        id: "shop-11", cat: "shopping",
        ko: "카드 결제 되나요?",
        en: "Can I pay by card?",
        ja: "カード払いはできますか？",
        zh: "可以刷卡嗎？",
        romaja: "Kadeu gyeolje doenayo?"
      },
      {
        id: "shop-12", cat: "shopping",
        ko: "환불이나 교환이 되나요?",
        en: "Can I get a refund or exchange?",
        ja: "返品・交換はできますか？",
        zh: "可以退換貨嗎？",
        romaja: "Hwanburina gyohwani doenayo?"
      },

      /* ---------------- cafe : 카페·편의점 ---------------- */
      {
        id: "cafe-01", cat: "cafe",
        ko: "디카페인으로 주세요.",
        en: "Decaf, please.",
        ja: "カフェインレスでお願いします。",
        zh: "請給我低咖啡因的。",
        romaja: "Dikapeineuro juseyo"
      },
      {
        id: "cafe-02", cat: "cafe",
        ko: "아이스로 주세요.",
        en: "Iced, please.",
        ja: "アイスでお願いします。",
        zh: "請給我冰的。",
        romaja: "Aiseuro juseyo"
      },
      {
        id: "cafe-03", cat: "cafe",
        ko: "핫으로 주세요.",
        en: "Hot, please.",
        ja: "ホットでお願いします。",
        zh: "請給我熱的。",
        romaja: "Hateuro juseyo"
      },
      {
        id: "cafe-04", cat: "cafe",
        ko: "오트밀크로 바꿔 주세요.",
        en: "Could you make it with oat milk, please?",
        ja: "オーツミルクに変えてください。",
        zh: "請換成燕麥奶。",
        romaja: "Oteumilkeuro bakkwo juseyo"
      },
      {
        id: "cafe-05", cat: "cafe",
        ko: "이거 데워 주세요.",
        en: "Could you heat this up, please?",
        ja: "これを温めてください。",
        zh: "請幫我加熱這個。",
        romaja: "Igeo dewo juseyo"
      },
      {
        id: "cafe-06", cat: "cafe",
        ko: "젓가락 주세요.",
        en: "Chopsticks, please.",
        ja: "箸をください。",
        zh: "請給我筷子。",
        romaja: "Jeotgarak juseyo"
      },
      {
        id: "cafe-07", cat: "cafe",
        ko: "일회용 숟가락 주세요.",
        en: "A disposable spoon, please.",
        ja: "使い捨てのスプーンをください。",
        zh: "請給我免洗湯匙。",
        romaja: "Ilhoeyong sutgarak juseyo"
      },
      {
        id: "cafe-08", cat: "cafe",
        ko: "테이크아웃이에요.",
        en: "Takeaway, please.",
        ja: "テイクアウトでお願いします。",
        zh: "我要外帶。",
        romaja: "Teikeuausieyo"
      },
      {
        id: "cafe-09", cat: "cafe",
        ko: "매장에서 먹을게요.",
        en: "For here, please.",
        ja: "店内で食べます。",
        zh: "我要內用。",
        romaja: "Maejangeseo meogeulgeyo"
      },
      {
        id: "cafe-10", cat: "cafe",
        ko: "샷 추가해 주세요.",
        en: "An extra shot, please.",
        ja: "ショットを追加してください。",
        zh: "請加一份濃縮咖啡。",
        romaja: "Syat chugahae juseyo"
      },
      {
        id: "cafe-11", cat: "cafe",
        ko: "시럽은 빼 주세요.",
        en: "No syrup, please.",
        ja: "シロップは抜いてください。",
        zh: "請不要加糖漿。",
        romaja: "Sireopeun ppae juseyo"
      },
      {
        id: "cafe-12", cat: "cafe",
        ko: "덜 달게 해 주세요.",
        en: "Less sweet, please.",
        ja: "甘さ控えめでお願いします。",
        zh: "請做少糖一點。",
        romaja: "Deol dalge hae juseyo"
      },
      {
        id: "cafe-13", cat: "cafe",
        ko: "와이파이 비밀번호가 뭐예요?",
        en: "What's the Wi-Fi password?",
        ja: "Wi-Fiのパスワードは何ですか？",
        zh: "Wi-Fi 密碼是什麼？",
        romaja: "Waipai bimilbeonhoga mwoyeyo?"
      },
      {
        id: "cafe-14", cat: "cafe",
        ko: "전자레인지 써도 돼요?",
        en: "May I use the microwave?",
        ja: "電子レンジを使ってもいいですか？",
        zh: "可以用微波爐嗎？",
        romaja: "Jeonjareinji sseodo dwaeyo?"
      },

      /* ---------------- transport : 교통·택시 ---------------- */
      {
        id: "trans-01", cat: "transport",
        ko: "이 주소로 가 주세요.",
        en: "Please take me to this address.",
        ja: "この住所までお願いします。",
        zh: "請載我到這個地址。",
        romaja: "I jusoro ga juseyo"
      },
      {
        id: "trans-02", cat: "transport",
        ko: "미터기 켜 주세요.",
        en: "Please turn on the meter.",
        ja: "メーターをお願いします。",
        zh: "請按下計費表。",
        romaja: "Miteogi kyeo juseyo"
      },
      {
        id: "trans-03", cat: "transport",
        ko: "카드로 결제할 수 있나요?",
        en: "Can I pay by card?",
        ja: "カードで払えますか？",
        zh: "可以用信用卡付款嗎？",
        romaja: "Kadeuro gyeoljehal su innayo?"
      },
      {
        id: "trans-04", cat: "transport",
        ko: "트렁크 좀 열어 주세요.",
        en: "Could you open the trunk, please?",
        ja: "トランクを開けてください。",
        zh: "請幫我打開後車廂。",
        romaja: "Teureongkeu jom yeoreo juseyo"
      },
      {
        id: "trans-05", cat: "transport",
        ko: "여기서 내려 주세요.",
        en: "Please let me off here.",
        ja: "ここで降ろしてください。",
        zh: "請讓我在這裡下車。",
        romaja: "Yeogiseo naeryeo juseyo"
      },
      {
        id: "trans-06", cat: "transport",
        ko: "공항까지 얼마나 걸려요?",
        en: "How long does it take to the airport?",
        ja: "空港までどれくらいかかりますか？",
        zh: "到機場要多久？",
        romaja: "Gonghangkkaji eolmana geollyeoyo?"
      },
      {
        id: "trans-07", cat: "transport",
        ko: "공항철도(AREX) 타는 곳이 어디예요?",
        en: "Where do I board the Airport Railroad (AREX)?",
        ja: "空港鉄道（AREX）の乗り場はどこですか？",
        zh: "機場鐵路（AREX）的乘車處在哪裡？",
        romaja: "Gonghangcheoldo (AREX) taneun gosi eodiyeyo?"
      },
      {
        id: "trans-08", cat: "transport",
        ko: "지하철 몇 호선이에요?",
        en: "Which subway line is it?",
        ja: "地下鉄は何号線ですか？",
        zh: "這是地鐵幾號線？",
        romaja: "Jihacheol myeot hoseonieyo?"
      },
      {
        id: "trans-09", cat: "transport",
        ko: "이 버스 시내 방향인가요?",
        en: "Is this bus heading downtown?",
        ja: "このバスは市内方面ですか？",
        zh: "這班公車是往市區方向嗎？",
        romaja: "I beoseu sinae banghyang-ingayo?"
      },
      {
        id: "trans-10", cat: "transport",
        ko: "표는 어디서 사요?",
        en: "Where can I buy a ticket?",
        ja: "切符はどこで買えますか？",
        zh: "票要在哪裡買？",
        romaja: "Pyoneun eodiseo sayo?"
      },
      {
        id: "trans-11", cat: "transport",
        ko: "여기서 잠깐 기다려 주세요.",
        en: "Please wait here for a moment.",
        ja: "ここで少し待ってください。",
        zh: "請在這裡稍等一下。",
        romaja: "Yeogiseo jamkkan gidaryeo juseyo"
      },
      {
        id: "trans-12", cat: "transport",
        ko: "길을 잃었어요. 여기가 어디예요?",
        en: "I'm lost. Where am I?",
        ja: "道に迷いました。ここはどこですか？",
        zh: "我迷路了。這裡是哪裡？",
        romaja: "Gireul ireosseoyo. Yeogiga eodiyeyo?"
      },
      {
        id: "trans-13", cat: "transport",
        ko: "가까운 지하철역이 어디예요?",
        en: "Where is the nearest subway station?",
        ja: "一番近い地下鉄の駅はどこですか？",
        zh: "最近的地鐵站在哪裡？",
        romaja: "Gakkaun jihacheollyeogi eodiyeyo?"
      },
      {
        id: "trans-14", cat: "transport",
        ko: "교통카드 충전은 어디서 해요?",
        en: "Where can I recharge my transit card?",
        ja: "交通系ICカードのチャージはどこでできますか？",
        zh: "交通卡要在哪裡加值？",
        romaja: "Gyotongkadeu chungjeoneun eodiseo haeyo?"
      },
      {
        id: "trans-15", cat: "transport",
        ko: "요금이 얼마예요?",
        en: "How much is the fare?",
        ja: "料金はいくらですか？",
        zh: "車資是多少？",
        romaja: "Yogeumi eolmayeyo?"
      },

      /* ---------------- pharmacy : 약국·응급 ---------------- */
      {
        id: "pharm-01", cat: "pharmacy",
        ko: "두통약 있어요?",
        en: "Do you have medicine for a headache?",
        ja: "頭痛薬はありますか？",
        zh: "有頭痛藥嗎？",
        romaja: "Dutongnyak isseoyo?"
      },
      {
        id: "pharm-02", cat: "pharmacy",
        ko: "해열제 있어요?",
        en: "Do you have fever-reducing medicine?",
        ja: "解熱剤はありますか？",
        zh: "有退燒藥嗎？",
        romaja: "Haeyeolje isseoyo?"
      },
      {
        id: "pharm-03", cat: "pharmacy",
        ko: "소화제 있어요?",
        en: "Do you have something for indigestion?",
        ja: "胃腸薬はありますか？",
        zh: "有腸胃藥嗎？",
        romaja: "Sohwaje isseoyo?"
      },
      {
        id: "pharm-04", cat: "pharmacy",
        ko: "설사약 있어요?",
        en: "Do you have medicine for diarrhea?",
        ja: "下痢止めはありますか？",
        zh: "有止瀉藥嗎？",
        romaja: "Seolsayak isseoyo?"
      },
      {
        id: "pharm-05", cat: "pharmacy",
        ko: "반창고 주세요.",
        en: "Band-Aid, please.",
        ja: "絆創膏をください。",
        zh: "請給我 OK 繃。",
        romaja: "Banchanggo juseyo"
      },
      {
        id: "pharm-06", cat: "pharmacy",
        ko: "생리통약 있어요?",
        en: "Do you have medicine for period pain?",
        ja: "生理痛の薬はありますか？",
        zh: "有經痛藥嗎？",
        romaja: "Saengnitongnyak isseoyo?"
      },
      {
        id: "pharm-07", cat: "pharmacy",
        ko: "감기약 있어요?",
        en: "Do you have cold medicine?",
        ja: "風邪薬はありますか？",
        zh: "有感冒藥嗎？",
        romaja: "Gamgiyak isseoyo?"
      },
      {
        id: "pharm-08", cat: "pharmacy",
        ko: "목 아플 때 먹는 약 있어요?",
        en: "Do you have medicine for a sore throat?",
        ja: "喉の痛みに効く薬はありますか？",
        zh: "有喉嚨痛的藥嗎？",
        romaja: "Mok apeul ttae meongneun yak isseoyo?"
      },
      {
        id: "pharm-09", cat: "pharmacy",
        ko: "이 약은 처방전 없이 살 수 있나요?",
        en: "Can I buy this medicine without a prescription?",
        ja: "この薬は処方箋なしで買えますか？",
        zh: "這個藥沒有處方箋可以買嗎？",
        romaja: "I yageun cheobangjeon eopsi sal su innayo?"
      },
      {
        id: "pharm-10", cat: "pharmacy",
        ko: "이 약 어떻게 먹는 거예요?",
        en: "How do I take this medicine?",
        ja: "この薬はどう飲めばいいですか？",
        zh: "這個藥要怎麼吃？",
        romaja: "I yak eotteoke meongneun geoyeyo?"
      },
      {
        id: "pharm-11", cat: "pharmacy",
        ko: "약값은 얼마예요?",
        en: "How much is the medicine?",
        ja: "薬代はいくらですか？",
        zh: "藥費是多少？",
        romaja: "Yakgapseun eolmayeyo?"
      },
      {
        id: "pharm-12", cat: "pharmacy",
        ko: "여권을 잃어버렸어요. 도와주세요.",
        en: "I've lost my passport. Please help me.",
        ja: "パスポートをなくしました。助けてください。",
        zh: "我的護照不見了，請幫幫我。",
        romaja: "Yeogwoneul ireobeoryeosseoyo. Dowajuseyo."
      },
      {
        id: "pharm-13", cat: "pharmacy",
        ko: "가까운 경찰서가 어디예요?",
        en: "Where is the nearest police station?",
        ja: "一番近い警察署はどこですか？",
        zh: "最近的警察局在哪裡？",
        romaja: "Gakkaun gyeongchalseoga eodiyeyo?"
      },
      {
        id: "pharm-14", cat: "pharmacy",
        ko: "119! 구급차 불러 주세요.",
        en: "119! Please call an ambulance.",
        ja: "119！救急車を呼んでください。",
        zh: "119！請叫救護車。",
        romaja: "Il-il-gu! Gugeupcha bulleo juseyo."
      },
      {
        id: "pharm-15", cat: "pharmacy",
        ko: "가까운 응급실이 어디예요?",
        en: "Where is the nearest emergency room?",
        ja: "一番近い救急外来はどこですか？",
        zh: "最近的急診室在哪裡？",
        romaja: "Gakkaun eunggeupsiri eodiyeyo?"
      },
      {
        id: "pharm-16", cat: "pharmacy",
        ko: "관광통역안내 1330에 전화해 주세요.",
        en: "Please call the 24-hour tourist interpretation hotline 1330.",
        ja: "観光通訳案内（1330）に電話してください。",
        zh: "請打 1330 觀光翻譯服務電話。",
        romaja: "Gwangwang tongyeok annae 1330-e jeonhwahae juseyo."
      },
      {
        id: "pharm-17", cat: "pharmacy",
        ko: "응급의료 상담 1339에 전화해 주세요.",
        en: "Please call the 1339 emergency medical information line.",
        ja: "救急医療相談（1339）に電話してください。",
        zh: "請打 1339 緊急醫療諮詢電話。",
        romaja: "Eunggeupuiryo sangdam 1339-e jeonhwahae juseyo."
      }
    ],

    /* Korean text shown at the bottom of allergy cards in Show Staff mode */
    allergyNoteKo: "※ 같은 주방에서 조리하므로 100% 무함유를 보장할 수 없습니다. 심한 알레르기는 직원에게 직접 확인하세요.",

    /* UI strings — en / ja / zh (Traditional Chinese, Taiwan) */
    ui: {
      en: {
        htmlLang: "en",
        docTitle: "Korea Pointing Cards — Show Staff in Korean (Free · Offline)",
        heroTitle: "Point. Show. Done.",
        heroSub: "Tap a card to show a big, clear Korean phrase to staff. {n} ready-made cards for restaurants, taxis, pharmacies, tax refunds and more. Free · No sign-up · Works offline.",
        searchPlaceholder: "Search cards (any language)…",
        searchLabel: "Search cards",
        clearSearch: "Clear search",
        allCats: "All",
        myPack: "My Pack",
        myPackAria: "My Pack, {n} saved",
        showStaff: "Show Staff",
        showStaffAria: "Show “{ko}” to staff in full screen",
        addFav: "Add to My Pack",
        removeFav: "Remove from My Pack",
        close: "Close",
        prev: "Previous card",
        next: "Next card",
        print: "Print / Save PDF",
        printSheetTitle: "My Pointing Cards",
        printSheetTitleAll: "Korea Pointing Cards",
        printSheetNote: "Show this sheet to staff and point at the Korean text.",
        copyLink: "Copy link",
        copied: "Link copied!",
        copyFailed: "Couldn't copy — please copy the address bar.",
        offlineTitle: "Use it offline",
        offlineSteps: [
          "iPhone: tap Share → Add to Home Screen. Android: tap ⋮ → Add to Home screen.",
          "Open this page once while online. After that it opens without internet (once added to your home screen or saved in the browser).",
          "No account, no app store, no cost. Bookmark this page before you travel."
        ],
        allergyTitle: "⚠️ Allergy notice",
        allergyText: "Restaurants cook in shared kitchens, so 100% allergen-free food cannot be guaranteed. For severe allergies, carry your medication (e.g., an EpiPen) and show your allergy card or tell staff directly. This tool only helps you communicate — it is not medical advice.",
        emptyPack: "Your pack is empty. Tap ☆ on any card to add it here — then print them or keep them one tap away.",
        emptySearch: "No cards match. Try another word, or clear the search.",
        resultCount: "{n} cards",
        footer: "Free for every traveler in Korea. No tracking, no sign-up — everything stays in your browser. Phrases are simple, polite Korean for showing on screen; they are not medical or legal advice.",
        langLabel: "Language",
        printNothing: "Nothing to print yet.",
        staffBadge: "직원에게 보여 주세요",
        printFooter: "Korea Pointing Cards · Free · No sign-up · Works offline"
      },
      ja: {
        htmlLang: "ja",
        docTitle: "韓国 指さしカード — 韓国語を画面で見せる無料ツール（オフライン対応）",
        heroTitle: "指さして、見せるだけ。",
        heroSub: "カードをタップすると、店員に見せられる大きな韓国語が表示されます。レストラン・タクシー・薬局・免税還付など{n}枚。無料・登録不要・オフライン対応。",
        searchPlaceholder: "カードを検索…",
        searchLabel: "カードを検索",
        clearSearch: "検索をクリア",
        allCats: "すべて",
        myPack: "マイセット",
        myPackAria: "マイセット（{n}枚）",
        showStaff: "画面を大きく見せる",
        showStaffAria: "「{ko}」を全画面で店員に見せる",
        addFav: "マイセットに追加",
        removeFav: "マイセットから削除",
        close: "閉じる",
        prev: "前のカード",
        next: "次のカード",
        print: "印刷 / PDF保存",
        printSheetTitle: "マイ指さしカード",
        printSheetTitleAll: "韓国 指さしカード",
        printSheetNote: "店員にこの用紙を見せ、韓国語の部分を指さしてください。",
        copyLink: "リンクをコピー",
        copied: "リンクをコピーしました！",
        copyFailed: "コピーできませんでした。アドレスバーからコピーしてください。",
        offlineTitle: "オフラインで使うには",
        offlineSteps: [
          "iPhone：共有 →「ホーム画面に追加」。Android：⋮ →「ホーム画面に追加」。",
          "オンラインのうちに一度開いておくと、その後はネットなしでも開けます（ホーム画面に追加した場合、またはブラウザに保存された場合）。",
          "アカウントもアプリも不要、無料です。旅行前にこのページをブックマークしてください。"
        ],
        allergyTitle: "⚠️ アレルギーについての注意",
        allergyText: "飲食店は同じ厨房で調理するため、100%の除去を保証することはできません。重いアレルギーの方は、薬（エピペンなど）を持参し、アレルギーカードを見せるか店員に直接伝えてください。このツールは意思疎通を助けるだけで、医療上の助言ではありません。",
        emptyPack: "マイセットは空です。カードの☆をタップして追加すると、印刷したりすぐに見返したりできます。",
        emptySearch: "該当するカードがありません。別の言葉で検索するか、検索をクリアしてください。",
        resultCount: "{n}枚",
        footer: "韓国を旅するすべての人に無料。追跡なし・登録なしで、データはすべてお使いのブラウザ内に保存されます。掲載フレーズは画面で見せるための簡単で丁寧な韓国語で、医療・法律の助言ではありません。",
        langLabel: "言語",
        printNothing: "印刷するカードがありません。",
        staffBadge: "직원에게 보여 주세요",
        printFooter: "韓国 指さしカード · 無料 · 登録不要 · オフライン対応"
      },
      zh: {
        htmlLang: "zh-Hant",
        docTitle: "韓國指給店員看卡 — 用韓文給店員看的免費工具（離線可用）",
        heroTitle: "指一下，給店員看。",
        heroSub: "點一下卡片，就會顯示又大又清楚的韓文給店員看。餐廳、計程車、藥局、退稅等共 {n} 張卡片。免費・免註冊・離線可用。",
        searchPlaceholder: "搜尋卡片（任何語言）…",
        searchLabel: "搜尋卡片",
        clearSearch: "清除搜尋",
        allCats: "全部",
        myPack: "我的組合",
        myPackAria: "我的組合（{n} 張）",
        showStaff: "全螢幕放大",
        showStaffAria: "用全螢幕顯示「{ko}」給店員看",
        addFav: "加入我的組合",
        removeFav: "從我的組合移除",
        close: "關閉",
        prev: "上一張",
        next: "下一張",
        print: "列印 / 存成 PDF",
        printSheetTitle: "我的指給看卡",
        printSheetTitleAll: "韓國指給店員看卡",
        printSheetNote: "把這張紙給店員看，並指著韓文部分。",
        copyLink: "複製連結",
        copied: "已複製連結！",
        copyFailed: "無法複製，請從網址列複製。",
        offlineTitle: "離線使用方式",
        offlineSteps: [
          "iPhone：分享 →「加入主畫面」。Android：⋮ →「加到主畫面」。",
          "在連網時先打開一次，之後沒有網路也能使用（加入主畫面或在瀏覽器中保存時）。",
          "不用帳號、不用下載 App、完全免費。出發前先把這個頁面加到書籤。"
        ],
        allergyTitle: "⚠️ 過敏提醒",
        allergyText: "餐廳共用廚房調理，無法保證 100% 不含過敏原。嚴重過敏者請隨身攜帶藥物（如腎上腺素筆），並直接向店員確認或出示過敏卡。本工具僅協助溝通，不構成醫療建議。",
        emptyPack: "我的組合是空的。點卡片上的 ☆ 加入，就能列印或隨時快速查看。",
        emptySearch: "沒有符合的卡片。換個關鍵字，或清除搜尋。",
        resultCount: "{n} 張",
        footer: "為所有在韓國旅行的旅客免費提供。不追蹤、免註冊，資料只存在你的瀏覽器裡。卡片上的韓文是方便給店員看的簡短禮貌說法，不構成醫療或法律建議。",
        langLabel: "語言",
        printNothing: "目前沒有可列印的卡片。",
        staffBadge: "직원에게 보여 주세요",
        printFooter: "韓國指給店員看卡 · 免費 · 免註冊 · 離線可用"
      }
    }
  };

  if (typeof window !== "undefined") {
    window.PTC_DATA = DATA;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = DATA;
  }
})();
