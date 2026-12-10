/* ==========================================
   VOCABULARY TOPICS DATA
   Subject-based word lists, independent of
   JLPT level. Items use the SAME shape as the
   level vocabulary in vocabulary-data.js
   (word, reading, meanings, example) and the
   topic pages render them with the same cards,
   Mark-as-Learned and progress as a vocabulary
   chapter. Progress/favorites are stored as
   contentType "vocabulary-topic" with the topic
   id in the `level` column and the item's index
   within its topic.

   `reading` is HIRAGANA furigana, not romaji —
   see data/grammar/grammar-data.js header for
   the full site-wide convention. Words already
   written entirely in kana (hiragana or
   katakana, e.g. コンビニ, おにぎり) carry no
   `reading` field at all: a kana gloss over
   kana is redundant, same as real textbooks
   never furigana-gloss kana.
========================================== */

const vocabularyTopicsData = [
    {
        id: "everyday",
        title: "Everyday Life",
        icon: "fa-solid fa-house",
        chapterRef: "adjectives-comparison",
        items: [
            { word: "起きる", reading: "おきる", meanings: { en: "To wake up", bn: "ঘুম থেকে ওঠা", ne: "उठ्नु" }, example: { jp: "毎朝六時に起きます。", reading: "まいあさろくじにおきます。", meanings: { en: "I wake up at six every morning.", bn: "আমি প্রতিদিন সকাল ছয়টায় ঘুম থেকে উঠি।", ne: "म हरेक बिहान छ बजे उठ्छु।" } } },
            { word: "寝る", reading: "ねる", meanings: { en: "To sleep", bn: "ঘুমানো", ne: "सुत्नु" }, example: { jp: "夜十一時に寝ます。", reading: "よるじゅういちじにねます。", meanings: { en: "I go to bed at eleven at night.", bn: "আমি রাত এগারোটায় ঘুমাই।", ne: "म राति एघार बजे सुत्छु।" } } },
            { word: "食べる", reading: "たべる", meanings: { en: "To eat", bn: "খাওয়া", ne: "खानु" }, example: { jp: "朝ごはんにパンを食べます。", reading: "あさごはんにパンをたべます。", meanings: { en: "I eat bread for breakfast.", bn: "আমি সকালের নাস্তায় রুটি খাই।", ne: "म बिहानको खानामा पाउरोटी खान्छु।" } } },
            { word: "飲む", reading: "のむ", meanings: { en: "To drink", bn: "পান করা", ne: "पिउनु" }, example: { jp: "毎日水をたくさん飲みます。", reading: "まいにちみずをたくさんのみます。", meanings: { en: "I drink a lot of water every day.", bn: "আমি প্রতিদিন অনেক পানি পান করি।", ne: "म हरेक दिन धेरै पानी पिउँछु।" } } },
            { word: "歩く", reading: "あるく", meanings: { en: "To walk", bn: "হাঁটা", ne: "हिँड्नु" }, example: { jp: "駅まで歩きます。", reading: "えきまであるきます。", meanings: { en: "I walk to the station.", bn: "আমি স্টেশন পর্যন্ত হেঁটে যাই।", ne: "म हिँडेर स्टेसन जान्छु।" } } },
            { word: "話す", reading: "はなす", meanings: { en: "To speak", bn: "কথা বলা", ne: "बोल्नु" }, example: { jp: "日本語で話してください。", reading: "にほんごではなしてください。", meanings: { en: "Please speak in Japanese.", bn: "অনুগ্রহ করে জাপানি ভাষায় কথা বলুন।", ne: "कृपया जापानीमा बोल्नुहोस्।" } } },
            { word: "読む", reading: "よむ", meanings: { en: "To read", bn: "পড়া", ne: "पढ्नु" }, example: { jp: "電車で本を読みます。", reading: "でんしゃでほんをよみます。", meanings: { en: "I read a book on the train.", bn: "আমি ট্রেনে বই পড়ি।", ne: "म रेलमा किताब पढ्छु।" } } },
            { word: "書く", reading: "かく", meanings: { en: "To write", bn: "লেখা", ne: "लेख्नु" }, example: { jp: "名前をここに書いてください。", reading: "なまえをここにかいてください。", meanings: { en: "Please write your name here.", bn: "অনুগ্রহ করে এখানে আপনার নাম লিখুন।", ne: "कृपया यहाँ आफ्नो नाम लेख्नुहोस्।" } } },
            { word: "見る", reading: "みる", meanings: { en: "To see / watch", bn: "দেখা", ne: "हेर्नु / देख्नु" }, example: { jp: "週末に映画を見ます。", reading: "しゅうまつにえいがをみます。", meanings: { en: "I watch a movie on the weekend.", bn: "আমি সপ্তাহান্তে সিনেমা দেখি।", ne: "म सप्ताहान्तमा सिनेमा हेर्छु।" } } },
            { word: "聞く", reading: "きく", meanings: { en: "To listen / hear", bn: "শোনা", ne: "सुन्नु" }, example: { jp: "毎晩音楽を聞きます。", reading: "まいばんおんがくをききます。", meanings: { en: "I listen to music every night.", bn: "আমি প্রতি রাতে গান শুনি।", ne: "म हरेक राति संगीत सुन्छु।" } } },
            { word: "買う", reading: "かう", meanings: { en: "To buy", bn: "কেনা", ne: "किन्नु" }, example: { jp: "スーパーで野菜を買います。", reading: "スーパーでやさいをかいます。", meanings: { en: "I buy vegetables at the supermarket.", bn: "আমি সুপারমার্কেট থেকে সবজি কিনি।", ne: "म सुपरमार्केटमा तरकारी किन्छु।" } } },
            { word: "働く", reading: "はたらく", meanings: { en: "To work", bn: "কাজ করা", ne: "काम गर्नु" }, example: { jp: "父は銀行で働いています。", reading: "ちちはぎんこうではたらいています。", meanings: { en: "My father works at a bank.", bn: "আমার বাবা একটি ব্যাংকে কাজ করেন।", ne: "मेरो बुबा बैंकमा काम गर्नुहुन्छ।" } } }
        ]
    },
    {
        id: "kitchen",
        title: "Kitchen",
        icon: "fa-solid fa-kitchen-set",
        chapterRef: "getting-around-time-sequencing",
        items: [
            { word: "台所", reading: "だいどころ", meanings: { en: "Kitchen", bn: "রান্নাঘর", ne: "भान्सा" }, example: { jp: "母は台所で料理をしています。", reading: "はははだいどころでりょうりをしています。", meanings: { en: "My mother is cooking in the kitchen.", bn: "মা রান্নাঘরে রান্না করছেন।", ne: "मेरी आमा भान्सामा खाना पकाउँदै हुनुहुन्छ।" } } },
            { word: "冷蔵庫", reading: "れいぞうこ", meanings: { en: "Refrigerator", bn: "ফ্রিজ", ne: "फ्रिज" }, example: { jp: "牛乳は冷蔵庫の中にあります。", reading: "ぎゅうにゅうはれいぞうこのなかにあります。", meanings: { en: "The milk is in the refrigerator.", bn: "দুধ ফ্রিজের ভেতরে আছে।", ne: "दूध फ्रिजमा छ।" } } },
            { word: "コンロ", meanings: { en: "Stove", bn: "চুলা", ne: "चुलो" }, example: { jp: "コンロでお湯をわかします。", reading: "コンロでおゆをわかします。", meanings: { en: "I boil water on the stove.", bn: "আমি চুলায় পানি গরম করি।", ne: "म चुलोमा पानी उमाल्छु।" } } },
            { word: "電子レンジ", reading: "でんしレンジ", meanings: { en: "Microwave", bn: "মাইক্রোওয়েভ", ne: "माइक्रोवेभ" }, example: { jp: "お弁当を電子レンジで温めます。", reading: "おべんとうをでんしレンジであたためます。", meanings: { en: "I heat my boxed lunch in the microwave.", bn: "আমি মাইক্রোওয়েভে বেন্তো গরম করি।", ne: "म माइक्रोवेभमा खाजाको बाकस तताउँछु।" } } },
            { word: "鍋", reading: "なべ", meanings: { en: "Pot", bn: "হাঁড়ি", ne: "भाँडो" }, example: { jp: "大きい鍋でカレーを作ります。", reading: "おおきいなべでカレーをつくります。", meanings: { en: "I make curry in a big pot.", bn: "আমি বড় হাঁড়িতে কারি রান্না করি।", ne: "म ठूलो भाँडोमा करी बनाउँछु।" } } },
            { word: "フライパン", meanings: { en: "Frying pan", bn: "ফ্রাইং প্যান", ne: "फ्राइङ प्यान" }, example: { jp: "フライパンで卵を焼きます。", reading: "フライパンでたまごをやきます。", meanings: { en: "I fry an egg in the frying pan.", bn: "আমি ফ্রাইপ্যানে ডিম ভাজি।", ne: "म फ्राइङ प्यानमा अण्डा फ्राइ गर्छु।" } } },
            { word: "皿", reading: "さら", meanings: { en: "Plate", bn: "থালা", ne: "थाल, प्लेट" }, example: { jp: "皿をテーブルに並べてください。", reading: "さらをテーブルにならべてください。", meanings: { en: "Please set the plates on the table.", bn: "অনুগ্রহ করে প্লেটগুলো টেবিলে সাজিয়ে রাখুন।", ne: "कृपया टेबलमा थालहरू मिलाउनुहोस्।" } } },
            { word: "コップ", meanings: { en: "Cup / glass", bn: "গ্লাস", ne: "कप / गिलास" }, example: { jp: "コップに水を入れます。", reading: "コップにみずをいれます。", meanings: { en: "I pour water into the glass.", bn: "আমি গ্লাসে পানি ঢালি।", ne: "म गिलासमा पानी खन्याउँछु।" } } },
            { word: "箸", reading: "はし", meanings: { en: "Chopsticks", bn: "চপস্টিক", ne: "चपस्टिक" }, example: { jp: "日本人は箸でごはんを食べます。", reading: "にほんじんははしでごはんをたべます。", meanings: { en: "Japanese people eat rice with chopsticks.", bn: "জাপানিরা চপস্টিক দিয়ে ভাত খায়।", ne: "जापानीहरू चपस्टिकले भात खान्छन्।" } } },
            { word: "スプーン", meanings: { en: "Spoon", bn: "চামচ", ne: "चम्चा" }, example: { jp: "スプーンでスープを飲みます。", reading: "スプーンでスープをのみます。", meanings: { en: "I eat soup with a spoon.", bn: "আমি চামচ দিয়ে স্যুপ খাই।", ne: "म चम्चाले सुप खान्छु।" } } },
            { word: "フォーク", meanings: { en: "Fork", bn: "কাঁটাচামচ", ne: "काँटा (फोर्क)" }, example: { jp: "フォークを一本ください。", reading: "フォークをいっぽんください。", meanings: { en: "One fork, please.", bn: "একটা কাঁটাচামচ দিন, প্লিজ।", ne: "एउटा काँटा दिनुहोस्।" } } },
            { word: "包丁", reading: "ほうちょう", meanings: { en: "Kitchen knife", bn: "ছুরি", ne: "भान्साको चक्कु" }, example: { jp: "この包丁はよく切れます。", reading: "このほうちょうはよくきれます。", meanings: { en: "This kitchen knife cuts well.", bn: "এই ছুরিটা খুব ভালো কাটে।", ne: "यो चक्कुले राम्रो काट्छ।" } } }
        ]
    },
    {
        id: "games",
        title: "Games & Hobbies",
        icon: "fa-solid fa-gamepad",
        chapterRef: "shopping-money-clothing",
        items: [
            { word: "ゲーム", meanings: { en: "Game", bn: "খেলা (গেম)", ne: "खेल (गेम)" }, example: { jp: "弟は毎日ゲームをしています。", reading: "おとうとはまいにちゲームをしています。", meanings: { en: "My younger brother plays games every day.", bn: "আমার ছোট ভাই প্রতিদিন গেম খেলে।", ne: "मेरो भाइ हरेक दिन गेम खेल्छ।" } } },
            { word: "遊ぶ", reading: "あそぶ", meanings: { en: "To play", bn: "খেলা করা", ne: "खेल्नु" }, example: { jp: "公園で友だちと遊びます。", reading: "こうえんでともだちとあそびます。", meanings: { en: "I play with my friends in the park.", bn: "আমি পার্কে বন্ধুদের সাথে খেলি।", ne: "म पार्कमा साथीहरूसँग खेल्छु।" } } },
            { word: "カード", meanings: { en: "Card", bn: "কার্ড", ne: "कार्ड" }, example: { jp: "みんなでカードゲームをしましょう。", meanings: { en: "Let's all play a card game.", bn: "চলো সবাই মিলে কার্ড গেম খেলি।", ne: "सबै मिलेर कार्ड खेलौं।" } } },
            { word: "ボール", meanings: { en: "Ball", bn: "বল", ne: "बल" }, example: { jp: "子どもがボールを投げています。", reading: "こどもがボールをなげています。", meanings: { en: "The child is throwing a ball.", bn: "শিশুটি বল ছুড়ছে।", ne: "बच्चा बल फ्याँकिरहेको छ।" } } },
            { word: "音楽", reading: "おんがく", meanings: { en: "Music", bn: "সঙ্গীত", ne: "संगीत" }, example: { jp: "日本の音楽が好きです。", reading: "にほんのおんがくがすきです。", meanings: { en: "I like Japanese music.", bn: "আমি জাপানি গান পছন্দ করি।", ne: "मलाई जापानी संगीत मन पर्छ।" } } },
            { word: "映画", reading: "えいが", meanings: { en: "Movie", bn: "চলচ্চিত্র", ne: "सिनेमा, चलचित्र" }, example: { jp: "昨日、友だちと映画を見ました。", reading: "きのう、ともだちとえいがをみました。", meanings: { en: "Yesterday I watched a movie with a friend.", bn: "গতকাল আমি বন্ধুর সাথে সিনেমা দেখেছি।", ne: "हिजो मैले साथीसँग फिल्म हेरें।" } } },
            { word: "絵", reading: "え", meanings: { en: "Picture / drawing", bn: "ছবি", ne: "चित्र" }, example: { jp: "妹は絵をかくのが上手です。", reading: "いもうとはえをかくのがじょうずです。", meanings: { en: "My younger sister is good at drawing.", bn: "আমার ছোট বোন ছবি আঁকায় দক্ষ।", ne: "मेरी बहिनी चित्र बनाउन सिपालु छिन्।" } } },
            { word: "写真", reading: "しゃしん", meanings: { en: "Photo", bn: "ফটো", ne: "फोटो" }, example: { jp: "ここで写真をとってもいいですか。", reading: "ここでしゃしんをとってもいいですか。", meanings: { en: "May I take a photo here?", bn: "এখানে ছবি তুলতে পারি কি?", ne: "यहाँ फोटो खिच्न मिल्छ?" } } },
            { word: "本", reading: "ほん", meanings: { en: "Book", bn: "বই", ne: "किताब" }, example: { jp: "図書館で本を借りました。", reading: "としょかんでほんをかりました。", meanings: { en: "I borrowed a book from the library.", bn: "আমি লাইব্রেরি থেকে একটি বই ধার নিয়েছি।", ne: "मैले पुस्तकालयबाट किताब सापटी लिएँ।" } } },
            { word: "スポーツ", meanings: { en: "Sports", bn: "খেলাধুলা", ne: "खेलकुद" }, example: { jp: "どんなスポーツが好きですか。", reading: "どんなスポーツがすきですか。", meanings: { en: "What kind of sports do you like?", bn: "আপনি কোন ধরনের খেলা পছন্দ করেন?", ne: "तपाईंलाई कस्तो खेलकुद मन पर्छ?" } } },
            { word: "旅行", reading: "りょこう", meanings: { en: "Travel", bn: "ভ্রমণ", ne: "यात्रा" }, example: { jp: "夏休みに北海道へ旅行します。", reading: "なつやすみにほっかいどうへりょこうします。", meanings: { en: "I will travel to Hokkaido during summer vacation.", bn: "গ্রীষ্মের ছুটিতে আমি হোক্কাইদো ভ্রমণে যাব।", ne: "म गर्मी बिदामा होक्काइडो घुम्न जान्छु।" } } },
            { word: "趣味", reading: "しゅみ", meanings: { en: "Hobby", bn: "শখ", ne: "शोख" }, example: { jp: "私の趣味は料理です。", reading: "わたしのしゅみはりょうりです。", meanings: { en: "My hobby is cooking.", bn: "আমার শখ রান্না করা।", ne: "मेरो शोख खाना पकाउनु हो।" } } }
        ]
    },
    {
        id: "farm",
        title: "Farm & Nature",
        icon: "fa-solid fa-tractor",
        chapterRef: "everyday-actions-howto",
        items: [
            { word: "農場", reading: "のうじょう", meanings: { en: "Farm", bn: "খামার", ne: "फार्म, खेत" }, example: { jp: "おじいさんは農場で働いています。", reading: "おじいさんはのうじょうではたらいています。", meanings: { en: "My grandfather works on a farm.", bn: "আমার দাদা খামারে কাজ করেন।", ne: "मेरा हजुरबुबा खेतमा काम गर्नुहुन्छ।" } } },
            { word: "野菜", reading: "やさい", meanings: { en: "Vegetable", bn: "সবজি", ne: "तरकारी" }, example: { jp: "毎日野菜を食べましょう。", reading: "まいにちやさいをたべましょう。", meanings: { en: "Let's eat vegetables every day.", bn: "চলো প্রতিদিন সবজি খাই।", ne: "हरेक दिन तरकारी खाऔं।" } } },
            { word: "果物", reading: "くだもの", meanings: { en: "Fruit", bn: "ফল", ne: "फलफूल" }, example: { jp: "私は果物が大好きです。", reading: "わたしはくだものがだいすきです。", meanings: { en: "I love fruit.", bn: "আমি ফল খুব পছন্দ করি।", ne: "मलाई फलफूल धेरै मन पर्छ।" } } },
            { word: "米", reading: "こめ", meanings: { en: "Rice", bn: "চাল", ne: "भात, धान" }, example: { jp: "日本では米をよく食べます。", reading: "にほんではこめをよくたべます。", meanings: { en: "In Japan, people eat a lot of rice.", bn: "জাপানে মানুষ প্রচুর চাল (ভাত) খায়।", ne: "जापानमा मानिसहरू धेरै भात खान्छन्।" } } },
            { word: "牛", reading: "うし", meanings: { en: "Cow", bn: "গরু", ne: "गाई" }, example: { jp: "牛が草を食べています。", reading: "うしがくさをたべています。", meanings: { en: "The cow is eating grass.", bn: "গরুটি ঘাস খাচ্ছে।", ne: "गाई घाँस खाँदैछ।" } } },
            { word: "馬", reading: "うま", meanings: { en: "Horse", bn: "ঘোড়া", ne: "घोडा" }, example: { jp: "馬に乗ったことがありますか。", reading: "うまにのったことがありますか。", meanings: { en: "Have you ever ridden a horse?", bn: "আপনি কি কখনো ঘোড়ায় চড়েছেন?", ne: "तपाईं कहिल्यै घोडा चढ्नुभएको छ?" } } },
            { word: "鳥", reading: "とり", meanings: { en: "Bird", bn: "পাখি", ne: "चरा" }, example: { jp: "木の上に鳥がいます。", reading: "きのうえにとりがいます。", meanings: { en: "There is a bird in the tree.", bn: "গাছের উপরে একটি পাখি আছে।", ne: "रूखमा चरा छ।" } } },
            { word: "魚", reading: "さかな", meanings: { en: "Fish", bn: "মাছ", ne: "माछा" }, example: { jp: "この川には魚がたくさんいます。", reading: "このかわにはさかながたくさんいます。", meanings: { en: "There are many fish in this river.", bn: "এই নদীতে অনেক মাছ আছে।", ne: "यो नदीमा धेरै माछा छन्।" } } },
            { word: "木", reading: "き", meanings: { en: "Tree", bn: "গাছ", ne: "रूख" }, example: { jp: "庭に大きい木があります。", reading: "にわにおおきいきがあります。", meanings: { en: "There is a big tree in the garden.", bn: "বাগানে একটি বড় গাছ আছে।", ne: "बगैंचामा ठूलो रूख छ।" } } },
            { word: "花", reading: "はな", meanings: { en: "Flower", bn: "ফুল", ne: "फूल" }, example: { jp: "春にはきれいな花がさきます。", reading: "はるにはきれいなはながさきます。", meanings: { en: "Beautiful flowers bloom in spring.", bn: "বসন্তে সুন্দর ফুল ফোটে।", ne: "वसन्तमा सुन्दर फूल फुल्छन्।" } } },
            { word: "山", reading: "やま", meanings: { en: "Mountain", bn: "পাহাড়", ne: "पहाड, हिमाल" }, example: { jp: "日曜日に山に登りました。", reading: "にちようびにやまにのぼりました。", meanings: { en: "I climbed a mountain on Sunday.", bn: "রবিবার আমি পাহাড়ে উঠেছিলাম।", ne: "म आइतबार पहाड चढें।" } } },
            { word: "川", reading: "かわ", meanings: { en: "River", bn: "নদী", ne: "नदी" }, example: { jp: "子どもたちが川で泳いでいます。", reading: "こどもたちがかわでおよいでいます。", meanings: { en: "The children are swimming in the river.", bn: "শিশুরা নদীতে সাঁতার কাটছে।", ne: "बच्चाहरू नदीमा पौडी खेल्दैछन्।" } } }
        ]
    },
    {
        id: "it",
        title: "IT & Technology",
        icon: "fa-solid fa-laptop",
        chapterRef: "family-desu",
        items: [
            { word: "コンピューター", meanings: { en: "Computer", bn: "কম্পিউটার", ne: "कम्प्युटर" }, example: { jp: "会社でコンピューターを使います。", reading: "かいしゃでコンピューターをつかいます。", meanings: { en: "I use a computer at work.", bn: "আমি অফিসে কম্পিউটার ব্যবহার করি।", ne: "म काममा कम्प्युटर प्रयोग गर्छु।" } } },
            { word: "パソコン", meanings: { en: "Personal computer", bn: "পিসি", ne: "पर्सनल कम्प्युटर" }, example: { jp: "新しいパソコンを買いました。", reading: "あたらしいパソコンをかいました。", meanings: { en: "I bought a new PC.", bn: "আমি একটি নতুন কম্পিউটার কিনেছি।", ne: "मैले नयाँ कम्प्युटर किनें।" } } },
            { word: "インターネット", meanings: { en: "Internet", bn: "ইন্টারনেট", ne: "इन्टरनेट" }, example: { jp: "インターネットで日本語を勉強しています。", reading: "インターネットでにほんごをべんきょうしています。", meanings: { en: "I am studying Japanese on the internet.", bn: "আমি ইন্টারনেটে জাপানি ভাষা শিখছি।", ne: "म इन्टरनेटमा जापानी पढ्दैछु।" } } },
            { word: "スマホ", meanings: { en: "Smartphone", bn: "স্মার্টফোন", ne: "स्मार्टफोन" }, example: { jp: "スマホで写真をとりました。", reading: "スマホでしゃしんをとりました。", meanings: { en: "I took a photo with my smartphone.", bn: "আমি স্মার্টফোন দিয়ে ছবি তুলেছি।", ne: "मैले स्मार्टफोनले फोटो खिचें।" } } },
            { word: "メール", meanings: { en: "Email", bn: "ইমেইল", ne: "इमेल" }, example: { jp: "先生にメールを送りました。", reading: "せんせいにメールをおくりました。", meanings: { en: "I sent an email to my teacher.", bn: "আমি শিক্ষককে একটি ইমেইল পাঠিয়েছি।", ne: "मैले शिक्षकलाई इमेल पठाएँ।" } } },
            { word: "パスワード", meanings: { en: "Password", bn: "পাসওয়ার্ড", ne: "पासवर्ड" }, example: { jp: "パスワードを忘れました。", reading: "パスワードをわすれました。", meanings: { en: "I forgot my password.", bn: "আমি পাসওয়ার্ড ভুলে গেছি।", ne: "मैले पासवर्ड बिर्सें।" } } },
            { word: "画面", reading: "がめん", meanings: { en: "Screen", bn: "স্ক্রিন", ne: "स्क्रिन" }, example: { jp: "スマホの画面がわれました。", reading: "スマホのがめんがわれました。", meanings: { en: "My smartphone screen cracked.", bn: "আমার স্মার্টফোনের স্ক্রিন ফেটে গেছে।", ne: "मेरो स्मार्टफोनको स्क्रिन फुट्यो।" } } },
            { word: "キーボード", meanings: { en: "Keyboard", bn: "কীবোর্ড", ne: "किबोर्ड" }, example: { jp: "このキーボードは使いやすいです。", reading: "このキーボードはつかいやすいです。", meanings: { en: "This keyboard is easy to use.", bn: "এই কিবোর্ডটা ব্যবহার করা সহজ।", ne: "यो किबोर्ड प्रयोग गर्न सजिलो छ।" } } },
            { word: "アプリ", meanings: { en: "App", bn: "অ্যাপ", ne: "एप" }, example: { jp: "便利なアプリを見つけました。", reading: "べんりなアプリをみつけました。", meanings: { en: "I found a useful app.", bn: "আমি একটি দরকারি অ্যাপ খুঁজে পেয়েছি।", ne: "मैले उपयोगी एप भेटें।" } } },
            { word: "充電", reading: "じゅうでん", meanings: { en: "Charging (battery)", bn: "চার্জ", ne: "चार्ज (ब्याट्री)" }, example: { jp: "スマホを充電しています。", reading: "スマホをじゅうでんしています。", meanings: { en: "I am charging my smartphone.", bn: "আমি স্মার্টফোন চার্জ দিচ্ছি।", ne: "म स्मार्टफोन चार्ज गर्दैछु।" } } },
            { word: "Wi-Fi", meanings: { en: "Wi-Fi", bn: "ওয়াইফাই", ne: "वाइफाइ" }, example: { jp: "このカフェにはWi-Fiがありますか。", meanings: { en: "Does this café have Wi-Fi?", bn: "এই ক্যাফেতে কি ওয়াই-ফাই আছে?", ne: "यो क्याफेमा वाइफाइ छ?" } } },
            { word: "データ", meanings: { en: "Data", bn: "ডেটা", ne: "डेटा / तथ्याङ्क" }, example: { jp: "データをUSBに保存しました。", reading: "データをUSBにほぞんしました。", meanings: { en: "I saved the data to a USB drive.", bn: "আমি ডেটা ইউএসবিতে সেভ করেছি।", ne: "मैले डेटा USB ड्राइभमा सेभ गरें।" } } }
        ]
    },
    {
        id: "hospital",
        title: "Hospital & Health",
        icon: "fa-solid fa-hospital",
        chapterRef: "giving-lending-events",
        items: [
            { word: "病院", reading: "びょういん", meanings: { en: "Hospital", bn: "হাসপাতাল", ne: "अस्पताल" }, example: { jp: "病院は駅の近くにあります。", reading: "びょういんはえきのちかくにあります。", meanings: { en: "The hospital is near the station.", bn: "হাসপাতালটি স্টেশনের কাছে।", ne: "अस्पताल स्टेसन नजिकै छ।" } } },
            { word: "医者", reading: "いしゃ", meanings: { en: "Doctor", bn: "ডাক্তার", ne: "डाक्टर" }, example: { jp: "兄は医者になりたいです。", reading: "あにはいしゃになりたいです。", meanings: { en: "My older brother wants to become a doctor.", bn: "আমার বড় ভাই ডাক্তার হতে চায়।", ne: "मेरो दाइ डाक्टर बन्न चाहनुहुन्छ।" } } },
            { word: "看護師", reading: "かんごし", meanings: { en: "Nurse", bn: "নার্স", ne: "नर्स" }, example: { jp: "看護師さんはとても親切でした。", reading: "かんごしさんはとてもしんせつでした。", meanings: { en: "The nurse was very kind.", bn: "নার্স খুব দয়ালু ছিলেন।", ne: "नर्स धेरै दयालु थिइन्।" } } },
            { word: "薬", reading: "くすり", meanings: { en: "Medicine", bn: "ওষুধ", ne: "औषधि" }, example: { jp: "食後にこの薬を飲んでください。", reading: "しょくごにこのくすりをのんでください。", meanings: { en: "Please take this medicine after meals.", bn: "খাওয়ার পরে এই ওষুধটি খাবেন।", ne: "कृपया यो औषधि खानापछि खानुहोस्।" } } },
            { word: "熱", reading: "ねつ", meanings: { en: "Fever", bn: "জ্বর", ne: "ज्वरो" }, example: { jp: "昨日から熱があります。", reading: "きのうからねつがあります。", meanings: { en: "I have had a fever since yesterday.", bn: "গতকাল থেকে আমার জ্বর।", ne: "मलाई हिजोदेखि ज्वरो आएको छ।" } } },
            { word: "頭痛", reading: "ずつう", meanings: { en: "Headache", bn: "মাথাব্যথা", ne: "टाउको दुखाइ" }, example: { jp: "朝から頭痛がします。", reading: "あさからずつうがします。", meanings: { en: "I have had a headache since this morning.", bn: "সকাল থেকে আমার মাথাব্যথা করছে।", ne: "आज बिहानदेखि मेरो टाउको दुखेको छ।" } } },
            { word: "痛い", reading: "いたい", meanings: { en: "Painful", bn: "ব্যথাযুক্ত", ne: "दुख्ने" }, example: { jp: "おなかが痛いです。", reading: "おなかがいたいです。", meanings: { en: "My stomach hurts.", bn: "আমার পেটে ব্যথা করছে।", ne: "मेरो पेट दुख्यो।" } } },
            { word: "風邪", reading: "かぜ", meanings: { en: "A cold (illness)", bn: "সর্দি-কাশি", ne: "रुघाखोकी" }, example: { jp: "風邪をひいて、学校を休みました。", reading: "かぜをひいて、がっこうをやすみました。", meanings: { en: "I caught a cold and stayed home from school.", bn: "ঠান্ডা লেগে আমি স্কুল কামাই করেছি।", ne: "रुघा लागेकाले म विद्यालय गइनँ।" } } },
            { word: "注射", reading: "ちゅうしゃ", meanings: { en: "Injection", bn: "ইনজেকশন", ne: "सुई" }, example: { jp: "注射はちょっと痛かったです。", reading: "ちゅうしゃはちょっといたかったです。", meanings: { en: "The injection hurt a little.", bn: "ইনজেকশনটা একটু ব্যথা লেগেছিল।", ne: "सुई अलिकति दुख्यो।" } } },
            { word: "検査", reading: "けんさ", meanings: { en: "Examination / test", bn: "পরীক্ষা (চিকিৎসা)", ne: "जाँच, परीक्षण" }, example: { jp: "明日、病院で検査を受けます。", reading: "あした、びょういんでけんさをうけます。", meanings: { en: "Tomorrow I will have a checkup at the hospital.", bn: "আগামীকাল হাসপাতালে আমার পরীক্ষা হবে।", ne: "भोलि म अस्पतालमा जाँच गराउँछु।" } } },
            { word: "薬局", reading: "やっきょく", meanings: { en: "Pharmacy", bn: "ফার্মেসি", ne: "औषधि पसल" }, example: { jp: "薬局で薬をもらいました。", reading: "やっきょくでくすりをもらいました。", meanings: { en: "I got my medicine at the pharmacy.", bn: "আমি ফার্মেসি থেকে ওষুধ নিয়েছি।", ne: "मैले फार्मेसीबाट औषधि लिएँ।" } } },
            { word: "具合", reading: "ぐあい", meanings: { en: "Condition (health)", bn: "শারীরিক অবস্থা", ne: "अवस्था (स्वास्थ्य)" }, example: { jp: "今日は具合が悪いです。", reading: "きょうはぐあいがわるいです。", meanings: { en: "I don't feel well today.", bn: "আজ আমার শরীরটা ভালো নেই।", ne: "आज मलाई सन्चो छैन।" } } }
        ]
    },
    {
        id: "hotel",
        title: "Hotel & Travel",
        icon: "fa-solid fa-hotel",
        chapterRef: "everyday-actions-howto",
        items: [
            { word: "ホテル", meanings: { en: "Hotel", bn: "হোটেল", ne: "होटल" }, example: { jp: "駅の前のホテルに泊まります。", reading: "えきのまえのホテルにとまります。", meanings: { en: "I will stay at the hotel in front of the station.", bn: "আমি স্টেশনের সামনের হোটেলে থাকব।", ne: "म स्टेसन अगाडिको होटलमा बस्छु।" } } },
            { word: "予約", reading: "よやく", meanings: { en: "Reservation", bn: "বুকিং", ne: "बुकिङ / आरक्षण" }, example: { jp: "レストランを予約しました。", reading: "レストランをよやくしました。", meanings: { en: "I made a reservation at the restaurant.", bn: "আমি রেস্তোরাঁয় বুকিং দিয়েছি।", ne: "मैले रेस्टुरेन्टमा बुकिङ गरें।" } } },
            { word: "部屋", reading: "へや", meanings: { en: "Room", bn: "কক্ষ", ne: "कोठा" }, example: { jp: "この部屋はとても広いです。", reading: "このへやはとてもひろいです。", meanings: { en: "This room is very spacious.", bn: "এই রুমটা অনেক বড়।", ne: "यो कोठा धेरै फराकिलो छ।" } } },
            { word: "フロント", meanings: { en: "Front desk", bn: "ফ্রন্ট ডেস্ক", ne: "स्वागत कक्ष (फ्रन्ट)" }, example: { jp: "フロントで鍵をもらってください。", reading: "フロントでかぎをもらってください。", meanings: { en: "Please get your key at the front desk.", bn: "ফ্রন্ট ডেস্ক থেকে চাবি নিন।", ne: "कृपया स्वागत कक्षबाट साँचो लिनुहोस्।" } } },
            { word: "鍵", reading: "かぎ", meanings: { en: "Key", bn: "চাবি", ne: "साँचो" }, example: { jp: "部屋の鍵をなくしました。", reading: "へやのかぎをなくしました。", meanings: { en: "I lost my room key.", bn: "আমি রুমের চাবি হারিয়ে ফেলেছি।", ne: "मैले कोठाको साँचो हराएँ।" } } },
            { word: "荷物", reading: "にもつ", meanings: { en: "Luggage", bn: "মালামাল", ne: "सामान" }, example: { jp: "荷物をここに置いてもいいですか。", reading: "にもつをここにおいてもいいですか。", meanings: { en: "May I leave my luggage here?", bn: "আমার মালপত্র এখানে রাখতে পারি কি?", ne: "यहाँ सामान राख्न मिल्छ?" } } },
            { word: "チェックイン", meanings: { en: "Check-in", bn: "চেক-ইন", ne: "चेक-इन" }, example: { jp: "チェックインは三時からです。", reading: "チェックインはさんじからです。", meanings: { en: "Check-in is from three o'clock.", bn: "চেক-ইন তিনটা থেকে।", ne: "चेक-इन तीन बजेदेखि हुन्छ।" } } },
            { word: "チェックアウト", meanings: { en: "Check-out", bn: "চেক-আউট", ne: "चेक-आउट" }, example: { jp: "チェックアウトは何時ですか。", reading: "チェックアウトはなんじですか。", meanings: { en: "What time is check-out?", bn: "চেক-আউট কয়টায়?", ne: "चेक-आउट कति बजे हो?" } } },
            { word: "宿泊", reading: "しゅくはく", meanings: { en: "Lodging / stay", bn: "থাকার ব্যবস্থা", ne: "बास, बसाइ" }, example: { jp: "宿泊は一泊一万円です。", reading: "しゅくはくはいっぱくいちまんえんです。", meanings: { en: "A stay costs 10,000 yen per night.", bn: "এক রাত থাকার খরচ দশ হাজার ইয়েন।", ne: "एक रातको बसाइ दश हजार येन पर्छ।" } } },
            { word: "パスポート", meanings: { en: "Passport", bn: "পাসপোর্ট", ne: "राहदानी" }, example: { jp: "パスポートを見せてください。", reading: "パスポートをみせてください。", meanings: { en: "Please show me your passport.", bn: "অনুগ্রহ করে আপনার পাসপোর্ট দেখান।", ne: "कृपया राहदानी देखाउनुहोस्।" } } },
            { word: "観光", reading: "かんこう", meanings: { en: "Sightseeing", bn: "ভ্রমণ (দর্শনীয় স্থান)", ne: "पर्यटन / घुमफिर" }, example: { jp: "京都へ観光に行きました。", reading: "きょうとへかんこうにいきました。", meanings: { en: "I went sightseeing in Kyoto.", bn: "আমি কিয়োতোতে ঘুরতে গিয়েছিলাম।", ne: "म क्योतो घुम्न गएँ।" } } },
            { word: "空港", reading: "くうこう", meanings: { en: "Airport", bn: "বিমানবন্দর", ne: "विमानस्थल" }, example: { jp: "空港までバスで行きます。", reading: "くうこうまでバスでいきます。", meanings: { en: "I will go to the airport by bus.", bn: "আমি বাসে করে বিমানবন্দরে যাব।", ne: "म बसबाट विमानस्थल जान्छु।" } } }
        ]
    },
    {
        id: "convenience-store",
        title: "Convenience Store",
        icon: "fa-solid fa-store",
        chapterRef: "describing-people-things",
        items: [
            { word: "コンビニ", meanings: { en: "Convenience store", bn: "কনভিনিয়েন্স স্টোর", ne: "कन्भिनियन्स स्टोर" }, example: { jp: "家の近くにコンビニがあります。", reading: "いえのちかくにコンビニがあります。", meanings: { en: "There is a convenience store near my house.", bn: "আমার বাসার কাছে একটা কনভেনিয়েন্স স্টোর আছে।", ne: "मेरो घरनजिक सुविधा पसल छ।" } } },
            { word: "レジ", meanings: { en: "Cash register / checkout", bn: "ক্যাশ কাউন্টার", ne: "क्यास काउन्टर" }, example: { jp: "レジでお金をはらいます。", reading: "レジでおかねをはらいます。", meanings: { en: "I pay at the register.", bn: "আমি ক্যাশ কাউন্টারে টাকা দিই।", ne: "म काउन्टरमा पैसा तिर्छु।" } } },
            { word: "弁当", reading: "べんとう", meanings: { en: "Boxed lunch", bn: "বক্স লাঞ্চ", ne: "खाजाको डिब्बा" }, example: { jp: "昼ごはんにお弁当を買いました。", reading: "ひるごはんにおべんとうをかいました。", meanings: { en: "I bought a boxed lunch for lunch.", bn: "দুপুরের খাবারের জন্য বেন্তো কিনেছি।", ne: "मैले दिउँसोका लागि खाजाको बाकस किनें।" } } },
            { word: "おにぎり", meanings: { en: "Rice ball", bn: "রাইস বল", ne: "ओनिगिरी (भातको डल्लो)" }, example: { jp: "おにぎりを二つください。", reading: "おにぎりをふたつください。", meanings: { en: "Two rice balls, please.", bn: "দুটো ওনিগিরি দিন, প্লিজ।", ne: "दुई वटा ओनिगिरी दिनुहोस्।" } } },
            { word: "飲み物", reading: "のみもの", meanings: { en: "Drink", bn: "পানীয়", ne: "पेय पदार्थ" }, example: { jp: "冷たい飲み物はどこですか。", reading: "つめたいのみものはどこですか。", meanings: { en: "Where are the cold drinks?", bn: "ঠান্ডা পানীয় কোথায়?", ne: "चिसो पेय कहाँ छ?" } } },
            { word: "お菓子", reading: "おかし", meanings: { en: "Snack / sweets", bn: "নাস্তা/মিষ্টি", ne: "खाजा, मिठाई" }, example: { jp: "子どもはお菓子が好きです。", reading: "こどもはおかしがすきです。", meanings: { en: "Children like sweets.", bn: "বাচ্চারা মিষ্টি খেতে পছন্দ করে।", ne: "बच्चाहरूलाई मिठाई मन पर्छ।" } } },
            { word: "袋", reading: "ふくろ", meanings: { en: "Bag", bn: "ব্যাগ", ne: "झोला" }, example: { jp: "袋はいりますか。", reading: "ふくろはいりますか。", meanings: { en: "Do you need a bag?", bn: "আপনার কি ব্যাগ লাগবে?", ne: "झोला चाहिन्छ?" } } },
            { word: "領収書", reading: "りょうしゅうしょ", meanings: { en: "Receipt", bn: "রসিদ", ne: "रसिद" }, example: { jp: "領収書をお願いします。", reading: "りょうしゅうしょをおねがいします。", meanings: { en: "A receipt, please.", bn: "একটা রসিদ দিন, প্লিজ।", ne: "रसिद दिनुहोस्।" } } },
            { word: "店員", reading: "てんいん", meanings: { en: "Store clerk", bn: "দোকান কর্মী", ne: "पसलको कर्मचारी" }, example: { jp: "あの店員さんはとても親切です。", reading: "あのてんいんさんはとてもしんせつです。", meanings: { en: "That store clerk is very kind.", bn: "ওই দোকানের কর্মীটি খুব ভদ্র।", ne: "ती पसले धेरै दयालु छन्।" } } },
            { word: "ATM", meanings: { en: "ATM", bn: "এটিএম", ne: "एटीएम" }, example: { jp: "コンビニのATMでお金をおろします。", reading: "コンビニのATMでおかねをおろします。", meanings: { en: "I withdraw money at the convenience store ATM.", bn: "আমি কনভেনিয়েন্স স্টোরের এটিএম থেকে টাকা তুলি।", ne: "म सुविधा पसलको एटीएमबाट पैसा झिक्छु।" } } },
            { word: "雑誌", reading: "ざっし", meanings: { en: "Magazine", bn: "ম্যাগাজিন", ne: "पत्रिका (म्यागजिन)" }, example: { jp: "電車の中で雑誌を読みます。", reading: "でんしゃのなかでざっしをよみます。", meanings: { en: "I read a magazine on the train.", bn: "আমি ট্রেনে ম্যাগাজিন পড়ি।", ne: "म रेलमा पत्रिका पढ्छु।" } } },
            { word: "電子マネー", reading: "でんしマネー", meanings: { en: "Electronic money", bn: "ইলেকট্রনিক মানি", ne: "इलेक्ट्रोनिक पैसा" }, example: { jp: "電子マネーではらってもいいですか。", reading: "でんしマネーではらってもいいですか。", meanings: { en: "Can I pay with electronic money?", bn: "ইলেকট্রনিক মানি দিয়ে টাকা দিতে পারি কি?", ne: "इलेक्ट्रोनिक पैसाबाट तिर्न मिल्छ?" } } }
        ]
    },
    {
        id: "supermarket",
        title: "Supermarket",
        icon: "fa-solid fa-cart-shopping",
        chapterRef: "hobbies-skills-ability",
        items: [
            { word: "スーパー", meanings: { en: "Supermarket", bn: "সুপারমার্কেট", ne: "सुपरमार्केट" }, example: { jp: "スーパーは九時に開きます。", reading: "スーパーはくじにあきます。", meanings: { en: "The supermarket opens at nine.", bn: "সুপারমার্কেট নয়টায় খোলে।", ne: "सुपरमार्केट नौ बजे खुल्छ।" } } },
            { word: "買い物", reading: "かいもの", meanings: { en: "Shopping", bn: "কেনাকাটা", ne: "किनमेल" }, example: { jp: "週末に買い物に行きます。", reading: "しゅうまつにかいものにいきます。", meanings: { en: "I go shopping on weekends.", bn: "আমি সপ্তাহান্তে কেনাকাটা করতে যাই।", ne: "म सप्ताहन्तमा किनमेल गर्न जान्छु।" } } },
            { word: "カート", meanings: { en: "Shopping cart", bn: "শপিং কার্ট", ne: "किनमेल ट्रली" }, example: { jp: "カートに野菜を入れます。", reading: "カートにやさいをいれます。", meanings: { en: "I put vegetables in the cart.", bn: "আমি কার্টে সবজি রাখি।", ne: "मैले ट्रलीमा तरकारी राखें।" } } },
            { word: "レジ袋", reading: "レジぶくろ", meanings: { en: "Plastic shopping bag", bn: "প্লাস্টিক ব্যাগ", ne: "प्लास्टिकको झोला" }, example: { jp: "レジ袋は五円です。", reading: "レジぶくろはごえんです。", meanings: { en: "A plastic bag costs five yen.", bn: "প্লাস্টিকের ব্যাগের দাম পাঁচ ইয়েন।", ne: "प्लास्टिकको झोलाको पाँच येन पर्छ।" } } },
            { word: "肉", reading: "にく", meanings: { en: "Meat", bn: "মাংস", ne: "मासु" }, example: { jp: "今日の晩ごはんは肉にします。", reading: "きょうのばんごはんはにくにします。", meanings: { en: "I'll have meat for dinner tonight.", bn: "আজ রাতের খাবারে মাংস খাব।", ne: "आज बेलुकी म मासु खान्छु।" } } },
            { word: "魚", reading: "さかな", meanings: { en: "Fish", bn: "মাছ", ne: "माछा" }, example: { jp: "新しい魚を買いました。", reading: "あたらしいさかなをかいました。", meanings: { en: "I bought fresh fish.", bn: "আমি তাজা মাছ কিনেছি।", ne: "मैले ताजा माछा किनें।" } } },
            { word: "卵", reading: "たまご", meanings: { en: "Egg", bn: "ডিম", ne: "अन्डा" }, example: { jp: "卵を十個買ってください。", reading: "たまごをじゅっこかってください。", meanings: { en: "Please buy ten eggs.", bn: "দশটা ডিম কিনে আনো, প্লিজ।", ne: "कृपया दश वटा अण्डा किन्नुहोस्।" } } },
            { word: "牛乳", reading: "ぎゅうにゅう", meanings: { en: "Milk", bn: "দুধ", ne: "दूध" }, example: { jp: "毎朝牛乳を飲みます。", reading: "まいあさぎゅうにゅうをのみます。", meanings: { en: "I drink milk every morning.", bn: "আমি প্রতিদিন সকালে দুধ খাই।", ne: "म हरेक बिहान दूध पिउँछु।" } } },
            { word: "パン", meanings: { en: "Bread", bn: "রুটি", ne: "रोटी (पाउरोटी)" }, example: { jp: "このパンはおいしいです。", meanings: { en: "This bread is delicious.", bn: "এই রুটিটা খুব মজার।", ne: "यो पाउरोटी मीठो छ।" } } },
            { word: "値段", reading: "ねだん", meanings: { en: "Price", bn: "দাম", ne: "मूल्य" }, example: { jp: "この服の値段はいくらですか。", reading: "このふくのねだんはいくらですか。", meanings: { en: "What is the price of these clothes?", bn: "এই কাপড়ের দাম কত?", ne: "यो लुगाको मूल्य कति हो?" } } },
            { word: "セール", meanings: { en: "Sale", bn: "সেল", ne: "सेल, छुट बिक्री" }, example: { jp: "今日は肉のセールです。", reading: "きょうはにくのセールです。", meanings: { en: "Today there is a sale on meat.", bn: "আজ মাংসে সেল চলছে।", ne: "आज मासुमा छुट बिक्री छ।" } } },
            { word: "割引", reading: "わりびき", meanings: { en: "Discount", bn: "ছাড়", ne: "छुट" }, example: { jp: "学生は二割引です。", reading: "がくせいはにわりびきです。", meanings: { en: "Students get a 20% discount.", bn: "শিক্ষার্থীদের জন্য ২০% ছাড়।", ne: "विद्यार्थीलाई बीस प्रतिशत छुट छ।" } } }
        ]
    },
    {
        id: "countries-languages",
        title: "Countries & Languages",
        icon: "fa-solid fa-earth-asia",
        chapterRef: "greetings-self-intro-numbers",
        items: [
            { word: "アメリカ", meanings: { en: "U.S.A.", bn: "যুক্তরাষ্ট্র", ne: "अमेरिका" }, example: { jp: "アメリカから来ました。", reading: "アメリカからきました。", meanings: { en: "I came from the U.S.A.", bn: "আমি আমেরিকা থেকে এসেছি।", ne: "म अमेरिकाबाट आएँ।" } } },
            { word: "イギリス", meanings: { en: "U.K.", bn: "যুক্তরাজ্য", ne: "बेलायत" }, example: { jp: "イギリスで英語を勉強しました。", reading: "イギリスでえいごをべんきょうしました。", meanings: { en: "I studied English in the U.K.", bn: "আমি যুক্তরাজ্যে ইংরেজি শিখেছি।", ne: "मैले बेलायतमा अंग्रेजी पढें।" } } },
            { word: "中国", reading: "ちゅうごく", meanings: { en: "China", bn: "চীন", ne: "चीन" }, example: { jp: "中国は大きい国です。", reading: "ちゅうごくはおおきいくにです。", meanings: { en: "China is a big country.", bn: "চীন একটি বড় দেশ।", ne: "चीन ठूलो देश हो।" } } },
            { word: "韓国", reading: "かんこく", meanings: { en: "South Korea", bn: "দক্ষিণ কোরিয়া", ne: "दक्षिण कोरिया" }, example: { jp: "韓国の料理は辛いです。", reading: "かんこくのりょうりはからいです。", meanings: { en: "Korean food is spicy.", bn: "কোরিয়ান খাবার ঝাল।", ne: "कोरियाली खाना पिरो हुन्छ।" } } },
            { word: "インド", meanings: { en: "India", bn: "ভারত", ne: "भारत" }, example: { jp: "インドのカレーが好きです。", reading: "インドのカレーがすきです。", meanings: { en: "I like Indian curry.", bn: "আমি ভারতীয় কারি পছন্দ করি।", ne: "मलाई भारतीय करी मन पर्छ।" } } },
            { word: "インドネシア", meanings: { en: "Indonesia", bn: "ইন্দোনেশিয়া", ne: "इन्डोनेसिया" }, example: { jp: "インドネシアには島がたくさんあります。", reading: "インドネシアにはしまがたくさんあります。", meanings: { en: "Indonesia has many islands.", bn: "ইন্দোনেশিয়ায় অনেক দ্বীপ আছে।", ne: "इन्डोनेसियामा धेरै टापु छन्।" } } },
            { word: "タイ", meanings: { en: "Thailand", bn: "থাইল্যান্ড", ne: "थाइल्यान्ड" }, example: { jp: "タイへ旅行に行きたいです。", reading: "タイへりょこうにいきたいです。", meanings: { en: "I want to travel to Thailand.", bn: "আমি থাইল্যান্ডে ভ্রমণে যেতে চাই।", ne: "म थाइल्यान्ड घुम्न जान चाहन्छु।" } } },
            { word: "ドイツ", meanings: { en: "Germany", bn: "জার্মানি", ne: "जर्मनी" }, example: { jp: "ドイツの車は有名です。", reading: "ドイツのくるまはゆうめいです。", meanings: { en: "German cars are famous.", bn: "জার্মানির গাড়ি বিখ্যাত।", ne: "जर्मन गाडी प्रसिद्ध छन्।" } } },
            { word: "フランス", meanings: { en: "France", bn: "ফ্রান্স", ne: "फ्रान्स" }, example: { jp: "フランスのパンはおいしいです。", meanings: { en: "French bread is delicious.", bn: "ফ্রান্সের রুটি খুব সুস্বাদু।", ne: "फ्रान्सेली पाउरोटी मीठो हुन्छ।" } } },
            { word: "ブラジル", meanings: { en: "Brazil", bn: "ব্রাজিল", ne: "ब्राजिल" }, example: { jp: "ブラジルはサッカーが強いです。", reading: "ブラジルはサッカーがつよいです。", meanings: { en: "Brazil is strong at soccer.", bn: "ব্রাজিল ফুটবলে শক্তিশালী।", ne: "ब्राजिल फुटबलमा बलियो छ।" } } },
            { word: "イタリア", meanings: { en: "Italy", bn: "ইতালি", ne: "इटाली" }, example: { jp: "イタリアでピザを食べました。", reading: "イタリアでピザをたべました。", meanings: { en: "I ate pizza in Italy.", bn: "আমি ইতালিতে পিৎজা খেয়েছি।", ne: "मैले इटालीमा पिज्जा खाएँ।" } } },
            { word: "スペイン", meanings: { en: "Spain", bn: "স্পেন", ne: "स्पेन" }, example: { jp: "スペイン語を少し話せます。", reading: "スペインごをすこしはなせます。", meanings: { en: "I can speak a little Spanish.", bn: "আমি একটু স্প্যানিশ বলতে পারি।", ne: "म अलिअलि स्पेनिस बोल्न सक्छु।" } } },
            { word: "ロシア", meanings: { en: "Russia", bn: "রাশিয়া", ne: "रुस" }, example: { jp: "ロシアの冬はとても寒いです。", reading: "ロシアのふゆはとてもさむいです。", meanings: { en: "Winter in Russia is very cold.", bn: "রাশিয়ার শীত খুব ঠান্ডা।", ne: "रुसको जाडो धेरै चिसो हुन्छ।" } } },
            { word: "英語", reading: "えいご", meanings: { en: "English (language)", bn: "ইংরেজি ভাষা", ne: "अङ्ग्रेजी (भाषा)" }, example: { jp: "英語は世界中で使われています。", reading: "えいごはせかいじゅうでつかわれています。", meanings: { en: "English is used all over the world.", bn: "ইংরেজি সারা বিশ্বে ব্যবহৃত হয়।", ne: "अंग्रेजी संसारभरि प्रयोग हुन्छ।" } } },
            { word: "日本語", reading: "にほんご", meanings: { en: "Japanese (language)", bn: "জাপানি ভাষা", ne: "जापानी (भाषा)" }, example: { jp: "日本語の勉強は楽しいです。", reading: "にほんごのべんきょうはたのしいです。", meanings: { en: "Studying Japanese is fun.", bn: "জাপানি ভাষা শেখা মজার।", ne: "जापानी पढ्न रमाइलो छ।" } } },
            { word: "中国語", reading: "ちゅうごくご", meanings: { en: "Chinese (language)", bn: "চীনা ভাষা", ne: "चिनियाँ (भाषा)" }, example: { jp: "中国語は漢字をたくさん使います。", reading: "ちゅうごくごはかんじをたくさんつかいます。", meanings: { en: "Chinese uses many kanji.", bn: "চীনা ভাষায় অনেক কানজি ব্যবহার হয়।", ne: "चिनियाँ भाषामा धेरै खान्जी प्रयोग हुन्छन्।" } } }
        ]
    },
    {
        id: "department-store",
        title: "Department Store",
        icon: "fa-solid fa-building",
        chapterRef: "daily-routine-time-dates",
        items: [
            { word: "屋上", reading: "おくじょう", meanings: { en: "Rooftop", bn: "ছাদ", ne: "छत" }, example: { jp: "デパートの屋上にレストランがあります。", reading: "デパートのおくじょうにレストランがあります。", meanings: { en: "There is a restaurant on the department store rooftop.", bn: "ডিপার্টমেন্ট স্টোরের ছাদে একটি রেস্তোরাঁ আছে।", ne: "डिपार्टमेन्ट स्टोरको छतमा रेस्टुरेन्ट छ।" } } },
            { word: "時計", reading: "とけい", meanings: { en: "Watch / clock", bn: "ঘড়ি", ne: "घडी" }, example: { jp: "新しい時計を買いました。", reading: "あたらしいとけいをかいました。", meanings: { en: "I bought a new watch.", bn: "আমি একটি নতুন ঘড়ি কিনেছি।", ne: "मैले नयाँ घडी किनें।" } } },
            { word: "眼鏡", reading: "めがね", meanings: { en: "Glasses", bn: "চশমা", ne: "चस्मा" }, example: { jp: "眼鏡をかけて本を読みます。", reading: "めがねをかけてほんをよみます。", meanings: { en: "I wear glasses to read books.", bn: "আমি চশমা পরে বই পড়ি।", ne: "म किताब पढ्दा चश्मा लगाउँछु।" } } },
            { word: "カメラ", meanings: { en: "Camera", bn: "ক্যামেরা", ne: "क्यामेरा" }, example: { jp: "このカメラは高いです。", reading: "このカメラはたかいです。", meanings: { en: "This camera is expensive.", bn: "এই ক্যামেরাটা দামি।", ne: "यो क्यामेरा महँगो छ।" } } },
            { word: "子供服", reading: "こどもふく", meanings: { en: "Children's clothes", bn: "শিশুদের পোশাক", ne: "बच्चाका लुगा" }, example: { jp: "子供服は三階にあります。", reading: "こどもふくはさんがいにあります。", meanings: { en: "Children's clothes are on the third floor.", bn: "শিশুদের পোশাক তিনতলায়।", ne: "बच्चाका लुगा तेस्रो तलामा छन्।" } } },
            { word: "おもちゃ", meanings: { en: "Toy", bn: "খেলনা", ne: "खेलौना" }, example: { jp: "弟におもちゃを買いました。", reading: "おとうとにおもちゃをかいました。", meanings: { en: "I bought a toy for my younger brother.", bn: "ছোট ভাইয়ের জন্য একটি খেলনা কিনেছি।", ne: "मैले भाइका लागि खेलौना किनें।" } } },
            { word: "文房具", reading: "ぶんぼうぐ", meanings: { en: "Stationery", bn: "স্টেশনারি", ne: "स्टेसनरी, लेखन सामग्री" }, example: { jp: "文房具売り場はどこですか。", reading: "ぶんぼうぐうりばはどこですか。", meanings: { en: "Where is the stationery section?", bn: "স্টেশনারির বিভাগ কোথায়?", ne: "लेखन सामग्री खण्ड कहाँ छ?" } } },
            { word: "家具", reading: "かぐ", meanings: { en: "Furniture", bn: "আসবাবপত্র", ne: "फर्निचर" }, example: { jp: "新しい家具がほしいです。", reading: "あたらしいかぐがほしいです。", meanings: { en: "I want new furniture.", bn: "আমি নতুন আসবাবপত্র চাই।", ne: "मलाई नयाँ फर्निचर चाहिन्छ।" } } },
            { word: "食器", reading: "しょっき", meanings: { en: "Tableware", bn: "বাসনপত্র", ne: "भाँडाकुँडा" }, example: { jp: "食器を洗ってください。", reading: "しょっきをあらってください。", meanings: { en: "Please wash the dishes.", bn: "অনুগ্রহ করে বাসনপত্র ধুয়ে দিন।", ne: "कृपया भाँडा माझ्नुहोस्।" } } },
            { word: "電気製品", reading: "でんきせいひん", meanings: { en: "Electrical appliances", bn: "বৈদ্যুতিক সামগ্রী", ne: "बिजुलीका सामान" }, example: { jp: "電気製品は五階です。", reading: "でんきせいひんはごかいです。", meanings: { en: "Electrical appliances are on the fifth floor.", bn: "ইলেকট্রনিক পণ্য পাঁচতলায়।", ne: "बिजुलीका सामान पाँचौं तलामा छन्।" } } },
            { word: "紳士服", reading: "しんしふく", meanings: { en: "Menswear", bn: "পুরুষদের পোশাক", ne: "पुरुषका लुगा" }, example: { jp: "紳士服売り場でスーツを見ました。", reading: "しんしふくうりばでスーツをみました。", meanings: { en: "I looked at suits in the menswear section.", bn: "আমি পুরুষদের পোশাক বিভাগে স্যুট দেখেছি।", ne: "मैले पुरुषका लुगा खण्डमा सुट हेरें।" } } },
            { word: "婦人服", reading: "ふじんふく", meanings: { en: "Ladies' wear", bn: "মহিলাদের পোশাক", ne: "महिलाका लुगा" }, example: { jp: "母は婦人服を見ています。", reading: "はははふじんふくをみています。", meanings: { en: "My mother is looking at ladies' wear.", bn: "মা মহিলাদের পোশাক দেখছেন।", ne: "मेरी आमा महिलाका लुगा हेर्दै हुनुहुन्छ।" } } },
            { word: "靴", reading: "くつ", meanings: { en: "Shoes", bn: "জুতা", ne: "जुत्ता" }, example: { jp: "この靴は少し小さいです。", reading: "このくつはすこしちいさいです。", meanings: { en: "These shoes are a little small.", bn: "এই জুতাটা একটু ছোট।", ne: "यी जुत्ता अलि साना छन्।" } } },
            { word: "化粧品", reading: "けしょうひん", meanings: { en: "Cosmetics", bn: "প্রসাধনী", ne: "सौन्दर्य सामग्री" }, example: { jp: "化粧品は一階にあります。", reading: "けしょうひんはいっかいにあります。", meanings: { en: "Cosmetics are on the first floor.", bn: "প্রসাধনী সামগ্রী নিচতলায়।", ne: "सौन्दर्य सामग्री पहिलो तलामा छन्।" } } },
            { word: "食料品", reading: "しょくりょうひん", meanings: { en: "Groceries", bn: "মুদি সামগ্রী", ne: "खाद्य सामग्री" }, example: { jp: "食料品は地下一階です。", reading: "しょくりょうひんはちかいっかいです。", meanings: { en: "Groceries are on the first basement floor.", bn: "খাদ্যসামগ্রী প্রথম বেসমেন্টে।", ne: "खाद्य सामग्री भुइँमुनिको पहिलो तलामा छन्।" } } },
            { word: "駐車場", reading: "ちゅうしゃじょう", meanings: { en: "Parking lot", bn: "পার্কিং লট", ne: "पार्किङ स्थल" }, example: { jp: "駐車場はデパートの後ろです。", reading: "ちゅうしゃじょうはデパートのうしろです。", meanings: { en: "The parking lot is behind the department store.", bn: "পার্কিং ডিপার্টমেন্ট স্টোরের পেছনে।", ne: "पार्किङ डिपार्टमेन्ट स्टोरको पछाडि छ।" } } }
        ]
    },
    {
        id: "vegetables-fruits",
        title: "Vegetables & Fruits",
        icon: "fa-solid fa-carrot",
        chapterRef: "transportation-directions-movement",
        items: [
            { word: "きゅうり", meanings: { en: "Cucumber", bn: "শসা", ne: "काँक्रो" }, example: { jp: "サラダにきゅうりを入れます。", reading: "サラダにきゅうりをいれます。", meanings: { en: "I put cucumber in the salad.", bn: "আমি সালাদে শসা দিই।", ne: "मैले सलादमा काँक्रो हालें।" } } },
            { word: "トマト", meanings: { en: "Tomato", bn: "টমেটো", ne: "गोलभेंडा" }, example: { jp: "このトマトは赤くておいしいです。", reading: "このトマトはあかくておいしいです。", meanings: { en: "This tomato is red and tasty.", bn: "এই টমেটোটা লাল আর মজার।", ne: "यो गोलभेडा रातो र मीठो छ।" } } },
            { word: "なす", meanings: { en: "Eggplant", bn: "বেগুন", ne: "भन्टा" }, example: { jp: "なすは夏の野菜です。", reading: "なすはなつのやさいです。", meanings: { en: "Eggplant is a summer vegetable.", bn: "বেগুন গ্রীষ্মের সবজি।", ne: "भन्टा गर्मीको तरकारी हो।" } } },
            { word: "キャベツ", meanings: { en: "Cabbage", bn: "বাঁধাকপি", ne: "बन्दागोभी" }, example: { jp: "キャベツを半分に切ります。", reading: "キャベツをはんぶんにきります。", meanings: { en: "I cut the cabbage in half.", bn: "আমি বাঁধাকপি অর্ধেক করে কাটি।", ne: "मैले बन्दा आधा काटें।" } } },
            { word: "たまねぎ", meanings: { en: "Onion", bn: "পেঁয়াজ", ne: "प्याज" }, example: { jp: "たまねぎを切ると、涙が出ます。", reading: "たまねぎをきると、なみだがでます。", meanings: { en: "When I cut onions, tears come out.", bn: "পেঁয়াজ কাটলে চোখে পানি আসে।", ne: "प्याज काट्दा आँसु आउँछ।" } } },
            { word: "にんじん", meanings: { en: "Carrot", bn: "গাজর", ne: "गाजर" }, example: { jp: "にんじんは目にいいです。", reading: "にんじんはめにいいです。", meanings: { en: "Carrots are good for your eyes.", bn: "গাজর চোখের জন্য ভালো।", ne: "गाजर आँखाका लागि राम्रो हुन्छ।" } } },
            { word: "じゃがいも", meanings: { en: "Potato", bn: "আলু", ne: "आलु" }, example: { jp: "カレーにじゃがいもを入れます。", reading: "カレーにじゃがいもをいれます。", meanings: { en: "I put potatoes in the curry.", bn: "আমি কারিতে আলু দিই।", ne: "मैले करीमा आलु हालें।" } } },
            { word: "レタス", meanings: { en: "Lettuce", bn: "লেটুস", ne: "सलादपात (लेटुस)" }, example: { jp: "レタスでサラダを作ります。", reading: "レタスでサラダをつくります。", meanings: { en: "I make a salad with lettuce.", bn: "আমি লেটুস দিয়ে সালাদ বানাই।", ne: "म लेटुसको सलाद बनाउँछु।" } } },
            { word: "いちご", meanings: { en: "Strawberry", bn: "স্ট্রবেরি", ne: "स्ट्रबेरी" }, example: { jp: "いちごのケーキが好きです。", reading: "いちごのケーキがすきです。", meanings: { en: "I like strawberry cake.", bn: "আমি স্ট্রবেরি কেক পছন্দ করি।", ne: "मलाई स्ट्रबेरी केक मन पर्छ।" } } },
            { word: "もも", meanings: { en: "Peach", bn: "পীচ", ne: "आरु" }, example: { jp: "ももはやわらかくて甘いです。", reading: "ももはやわらかくてあまいです。", meanings: { en: "Peaches are soft and sweet.", bn: "পিচ নরম আর মিষ্টি।", ne: "आरु नरम र गुलियो हुन्छ।" } } },
            { word: "すいか", meanings: { en: "Watermelon", bn: "তরমুজ", ne: "तरबुजा" }, example: { jp: "夏にすいかを食べます。", reading: "なつにすいかをたべます。", meanings: { en: "I eat watermelon in summer.", bn: "গ্রীষ্মে আমি তরমুজ খাই।", ne: "म गर्मीमा तरबुजा खान्छु।" } } },
            { word: "ぶどう", meanings: { en: "Grape", bn: "আঙুর", ne: "अंगुर" }, example: { jp: "このぶどうは種がありません。", reading: "このぶどうはたねがありません。", meanings: { en: "These grapes have no seeds.", bn: "এই আঙুরে বীজ নেই।", ne: "यी अंगुरमा बीउ छैन।" } } },
            { word: "みかん", meanings: { en: "Mandarin orange", bn: "কমলা", ne: "सुन्तला" }, example: { jp: "冬はこたつでみかんを食べます。", reading: "ふゆはこたつでみかんをたべます。", meanings: { en: "In winter I eat mandarin oranges at the kotatsu.", bn: "শীতে কোতাতসুতে বসে কমলা খাই।", ne: "जाडोमा म कोताचुमा बसेर सुन्तला खान्छु।" } } },
            { word: "バナナ", meanings: { en: "Banana", bn: "কলা", ne: "केरा" }, example: { jp: "朝ごはんにバナナを食べました。", reading: "あさごはんにバナナをたべました。", meanings: { en: "I ate a banana for breakfast.", bn: "সকালের নাস্তায় একটি কলা খেয়েছি।", ne: "मैले बिहानको खानामा केरा खाएँ।" } } }
        ]
    },
    {
        id: "meat-fish",
        title: "Meat & Fish",
        icon: "fa-solid fa-drumstick-bite",
        chapterRef: "hobbies-skills-ability",
        items: [
            { word: "牛肉", reading: "ぎゅうにく", meanings: { en: "Beef", bn: "গরুর মাংস", ne: "गाईको मासु" }, example: { jp: "牛肉でカレーを作りました。", reading: "ぎゅうにくでカレーをつくりました。", meanings: { en: "I made curry with beef.", bn: "আমি গরুর মাংস দিয়ে কারি রান্না করেছি।", ne: "मैले गाईको मासुबाट करी बनाएँ।" } } },
            { word: "鶏肉", reading: "とりにく", meanings: { en: "Chicken", bn: "মুরগির মাংস", ne: "कुखुराको मासु" }, example: { jp: "鶏肉はやすくておいしいです。", reading: "とりにくはやすくておいしいです。", meanings: { en: "Chicken is cheap and tasty.", bn: "মুরগির মাংস সস্তা আর মজার।", ne: "कुखुराको मासु सस्तो र मीठो हुन्छ।" } } },
            { word: "豚肉", reading: "ぶたにく", meanings: { en: "Pork", bn: "শুকরের মাংস", ne: "सुँगुरको मासु" }, example: { jp: "豚肉を食べない人もいます。", reading: "ぶたにくをたべないひともいます。", meanings: { en: "Some people don't eat pork.", bn: "কেউ কেউ শূকরের মাংস খায় না।", ne: "कतिपय मानिस सुँगुरको मासु खाँदैनन्।" } } },
            { word: "ハム", meanings: { en: "Ham", bn: "হ্যাম", ne: "ह्याम" }, example: { jp: "サンドウィッチにハムを入れます。", reading: "サンドウィッチにハムをいれます。", meanings: { en: "I put ham in the sandwich.", bn: "আমি স্যান্ডউইচে হ্যাম দিই।", ne: "म स्यान्डविचमा ह्याम राख्छु।" } } },
            { word: "ソーセージ", meanings: { en: "Sausage", bn: "সসেজ", ne: "ससेज" }, example: { jp: "朝ごはんにソーセージを焼きます。", reading: "あさごはんにソーセージをやきます。", meanings: { en: "I grill sausages for breakfast.", bn: "সকালের নাস্তায় সসেজ ভাজি।", ne: "म बिहानको खानामा ससेज पोल्छु।" } } },
            { word: "さけ", meanings: { en: "Salmon", bn: "স্যামন মাছ", ne: "सामन माछा" }, example: { jp: "さけのおにぎりが一番好きです。", reading: "さけのおにぎりがいちばんすきです。", meanings: { en: "Salmon rice balls are my favorite.", bn: "স্যামন ওনিগিরি আমার সবচেয়ে প্রিয়।", ne: "साल्मन भएको ओनिगिरी मेरो मनपर्ने हो।" } } },
            { word: "まぐろ", meanings: { en: "Tuna", bn: "টুনা মাছ", ne: "टुना माछा" }, example: { jp: "まぐろのすしはおいしいです。", meanings: { en: "Tuna sushi is delicious.", bn: "টুনা সুশি খুব সুস্বাদু।", ne: "टुना सुसी मीठो हुन्छ।" } } },
            { word: "えび", meanings: { en: "Shrimp", bn: "চিংড়ি", ne: "झिँगे माछा" }, example: { jp: "えびのてんぷらを食べました。", reading: "えびのてんぷらをたべました。", meanings: { en: "I ate shrimp tempura.", bn: "আমি চিংড়ির তেম্পুরা খেয়েছি।", ne: "मैले झिँगेको टेम्पुरा खाएँ।" } } },
            { word: "かに", meanings: { en: "Crab", bn: "কাঁকড়া", ne: "गँगटा" }, example: { jp: "北海道でかにを食べたいです。", reading: "ほっかいどうでかにをたべたいです。", meanings: { en: "I want to eat crab in Hokkaido.", bn: "আমি হোক্কাইদোতে কাঁকড়া খেতে চাই।", ne: "म होक्काइडोमा गंगटा खान चाहन्छु।" } } },
            { word: "たこ", meanings: { en: "Octopus", bn: "অক্টোপাস", ne: "अक्टोपस" }, example: { jp: "たこには足が八本あります。", reading: "たこにはあしがはっぽんあります。", meanings: { en: "An octopus has eight legs.", bn: "অক্টোপাসের আটটি পা আছে।", ne: "अक्टोपसका आठवटा खुट्टा हुन्छन्।" } } }
        ]
    },
    {
        id: "color-taste",
        title: "Color & Taste",
        icon: "fa-solid fa-palette",
        chapterRef: "objects-places-demonstratives",
        items: [
            { word: "白", reading: "しろ", meanings: { en: "White", bn: "সাদা", ne: "सेतो" }, example: { jp: "白いシャツを着ています。", reading: "しろいシャツをきています。", meanings: { en: "I am wearing a white shirt.", bn: "আমি একটি সাদা শার্ট পরে আছি।", ne: "मैले सेतो सर्ट लगाएको छु।" } } },
            { word: "黒", reading: "くろ", meanings: { en: "Black", bn: "কালো", ne: "कालो" }, example: { jp: "黒いかばんを買いました。", reading: "くろいかばんをかいました。", meanings: { en: "I bought a black bag.", bn: "আমি একটি কালো ব্যাগ কিনেছি।", ne: "मैले कालो झोला किनें।" } } },
            { word: "赤", reading: "あか", meanings: { en: "Red", bn: "লাল", ne: "रातो" }, example: { jp: "信号が赤になりました。", reading: "しんごうがあかになりました。", meanings: { en: "The traffic light turned red.", bn: "ট্রাফিক লাইট লাল হয়ে গেছে।", ne: "ट्राफिक बत्ती रातो भयो।" } } },
            { word: "青", reading: "あお", meanings: { en: "Blue", bn: "নীল", ne: "नीलो" }, example: { jp: "今日は空が青くてきれいです。", reading: "きょうはそらがあおくてきれいです。", meanings: { en: "The sky is blue and beautiful today.", bn: "আজ আকাশ নীল আর সুন্দর।", ne: "आज आकाश निलो र सुन्दर छ।" } } },
            { word: "緑", reading: "みどり", meanings: { en: "Green", bn: "সবুজ", ne: "हरियो" }, example: { jp: "公園は緑が多いです。", reading: "こうえんはみどりがおおいです。", meanings: { en: "The park has a lot of greenery.", bn: "পার্কে অনেক সবুজ গাছপালা।", ne: "पार्कमा धेरै हरियाली छ।" } } },
            { word: "紫", reading: "むらさき", meanings: { en: "Purple", bn: "বেগুনি", ne: "बैजनी" }, example: { jp: "姉は紫が好きです。", reading: "あねはむらさきがすきです。", meanings: { en: "My older sister likes purple.", bn: "আমার বড় বোন বেগুনি রং পছন্দ করে।", ne: "मेरी दिदीलाई बैजनी रंग मन पर्छ।" } } },
            { word: "黄色", reading: "きいろ", meanings: { en: "Yellow", bn: "হলুদ", ne: "पहेंलो" }, example: { jp: "黄色い花がさいています。", reading: "きいろいはながさいています。", meanings: { en: "Yellow flowers are blooming.", bn: "হলুদ ফুল ফুটেছে।", ne: "पहेंला फूल फुलेका छन्।" } } },
            { word: "茶色", reading: "ちゃいろ", meanings: { en: "Brown", bn: "বাদামি", ne: "खैरो" }, example: { jp: "茶色の靴をはいています。", reading: "ちゃいろのくつをはいています。", meanings: { en: "I am wearing brown shoes.", bn: "আমি বাদামি জুতা পরে আছি।", ne: "मैले खैरो जुत्ता लगाएको छु।" } } },
            { word: "甘い", reading: "あまい", meanings: { en: "Sweet", bn: "মিষ্টি", ne: "गुलियो" }, example: { jp: "このケーキはとても甘いです。", reading: "このケーキはとてもあまいです。", meanings: { en: "This cake is very sweet.", bn: "এই কেকটা খুব মিষ্টি।", ne: "यो केक धेरै गुलियो छ।" } } },
            { word: "辛い", reading: "からい", meanings: { en: "Spicy / hot", bn: "ঝাল", ne: "पिरो" }, example: { jp: "このカレーは少し辛いです。", reading: "このカレーはすこしからいです。", meanings: { en: "This curry is a little spicy.", bn: "এই কারিটা একটু ঝাল।", ne: "यो करी अलि पिरो छ।" } } },
            { word: "苦い", reading: "にがい", meanings: { en: "Bitter", bn: "তেতো", ne: "तितो" }, example: { jp: "この薬は苦いです。", reading: "このくすりはにがいです。", meanings: { en: "This medicine is bitter.", bn: "এই ওষুধটা তেতো।", ne: "यो औषधि तितो छ।" } } },
            { word: "酸っぱい", reading: "すっぱい", meanings: { en: "Sour", bn: "টক", ne: "अमिलो" }, example: { jp: "レモンは酸っぱいです。", reading: "レモンはすっぱいです。", meanings: { en: "Lemons are sour.", bn: "লেবু টক।", ne: "कागती अमिलो हुन्छ।" } } },
            { word: "塩辛い", reading: "しおからい", meanings: { en: "Salty", bn: "নোনতা", ne: "नुनिलो" }, example: { jp: "このスープは塩辛いです。", reading: "このスープはしおからいです。", meanings: { en: "This soup is salty.", bn: "এই স্যুপটা লবণাক্ত।", ne: "यो सुप नुनिलो छ।" } } }
        ]
    },
    {
        id: "music-sports-movies",
        title: "Music, Sports & Movies",
        icon: "fa-solid fa-music",
        chapterRef: "shopping-money-clothing",
        items: [
            { word: "ポップス", meanings: { en: "Pop (music)", bn: "পপ সঙ্গীত", ne: "पप (संगीत)" }, example: { jp: "妹はポップスをよく聞きます。", reading: "いもうとはポップスをよくききます。", meanings: { en: "My younger sister often listens to pop music.", bn: "আমার ছোট বোন প্রায়ই পপ গান শোনে।", ne: "मेरी बहिनी प्रायः पप संगीत सुन्छिन्।" } } },
            { word: "ロック", meanings: { en: "Rock (music)", bn: "রক সঙ্গীত", ne: "रक (संगीत)" }, example: { jp: "ロックのコンサートに行きました。", reading: "ロックのコンサートにいきました。", meanings: { en: "I went to a rock concert.", bn: "আমি একটি রক কনসার্টে গিয়েছিলাম।", ne: "म रक कन्सर्टमा गएँ।" } } },
            { word: "ジャズ", meanings: { en: "Jazz", bn: "জ্যাজ", ne: "ज्याज" }, example: { jp: "夜はジャズを聞きながら本を読みます。", reading: "よるはジャズをききながらほんをよみます。", meanings: { en: "At night I read while listening to jazz.", bn: "রাতে জ্যাজ শুনতে শুনতে বই পড়ি।", ne: "राति म ज्याज सुन्दै पढ्छु।" } } },
            { word: "クラシック", meanings: { en: "Classical music", bn: "ধ্রুপদী সঙ্গীত", ne: "शास्त्रीय संगीत" }, example: { jp: "クラシックを聞くと、落ち着きます。", reading: "クラシックをきくと、おちつきます。", meanings: { en: "Listening to classical music calms me down.", bn: "ক্লাসিক্যাল গান শুনলে মন শান্ত হয়।", ne: "शास्त्रीय संगीत सुन्दा मन शान्त हुन्छ।" } } },
            { word: "サッカー", meanings: { en: "Soccer", bn: "ফুটবল", ne: "फुटबल" }, example: { jp: "日曜日にサッカーをします。", reading: "にちようびにサッカーをします。", meanings: { en: "I play soccer on Sundays.", bn: "আমি রবিবার ফুটবল খেলি।", ne: "म आइतबार फुटबल खेल्छु।" } } },
            { word: "野球", reading: "やきゅう", meanings: { en: "Baseball", bn: "বেসবল", ne: "बेसबल" }, example: { jp: "日本では野球が人気です。", reading: "にほんではやきゅうがにんきです。", meanings: { en: "Baseball is popular in Japan.", bn: "জাপানে বেসবল জনপ্রিয়।", ne: "जापानमा बेसबल लोकप्रिय छ।" } } },
            { word: "テニス", meanings: { en: "Tennis", bn: "টেনিস", ne: "टेनिस" }, example: { jp: "週に一回テニスをします。", reading: "しゅうにいっかいテニスをします。", meanings: { en: "I play tennis once a week.", bn: "আমি সপ্তাহে একবার টেনিস খেলি।", ne: "म हप्तामा एक पटक टेनिस खेल्छु।" } } },
            { word: "バスケットボール", meanings: { en: "Basketball", bn: "বাস্কেটবল", ne: "बास्केटबल" }, example: { jp: "兄はバスケットボールが上手です。", reading: "あにはバスケットボールがじょうずです。", meanings: { en: "My older brother is good at basketball.", bn: "আমার বড় ভাই বাস্কেটবলে দক্ষ।", ne: "मेरो दाइ बास्केटबलमा सिपालु हुनुहुन्छ।" } } },
            { word: "水泳", reading: "すいえい", meanings: { en: "Swimming", bn: "সাঁতার", ne: "पौडी" }, example: { jp: "水泳は体にいいです。", reading: "すいえいはからだにいいです。", meanings: { en: "Swimming is good for your body.", bn: "সাঁতার শরীরের জন্য ভালো।", ne: "पौडी शरीरका लागि राम्रो हुन्छ।" } } },
            { word: "ホラー", meanings: { en: "Horror (film)", bn: "ভৌতিক সিনেমা", ne: "डरलाग्दो (फिल्म)" }, example: { jp: "ホラー映画はこわくて見られません。", reading: "ホラーえいがはこわくてみられません。", meanings: { en: "Horror movies are too scary for me to watch.", bn: "হরর সিনেমা এত ভয়ের যে আমি দেখতে পারি না।", ne: "डरलाग्दा फिल्म मलाई हेर्नै नसकिने गरी डर लाग्छ।" } } },
            { word: "アクション", meanings: { en: "Action (film)", bn: "অ্যাকশন সিনেমা", ne: "एक्सन (फिल्म)" }, example: { jp: "アクション映画が大好きです。", reading: "アクションえいががだいすきです。", meanings: { en: "I love action movies.", bn: "আমি অ্যাকশন সিনেমা খুব পছন্দ করি।", ne: "मलाई एक्सन फिल्म धेरै मन पर्छ।" } } },
            { word: "喜劇", reading: "きげき", meanings: { en: "Comedy (film)", bn: "কমেডি সিনেমা", ne: "कमेडी (फिल्म)" }, example: { jp: "喜劇を見て、たくさん笑いました。", reading: "きげきをみて、たくさんわらいました。", meanings: { en: "I watched a comedy and laughed a lot.", bn: "কমেডি দেখে অনেক হেসেছি।", ne: "मैले कमेडी हेरेर धेरै हाँसें।" } } }
        ]
    },
    {
        id: "inside-house",
        title: "Inside the House",
        icon: "fa-solid fa-door-open",
        chapterRef: "getting-around-time-sequencing",
        items: [
            { word: "玄関", reading: "げんかん", meanings: { en: "Entrance hall", bn: "প্রবেশপথ", ne: "प्रवेशद्वार (घरको)" }, example: { jp: "玄関で靴をぬいでください。", reading: "げんかんでくつをぬいでください。", meanings: { en: "Please take off your shoes at the entrance.", bn: "প্রবেশপথে জুতা খুলে রাখুন।", ne: "कृपया प्रवेशद्वारमा जुत्ता फुकाल्नुहोस्।" } } },
            { word: "居間", reading: "いま", meanings: { en: "Living room", bn: "বসার ঘর", ne: "बैठक कोठा" }, example: { jp: "家族は居間でテレビを見ています。", reading: "かぞくはいまでテレビをみています。", meanings: { en: "My family is watching TV in the living room.", bn: "পরিবারের সবাই বসার ঘরে টিভি দেখছে।", ne: "मेरो परिवार बैठक कोठामा टिभी हेर्दैछ।" } } },
            { word: "寝室", reading: "しんしつ", meanings: { en: "Bedroom", bn: "শোবার ঘর", ne: "सुत्ने कोठा" }, example: { jp: "寝室にベッドが二つあります。", reading: "しんしつにベッドがふたつあります。", meanings: { en: "There are two beds in the bedroom.", bn: "শোবার ঘরে দুটি খাট আছে।", ne: "सुत्ने कोठामा दुई वटा खाट छन्।" } } },
            { word: "台所", reading: "だいどころ", meanings: { en: "Kitchen", bn: "রান্নাঘর", ne: "भान्सा" }, example: { jp: "台所はとてもきれいです。", reading: "だいどころはとてもきれいです。", meanings: { en: "The kitchen is very clean.", bn: "রান্নাঘরটা খুব পরিষ্কার।", ne: "भान्सा धेरै सफा छ।" } } },
            { word: "風呂場", reading: "ふろば", meanings: { en: "Bathroom", bn: "গোসলখানা", ne: "नुहाउने कोठा" }, example: { jp: "風呂場で体を洗います。", reading: "ふろばでからだをあらいます。", meanings: { en: "I wash myself in the bathroom.", bn: "আমি গোসলখানায় শরীর ধুই।", ne: "म नुहाउने कोठामा नुहाउँछु।" } } },
            { word: "洗面所", reading: "せんめんじょ", meanings: { en: "Washroom", bn: "হাত-মুখ ধোয়ার ঘর", ne: "हातमुख धुने ठाउँ" }, example: { jp: "洗面所で歯をみがきます。", reading: "せんめんじょではをみがきます。", meanings: { en: "I brush my teeth in the washroom.", bn: "আমি বেসিনের ঘরে দাঁত মাজি।", ne: "म हातमुख धुने ठाउँमा दाँत माझ्छु।" } } },
            { word: "トイレ", meanings: { en: "Toilet", bn: "টয়লেট", ne: "शौचालय (ट्वाइलेट)" }, example: { jp: "トイレはどこですか。", meanings: { en: "Where is the toilet?", bn: "টয়লেট কোথায়?", ne: "शौचालय कहाँ छ?" } } },
            { word: "廊下", reading: "ろうか", meanings: { en: "Hallway", bn: "করিডোর", ne: "करिडोर, बरन्डा" }, example: { jp: "廊下を走らないでください。", reading: "ろうかをはしらないでください。", meanings: { en: "Please don't run in the hallway.", bn: "করিডোরে দৌড়াবেন না।", ne: "कृपया करिडोरमा नदौडनुहोस्।" } } },
            { word: "ベランダ", meanings: { en: "Balcony", bn: "বারান্দা", ne: "बालकोनी" }, example: { jp: "ベランダで洗濯物を干します。", reading: "ベランダでせんたくものをほします。", meanings: { en: "I hang the laundry on the balcony.", bn: "আমি বারান্দায় কাপড় শুকাতে দিই।", ne: "म बालकोनीमा लुगा सुकाउँछु।" } } },
            { word: "庭", reading: "にわ", meanings: { en: "Garden", bn: "বাগান", ne: "बगैंचा" }, example: { jp: "庭に花を植えました。", reading: "にわにはなをうえました。", meanings: { en: "I planted flowers in the garden.", bn: "আমি বাগানে ফুলগাছ লাগিয়েছি।", ne: "मैले बगैंचामा फूल रोपें।" } } },
            { word: "押し入れ", reading: "おしいれ", meanings: { en: "Japanese-style closet", bn: "জাপানি স্টাইলের আলমারি", ne: "जापानी शैलीको दराज (ओशिइरे)" }, example: { jp: "布団は押し入れの中にあります。", reading: "ふとんはおしいれのなかにあります。", meanings: { en: "The futon is in the closet.", bn: "ফুতোন আলমারির ভেতরে আছে।", ne: "फुतोन दराजमा छ।" } } },
            { word: "布団", reading: "ふとん", meanings: { en: "Futon (mattress & quilt)", bn: "জাপানি স্টাইলের বিছানা", ne: "फुतोन (डसना र सिरक)" }, example: { jp: "毎晩布団で寝ます。", reading: "まいばんふとんでねます。", meanings: { en: "I sleep on a futon every night.", bn: "আমি প্রতি রাতে ফুতোনে ঘুমাই।", ne: "म हरेक राति फुतोनमा सुत्छु।" } } }
        ]
    },
    {
        id: "restaurant-menu",
        title: "Restaurant Menu",
        icon: "fa-solid fa-utensils",
        chapterRef: "describing-people-things",
        items: [
            { word: "定食", reading: "ていしょく", meanings: { en: "Set meal", bn: "সেট মিল", ne: "सेट खाना" }, example: { jp: "昼ごはんに定食を食べました。", reading: "ひるごはんにていしょくをたべました。", meanings: { en: "I had a set meal for lunch.", bn: "দুপুরে আমি সেট মিল খেয়েছি।", ne: "मैले दिउँसो सेट खाना खाएँ।" } } },
            { word: "カレーライス", meanings: { en: "Curry and rice", bn: "কারি রাইস", ne: "करी र भात" }, example: { jp: "カレーライスを一つお願いします。", reading: "カレーライスをひとつおねがいします。", meanings: { en: "One curry and rice, please.", bn: "একটা কারি রাইস দিন, প্লিজ।", ne: "एउटा करी र भात दिनुहोस्।" } } },
            { word: "ハンバーグ", meanings: { en: "Hamburg steak", bn: "হ্যামবার্গ স্টিক", ne: "ह्याम्बर्ग स्टेक" }, example: { jp: "子どもはハンバーグが好きです。", reading: "こどもはハンバーグがすきです。", meanings: { en: "Children like hamburg steak.", bn: "বাচ্চারা হামবার্গ স্টেক পছন্দ করে।", ne: "बच्चाहरूलाई ह्याम्बर्ग स्टेक मन पर्छ।" } } },
            { word: "サラダ", meanings: { en: "Salad", bn: "সালাদ", ne: "सलाद" }, example: { jp: "サラダもいっしょにどうですか。", meanings: { en: "How about a salad with it?", bn: "সাথে একটা সালাদ নেবেন?", ne: "साथमा सलाद कसो होला?" } } },
            { word: "スープ", meanings: { en: "Soup", bn: "স্যুপ", ne: "सुप" }, example: { jp: "今日のスープはコーンスープです。", reading: "きょうのスープはコーンスープです。", meanings: { en: "Today's soup is corn soup.", bn: "আজকের স্যুপ কর্ন স্যুপ।", ne: "आजको सुप मकैको सुप हो।" } } },
            { word: "スパゲティー", meanings: { en: "Spaghetti", bn: "স্প্যাগেটি", ne: "स्पागेटी" }, example: { jp: "スパゲティーを作りましょう。", reading: "スパゲティーをつくりましょう。", meanings: { en: "Let's make spaghetti.", bn: "চলো স্প্যাগেটি বানাই।", ne: "स्पागेटी बनाऔं।" } } },
            { word: "サンドウィッチ", meanings: { en: "Sandwich", bn: "স্যান্ডউইচ", ne: "स्यान्डविच" }, example: { jp: "駅でサンドウィッチを買いました。", reading: "えきでサンドウィッチをかいました。", meanings: { en: "I bought a sandwich at the station.", bn: "আমি স্টেশনে একটা স্যান্ডউইচ কিনেছি।", ne: "मैले स्टेसनमा स्यान्डविच किनें।" } } },
            { word: "うどん", meanings: { en: "Udon noodles", bn: "উদন নুডলস", ne: "उडोन चाउचाउ" }, example: { jp: "寒い日は温かいうどんがいいです。", reading: "さむいひはあたたかいうどんがいいです。", meanings: { en: "On cold days, hot udon is nice.", bn: "ঠান্ডার দিনে গরম উদোন খেতে ভালো লাগে।", ne: "जाडो दिनमा तातो उडोन मीठो लाग्छ।" } } },
            { word: "そば", meanings: { en: "Soba noodles", bn: "সোবা নুডলস", ne: "सोबा चाउचाउ" }, example: { jp: "夏は冷たいそばを食べます。", reading: "なつはつめたいそばをたべます。", meanings: { en: "In summer I eat cold soba.", bn: "গ্রীষ্মে আমি ঠান্ডা সোবা খাই।", ne: "गर्मीमा म चिसो सोबा खान्छु।" } } },
            { word: "ラーメン", meanings: { en: "Ramen", bn: "রামেন", ne: "रामेन" }, example: { jp: "この店のラーメンは有名です。", reading: "このみせのラーメンはゆうめいです。", meanings: { en: "This shop's ramen is famous.", bn: "এই দোকানের রামেন বিখ্যাত।", ne: "यो पसलको रामेन प्रसिद्ध छ।" } } },
            { word: "すし", meanings: { en: "Sushi", bn: "সুশি", ne: "सुसी" }, example: { jp: "すしを食べたことがありますか。", reading: "すしをたべたことがありますか。", meanings: { en: "Have you ever eaten sushi?", bn: "আপনি কি কখনো সুশি খেয়েছেন?", ne: "तपाईंले कहिल्यै सुसी खानुभएको छ?" } } },
            { word: "てんぷら", meanings: { en: "Tempura", bn: "টেম্পুরা", ne: "टेम्पुरा" }, example: { jp: "てんぷらは日本の料理です。", reading: "てんぷらはにほんのりょうりです。", meanings: { en: "Tempura is a Japanese dish.", bn: "তেম্পুরা একটি জাপানি খাবার।", ne: "टेम्पुरा जापानी परिकार हो।" } } },
            { word: "みそ汁", reading: "みそしる", meanings: { en: "Miso soup", bn: "মিসো স্যুপ", ne: "मिसो सुप" }, example: { jp: "毎朝みそ汁を飲みます。", reading: "まいあさみそしるをのみます。", meanings: { en: "I have miso soup every morning.", bn: "আমি প্রতিদিন সকালে মিসো স্যুপ খাই।", ne: "म हरेक बिहान मिसो सुप खान्छु।" } } }
        ]
    },
    {
        id: "town-places",
        title: "Places in Town",
        icon: "fa-solid fa-city",
        chapterRef: "getting-around-time-sequencing",
        items: [
            { word: "博物館", reading: "はくぶつかん", meanings: { en: "Museum", bn: "জাদুঘর", ne: "संग्रहालय" }, example: { jp: "博物館で古い刀を見ました。", reading: "はくぶつかんでふるいかたなをみました。", meanings: { en: "I saw an old sword at the museum.", bn: "আমি জাদুঘরে একটি পুরোনো তলোয়ার দেখেছি।", ne: "मैले संग्रहालयमा पुरानो तरबार देखें।" } } },
            { word: "美術館", reading: "びじゅつかん", meanings: { en: "Art museum", bn: "আর্ট মিউজিয়াম", ne: "कला संग्रहालय" }, example: { jp: "美術館で有名な絵を見ました。", reading: "びじゅつかんでゆうめいなえをみました。", meanings: { en: "I saw a famous painting at the art museum.", bn: "আর্ট মিউজিয়ামে একটি বিখ্যাত ছবি দেখেছি।", ne: "मैले कला संग्रहालयमा प्रसिद्ध चित्र हेरें।" } } },
            { word: "図書館", reading: "としょかん", meanings: { en: "Library", bn: "গ্রন্থাগার", ne: "पुस्तकालय" }, example: { jp: "図書館で勉強します。", reading: "としょかんでべんきょうします。", meanings: { en: "I study at the library.", bn: "আমি লাইব্রেরিতে পড়াশোনা করি।", ne: "म पुस्तकालयमा पढ्छु।" } } },
            { word: "映画館", reading: "えいがかん", meanings: { en: "Movie theater", bn: "সিনেমা হল", ne: "सिनेमा हल" }, example: { jp: "映画館は駅の前にあります。", reading: "えいがかんはえきのまえにあります。", meanings: { en: "The movie theater is in front of the station.", bn: "সিনেমা হল স্টেশনের সামনে।", ne: "सिनेमा हल स्टेसन अगाडि छ।" } } },
            { word: "動物園", reading: "どうぶつえん", meanings: { en: "Zoo", bn: "চিড়িয়াখানা", ne: "चिडियाखाना" }, example: { jp: "動物園でパンダを見ました。", reading: "どうぶつえんでパンダをみました。", meanings: { en: "I saw a panda at the zoo.", bn: "চিড়িয়াখানায় একটি পান্ডা দেখেছি।", ne: "मैले चिडियाखानामा पान्डा देखें।" } } },
            { word: "遊園地", reading: "ゆうえんち", meanings: { en: "Amusement park", bn: "বিনোদন পার্ক", ne: "मनोरञ्जन पार्क" }, example: { jp: "遊園地で一日遊びました。", reading: "ゆうえんちでいちにちあそびました。", meanings: { en: "I spent the whole day at the amusement park.", bn: "আমি সারাদিন বিনোদন পার্কে খেলেছি।", ne: "मैले दिनभरि मनोरञ्जन पार्कमा बिताएँ।" } } },
            { word: "お寺", reading: "おてら", meanings: { en: "Buddhist temple", bn: "বৌদ্ধ মন্দির", ne: "बौद्ध मन्दिर" }, example: { jp: "京都には古いお寺がたくさんあります。", reading: "きょうとにはふるいおてらがたくさんあります。", meanings: { en: "Kyoto has many old temples.", bn: "কিয়োতোতে অনেক পুরোনো মন্দির আছে।", ne: "क्योटोमा धेरै पुराना मन्दिर छन्।" } } },
            { word: "神社", reading: "じんじゃ", meanings: { en: "Shinto shrine", bn: "শিন্তো মন্দির", ne: "शिन्तो मन्दिर" }, example: { jp: "お正月に神社へ行きます。", reading: "おしょうがつにじんじゃへいきます。", meanings: { en: "I go to a shrine at New Year.", bn: "নববর্ষে আমি শিন্তো মন্দিরে যাই।", ne: "म नयाँ वर्षमा मन्दिर (जिन्जा) जान्छु।" } } },
            { word: "市役所", reading: "しやくしょ", meanings: { en: "City hall", bn: "পৌরসভা", ne: "नगरपालिका कार्यालय" }, example: { jp: "市役所で住民登録をしました。", reading: "しやくしょでじゅうみんとうろくをしました。", meanings: { en: "I registered my residence at city hall.", bn: "আমি সিটি হলে ঠিকানা নিবন্ধন করেছি।", ne: "मैले नगरपालिकामा बसोबास दर्ता गरें।" } } },
            { word: "警察署", reading: "けいさつしょ", meanings: { en: "Police station", bn: "থানা", ne: "प्रहरी कार्यालय" }, example: { jp: "さいふを警察署に届けました。", reading: "さいふをけいさつしょにとどけました。", meanings: { en: "I took the wallet to the police station.", bn: "আমি মানিব্যাগটি থানায় জমা দিয়েছি।", ne: "मैले पर्स प्रहरी कार्यालयमा बुझाएँ।" } } },
            { word: "消防署", reading: "しょうぼうしょ", meanings: { en: "Fire station", bn: "দমকল স্টেশন", ne: "दमकल केन्द्र" }, example: { jp: "消防署は学校のとなりです。", reading: "しょうぼうしょはがっこうのとなりです。", meanings: { en: "The fire station is next to the school.", bn: "ফায়ার স্টেশন স্কুলের পাশে।", ne: "दमकल केन्द्र विद्यालयको छेउमा छ।" } } },
            { word: "大使館", reading: "たいしかん", meanings: { en: "Embassy", bn: "দূতাবাস", ne: "दूतावास" }, example: { jp: "大使館でビザをもらいました。", reading: "たいしかんでビザをもらいました。", meanings: { en: "I got a visa at the embassy.", bn: "আমি দূতাবাস থেকে ভিসা পেয়েছি।", ne: "मैले दूतावासबाट भिसा लिएँ।" } } }
        ]
    },
    {
        id: "occupations",
        title: "Occupations",
        icon: "fa-solid fa-briefcase",
        chapterRef: "greetings-self-intro-numbers",
        items: [
            { word: "公務員", reading: "こうむいん", meanings: { en: "Civil servant", bn: "সরকারি কর্মচারী", ne: "सरकारी कर्मचारी" }, example: { jp: "父は市役所の公務員です。", reading: "ちちはしやくしょのこうむいんです。", meanings: { en: "My father is a civil servant at city hall.", bn: "আমার বাবা সিটি হলের সরকারি কর্মচারী।", ne: "मेरा बुबा नगरपालिकाका सरकारी कर्मचारी हुनुहुन्छ।" } } },
            { word: "店員", reading: "てんいん", meanings: { en: "Shop clerk", bn: "দোকান কর্মী", ne: "पसले, पसलको कर्मचारी" }, example: { jp: "店員さんに道を聞きました。", reading: "てんいんさんにみちをききました。", meanings: { en: "I asked the shop clerk for directions.", bn: "আমি দোকানের কর্মীর কাছে পথ জিজ্ঞেস করেছি।", ne: "मैले पसलेलाई बाटो सोधें।" } } },
            { word: "調理師", reading: "ちょうりし", meanings: { en: "Cook", bn: "রাঁধুনি", ne: "भान्से" }, example: { jp: "調理師の学校に通っています。", reading: "ちょうりしのがっこうにかよっています。", meanings: { en: "I attend a culinary school.", bn: "আমি রান্নার (শেফ) স্কুলে পড়ি।", ne: "म पाकशास्त्र विद्यालयमा पढ्छु।" } } },
            { word: "理容師", reading: "りようし", meanings: { en: "Barber", bn: "নাপিত", ne: "हजाम" }, example: { jp: "理容師に髪を切ってもらいました。", reading: "りようしにかみをきってもらいました。", meanings: { en: "I had my hair cut by a barber.", bn: "নাপিতের কাছে চুল কাটিয়েছি।", ne: "मैले हजामकहाँ कपाल काटें।" } } },
            { word: "弁護士", reading: "べんごし", meanings: { en: "Lawyer", bn: "আইনজীবী", ne: "वकिल" }, example: { jp: "弁護士に相談しました。", reading: "べんごしにそうだんしました。", meanings: { en: "I consulted a lawyer.", bn: "আমি একজন আইনজীবীর পরামর্শ নিয়েছি।", ne: "मैले वकिलसँग सल्लाह गरें।" } } },
            { word: "運転手", reading: "うんてんしゅ", meanings: { en: "Driver", bn: "চালক", ne: "चालक" }, example: { jp: "タクシーの運転手はとても親切でした。", reading: "タクシーのうんてんしゅはとてもしんせつでした。", meanings: { en: "The taxi driver was very kind.", bn: "ট্যাক্সিচালক খুব ভদ্র ছিলেন।", ne: "ट्याक्सी चालक धेरै दयालु थिए।" } } },
            { word: "警察官", reading: "けいさつかん", meanings: { en: "Police officer", bn: "পুলিশ কর্মকর্তা", ne: "प्रहरी" }, example: { jp: "警察官に道を教えてもらいました。", reading: "けいさつかんにみちをおしえてもらいました。", meanings: { en: "A police officer showed me the way.", bn: "একজন পুলিশ আমাকে পথ দেখিয়ে দিয়েছেন।", ne: "एक प्रहरीले मलाई बाटो देखाए।" } } },
            { word: "外交官", reading: "がいこうかん", meanings: { en: "Diplomat", bn: "কূটনীতিক", ne: "कूटनीतिज्ञ" }, example: { jp: "外交官はいろいろな国で働きます。", reading: "がいこうかんはいろいろなくにではたらきます。", meanings: { en: "Diplomats work in many different countries.", bn: "কূটনীতিকরা বিভিন্ন দেশে কাজ করেন।", ne: "कूटनीतिज्ञहरू विभिन्न देशमा काम गर्छन्।" } } },
            { word: "政治家", reading: "せいじか", meanings: { en: "Politician", bn: "রাজনীতিবিদ", ne: "राजनीतिज्ञ" }, example: { jp: "あの政治家はとても有名です。", reading: "あのせいじかはとてもゆうめいです。", meanings: { en: "That politician is very famous.", bn: "ওই রাজনীতিবিদ খুব বিখ্যাত।", ne: "ती राजनीतिज्ञ धेरै प्रसिद्ध छन्।" } } },
            { word: "画家", reading: "がか", meanings: { en: "Painter", bn: "চিত্রশিল্পী", ne: "चित्रकार" }, example: { jp: "この絵をかいた画家はフランス人です。", reading: "このえをかいたがかはフランスじんです。", meanings: { en: "The painter who painted this is French.", bn: "এই ছবিটি যে চিত্রশিল্পী এঁকেছেন তিনি ফরাসি।", ne: "यो चित्र बनाउने चित्रकार फ्रान्सेली हुन्।" } } },
            { word: "作家", reading: "さっか", meanings: { en: "Author", bn: "লেখক", ne: "लेखक" }, example: { jp: "私は作家になりたいです。", reading: "わたしはさっかになりたいです。", meanings: { en: "I want to become a writer.", bn: "আমি লেখক হতে চাই।", ne: "म लेखक बन्न चाहन्छु।" } } },
            { word: "建築家", reading: "けんちくか", meanings: { en: "Architect", bn: "স্থপতি", ne: "वास्तुकार" }, example: { jp: "建築家がこの家を設計しました。", reading: "けんちくかがこのいえをせっけいしました。", meanings: { en: "An architect designed this house.", bn: "একজন স্থপতি এই বাড়ির নকশা করেছেন।", ne: "एक वास्तुकारले यो घर डिजाइन गरे।" } } },
            { word: "デザイナー", meanings: { en: "Designer", bn: "ডিজাইনার", ne: "डिजाइनर" }, example: { jp: "姉は服のデザイナーです。", reading: "あねはふくのデザイナーです。", meanings: { en: "My older sister is a clothing designer.", bn: "আমার বড় বোন পোশাক ডিজাইনার।", ne: "मेरी दिदी लुगाकी डिजाइनर हुन्।" } } },
            { word: "ジャーナリスト", meanings: { en: "Journalist", bn: "সাংবাদিক", ne: "पत्रकार" }, example: { jp: "ジャーナリストがニュースを書いています。", reading: "ジャーナリストがニュースをかいています。", meanings: { en: "A journalist is writing the news.", bn: "একজন সাংবাদিক সংবাদ লিখছেন।", ne: "एक पत्रकार समाचार लेख्दैछन्।" } } }
        ]
    },
    {
        id: "body-symptoms",
        title: "Body & Symptoms",
        icon: "fa-solid fa-user-injured",
        chapterRef: "giving-lending-events",
        items: [
            { word: "頭", reading: "あたま", meanings: { en: "Head", bn: "মাথা", ne: "टाउको" }, example: { jp: "頭が痛いです。", reading: "あたまがいたいです。", meanings: { en: "I have a headache.", bn: "আমার মাথা ব্যথা করছে।", ne: "मलाई टाउको दुखेको छ।" } } },
            { word: "髪", reading: "かみ", meanings: { en: "Hair", bn: "চুল", ne: "कपाल" }, example: { jp: "妹は髪が長いです。", reading: "いもうとはかみがながいです。", meanings: { en: "My younger sister has long hair.", bn: "আমার ছোট বোনের চুল লম্বা।", ne: "मेरी बहिनीको कपाल लामो छ।" } } },
            { word: "顔", reading: "かお", meanings: { en: "Face", bn: "মুখ", ne: "अनुहार, मुख" }, example: { jp: "朝、顔を洗います。", reading: "あさ、かおをあらいます。", meanings: { en: "I wash my face in the morning.", bn: "সকালে আমি মুখ ধুই।", ne: "म बिहान मुख धुन्छु।" } } },
            { word: "目", reading: "め", meanings: { en: "Eye", bn: "চোখ", ne: "आँखा" }, example: { jp: "目が赤いですね。", reading: "めがあかいですね。", meanings: { en: "Your eyes are red.", bn: "তোমার চোখ লাল হয়ে আছে।", ne: "तिम्रो आँखा रातो भएको छ।" } } },
            { word: "耳", reading: "みみ", meanings: { en: "Ear", bn: "কান", ne: "कान" }, example: { jp: "うさぎは耳が長いです。", reading: "うさぎはみみがながいです。", meanings: { en: "Rabbits have long ears.", bn: "খরগোশের কান লম্বা।", ne: "खरायोका कान लामा हुन्छन्।" } } },
            { word: "口", reading: "くち", meanings: { en: "Mouth", bn: "মুখগহ্বর", ne: "मुख" }, example: { jp: "口を大きく開けてください。", reading: "くちをおおきくあけてください。", meanings: { en: "Please open your mouth wide.", bn: "অনুগ্রহ করে মুখ বড় করে খুলুন।", ne: "कृपया मुख ठूलो गरी खोल्नुहोस्।" } } },
            { word: "歯", reading: "は", meanings: { en: "Tooth", bn: "দাঁত", ne: "दाँत" }, example: { jp: "歯が痛くて、歯医者に行きました。", reading: "はがいたくて、はいしゃにいきました。", meanings: { en: "My tooth hurt, so I went to the dentist.", bn: "দাঁত ব্যথা করায় দাঁতের ডাক্তারের কাছে গিয়েছিলাম।", ne: "दाँत दुखेकाले म दन्त चिकित्सककहाँ गएँ।" } } },
            { word: "のど", meanings: { en: "Throat", bn: "গলা", ne: "घाँटी (कण्ठ)" }, example: { jp: "風邪でのどが痛いです。", reading: "かぜでのどがいたいです。", meanings: { en: "My throat hurts because of a cold.", bn: "ঠান্ডায় আমার গলা ব্যথা করছে।", ne: "रुघाले गर्दा मेरो घाँटी दुखेको छ।" } } },
            { word: "手", reading: "て", meanings: { en: "Hand", bn: "হাত", ne: "हात" }, example: { jp: "食べる前に手を洗いましょう。", reading: "たべるまえにてをあらいましょう。", meanings: { en: "Let's wash our hands before eating.", bn: "খাওয়ার আগে হাত ধুয়ে নিই।", ne: "खानुअघि हात धोऔं।" } } },
            { word: "足", reading: "あし", meanings: { en: "Leg / foot", bn: "পা", ne: "खुट्टा" }, example: { jp: "たくさん歩いて、足が痛いです。", reading: "たくさんあるいて、あしがいたいです。", meanings: { en: "I walked a lot and my feet hurt.", bn: "অনেক হেঁটে আমার পা ব্যথা করছে।", ne: "धेरै हिँडेर मेरो खुट्टा दुख्यो।" } } },
            { word: "せきが出る", reading: "せきがでる", meanings: { en: "To have a cough", bn: "কাশি হওয়া", ne: "खोकी लाग्नु" }, example: { jp: "昨日からせきが出ます。", reading: "きのうからせきがでます。", meanings: { en: "I have had a cough since yesterday.", bn: "গতকাল থেকে আমার কাশি হচ্ছে।", ne: "मलाई हिजोदेखि खोकी लागेको छ।" } } },
            { word: "鼻水が出る", reading: "はなみずがでる", meanings: { en: "To have a runny nose", bn: "নাক দিয়ে পানি পড়া", ne: "सिँगान बग्नु" }, example: { jp: "風邪で鼻水が出ます。", reading: "かぜではなみずがでます。", meanings: { en: "I have a runny nose because of a cold.", bn: "ঠান্ডায় আমার নাক দিয়ে পানি পড়ছে।", ne: "रुघाले मेरो सिँगान बगिरहेको छ।" } } },
            { word: "めまいがする", meanings: { en: "To feel dizzy", bn: "মাথা ঘোরা", ne: "रिंगटा लाग्नु" }, example: { jp: "急に立つと、めまいがします。", reading: "きゅうにたつと、めまいがします。", meanings: { en: "When I stand up suddenly, I feel dizzy.", bn: "হঠাৎ দাঁড়ালে মাথা ঘোরে।", ne: "अचानक उठ्दा मलाई रिंगटा लाग्छ।" } } }
        ]
    },
    {
        id: "physical-actions",
        title: "Physical Actions",
        icon: "fa-solid fa-person-running",
        chapterRef: "weather-seasons-reasons",
        items: [
            { word: "飛ぶ", reading: "とぶ", meanings: { en: "To fly", bn: "ওড়া", ne: "उड्नु" }, example: { jp: "鳥が空を飛んでいます。", reading: "とりがそらをとんでいます。", meanings: { en: "A bird is flying in the sky.", bn: "একটি পাখি আকাশে উড়ছে।", ne: "आकाशमा चरा उडिरहेको छ।" } } },
            { word: "跳ぶ", reading: "とぶ", meanings: { en: "To jump", bn: "লাফানো", ne: "उफ्रनु" }, example: { jp: "カエルが高く跳びました。", reading: "カエルがたかくとびました。", meanings: { en: "The frog jumped high.", bn: "ব্যাঙটি উঁচুতে লাফ দিয়েছে।", ne: "भ्यागुतो अग्लो उफ्र्यो।" } } },
            { word: "登る", reading: "のぼる", meanings: { en: "To climb", bn: "আরোহণ করা", ne: "चढ्नु" }, example: { jp: "富士山に登りたいです。", reading: "ふじさんにのぼりたいです。", meanings: { en: "I want to climb Mt. Fuji.", bn: "আমি ফুজি পর্বতে উঠতে চাই।", ne: "म फुजी हिमाल चढ्न चाहन्छु।" } } },
            { word: "走る", reading: "はしる", meanings: { en: "To run", bn: "দৌড়ানো", ne: "दौडनु" }, example: { jp: "毎朝公園を走ります。", reading: "まいあさこうえんをはしります。", meanings: { en: "I run in the park every morning.", bn: "আমি প্রতিদিন সকালে পার্কে দৌড়াই।", ne: "म हरेक बिहान पार्कमा दौडन्छु।" } } },
            { word: "泳ぐ", reading: "およぐ", meanings: { en: "To swim", bn: "সাঁতার কাটা", ne: "पौडी खेल्नु" }, example: { jp: "海で泳ぐのが好きです。", reading: "うみでおよぐのがすきです。", meanings: { en: "I like swimming in the sea.", bn: "আমি সমুদ্রে সাঁতার কাটতে পছন্দ করি।", ne: "मलाई समुद्रमा पौडी खेल्न मन पर्छ।" } } },
            { word: "転ぶ", reading: "ころぶ", meanings: { en: "To fall down", bn: "পড়ে যাওয়া", ne: "लड्नु" }, example: { jp: "雪の日に道で転びました。", reading: "ゆきのひにみちでころびました。", meanings: { en: "I fell down on the road on a snowy day.", bn: "তুষারের দিনে রাস্তায় পড়ে গিয়েছিলাম।", ne: "हिउँ परेको दिन म बाटोमा लडें।" } } },
            { word: "投げる", reading: "なげる", meanings: { en: "To throw", bn: "ছোঁড়া", ne: "फ्याँक्नु" }, example: { jp: "犬にボールを投げました。", reading: "いぬにボールをなげました。", meanings: { en: "I threw a ball to the dog.", bn: "আমি কুকুরের দিকে বল ছুড়েছি।", ne: "मैले कुकुरतिर बल फ्याँकें।" } } },
            { word: "引く", reading: "ひく", meanings: { en: "To pull", bn: "টানা", ne: "तान्नु" }, example: { jp: "このドアは引いて開けてください。", reading: "このドアはひいてあけてください。", meanings: { en: "Please pull this door to open it.", bn: "এই দরজাটা টেনে খুলুন।", ne: "कृपया यो ढोका तानेर खोल्नुहोस्।" } } },
            { word: "押す", reading: "おす", meanings: { en: "To push", bn: "ধাক্কা দেওয়া", ne: "धकेल्नु, थिच्नु" }, example: { jp: "このボタンを押してください。", reading: "このボタンをおしてください。", meanings: { en: "Please press this button.", bn: "অনুগ্রহ করে এই বোতামটি চাপুন।", ne: "कृपया यो बटन थिच्नुहोस्।" } } },
            { word: "曲げる", reading: "まげる", meanings: { en: "To bend", bn: "বাঁকানো", ne: "मोड्नु, खुम्च्याउनु" }, example: { jp: "ひざを曲げて座ってください。", reading: "ひざをまげてすわってください。", meanings: { en: "Please bend your knees and sit down.", bn: "হাঁটু ভাঁজ করে বসুন।", ne: "कृपया घुँडा खुम्च्याएर बस्नुहोस्।" } } },
            { word: "伸ばす", reading: "のばす", meanings: { en: "To extend / stretch", bn: "প্রসারিত করা", ne: "तन्काउनु" }, example: { jp: "朝、体を伸ばします。", reading: "あさ、からだをのばします。", meanings: { en: "I stretch my body in the morning.", bn: "সকালে আমি শরীর টানটান করি (স্ট্রেচ করি)।", ne: "म बिहान शरीर तन्काउँछु।" } } }
        ]
    },
    {
        id: "traditional-culture",
        title: "Traditional Culture",
        icon: "fa-solid fa-torii-gate",
        chapterRef: "errands-verbs-connecting",
        items: [
            { word: "茶道", reading: "さどう", meanings: { en: "Tea ceremony", bn: "চা অনুষ্ঠান", ne: "चिया समारोह" }, example: { jp: "京都で茶道を体験しました。", reading: "きょうとでさどうをたいけんしました。", meanings: { en: "I experienced a tea ceremony in Kyoto.", bn: "কিয়োতোতে আমি চা অনুষ্ঠানের অভিজ্ঞতা নিয়েছি।", ne: "मैले क्योतोमा चिया समारोहको अनुभव लिएँ।" } } },
            { word: "華道", reading: "かどう", meanings: { en: "Flower arrangement", bn: "ফুল সাজানোর শিল্প", ne: "फूल सजावट (इकेबाना)" }, example: { jp: "母は華道を習っています。", reading: "はははかどうをならっています。", meanings: { en: "My mother is learning flower arrangement.", bn: "মা ফুল সাজানোর শিল্প শিখছেন।", ne: "मेरी आमा फूल सजावट (इकेबाना) सिक्दै हुनुहुन्छ।" } } },
            { word: "書道", reading: "しょどう", meanings: { en: "Calligraphy", bn: "ক্যালিগ্রাফি", ne: "सुलेखन" }, example: { jp: "小学校で書道を習いました。", reading: "しょうがっこうでしょどうをならいました。", meanings: { en: "I learned calligraphy in elementary school.", bn: "প্রাথমিক বিদ্যালয়ে আমি ক্যালিগ্রাফি শিখেছি।", ne: "मैले प्राथमिक विद्यालयमा सुलेख सिकेँ।" } } },
            { word: "歌舞伎", reading: "かぶき", meanings: { en: "Kabuki (theater)", bn: "কাবুকি নাট্যধারা", ne: "काबुकी (नाटक)" }, example: { jp: "東京で歌舞伎を見ました。", reading: "とうきょうでかぶきをみました。", meanings: { en: "I watched kabuki in Tokyo.", bn: "আমি টোকিওতে কাবুকি দেখেছি।", ne: "मैले टोकियोमा काबुकी हेरें।" } } },
            { word: "能", reading: "のう", meanings: { en: "Noh (theater)", bn: "নো নাট্যধারা", ne: "नो (नाटक)" }, example: { jp: "能は古い日本の劇です。", reading: "のうはふるいにほんのげきです。", meanings: { en: "Noh is an old Japanese theater.", bn: "নো একটি প্রাচীন জাপানি নাট্যকলা।", ne: "नो पुरानो जापानी नाटक हो।" } } },
            { word: "相撲", reading: "すもう", meanings: { en: "Sumo wrestling", bn: "সুমো কুস্তি", ne: "सुमो कुस्ती" }, example: { jp: "テレビで相撲を見るのが好きです。", reading: "テレビですもうをみるのがすきです。", meanings: { en: "I like watching sumo on TV.", bn: "আমি টিভিতে সুমো দেখতে পছন্দ করি।", ne: "मलाई टिभीमा सुमो हेर्न मन पर्छ।" } } },
            { word: "柔道", reading: "じゅうどう", meanings: { en: "Judo", bn: "জুডো", ne: "जुडो" }, example: { jp: "弟は柔道を習っています。", reading: "おとうとはじゅうどうをならっています。", meanings: { en: "My younger brother is learning judo.", bn: "আমার ছোট ভাই জুডো শিখছে।", ne: "मेरो भाइ जुडो सिक्दैछ।" } } },
            { word: "剣道", reading: "けんどう", meanings: { en: "Kendo", bn: "কেন্ডো", ne: "केन्डो" }, example: { jp: "剣道では竹の刀を使います。", reading: "けんどうではたけのかたなをつかいます。", meanings: { en: "In kendo, you use a bamboo sword.", bn: "কেন্দোতে বাঁশের তলোয়ার ব্যবহার করা হয়।", ne: "केन्डोमा बाँसको तरबार प्रयोग गरिन्छ।" } } },
            { word: "空手", reading: "からて", meanings: { en: "Karate", bn: "কারাতে", ne: "कराते" }, example: { jp: "空手は沖縄から来ました。", reading: "からてはおきなわからきました。", meanings: { en: "Karate came from Okinawa.", bn: "কারাতে ওকিনাওয়া থেকে এসেছে।", ne: "कराते ओकिनावाबाट आएको हो।" } } },
            { word: "カラオケ", meanings: { en: "Karaoke", bn: "ক্যারাওকে", ne: "कराओके" }, example: { jp: "週末に友だちとカラオケに行きます。", reading: "しゅうまつにともだちとカラオケにいきます。", meanings: { en: "I go to karaoke with friends on weekends.", bn: "সপ্তাহান্তে বন্ধুদের সাথে কারাওকে যাই।", ne: "म सप्ताहन्तमा साथीहरूसँग कराओके जान्छु।" } } },
            { word: "盆踊り", reading: "ぼんおどり", meanings: { en: "Bon dance", bn: "বন নৃত্য", ne: "बोन नाच" }, example: { jp: "夏祭りで盆踊りをおどりました。", reading: "なつまつりでぼんおどりをおどりました。", meanings: { en: "I danced the Bon dance at the summer festival.", bn: "গ্রীষ্ম উৎসবে আমি বোন নাচ নেচেছি।", ne: "मैले गर्मीको चाडमा बोन नाच नाचें।" } } }
        ]
    },
    {
        id: "clothes",
        title: "Clothes",
        icon: "fa-solid fa-shirt",
        chapterRef: "opinions-society-politeness",
        items: [
            { word: "スーツ", meanings: { en: "Suit", bn: "স্যুট", ne: "सुट" }, example: { jp: "会社にスーツを着て行きます。", reading: "かいしゃにスーツをきていきます。", meanings: { en: "I wear a suit to work.", bn: "আমি অফিসে স্যুট পরে যাই।", ne: "म काममा सुट लगाउँछु।" } } },
            { word: "ワンピース", meanings: { en: "One-piece dress", bn: "ওয়ানপিস", ne: "वान-पिस (फ्रक)" }, example: { jp: "青いワンピースがかわいいです。", reading: "あおいワンピースがかわいいです。", meanings: { en: "The blue dress is cute.", bn: "নীল ওয়ানপিসটা সুন্দর।", ne: "निलो फ्रक राम्रो छ।" } } },
            { word: "上着", reading: "うわぎ", meanings: { en: "Jacket", bn: "জ্যাকেট", ne: "ज्याकेट" }, example: { jp: "寒いので上着を着てください。", reading: "さむいのでうわぎをきてください。", meanings: { en: "It's cold, so please wear a jacket.", bn: "ঠান্ডা, তাই জ্যাকেট পরে নিন।", ne: "जाडो छ, कृपया ज्याकेट लगाउनुहोस्।" } } },
            { word: "ズボン", meanings: { en: "Trousers / pants", bn: "প্যান্ট", ne: "पाइन्ट" }, example: { jp: "このズボンは長すぎます。", reading: "このズボンはながすぎます。", meanings: { en: "These trousers are too long.", bn: "এই প্যান্টটা খুব বেশি লম্বা।", ne: "यो पाइन्ट धेरै लामो छ।" } } },
            { word: "スカート", meanings: { en: "Skirt", bn: "স্কার্ট", ne: "स्कर्ट" }, example: { jp: "学校ではスカートをはきます。", reading: "がっこうではスカートをはきます。", meanings: { en: "I wear a skirt at school.", bn: "আমি স্কুলে স্কার্ট পরি।", ne: "म विद्यालयमा स्कर्ट लगाउँछु।" } } },
            { word: "ブラウス", meanings: { en: "Blouse", bn: "ব্লাউজ", ne: "ब्लाउज" }, example: { jp: "白いブラウスを買いました。", reading: "しろいブラウスをかいました。", meanings: { en: "I bought a white blouse.", bn: "আমি একটি সাদা ব্লাউজ কিনেছি।", ne: "मैले सेतो ब्लाउज किनें।" } } },
            { word: "セーター", meanings: { en: "Sweater", bn: "সোয়েটার", ne: "स्वेटर" }, example: { jp: "母がセーターを作ってくれました。", reading: "ははがセーターをつくってくれました。", meanings: { en: "My mother made me a sweater.", bn: "মা আমার জন্য একটি সোয়েটার বানিয়েছেন।", ne: "आमाले मलाई स्वेटर बनाइदिनुभयो।" } } },
            { word: "下着", reading: "したぎ", meanings: { en: "Underwear", bn: "আন্ডারওয়্যার", ne: "भित्री लुगा" }, example: { jp: "旅行に下着を三枚持って行きます。", reading: "りょこうにしたぎをさんまいもっていきます。", meanings: { en: "I'll take three sets of underwear on the trip.", bn: "ভ্রমণে তিনটি অন্তর্বাস নিয়ে যাব।", ne: "म यात्रामा तीन जोर भित्री लुगा लैजान्छु।" } } },
            { word: "くつした", meanings: { en: "Socks", bn: "মোজা", ne: "मोजा" }, example: { jp: "くつしたに穴があいています。", reading: "くつしたにあながあいています。", meanings: { en: "There is a hole in my sock.", bn: "আমার মোজায় ফুটো হয়েছে।", ne: "मेरो मोजामा प्वाल छ।" } } },
            { word: "着物", reading: "きもの", meanings: { en: "Kimono", bn: "কিমোনো", ne: "किमोनो" }, example: { jp: "お正月に着物を着ました。", reading: "おしょうがつにきものをきました。", meanings: { en: "I wore a kimono at New Year.", bn: "নববর্ষে আমি কিমোনো পরেছিলাম।", ne: "मैले नयाँ वर्षमा किमोनो लगाएँ।" } } },
            { word: "ネクタイ", meanings: { en: "Necktie", bn: "টাই", ne: "टाई" }, example: { jp: "父は毎日ネクタイをしめます。", reading: "ちちはまいにちネクタイをしめます。", meanings: { en: "My father wears a necktie every day.", bn: "আমার বাবা প্রতিদিন টাই পরেন।", ne: "मेरा बुबा हरेक दिन टाई लगाउनुहुन्छ।" } } },
            { word: "ベルト", meanings: { en: "Belt", bn: "বেল্ট", ne: "पेटी" }, example: { jp: "このベルトは少し長いです。", reading: "このベルトはすこしながいです。", meanings: { en: "This belt is a little long.", bn: "এই বেল্টটা একটু লম্বা।", ne: "यो पेटी अलि लामो छ।" } } },
            { word: "手袋", reading: "てぶくろ", meanings: { en: "Gloves", bn: "দস্তানা", ne: "पन्जा" }, example: { jp: "冬は手袋をします。", reading: "ふゆはてぶくろをします。", meanings: { en: "I wear gloves in winter.", bn: "শীতে আমি দস্তানা পরি।", ne: "म जाडोमा पन्जा लगाउँछु।" } } }
        ]
    },
    {
        id: "road-traffic",
        title: "Road & Traffic",
        icon: "fa-solid fa-road",
        chapterRef: "family-honorifics-reported-speech",
        items: [
            { word: "歩道", reading: "ほどう", meanings: { en: "Sidewalk", bn: "ফুটপাত", ne: "पैदल मार्ग, फुटपाथ" }, example: { jp: "歩道を歩いてください。", reading: "ほどうをあるいてください。", meanings: { en: "Please walk on the sidewalk.", bn: "অনুগ্রহ করে ফুটপাত দিয়ে হাঁটুন।", ne: "कृपया फुटपाथमा हिँड्नुहोस्।" } } },
            { word: "車道", reading: "しゃどう", meanings: { en: "Road (for vehicles)", bn: "গাড়ির রাস্তা", ne: "सडक (सवारीका लागि)" }, example: { jp: "車道で遊ばないでください。", reading: "しゃどうであそばないでください。", meanings: { en: "Please don't play in the road.", bn: "রাস্তায় খেলবেন না।", ne: "कृपया सडकमा नखेल्नुहोस्।" } } },
            { word: "高速道路", reading: "こうそくどうろ", meanings: { en: "Expressway", bn: "এক্সপ্রেসওয়ে", ne: "द्रुतमार्ग" }, example: { jp: "高速道路で大阪へ行きました。", reading: "こうそくどうろでおおさかへいきました。", meanings: { en: "I went to Osaka on the expressway.", bn: "আমি এক্সপ্রেসওয়ে দিয়ে ওসাকা গিয়েছি।", ne: "म द्रुतमार्ग हुँदै ओसाका गएँ।" } } },
            { word: "交差点", reading: "こうさてん", meanings: { en: "Intersection", bn: "মোড়", ne: "चोक, चौबाटो" }, example: { jp: "次の交差点を右に曲がってください。", reading: "つぎのこうさてんをみぎにまがってください。", meanings: { en: "Please turn right at the next intersection.", bn: "পরের মোড়ে ডানে ঘুরুন।", ne: "कृपया अर्को चोकमा दायाँ मोडिनुहोस्।" } } },
            { word: "横断歩道", reading: "おうだんほどう", meanings: { en: "Pedestrian crossing", bn: "জেব্রা ক্রসিং", ne: "जेब्रा क्रसिङ" }, example: { jp: "横断歩道をわたりましょう。", reading: "おうだんほどうをわたりましょう。", meanings: { en: "Let's cross at the pedestrian crossing.", bn: "চলো জেব্রা ক্রসিং দিয়ে রাস্তা পার হই।", ne: "जेब्रा क्रसिङबाट सडक पार गरौं।" } } },
            { word: "信号", reading: "しんごう", meanings: { en: "Traffic light", bn: "সিগন্যাল", ne: "ट्राफिक बत्ती" }, example: { jp: "信号が青になったら、わたります。", reading: "しんごうがあおになったら、わたります。", meanings: { en: "I cross when the light turns green.", bn: "সিগন্যাল সবুজ হলে রাস্তা পার হই।", ne: "बत्ती हरियो भएपछि म सडक पार गर्छु।" } } },
            { word: "坂", reading: "さか", meanings: { en: "Slope", bn: "ঢাল", ne: "उकालो, ओरालो" }, example: { jp: "この坂はとても急です。", reading: "このさかはとてもきゅうです。", meanings: { en: "This slope is very steep.", bn: "এই ঢালটা খুব খাড়া।", ne: "यो उकालो धेरै ठाडो छ।" } } },
            { word: "踏切", reading: "ふみきり", meanings: { en: "Railroad crossing", bn: "রেলক্রসিং", ne: "रेलवे क्रसिङ" }, example: { jp: "踏切の前で止まってください。", reading: "ふみきりのまえでとまってください。", meanings: { en: "Please stop in front of the railroad crossing.", bn: "রেলক্রসিংয়ের সামনে থামুন।", ne: "कृपया रेलवे क्रसिङ अगाडि रोकिनुहोस्।" } } },
            { word: "ガソリンスタンド", meanings: { en: "Gas station", bn: "গ্যাস স্টেশন", ne: "पेट्रोल पम्प" }, example: { jp: "ガソリンスタンドはどこにありますか。", meanings: { en: "Where is the gas station?", bn: "পেট্রোল পাম্প কোথায়?", ne: "पेट्रोल पम्प कहाँ छ?" } } },
            { word: "駐車禁止", reading: "ちゅうしゃきんし", meanings: { en: "No parking", bn: "পার্কিং নিষেধ", ne: "पार्किङ निषेध" }, example: { jp: "ここは駐車禁止です。", reading: "ここはちゅうしゃきんしです。", meanings: { en: "No parking here.", bn: "এখানে পার্কিং নিষেধ।", ne: "यहाँ पार्किङ निषेध छ।" } } },
            { word: "一方通行", reading: "いっぽうつうこう", meanings: { en: "One way", bn: "একমুখী রাস্তা", ne: "एकतर्फी" }, example: { jp: "この道は一方通行です。", reading: "このみちはいっぽうつうこうです。", meanings: { en: "This road is one-way.", bn: "এই রাস্তাটি একমুখী।", ne: "यो सडक एकतर्फी हो।" } } }
        ]
    }
];

if (typeof module !== "undefined" && module.exports) { module.exports = vocabularyTopicsData; }
