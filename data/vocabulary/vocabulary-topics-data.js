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
        chapterRef: "everyday-actions-howto",
        items: [
            { word: "起きる", reading: "おきる", meanings: { en: "To wake up", bn: "ঘুম থেকে ওঠা" }, example: { jp: "毎朝六時に起きます。", reading: "まいあさろくじにおきます。", meanings: { en: "I wake up at six every morning.", bn: "আমি প্রতিদিন সকাল ছয়টায় ঘুম থেকে উঠি।" } } },
            { word: "寝る", reading: "ねる", meanings: { en: "To sleep", bn: "ঘুমানো" }, example: { jp: "夜十一時に寝ます。", reading: "よるじゅういちじにねます。", meanings: { en: "I go to bed at eleven at night.", bn: "আমি রাত এগারোটায় ঘুমাই।" } } },
            { word: "食べる", reading: "たべる", meanings: { en: "To eat", bn: "খাওয়া" }, example: { jp: "朝ごはんにパンを食べます。", reading: "あさごはんにパンをたべます。", meanings: { en: "I eat bread for breakfast.", bn: "আমি সকালের নাস্তায় রুটি খাই।" } } },
            { word: "飲む", reading: "のむ", meanings: { en: "To drink", bn: "পান করা" }, example: { jp: "毎日水をたくさん飲みます。", reading: "まいにちみずをたくさんのみます。", meanings: { en: "I drink a lot of water every day.", bn: "আমি প্রতিদিন অনেক পানি পান করি।" } } },
            { word: "歩く", reading: "あるく", meanings: { en: "To walk", bn: "হাঁটা" }, example: { jp: "駅まで歩きます。", reading: "えきまであるきます。", meanings: { en: "I walk to the station.", bn: "আমি স্টেশন পর্যন্ত হেঁটে যাই।" } } },
            { word: "話す", reading: "はなす", meanings: { en: "To speak", bn: "কথা বলা" }, example: { jp: "日本語で話してください。", reading: "にほんごではなしてください。", meanings: { en: "Please speak in Japanese.", bn: "অনুগ্রহ করে জাপানি ভাষায় কথা বলুন।" } } },
            { word: "読む", reading: "よむ", meanings: { en: "To read", bn: "পড়া" }, example: { jp: "電車で本を読みます。", reading: "でんしゃでほんをよみます。", meanings: { en: "I read a book on the train.", bn: "আমি ট্রেনে বই পড়ি।" } } },
            { word: "書く", reading: "かく", meanings: { en: "To write", bn: "লেখা" }, example: { jp: "名前をここに書いてください。", reading: "なまえをここにかいてください。", meanings: { en: "Please write your name here.", bn: "অনুগ্রহ করে এখানে আপনার নাম লিখুন।" } } },
            { word: "見る", reading: "みる", meanings: { en: "To see / watch", bn: "দেখা" }, example: { jp: "週末に映画を見ます。", reading: "しゅうまつにえいがをみます。", meanings: { en: "I watch a movie on the weekend.", bn: "আমি সপ্তাহান্তে সিনেমা দেখি।" } } },
            { word: "聞く", reading: "きく", meanings: { en: "To listen / hear", bn: "শোনা" }, example: { jp: "毎晩音楽を聞きます。", reading: "まいばんおんがくをききます。", meanings: { en: "I listen to music every night.", bn: "আমি প্রতি রাতে গান শুনি।" } } },
            { word: "買う", reading: "かう", meanings: { en: "To buy", bn: "কেনা" }, example: { jp: "スーパーで野菜を買います。", reading: "スーパーでやさいをかいます。", meanings: { en: "I buy vegetables at the supermarket.", bn: "আমি সুপারমার্কেট থেকে সবজি কিনি।" } } },
            { word: "働く", reading: "はたらく", meanings: { en: "To work", bn: "কাজ করা" }, example: { jp: "父は銀行で働いています。", reading: "ちちはぎんこうではたらいています。", meanings: { en: "My father works at a bank.", bn: "আমার বাবা একটি ব্যাংকে কাজ করেন।" } } }
        ]
    },
    {
        id: "kitchen",
        title: "Kitchen",
        icon: "fa-solid fa-kitchen-set",
        chapterRef: "home-furniture-existence",
        items: [
            { word: "台所", reading: "だいどころ", meanings: { en: "Kitchen", bn: "রান্নাঘর" }, example: { jp: "母は台所で料理をしています。", reading: "はははだいどころでりょうりをしています。", meanings: { en: "My mother is cooking in the kitchen.", bn: "মা রান্নাঘরে রান্না করছেন।" } } },
            { word: "冷蔵庫", reading: "れいぞうこ", meanings: { en: "Refrigerator", bn: "ফ্রিজ" }, example: { jp: "牛乳は冷蔵庫の中にあります。", reading: "ぎゅうにゅうはれいぞうこのなかにあります。", meanings: { en: "The milk is in the refrigerator.", bn: "দুধ ফ্রিজের ভেতরে আছে।" } } },
            { word: "コンロ", meanings: { en: "Stove", bn: "চুলা" }, example: { jp: "コンロでお湯をわかします。", reading: "コンロでおゆをわかします。", meanings: { en: "I boil water on the stove.", bn: "আমি চুলায় পানি গরম করি।" } } },
            { word: "電子レンジ", reading: "でんしレンジ", meanings: { en: "Microwave", bn: "মাইক্রোওয়েভ" }, example: { jp: "お弁当を電子レンジで温めます。", reading: "おべんとうをでんしレンジであたためます。", meanings: { en: "I heat my boxed lunch in the microwave.", bn: "আমি মাইক্রোওয়েভে বেন্তো গরম করি।" } } },
            { word: "鍋", reading: "なべ", meanings: { en: "Pot", bn: "হাঁড়ি" }, example: { jp: "大きい鍋でカレーを作ります。", reading: "おおきいなべでカレーをつくります。", meanings: { en: "I make curry in a big pot.", bn: "আমি বড় হাঁড়িতে কারি রান্না করি।" } } },
            { word: "フライパン", meanings: { en: "Frying pan", bn: "ফ্রাইং প্যান" }, example: { jp: "フライパンで卵を焼きます。", reading: "フライパンでたまごをやきます。", meanings: { en: "I fry an egg in the frying pan.", bn: "আমি ফ্রাইপ্যানে ডিম ভাজি।" } } },
            { word: "皿", reading: "さら", meanings: { en: "Plate", bn: "থালা" }, example: { jp: "皿をテーブルに並べてください。", reading: "さらをテーブルにならべてください。", meanings: { en: "Please set the plates on the table.", bn: "অনুগ্রহ করে প্লেটগুলো টেবিলে সাজিয়ে রাখুন।" } } },
            { word: "コップ", meanings: { en: "Cup / glass", bn: "গ্লাস" }, example: { jp: "コップに水を入れます。", reading: "コップにみずをいれます。", meanings: { en: "I pour water into the glass.", bn: "আমি গ্লাসে পানি ঢালি।" } } },
            { word: "箸", reading: "はし", meanings: { en: "Chopsticks", bn: "চপস্টিক" }, example: { jp: "日本人は箸でごはんを食べます。", reading: "にほんじんははしでごはんをたべます。", meanings: { en: "Japanese people eat rice with chopsticks.", bn: "জাপানিরা চপস্টিক দিয়ে ভাত খায়।" } } },
            { word: "スプーン", meanings: { en: "Spoon", bn: "চামচ" }, example: { jp: "スプーンでスープを飲みます。", reading: "スプーンでスープをのみます。", meanings: { en: "I eat soup with a spoon.", bn: "আমি চামচ দিয়ে স্যুপ খাই।" } } },
            { word: "フォーク", meanings: { en: "Fork", bn: "কাঁটাচামচ" }, example: { jp: "フォークを一本ください。", reading: "フォークをいっぽんください。", meanings: { en: "One fork, please.", bn: "একটা কাঁটাচামচ দিন, প্লিজ।" } } },
            { word: "包丁", reading: "ほうちょう", meanings: { en: "Kitchen knife", bn: "ছুরি" }, example: { jp: "この包丁はよく切れます。", reading: "このほうちょうはよくきれます。", meanings: { en: "This kitchen knife cuts well.", bn: "এই ছুরিটা খুব ভালো কাটে।" } } }
        ]
    },
    {
        id: "games",
        title: "Games & Hobbies",
        icon: "fa-solid fa-gamepad",
        chapterRef: "hobbies-skills-ability",
        items: [
            { word: "ゲーム", meanings: { en: "Game", bn: "খেলা (গেম)" }, example: { jp: "弟は毎日ゲームをしています。", reading: "おとうとはまいにちゲームをしています。", meanings: { en: "My younger brother plays games every day.", bn: "আমার ছোট ভাই প্রতিদিন গেম খেলে।" } } },
            { word: "遊ぶ", reading: "あそぶ", meanings: { en: "To play", bn: "খেলা করা" }, example: { jp: "公園で友だちと遊びます。", reading: "こうえんでともだちとあそびます。", meanings: { en: "I play with my friends in the park.", bn: "আমি পার্কে বন্ধুদের সাথে খেলি।" } } },
            { word: "カード", meanings: { en: "Card", bn: "কার্ড" }, example: { jp: "みんなでカードゲームをしましょう。", meanings: { en: "Let's all play a card game.", bn: "চলো সবাই মিলে কার্ড গেম খেলি।" } } },
            { word: "ボール", meanings: { en: "Ball", bn: "বল" }, example: { jp: "子どもがボールを投げています。", reading: "こどもがボールをなげています。", meanings: { en: "The child is throwing a ball.", bn: "শিশুটি বল ছুড়ছে।" } } },
            { word: "音楽", reading: "おんがく", meanings: { en: "Music", bn: "সঙ্গীত" }, example: { jp: "日本の音楽が好きです。", reading: "にほんのおんがくがすきです。", meanings: { en: "I like Japanese music.", bn: "আমি জাপানি গান পছন্দ করি।" } } },
            { word: "映画", reading: "えいが", meanings: { en: "Movie", bn: "চলচ্চিত্র" }, example: { jp: "昨日、友だちと映画を見ました。", reading: "きのう、ともだちとえいがをみました。", meanings: { en: "Yesterday I watched a movie with a friend.", bn: "গতকাল আমি বন্ধুর সাথে সিনেমা দেখেছি।" } } },
            { word: "絵", reading: "え", meanings: { en: "Picture / drawing", bn: "ছবি" }, example: { jp: "妹は絵をかくのが上手です。", reading: "いもうとはえをかくのがじょうずです。", meanings: { en: "My younger sister is good at drawing.", bn: "আমার ছোট বোন ছবি আঁকায় দক্ষ।" } } },
            { word: "写真", reading: "しゃしん", meanings: { en: "Photo", bn: "ফটো" }, example: { jp: "ここで写真をとってもいいですか。", reading: "ここでしゃしんをとってもいいですか。", meanings: { en: "May I take a photo here?", bn: "এখানে ছবি তুলতে পারি কি?" } } },
            { word: "本", reading: "ほん", meanings: { en: "Book", bn: "বই" }, example: { jp: "図書館で本を借りました。", reading: "としょかんでほんをかりました。", meanings: { en: "I borrowed a book from the library.", bn: "আমি লাইব্রেরি থেকে একটি বই ধার নিয়েছি।" } } },
            { word: "スポーツ", meanings: { en: "Sports", bn: "খেলাধুলা" }, example: { jp: "どんなスポーツが好きですか。", reading: "どんなスポーツがすきですか。", meanings: { en: "What kind of sports do you like?", bn: "আপনি কোন ধরনের খেলা পছন্দ করেন?" } } },
            { word: "旅行", reading: "りょこう", meanings: { en: "Travel", bn: "ভ্রমণ" }, example: { jp: "夏休みに北海道へ旅行します。", reading: "なつやすみにほっかいどうへりょこうします。", meanings: { en: "I will travel to Hokkaido during summer vacation.", bn: "গ্রীষ্মের ছুটিতে আমি হোক্কাইদো ভ্রমণে যাব।" } } },
            { word: "趣味", reading: "しゅみ", meanings: { en: "Hobby", bn: "শখ" }, example: { jp: "私の趣味は料理です。", reading: "わたしのしゅみはりょうりです。", meanings: { en: "My hobby is cooking.", bn: "আমার শখ রান্না করা।" } } }
        ]
    },
    {
        id: "farm",
        title: "Farm & Nature",
        icon: "fa-solid fa-tractor",
        chapterRef: "weather-seasons-reasons",
        items: [
            { word: "農場", reading: "のうじょう", meanings: { en: "Farm", bn: "খামার" }, example: { jp: "おじいさんは農場で働いています。", reading: "おじいさんはのうじょうではたらいています。", meanings: { en: "My grandfather works on a farm.", bn: "আমার দাদা খামারে কাজ করেন।" } } },
            { word: "野菜", reading: "やさい", meanings: { en: "Vegetable", bn: "সবজি" }, example: { jp: "毎日野菜を食べましょう。", reading: "まいにちやさいをたべましょう。", meanings: { en: "Let's eat vegetables every day.", bn: "চলো প্রতিদিন সবজি খাই।" } } },
            { word: "果物", reading: "くだもの", meanings: { en: "Fruit", bn: "ফল" }, example: { jp: "私は果物が大好きです。", reading: "わたしはくだものがだいすきです。", meanings: { en: "I love fruit.", bn: "আমি ফল খুব পছন্দ করি।" } } },
            { word: "米", reading: "こめ", meanings: { en: "Rice", bn: "চাল" }, example: { jp: "日本では米をよく食べます。", reading: "にほんではこめをよくたべます。", meanings: { en: "In Japan, people eat a lot of rice.", bn: "জাপানে মানুষ প্রচুর চাল (ভাত) খায়।" } } },
            { word: "牛", reading: "うし", meanings: { en: "Cow", bn: "গরু" }, example: { jp: "牛が草を食べています。", reading: "うしがくさをたべています。", meanings: { en: "The cow is eating grass.", bn: "গরুটি ঘাস খাচ্ছে।" } } },
            { word: "馬", reading: "うま", meanings: { en: "Horse", bn: "ঘোড়া" }, example: { jp: "馬に乗ったことがありますか。", reading: "うまにのったことがありますか。", meanings: { en: "Have you ever ridden a horse?", bn: "আপনি কি কখনো ঘোড়ায় চড়েছেন?" } } },
            { word: "鳥", reading: "とり", meanings: { en: "Bird", bn: "পাখি" }, example: { jp: "木の上に鳥がいます。", reading: "きのうえにとりがいます。", meanings: { en: "There is a bird in the tree.", bn: "গাছের উপরে একটি পাখি আছে।" } } },
            { word: "魚", reading: "さかな", meanings: { en: "Fish", bn: "মাছ" }, example: { jp: "この川には魚がたくさんいます。", reading: "このかわにはさかながたくさんいます。", meanings: { en: "There are many fish in this river.", bn: "এই নদীতে অনেক মাছ আছে।" } } },
            { word: "木", reading: "き", meanings: { en: "Tree", bn: "গাছ" }, example: { jp: "庭に大きい木があります。", reading: "にわにおおきいきがあります。", meanings: { en: "There is a big tree in the garden.", bn: "বাগানে একটি বড় গাছ আছে।" } } },
            { word: "花", reading: "はな", meanings: { en: "Flower", bn: "ফুল" }, example: { jp: "春にはきれいな花がさきます。", reading: "はるにはきれいなはながさきます。", meanings: { en: "Beautiful flowers bloom in spring.", bn: "বসন্তে সুন্দর ফুল ফোটে।" } } },
            { word: "山", reading: "やま", meanings: { en: "Mountain", bn: "পাহাড়" }, example: { jp: "日曜日に山に登りました。", reading: "にちようびにやまにのぼりました。", meanings: { en: "I climbed a mountain on Sunday.", bn: "রবিবার আমি পাহাড়ে উঠেছিলাম।" } } },
            { word: "川", reading: "かわ", meanings: { en: "River", bn: "নদী" }, example: { jp: "子どもたちが川で泳いでいます。", reading: "こどもたちがかわでおよいでいます。", meanings: { en: "The children are swimming in the river.", bn: "শিশুরা নদীতে সাঁতার কাটছে।" } } }
        ]
    },
    {
        id: "it",
        title: "IT & Technology",
        icon: "fa-solid fa-laptop",
        chapterRef: "home-furniture-existence",
        items: [
            { word: "コンピューター", meanings: { en: "Computer", bn: "কম্পিউটার" }, example: { jp: "会社でコンピューターを使います。", reading: "かいしゃでコンピューターをつかいます。", meanings: { en: "I use a computer at work.", bn: "আমি অফিসে কম্পিউটার ব্যবহার করি।" } } },
            { word: "パソコン", meanings: { en: "Personal computer", bn: "পিসি" }, example: { jp: "新しいパソコンを買いました。", reading: "あたらしいパソコンをかいました。", meanings: { en: "I bought a new PC.", bn: "আমি একটি নতুন কম্পিউটার কিনেছি।" } } },
            { word: "インターネット", meanings: { en: "Internet", bn: "ইন্টারনেট" }, example: { jp: "インターネットで日本語を勉強しています。", reading: "インターネットでにほんごをべんきょうしています。", meanings: { en: "I am studying Japanese on the internet.", bn: "আমি ইন্টারনেটে জাপানি ভাষা শিখছি।" } } },
            { word: "スマホ", meanings: { en: "Smartphone", bn: "স্মার্টফোন" }, example: { jp: "スマホで写真をとりました。", reading: "スマホでしゃしんをとりました。", meanings: { en: "I took a photo with my smartphone.", bn: "আমি স্মার্টফোন দিয়ে ছবি তুলেছি।" } } },
            { word: "メール", meanings: { en: "Email", bn: "ইমেইল" }, example: { jp: "先生にメールを送りました。", reading: "せんせいにメールをおくりました。", meanings: { en: "I sent an email to my teacher.", bn: "আমি শিক্ষককে একটি ইমেইল পাঠিয়েছি।" } } },
            { word: "パスワード", meanings: { en: "Password", bn: "পাসওয়ার্ড" }, example: { jp: "パスワードを忘れました。", reading: "パスワードをわすれました。", meanings: { en: "I forgot my password.", bn: "আমি পাসওয়ার্ড ভুলে গেছি।" } } },
            { word: "画面", reading: "がめん", meanings: { en: "Screen", bn: "স্ক্রিন" }, example: { jp: "スマホの画面がわれました。", reading: "スマホのがめんがわれました。", meanings: { en: "My smartphone screen cracked.", bn: "আমার স্মার্টফোনের স্ক্রিন ফেটে গেছে।" } } },
            { word: "キーボード", meanings: { en: "Keyboard", bn: "কীবোর্ড" }, example: { jp: "このキーボードは使いやすいです。", reading: "このキーボードはつかいやすいです。", meanings: { en: "This keyboard is easy to use.", bn: "এই কিবোর্ডটা ব্যবহার করা সহজ।" } } },
            { word: "アプリ", meanings: { en: "App", bn: "অ্যাপ" }, example: { jp: "便利なアプリを見つけました。", reading: "べんりなアプリをみつけました。", meanings: { en: "I found a useful app.", bn: "আমি একটি দরকারি অ্যাপ খুঁজে পেয়েছি।" } } },
            { word: "充電", reading: "じゅうでん", meanings: { en: "Charging (battery)", bn: "চার্জ" }, example: { jp: "スマホを充電しています。", reading: "スマホをじゅうでんしています。", meanings: { en: "I am charging my smartphone.", bn: "আমি স্মার্টফোন চার্জ দিচ্ছি।" } } },
            { word: "Wi-Fi", meanings: { en: "Wi-Fi", bn: "ওয়াইফাই" }, example: { jp: "このカフェにはWi-Fiがありますか。", meanings: { en: "Does this café have Wi-Fi?", bn: "এই ক্যাফেতে কি ওয়াই-ফাই আছে?" } } },
            { word: "データ", meanings: { en: "Data", bn: "ডেটা" }, example: { jp: "データをUSBに保存しました。", reading: "データをUSBにほぞんしました。", meanings: { en: "I saved the data to a USB drive.", bn: "আমি ডেটা ইউএসবিতে সেভ করেছি।" } } }
        ]
    },
    {
        id: "hospital",
        title: "Hospital & Health",
        icon: "fa-solid fa-hospital",
        chapterRef: "body-health-resultant-states",
        items: [
            { word: "病院", reading: "びょういん", meanings: { en: "Hospital", bn: "হাসপাতাল" }, example: { jp: "病院は駅の近くにあります。", reading: "びょういんはえきのちかくにあります。", meanings: { en: "The hospital is near the station.", bn: "হাসপাতালটি স্টেশনের কাছে।" } } },
            { word: "医者", reading: "いしゃ", meanings: { en: "Doctor", bn: "ডাক্তার" }, example: { jp: "兄は医者になりたいです。", reading: "あにはいしゃになりたいです。", meanings: { en: "My older brother wants to become a doctor.", bn: "আমার বড় ভাই ডাক্তার হতে চায়।" } } },
            { word: "看護師", reading: "かんごし", meanings: { en: "Nurse", bn: "নার্স" }, example: { jp: "看護師さんはとても親切でした。", reading: "かんごしさんはとてもしんせつでした。", meanings: { en: "The nurse was very kind.", bn: "নার্স খুব দয়ালু ছিলেন।" } } },
            { word: "薬", reading: "くすり", meanings: { en: "Medicine", bn: "ওষুধ" }, example: { jp: "食後にこの薬を飲んでください。", reading: "しょくごにこのくすりをのんでください。", meanings: { en: "Please take this medicine after meals.", bn: "খাওয়ার পরে এই ওষুধটি খাবেন।" } } },
            { word: "熱", reading: "ねつ", meanings: { en: "Fever", bn: "জ্বর" }, example: { jp: "昨日から熱があります。", reading: "きのうからねつがあります。", meanings: { en: "I have had a fever since yesterday.", bn: "গতকাল থেকে আমার জ্বর।" } } },
            { word: "頭痛", reading: "ずつう", meanings: { en: "Headache", bn: "মাথাব্যথা" }, example: { jp: "朝から頭痛がします。", reading: "あさからずつうがします。", meanings: { en: "I have had a headache since this morning.", bn: "সকাল থেকে আমার মাথাব্যথা করছে।" } } },
            { word: "痛い", reading: "いたい", meanings: { en: "Painful", bn: "ব্যথাযুক্ত" }, example: { jp: "おなかが痛いです。", reading: "おなかがいたいです。", meanings: { en: "My stomach hurts.", bn: "আমার পেটে ব্যথা করছে।" } } },
            { word: "風邪", reading: "かぜ", meanings: { en: "A cold (illness)", bn: "সর্দি-কাশি" }, example: { jp: "風邪をひいて、学校を休みました。", reading: "かぜをひいて、がっこうをやすみました。", meanings: { en: "I caught a cold and stayed home from school.", bn: "ঠান্ডা লেগে আমি স্কুল কামাই করেছি।" } } },
            { word: "注射", reading: "ちゅうしゃ", meanings: { en: "Injection", bn: "ইনজেকশন" }, example: { jp: "注射はちょっと痛かったです。", reading: "ちゅうしゃはちょっといたかったです。", meanings: { en: "The injection hurt a little.", bn: "ইনজেকশনটা একটু ব্যথা লেগেছিল।" } } },
            { word: "検査", reading: "けんさ", meanings: { en: "Examination / test", bn: "পরীক্ষা (চিকিৎসা)" }, example: { jp: "明日、病院で検査を受けます。", reading: "あした、びょういんでけんさをうけます。", meanings: { en: "Tomorrow I will have a checkup at the hospital.", bn: "আগামীকাল হাসপাতালে আমার পরীক্ষা হবে।" } } },
            { word: "薬局", reading: "やっきょく", meanings: { en: "Pharmacy", bn: "ফার্মেসি" }, example: { jp: "薬局で薬をもらいました。", reading: "やっきょくでくすりをもらいました。", meanings: { en: "I got my medicine at the pharmacy.", bn: "আমি ফার্মেসি থেকে ওষুধ নিয়েছি।" } } },
            { word: "具合", reading: "ぐあい", meanings: { en: "Condition (health)", bn: "শারীরিক অবস্থা" }, example: { jp: "今日は具合が悪いです。", reading: "きょうはぐあいがわるいです。", meanings: { en: "I don't feel well today.", bn: "আজ আমার শরীরটা ভালো নেই।" } } }
        ]
    },
    {
        id: "hotel",
        title: "Hotel & Travel",
        icon: "fa-solid fa-hotel",
        chapterRef: "travel-life-events-experience",
        items: [
            { word: "ホテル", meanings: { en: "Hotel", bn: "হোটেল" }, example: { jp: "駅の前のホテルに泊まります。", reading: "えきのまえのホテルにとまります。", meanings: { en: "I will stay at the hotel in front of the station.", bn: "আমি স্টেশনের সামনের হোটেলে থাকব।" } } },
            { word: "予約", reading: "よやく", meanings: { en: "Reservation", bn: "বুকিং" }, example: { jp: "レストランを予約しました。", reading: "レストランをよやくしました。", meanings: { en: "I made a reservation at the restaurant.", bn: "আমি রেস্তোরাঁয় বুকিং দিয়েছি।" } } },
            { word: "部屋", reading: "へや", meanings: { en: "Room", bn: "কক্ষ" }, example: { jp: "この部屋はとても広いです。", reading: "このへやはとてもひろいです。", meanings: { en: "This room is very spacious.", bn: "এই রুমটা অনেক বড়।" } } },
            { word: "フロント", meanings: { en: "Front desk", bn: "ফ্রন্ট ডেস্ক" }, example: { jp: "フロントで鍵をもらってください。", reading: "フロントでかぎをもらってください。", meanings: { en: "Please get your key at the front desk.", bn: "ফ্রন্ট ডেস্ক থেকে চাবি নিন।" } } },
            { word: "鍵", reading: "かぎ", meanings: { en: "Key", bn: "চাবি" }, example: { jp: "部屋の鍵をなくしました。", reading: "へやのかぎをなくしました。", meanings: { en: "I lost my room key.", bn: "আমি রুমের চাবি হারিয়ে ফেলেছি।" } } },
            { word: "荷物", reading: "にもつ", meanings: { en: "Luggage", bn: "মালামাল" }, example: { jp: "荷物をここに置いてもいいですか。", reading: "にもつをここにおいてもいいですか。", meanings: { en: "May I leave my luggage here?", bn: "আমার মালপত্র এখানে রাখতে পারি কি?" } } },
            { word: "チェックイン", meanings: { en: "Check-in", bn: "চেক-ইন" }, example: { jp: "チェックインは三時からです。", reading: "チェックインはさんじからです。", meanings: { en: "Check-in is from three o'clock.", bn: "চেক-ইন তিনটা থেকে।" } } },
            { word: "チェックアウト", meanings: { en: "Check-out", bn: "চেক-আউট" }, example: { jp: "チェックアウトは何時ですか。", reading: "チェックアウトはなんじですか。", meanings: { en: "What time is check-out?", bn: "চেক-আউট কয়টায়?" } } },
            { word: "宿泊", reading: "しゅくはく", meanings: { en: "Lodging / stay", bn: "থাকার ব্যবস্থা" }, example: { jp: "宿泊は一泊一万円です。", reading: "しゅくはくはいっぱくいちまんえんです。", meanings: { en: "A stay costs 10,000 yen per night.", bn: "এক রাত থাকার খরচ দশ হাজার ইয়েন।" } } },
            { word: "パスポート", meanings: { en: "Passport", bn: "পাসপোর্ট" }, example: { jp: "パスポートを見せてください。", reading: "パスポートをみせてください。", meanings: { en: "Please show me your passport.", bn: "অনুগ্রহ করে আপনার পাসপোর্ট দেখান।" } } },
            { word: "観光", reading: "かんこう", meanings: { en: "Sightseeing", bn: "ভ্রমণ (দর্শনীয় স্থান)" }, example: { jp: "京都へ観光に行きました。", reading: "きょうとへかんこうにいきました。", meanings: { en: "I went sightseeing in Kyoto.", bn: "আমি কিয়োতোতে ঘুরতে গিয়েছিলাম।" } } },
            { word: "空港", reading: "くうこう", meanings: { en: "Airport", bn: "বিমানবন্দর" }, example: { jp: "空港までバスで行きます。", reading: "くうこうまでバスでいきます。", meanings: { en: "I will go to the airport by bus.", bn: "আমি বাসে করে বিমানবন্দরে যাব।" } } }
        ]
    },
    {
        id: "convenience-store",
        title: "Convenience Store",
        icon: "fa-solid fa-store",
        chapterRef: "shopping-money-clothing",
        items: [
            { word: "コンビニ", meanings: { en: "Convenience store", bn: "কনভিনিয়েন্স স্টোর" }, example: { jp: "家の近くにコンビニがあります。", reading: "いえのちかくにコンビニがあります。", meanings: { en: "There is a convenience store near my house.", bn: "আমার বাসার কাছে একটা কনভেনিয়েন্স স্টোর আছে।" } } },
            { word: "レジ", meanings: { en: "Cash register / checkout", bn: "ক্যাশ কাউন্টার" }, example: { jp: "レジでお金をはらいます。", reading: "レジでおかねをはらいます。", meanings: { en: "I pay at the register.", bn: "আমি ক্যাশ কাউন্টারে টাকা দিই।" } } },
            { word: "弁当", reading: "べんとう", meanings: { en: "Boxed lunch", bn: "বক্স লাঞ্চ" }, example: { jp: "昼ごはんにお弁当を買いました。", reading: "ひるごはんにおべんとうをかいました。", meanings: { en: "I bought a boxed lunch for lunch.", bn: "দুপুরের খাবারের জন্য বেন্তো কিনেছি।" } } },
            { word: "おにぎり", meanings: { en: "Rice ball", bn: "রাইস বল" }, example: { jp: "おにぎりを二つください。", reading: "おにぎりをふたつください。", meanings: { en: "Two rice balls, please.", bn: "দুটো ওনিগিরি দিন, প্লিজ।" } } },
            { word: "飲み物", reading: "のみもの", meanings: { en: "Drink", bn: "পানীয়" }, example: { jp: "冷たい飲み物はどこですか。", reading: "つめたいのみものはどこですか。", meanings: { en: "Where are the cold drinks?", bn: "ঠান্ডা পানীয় কোথায়?" } } },
            { word: "お菓子", reading: "おかし", meanings: { en: "Snack / sweets", bn: "নাস্তা/মিষ্টি" }, example: { jp: "子どもはお菓子が好きです。", reading: "こどもはおかしがすきです。", meanings: { en: "Children like sweets.", bn: "বাচ্চারা মিষ্টি খেতে পছন্দ করে।" } } },
            { word: "袋", reading: "ふくろ", meanings: { en: "Bag", bn: "ব্যাগ" }, example: { jp: "袋はいりますか。", reading: "ふくろはいりますか。", meanings: { en: "Do you need a bag?", bn: "আপনার কি ব্যাগ লাগবে?" } } },
            { word: "領収書", reading: "りょうしゅうしょ", meanings: { en: "Receipt", bn: "রসিদ" }, example: { jp: "領収書をお願いします。", reading: "りょうしゅうしょをおねがいします。", meanings: { en: "A receipt, please.", bn: "একটা রসিদ দিন, প্লিজ।" } } },
            { word: "店員", reading: "てんいん", meanings: { en: "Store clerk", bn: "দোকান কর্মী" }, example: { jp: "あの店員さんはとても親切です。", reading: "あのてんいんさんはとてもしんせつです。", meanings: { en: "That store clerk is very kind.", bn: "ওই দোকানের কর্মীটি খুব ভদ্র।" } } },
            { word: "ATM", meanings: { en: "ATM", bn: "এটিএম" }, example: { jp: "コンビニのATMでお金をおろします。", reading: "コンビニのATMでおかねをおろします。", meanings: { en: "I withdraw money at the convenience store ATM.", bn: "আমি কনভেনিয়েন্স স্টোরের এটিএম থেকে টাকা তুলি।" } } },
            { word: "雑誌", reading: "ざっし", meanings: { en: "Magazine", bn: "ম্যাগাজিন" }, example: { jp: "電車の中で雑誌を読みます。", reading: "でんしゃのなかでざっしをよみます。", meanings: { en: "I read a magazine on the train.", bn: "আমি ট্রেনে ম্যাগাজিন পড়ি।" } } },
            { word: "電子マネー", reading: "でんしマネー", meanings: { en: "Electronic money", bn: "ইলেকট্রনিক মানি" }, example: { jp: "電子マネーではらってもいいですか。", reading: "でんしマネーではらってもいいですか。", meanings: { en: "Can I pay with electronic money?", bn: "ইলেকট্রনিক মানি দিয়ে টাকা দিতে পারি কি?" } } }
        ]
    },
    {
        id: "supermarket",
        title: "Supermarket",
        icon: "fa-solid fa-cart-shopping",
        chapterRef: "food-drink-frequency",
        items: [
            { word: "スーパー", meanings: { en: "Supermarket", bn: "সুপারমার্কেট" }, example: { jp: "スーパーは九時に開きます。", reading: "スーパーはくじにあきます。", meanings: { en: "The supermarket opens at nine.", bn: "সুপারমার্কেট নয়টায় খোলে।" } } },
            { word: "買い物", reading: "かいもの", meanings: { en: "Shopping", bn: "কেনাকাটা" }, example: { jp: "週末に買い物に行きます。", reading: "しゅうまつにかいものにいきます。", meanings: { en: "I go shopping on weekends.", bn: "আমি সপ্তাহান্তে কেনাকাটা করতে যাই।" } } },
            { word: "カート", meanings: { en: "Shopping cart", bn: "শপিং কার্ট" }, example: { jp: "カートに野菜を入れます。", reading: "カートにやさいをいれます。", meanings: { en: "I put vegetables in the cart.", bn: "আমি কার্টে সবজি রাখি।" } } },
            { word: "レジ袋", reading: "レジぶくろ", meanings: { en: "Plastic shopping bag", bn: "প্লাস্টিক ব্যাগ" }, example: { jp: "レジ袋は五円です。", reading: "レジぶくろはごえんです。", meanings: { en: "A plastic bag costs five yen.", bn: "প্লাস্টিকের ব্যাগের দাম পাঁচ ইয়েন।" } } },
            { word: "肉", reading: "にく", meanings: { en: "Meat", bn: "মাংস" }, example: { jp: "今日の晩ごはんは肉にします。", reading: "きょうのばんごはんはにくにします。", meanings: { en: "I'll have meat for dinner tonight.", bn: "আজ রাতের খাবারে মাংস খাব।" } } },
            { word: "魚", reading: "さかな", meanings: { en: "Fish", bn: "মাছ" }, example: { jp: "新しい魚を買いました。", reading: "あたらしいさかなをかいました。", meanings: { en: "I bought fresh fish.", bn: "আমি তাজা মাছ কিনেছি।" } } },
            { word: "卵", reading: "たまご", meanings: { en: "Egg", bn: "ডিম" }, example: { jp: "卵を十個買ってください。", reading: "たまごをじゅっこかってください。", meanings: { en: "Please buy ten eggs.", bn: "দশটা ডিম কিনে আনো, প্লিজ।" } } },
            { word: "牛乳", reading: "ぎゅうにゅう", meanings: { en: "Milk", bn: "দুধ" }, example: { jp: "毎朝牛乳を飲みます。", reading: "まいあさぎゅうにゅうをのみます。", meanings: { en: "I drink milk every morning.", bn: "আমি প্রতিদিন সকালে দুধ খাই।" } } },
            { word: "パン", meanings: { en: "Bread", bn: "রুটি" }, example: { jp: "このパンはおいしいです。", meanings: { en: "This bread is delicious.", bn: "এই রুটিটা খুব মজার।" } } },
            { word: "値段", reading: "ねだん", meanings: { en: "Price", bn: "দাম" }, example: { jp: "この服の値段はいくらですか。", reading: "このふくのねだんはいくらですか。", meanings: { en: "What is the price of these clothes?", bn: "এই কাপড়ের দাম কত?" } } },
            { word: "セール", meanings: { en: "Sale", bn: "সেল" }, example: { jp: "今日は肉のセールです。", reading: "きょうはにくのセールです。", meanings: { en: "Today there is a sale on meat.", bn: "আজ মাংসে সেল চলছে।" } } },
            { word: "割引", reading: "わりびき", meanings: { en: "Discount", bn: "ছাড়" }, example: { jp: "学生は二割引です。", reading: "がくせいはにわりびきです。", meanings: { en: "Students get a 20% discount.", bn: "শিক্ষার্থীদের জন্য ২০% ছাড়।" } } }
        ]
    },
    {
        id: "countries-languages",
        title: "Countries & Languages",
        icon: "fa-solid fa-earth-asia",
        chapterRef: "everyday-actions-howto",
        items: [
            { word: "アメリカ", meanings: { en: "U.S.A.", bn: "যুক্তরাষ্ট্র" }, example: { jp: "アメリカから来ました。", reading: "アメリカからきました。", meanings: { en: "I came from the U.S.A.", bn: "আমি আমেরিকা থেকে এসেছি।" } } },
            { word: "イギリス", meanings: { en: "U.K.", bn: "যুক্তরাজ্য" }, example: { jp: "イギリスで英語を勉強しました。", reading: "イギリスでえいごをべんきょうしました。", meanings: { en: "I studied English in the U.K.", bn: "আমি যুক্তরাজ্যে ইংরেজি শিখেছি।" } } },
            { word: "中国", reading: "ちゅうごく", meanings: { en: "China", bn: "চীন" }, example: { jp: "中国は大きい国です。", reading: "ちゅうごくはおおきいくにです。", meanings: { en: "China is a big country.", bn: "চীন একটি বড় দেশ।" } } },
            { word: "韓国", reading: "かんこく", meanings: { en: "South Korea", bn: "দক্ষিণ কোরিয়া" }, example: { jp: "韓国の料理は辛いです。", reading: "かんこくのりょうりはからいです。", meanings: { en: "Korean food is spicy.", bn: "কোরিয়ান খাবার ঝাল।" } } },
            { word: "インド", meanings: { en: "India", bn: "ভারত" }, example: { jp: "インドのカレーが好きです。", reading: "インドのカレーがすきです。", meanings: { en: "I like Indian curry.", bn: "আমি ভারতীয় কারি পছন্দ করি।" } } },
            { word: "インドネシア", meanings: { en: "Indonesia", bn: "ইন্দোনেশিয়া" }, example: { jp: "インドネシアには島がたくさんあります。", reading: "インドネシアにはしまがたくさんあります。", meanings: { en: "Indonesia has many islands.", bn: "ইন্দোনেশিয়ায় অনেক দ্বীপ আছে।" } } },
            { word: "タイ", meanings: { en: "Thailand", bn: "থাইল্যান্ড" }, example: { jp: "タイへ旅行に行きたいです。", reading: "タイへりょこうにいきたいです。", meanings: { en: "I want to travel to Thailand.", bn: "আমি থাইল্যান্ডে ভ্রমণে যেতে চাই।" } } },
            { word: "ドイツ", meanings: { en: "Germany", bn: "জার্মানি" }, example: { jp: "ドイツの車は有名です。", reading: "ドイツのくるまはゆうめいです。", meanings: { en: "German cars are famous.", bn: "জার্মানির গাড়ি বিখ্যাত।" } } },
            { word: "フランス", meanings: { en: "France", bn: "ফ্রান্স" }, example: { jp: "フランスのパンはおいしいです。", meanings: { en: "French bread is delicious.", bn: "ফ্রান্সের রুটি খুব সুস্বাদু।" } } },
            { word: "ブラジル", meanings: { en: "Brazil", bn: "ব্রাজিল" }, example: { jp: "ブラジルはサッカーが強いです。", reading: "ブラジルはサッカーがつよいです。", meanings: { en: "Brazil is strong at soccer.", bn: "ব্রাজিল ফুটবলে শক্তিশালী।" } } },
            { word: "イタリア", meanings: { en: "Italy", bn: "ইতালি" }, example: { jp: "イタリアでピザを食べました。", reading: "イタリアでピザをたべました。", meanings: { en: "I ate pizza in Italy.", bn: "আমি ইতালিতে পিৎজা খেয়েছি।" } } },
            { word: "スペイン", meanings: { en: "Spain", bn: "স্পেন" }, example: { jp: "スペイン語を少し話せます。", reading: "スペインごをすこしはなせます。", meanings: { en: "I can speak a little Spanish.", bn: "আমি একটু স্প্যানিশ বলতে পারি।" } } },
            { word: "ロシア", meanings: { en: "Russia", bn: "রাশিয়া" }, example: { jp: "ロシアの冬はとても寒いです。", reading: "ロシアのふゆはとてもさむいです。", meanings: { en: "Winter in Russia is very cold.", bn: "রাশিয়ার শীত খুব ঠান্ডা।" } } },
            { word: "英語", reading: "えいご", meanings: { en: "English (language)", bn: "ইংরেজি ভাষা" }, example: { jp: "英語は世界中で使われています。", reading: "えいごはせかいじゅうでつかわれています。", meanings: { en: "English is used all over the world.", bn: "ইংরেজি সারা বিশ্বে ব্যবহৃত হয়।" } } },
            { word: "日本語", reading: "にほんご", meanings: { en: "Japanese (language)", bn: "জাপানি ভাষা" }, example: { jp: "日本語の勉強は楽しいです。", reading: "にほんごのべんきょうはたのしいです。", meanings: { en: "Studying Japanese is fun.", bn: "জাপানি ভাষা শেখা মজার।" } } },
            { word: "中国語", reading: "ちゅうごくご", meanings: { en: "Chinese (language)", bn: "চীনা ভাষা" }, example: { jp: "中国語は漢字をたくさん使います。", reading: "ちゅうごくごはかんじをたくさんつかいます。", meanings: { en: "Chinese uses many kanji.", bn: "চীনা ভাষায় অনেক কানজি ব্যবহার হয়।" } } }
        ]
    },
    {
        id: "department-store",
        title: "Department Store",
        icon: "fa-solid fa-building",
        chapterRef: "shopping-money-clothing",
        items: [
            { word: "屋上", reading: "おくじょう", meanings: { en: "Rooftop", bn: "ছাদ" }, example: { jp: "デパートの屋上にレストランがあります。", reading: "デパートのおくじょうにレストランがあります。", meanings: { en: "There is a restaurant on the department store rooftop.", bn: "ডিপার্টমেন্ট স্টোরের ছাদে একটি রেস্তোরাঁ আছে।" } } },
            { word: "時計", reading: "とけい", meanings: { en: "Watch / clock", bn: "ঘড়ি" }, example: { jp: "新しい時計を買いました。", reading: "あたらしいとけいをかいました。", meanings: { en: "I bought a new watch.", bn: "আমি একটি নতুন ঘড়ি কিনেছি।" } } },
            { word: "眼鏡", reading: "めがね", meanings: { en: "Glasses", bn: "চশমা" }, example: { jp: "眼鏡をかけて本を読みます。", reading: "めがねをかけてほんをよみます。", meanings: { en: "I wear glasses to read books.", bn: "আমি চশমা পরে বই পড়ি।" } } },
            { word: "カメラ", meanings: { en: "Camera", bn: "ক্যামেরা" }, example: { jp: "このカメラは高いです。", reading: "このカメラはたかいです。", meanings: { en: "This camera is expensive.", bn: "এই ক্যামেরাটা দামি।" } } },
            { word: "子供服", reading: "こどもふく", meanings: { en: "Children's clothes", bn: "শিশুদের পোশাক" }, example: { jp: "子供服は三階にあります。", reading: "こどもふくはさんがいにあります。", meanings: { en: "Children's clothes are on the third floor.", bn: "শিশুদের পোশাক তিনতলায়।" } } },
            { word: "おもちゃ", meanings: { en: "Toy", bn: "খেলনা" }, example: { jp: "弟におもちゃを買いました。", reading: "おとうとにおもちゃをかいました。", meanings: { en: "I bought a toy for my younger brother.", bn: "ছোট ভাইয়ের জন্য একটি খেলনা কিনেছি।" } } },
            { word: "文房具", reading: "ぶんぼうぐ", meanings: { en: "Stationery", bn: "স্টেশনারি" }, example: { jp: "文房具売り場はどこですか。", reading: "ぶんぼうぐうりばはどこですか。", meanings: { en: "Where is the stationery section?", bn: "স্টেশনারির বিভাগ কোথায়?" } } },
            { word: "家具", reading: "かぐ", meanings: { en: "Furniture", bn: "আসবাবপত্র" }, example: { jp: "新しい家具がほしいです。", reading: "あたらしいかぐがほしいです。", meanings: { en: "I want new furniture.", bn: "আমি নতুন আসবাবপত্র চাই।" } } },
            { word: "食器", reading: "しょっき", meanings: { en: "Tableware", bn: "বাসনপত্র" }, example: { jp: "食器を洗ってください。", reading: "しょっきをあらってください。", meanings: { en: "Please wash the dishes.", bn: "অনুগ্রহ করে বাসনপত্র ধুয়ে দিন।" } } },
            { word: "電気製品", reading: "でんきせいひん", meanings: { en: "Electrical appliances", bn: "বৈদ্যুতিক সামগ্রী" }, example: { jp: "電気製品は五階です。", reading: "でんきせいひんはごかいです。", meanings: { en: "Electrical appliances are on the fifth floor.", bn: "ইলেকট্রনিক পণ্য পাঁচতলায়।" } } },
            { word: "紳士服", reading: "しんしふく", meanings: { en: "Menswear", bn: "পুরুষদের পোশাক" }, example: { jp: "紳士服売り場でスーツを見ました。", reading: "しんしふくうりばでスーツをみました。", meanings: { en: "I looked at suits in the menswear section.", bn: "আমি পুরুষদের পোশাক বিভাগে স্যুট দেখেছি।" } } },
            { word: "婦人服", reading: "ふじんふく", meanings: { en: "Ladies' wear", bn: "মহিলাদের পোশাক" }, example: { jp: "母は婦人服を見ています。", reading: "はははふじんふくをみています。", meanings: { en: "My mother is looking at ladies' wear.", bn: "মা মহিলাদের পোশাক দেখছেন।" } } },
            { word: "靴", reading: "くつ", meanings: { en: "Shoes", bn: "জুতা" }, example: { jp: "この靴は少し小さいです。", reading: "このくつはすこしちいさいです。", meanings: { en: "These shoes are a little small.", bn: "এই জুতাটা একটু ছোট।" } } },
            { word: "化粧品", reading: "けしょうひん", meanings: { en: "Cosmetics", bn: "প্রসাধনী" }, example: { jp: "化粧品は一階にあります。", reading: "けしょうひんはいっかいにあります。", meanings: { en: "Cosmetics are on the first floor.", bn: "প্রসাধনী সামগ্রী নিচতলায়।" } } },
            { word: "食料品", reading: "しょくりょうひん", meanings: { en: "Groceries", bn: "মুদি সামগ্রী" }, example: { jp: "食料品は地下一階です。", reading: "しょくりょうひんはちかいっかいです。", meanings: { en: "Groceries are on the first basement floor.", bn: "খাদ্যসামগ্রী প্রথম বেসমেন্টে।" } } },
            { word: "駐車場", reading: "ちゅうしゃじょう", meanings: { en: "Parking lot", bn: "পার্কিং লট" }, example: { jp: "駐車場はデパートの後ろです。", reading: "ちゅうしゃじょうはデパートのうしろです。", meanings: { en: "The parking lot is behind the department store.", bn: "পার্কিং ডিপার্টমেন্ট স্টোরের পেছনে।" } } }
        ]
    },
    {
        id: "vegetables-fruits",
        title: "Vegetables & Fruits",
        icon: "fa-solid fa-carrot",
        chapterRef: "food-drink-frequency",
        items: [
            { word: "きゅうり", meanings: { en: "Cucumber", bn: "শসা" }, example: { jp: "サラダにきゅうりを入れます。", reading: "サラダにきゅうりをいれます。", meanings: { en: "I put cucumber in the salad.", bn: "আমি সালাদে শসা দিই।" } } },
            { word: "トマト", meanings: { en: "Tomato", bn: "টমেটো" }, example: { jp: "このトマトは赤くておいしいです。", reading: "このトマトはあかくておいしいです。", meanings: { en: "This tomato is red and tasty.", bn: "এই টমেটোটা লাল আর মজার।" } } },
            { word: "なす", meanings: { en: "Eggplant", bn: "বেগুন" }, example: { jp: "なすは夏の野菜です。", reading: "なすはなつのやさいです。", meanings: { en: "Eggplant is a summer vegetable.", bn: "বেগুন গ্রীষ্মের সবজি।" } } },
            { word: "キャベツ", meanings: { en: "Cabbage", bn: "বাঁধাকপি" }, example: { jp: "キャベツを半分に切ります。", reading: "キャベツをはんぶんにきります。", meanings: { en: "I cut the cabbage in half.", bn: "আমি বাঁধাকপি অর্ধেক করে কাটি।" } } },
            { word: "たまねぎ", meanings: { en: "Onion", bn: "পেঁয়াজ" }, example: { jp: "たまねぎを切ると、涙が出ます。", reading: "たまねぎをきると、なみだがでます。", meanings: { en: "When I cut onions, tears come out.", bn: "পেঁয়াজ কাটলে চোখে পানি আসে।" } } },
            { word: "にんじん", meanings: { en: "Carrot", bn: "গাজর" }, example: { jp: "にんじんは目にいいです。", reading: "にんじんはめにいいです。", meanings: { en: "Carrots are good for your eyes.", bn: "গাজর চোখের জন্য ভালো।" } } },
            { word: "じゃがいも", meanings: { en: "Potato", bn: "আলু" }, example: { jp: "カレーにじゃがいもを入れます。", reading: "カレーにじゃがいもをいれます。", meanings: { en: "I put potatoes in the curry.", bn: "আমি কারিতে আলু দিই।" } } },
            { word: "レタス", meanings: { en: "Lettuce", bn: "লেটুস" }, example: { jp: "レタスでサラダを作ります。", reading: "レタスでサラダをつくります。", meanings: { en: "I make a salad with lettuce.", bn: "আমি লেটুস দিয়ে সালাদ বানাই।" } } },
            { word: "いちご", meanings: { en: "Strawberry", bn: "স্ট্রবেরি" }, example: { jp: "いちごのケーキが好きです。", reading: "いちごのケーキがすきです。", meanings: { en: "I like strawberry cake.", bn: "আমি স্ট্রবেরি কেক পছন্দ করি।" } } },
            { word: "もも", meanings: { en: "Peach", bn: "পীচ" }, example: { jp: "ももはやわらかくて甘いです。", reading: "ももはやわらかくてあまいです。", meanings: { en: "Peaches are soft and sweet.", bn: "পিচ নরম আর মিষ্টি।" } } },
            { word: "すいか", meanings: { en: "Watermelon", bn: "তরমুজ" }, example: { jp: "夏にすいかを食べます。", reading: "なつにすいかをたべます。", meanings: { en: "I eat watermelon in summer.", bn: "গ্রীষ্মে আমি তরমুজ খাই।" } } },
            { word: "ぶどう", meanings: { en: "Grape", bn: "আঙুর" }, example: { jp: "このぶどうは種がありません。", reading: "このぶどうはたねがありません。", meanings: { en: "These grapes have no seeds.", bn: "এই আঙুরে বীজ নেই।" } } },
            { word: "みかん", meanings: { en: "Mandarin orange", bn: "কমলা" }, example: { jp: "冬はこたつでみかんを食べます。", reading: "ふゆはこたつでみかんをたべます。", meanings: { en: "In winter I eat mandarin oranges at the kotatsu.", bn: "শীতে কোতাতসুতে বসে কমলা খাই।" } } },
            { word: "バナナ", meanings: { en: "Banana", bn: "কলা" }, example: { jp: "朝ごはんにバナナを食べました。", reading: "あさごはんにバナナをたべました。", meanings: { en: "I ate a banana for breakfast.", bn: "সকালের নাস্তায় একটি কলা খেয়েছি।" } } }
        ]
    },
    {
        id: "meat-fish",
        title: "Meat & Fish",
        icon: "fa-solid fa-drumstick-bite",
        chapterRef: "food-drink-frequency",
        items: [
            { word: "牛肉", reading: "ぎゅうにく", meanings: { en: "Beef", bn: "গরুর মাংস" }, example: { jp: "牛肉でカレーを作りました。", reading: "ぎゅうにくでカレーをつくりました。", meanings: { en: "I made curry with beef.", bn: "আমি গরুর মাংস দিয়ে কারি রান্না করেছি।" } } },
            { word: "鶏肉", reading: "とりにく", meanings: { en: "Chicken", bn: "মুরগির মাংস" }, example: { jp: "鶏肉はやすくておいしいです。", reading: "とりにくはやすくておいしいです。", meanings: { en: "Chicken is cheap and tasty.", bn: "মুরগির মাংস সস্তা আর মজার।" } } },
            { word: "豚肉", reading: "ぶたにく", meanings: { en: "Pork", bn: "শুকরের মাংস" }, example: { jp: "豚肉を食べない人もいます。", reading: "ぶたにくをたべないひともいます。", meanings: { en: "Some people don't eat pork.", bn: "কেউ কেউ শূকরের মাংস খায় না।" } } },
            { word: "ハム", meanings: { en: "Ham", bn: "হ্যাম" }, example: { jp: "サンドウィッチにハムを入れます。", reading: "サンドウィッチにハムをいれます。", meanings: { en: "I put ham in the sandwich.", bn: "আমি স্যান্ডউইচে হ্যাম দিই।" } } },
            { word: "ソーセージ", meanings: { en: "Sausage", bn: "সসেজ" }, example: { jp: "朝ごはんにソーセージを焼きます。", reading: "あさごはんにソーセージをやきます。", meanings: { en: "I grill sausages for breakfast.", bn: "সকালের নাস্তায় সসেজ ভাজি।" } } },
            { word: "さけ", meanings: { en: "Salmon", bn: "স্যামন মাছ" }, example: { jp: "さけのおにぎりが一番好きです。", reading: "さけのおにぎりがいちばんすきです。", meanings: { en: "Salmon rice balls are my favorite.", bn: "স্যামন ওনিগিরি আমার সবচেয়ে প্রিয়।" } } },
            { word: "まぐろ", meanings: { en: "Tuna", bn: "টুনা মাছ" }, example: { jp: "まぐろのすしはおいしいです。", meanings: { en: "Tuna sushi is delicious.", bn: "টুনা সুশি খুব সুস্বাদু।" } } },
            { word: "えび", meanings: { en: "Shrimp", bn: "চিংড়ি" }, example: { jp: "えびのてんぷらを食べました。", reading: "えびのてんぷらをたべました。", meanings: { en: "I ate shrimp tempura.", bn: "আমি চিংড়ির তেম্পুরা খেয়েছি।" } } },
            { word: "かに", meanings: { en: "Crab", bn: "কাঁকড়া" }, example: { jp: "北海道でかにを食べたいです。", reading: "ほっかいどうでかにをたべたいです。", meanings: { en: "I want to eat crab in Hokkaido.", bn: "আমি হোক্কাইদোতে কাঁকড়া খেতে চাই।" } } },
            { word: "たこ", meanings: { en: "Octopus", bn: "অক্টোপাস" }, example: { jp: "たこには足が八本あります。", reading: "たこにはあしがはっぽんあります。", meanings: { en: "An octopus has eight legs.", bn: "অক্টোপাসের আটটি পা আছে।" } } }
        ]
    },
    {
        id: "color-taste",
        title: "Color & Taste",
        icon: "fa-solid fa-palette",
        chapterRef: "adjectives-comparison",
        items: [
            { word: "白", reading: "しろ", meanings: { en: "White", bn: "সাদা" }, example: { jp: "白いシャツを着ています。", reading: "しろいシャツをきています。", meanings: { en: "I am wearing a white shirt.", bn: "আমি একটি সাদা শার্ট পরে আছি।" } } },
            { word: "黒", reading: "くろ", meanings: { en: "Black", bn: "কালো" }, example: { jp: "黒いかばんを買いました。", reading: "くろいかばんをかいました。", meanings: { en: "I bought a black bag.", bn: "আমি একটি কালো ব্যাগ কিনেছি।" } } },
            { word: "赤", reading: "あか", meanings: { en: "Red", bn: "লাল" }, example: { jp: "信号が赤になりました。", reading: "しんごうがあかになりました。", meanings: { en: "The traffic light turned red.", bn: "ট্রাফিক লাইট লাল হয়ে গেছে।" } } },
            { word: "青", reading: "あお", meanings: { en: "Blue", bn: "নীল" }, example: { jp: "今日は空が青くてきれいです。", reading: "きょうはそらがあおくてきれいです。", meanings: { en: "The sky is blue and beautiful today.", bn: "আজ আকাশ নীল আর সুন্দর।" } } },
            { word: "緑", reading: "みどり", meanings: { en: "Green", bn: "সবুজ" }, example: { jp: "公園は緑が多いです。", reading: "こうえんはみどりがおおいです。", meanings: { en: "The park has a lot of greenery.", bn: "পার্কে অনেক সবুজ গাছপালা।" } } },
            { word: "紫", reading: "むらさき", meanings: { en: "Purple", bn: "বেগুনি" }, example: { jp: "姉は紫が好きです。", reading: "あねはむらさきがすきです。", meanings: { en: "My older sister likes purple.", bn: "আমার বড় বোন বেগুনি রং পছন্দ করে।" } } },
            { word: "黄色", reading: "きいろ", meanings: { en: "Yellow", bn: "হলুদ" }, example: { jp: "黄色い花がさいています。", reading: "きいろいはながさいています。", meanings: { en: "Yellow flowers are blooming.", bn: "হলুদ ফুল ফুটেছে।" } } },
            { word: "茶色", reading: "ちゃいろ", meanings: { en: "Brown", bn: "বাদামি" }, example: { jp: "茶色の靴をはいています。", reading: "ちゃいろのくつをはいています。", meanings: { en: "I am wearing brown shoes.", bn: "আমি বাদামি জুতা পরে আছি।" } } },
            { word: "甘い", reading: "あまい", meanings: { en: "Sweet", bn: "মিষ্টি" }, example: { jp: "このケーキはとても甘いです。", reading: "このケーキはとてもあまいです。", meanings: { en: "This cake is very sweet.", bn: "এই কেকটা খুব মিষ্টি।" } } },
            { word: "辛い", reading: "からい", meanings: { en: "Spicy / hot", bn: "ঝাল" }, example: { jp: "このカレーは少し辛いです。", reading: "このカレーはすこしからいです。", meanings: { en: "This curry is a little spicy.", bn: "এই কারিটা একটু ঝাল।" } } },
            { word: "苦い", reading: "にがい", meanings: { en: "Bitter", bn: "তেতো" }, example: { jp: "この薬は苦いです。", reading: "このくすりはにがいです。", meanings: { en: "This medicine is bitter.", bn: "এই ওষুধটা তেতো।" } } },
            { word: "酸っぱい", reading: "すっぱい", meanings: { en: "Sour", bn: "টক" }, example: { jp: "レモンは酸っぱいです。", reading: "レモンはすっぱいです。", meanings: { en: "Lemons are sour.", bn: "লেবু টক।" } } },
            { word: "塩辛い", reading: "しおからい", meanings: { en: "Salty", bn: "নোনতা" }, example: { jp: "このスープは塩辛いです。", reading: "このスープはしおからいです。", meanings: { en: "This soup is salty.", bn: "এই স্যুপটা লবণাক্ত।" } } }
        ]
    },
    {
        id: "music-sports-movies",
        title: "Music, Sports & Movies",
        icon: "fa-solid fa-music",
        chapterRef: "hobbies-skills-ability",
        items: [
            { word: "ポップス", meanings: { en: "Pop (music)", bn: "পপ সঙ্গীত" }, example: { jp: "妹はポップスをよく聞きます。", reading: "いもうとはポップスをよくききます。", meanings: { en: "My younger sister often listens to pop music.", bn: "আমার ছোট বোন প্রায়ই পপ গান শোনে।" } } },
            { word: "ロック", meanings: { en: "Rock (music)", bn: "রক সঙ্গীত" }, example: { jp: "ロックのコンサートに行きました。", reading: "ロックのコンサートにいきました。", meanings: { en: "I went to a rock concert.", bn: "আমি একটি রক কনসার্টে গিয়েছিলাম।" } } },
            { word: "ジャズ", meanings: { en: "Jazz", bn: "জ্যাজ" }, example: { jp: "夜はジャズを聞きながら本を読みます。", reading: "よるはジャズをききながらほんをよみます。", meanings: { en: "At night I read while listening to jazz.", bn: "রাতে জ্যাজ শুনতে শুনতে বই পড়ি।" } } },
            { word: "クラシック", meanings: { en: "Classical music", bn: "ধ্রুপদী সঙ্গীত" }, example: { jp: "クラシックを聞くと、落ち着きます。", reading: "クラシックをきくと、おちつきます。", meanings: { en: "Listening to classical music calms me down.", bn: "ক্লাসিক্যাল গান শুনলে মন শান্ত হয়।" } } },
            { word: "サッカー", meanings: { en: "Soccer", bn: "ফুটবল" }, example: { jp: "日曜日にサッカーをします。", reading: "にちようびにサッカーをします。", meanings: { en: "I play soccer on Sundays.", bn: "আমি রবিবার ফুটবল খেলি।" } } },
            { word: "野球", reading: "やきゅう", meanings: { en: "Baseball", bn: "বেসবল" }, example: { jp: "日本では野球が人気です。", reading: "にほんではやきゅうがにんきです。", meanings: { en: "Baseball is popular in Japan.", bn: "জাপানে বেসবল জনপ্রিয়।" } } },
            { word: "テニス", meanings: { en: "Tennis", bn: "টেনিস" }, example: { jp: "週に一回テニスをします。", reading: "しゅうにいっかいテニスをします。", meanings: { en: "I play tennis once a week.", bn: "আমি সপ্তাহে একবার টেনিস খেলি।" } } },
            { word: "バスケットボール", meanings: { en: "Basketball", bn: "বাস্কেটবল" }, example: { jp: "兄はバスケットボールが上手です。", reading: "あにはバスケットボールがじょうずです。", meanings: { en: "My older brother is good at basketball.", bn: "আমার বড় ভাই বাস্কেটবলে দক্ষ।" } } },
            { word: "水泳", reading: "すいえい", meanings: { en: "Swimming", bn: "সাঁতার" }, example: { jp: "水泳は体にいいです。", reading: "すいえいはからだにいいです。", meanings: { en: "Swimming is good for your body.", bn: "সাঁতার শরীরের জন্য ভালো।" } } },
            { word: "ホラー", meanings: { en: "Horror (film)", bn: "ভৌতিক সিনেমা" }, example: { jp: "ホラー映画はこわくて見られません。", reading: "ホラーえいがはこわくてみられません。", meanings: { en: "Horror movies are too scary for me to watch.", bn: "হরর সিনেমা এত ভয়ের যে আমি দেখতে পারি না।" } } },
            { word: "アクション", meanings: { en: "Action (film)", bn: "অ্যাকশন সিনেমা" }, example: { jp: "アクション映画が大好きです。", reading: "アクションえいががだいすきです。", meanings: { en: "I love action movies.", bn: "আমি অ্যাকশন সিনেমা খুব পছন্দ করি।" } } },
            { word: "喜劇", reading: "きげき", meanings: { en: "Comedy (film)", bn: "কমেডি সিনেমা" }, example: { jp: "喜劇を見て、たくさん笑いました。", reading: "きげきをみて、たくさんわらいました。", meanings: { en: "I watched a comedy and laughed a lot.", bn: "কমেডি দেখে অনেক হেসেছি।" } } }
        ]
    },
    {
        id: "inside-house",
        title: "Inside the House",
        icon: "fa-solid fa-door-open",
        chapterRef: "home-furniture-existence",
        items: [
            { word: "玄関", reading: "げんかん", meanings: { en: "Entrance hall", bn: "প্রবেশপথ" }, example: { jp: "玄関で靴をぬいでください。", reading: "げんかんでくつをぬいでください。", meanings: { en: "Please take off your shoes at the entrance.", bn: "প্রবেশপথে জুতা খুলে রাখুন।" } } },
            { word: "居間", reading: "いま", meanings: { en: "Living room", bn: "বসার ঘর" }, example: { jp: "家族は居間でテレビを見ています。", reading: "かぞくはいまでテレビをみています。", meanings: { en: "My family is watching TV in the living room.", bn: "পরিবারের সবাই বসার ঘরে টিভি দেখছে।" } } },
            { word: "寝室", reading: "しんしつ", meanings: { en: "Bedroom", bn: "শোবার ঘর" }, example: { jp: "寝室にベッドが二つあります。", reading: "しんしつにベッドがふたつあります。", meanings: { en: "There are two beds in the bedroom.", bn: "শোবার ঘরে দুটি খাট আছে।" } } },
            { word: "台所", reading: "だいどころ", meanings: { en: "Kitchen", bn: "রান্নাঘর" }, example: { jp: "台所はとてもきれいです。", reading: "だいどころはとてもきれいです。", meanings: { en: "The kitchen is very clean.", bn: "রান্নাঘরটা খুব পরিষ্কার।" } } },
            { word: "風呂場", reading: "ふろば", meanings: { en: "Bathroom", bn: "গোসলখানা" }, example: { jp: "風呂場で体を洗います。", reading: "ふろばでからだをあらいます。", meanings: { en: "I wash myself in the bathroom.", bn: "আমি গোসলখানায় শরীর ধুই।" } } },
            { word: "洗面所", reading: "せんめんじょ", meanings: { en: "Washroom", bn: "হাত-মুখ ধোয়ার ঘর" }, example: { jp: "洗面所で歯をみがきます。", reading: "せんめんじょではをみがきます。", meanings: { en: "I brush my teeth in the washroom.", bn: "আমি বেসিনের ঘরে দাঁত মাজি।" } } },
            { word: "トイレ", meanings: { en: "Toilet", bn: "টয়লেট" }, example: { jp: "トイレはどこですか。", meanings: { en: "Where is the toilet?", bn: "টয়লেট কোথায়?" } } },
            { word: "廊下", reading: "ろうか", meanings: { en: "Hallway", bn: "করিডোর" }, example: { jp: "廊下を走らないでください。", reading: "ろうかをはしらないでください。", meanings: { en: "Please don't run in the hallway.", bn: "করিডোরে দৌড়াবেন না।" } } },
            { word: "ベランダ", meanings: { en: "Balcony", bn: "বারান্দা" }, example: { jp: "ベランダで洗濯物を干します。", reading: "ベランダでせんたくものをほします。", meanings: { en: "I hang the laundry on the balcony.", bn: "আমি বারান্দায় কাপড় শুকাতে দিই।" } } },
            { word: "庭", reading: "にわ", meanings: { en: "Garden", bn: "বাগান" }, example: { jp: "庭に花を植えました。", reading: "にわにはなをうえました。", meanings: { en: "I planted flowers in the garden.", bn: "আমি বাগানে ফুলগাছ লাগিয়েছি।" } } },
            { word: "押し入れ", reading: "おしいれ", meanings: { en: "Japanese-style closet", bn: "জাপানি স্টাইলের আলমারি" }, example: { jp: "布団は押し入れの中にあります。", reading: "ふとんはおしいれのなかにあります。", meanings: { en: "The futon is in the closet.", bn: "ফুতোন আলমারির ভেতরে আছে।" } } },
            { word: "布団", reading: "ふとん", meanings: { en: "Futon (mattress & quilt)", bn: "জাপানি স্টাইলের বিছানা" }, example: { jp: "毎晩布団で寝ます。", reading: "まいばんふとんでねます。", meanings: { en: "I sleep on a futon every night.", bn: "আমি প্রতি রাতে ফুতোনে ঘুমাই।" } } }
        ]
    },
    {
        id: "restaurant-menu",
        title: "Restaurant Menu",
        icon: "fa-solid fa-utensils",
        chapterRef: "food-drink-frequency",
        items: [
            { word: "定食", reading: "ていしょく", meanings: { en: "Set meal", bn: "সেট মিল" }, example: { jp: "昼ごはんに定食を食べました。", reading: "ひるごはんにていしょくをたべました。", meanings: { en: "I had a set meal for lunch.", bn: "দুপুরে আমি সেট মিল খেয়েছি।" } } },
            { word: "カレーライス", meanings: { en: "Curry and rice", bn: "কারি রাইস" }, example: { jp: "カレーライスを一つお願いします。", reading: "カレーライスをひとつおねがいします。", meanings: { en: "One curry and rice, please.", bn: "একটা কারি রাইস দিন, প্লিজ।" } } },
            { word: "ハンバーグ", meanings: { en: "Hamburg steak", bn: "হ্যামবার্গ স্টিক" }, example: { jp: "子どもはハンバーグが好きです。", reading: "こどもはハンバーグがすきです。", meanings: { en: "Children like hamburg steak.", bn: "বাচ্চারা হামবার্গ স্টেক পছন্দ করে।" } } },
            { word: "サラダ", meanings: { en: "Salad", bn: "সালাদ" }, example: { jp: "サラダもいっしょにどうですか。", meanings: { en: "How about a salad with it?", bn: "সাথে একটা সালাদ নেবেন?" } } },
            { word: "スープ", meanings: { en: "Soup", bn: "স্যুপ" }, example: { jp: "今日のスープはコーンスープです。", reading: "きょうのスープはコーンスープです。", meanings: { en: "Today's soup is corn soup.", bn: "আজকের স্যুপ কর্ন স্যুপ।" } } },
            { word: "スパゲティー", meanings: { en: "Spaghetti", bn: "স্প্যাগেটি" }, example: { jp: "スパゲティーを作りましょう。", reading: "スパゲティーをつくりましょう。", meanings: { en: "Let's make spaghetti.", bn: "চলো স্প্যাগেটি বানাই।" } } },
            { word: "サンドウィッチ", meanings: { en: "Sandwich", bn: "স্যান্ডউইচ" }, example: { jp: "駅でサンドウィッチを買いました。", reading: "えきでサンドウィッチをかいました。", meanings: { en: "I bought a sandwich at the station.", bn: "আমি স্টেশনে একটা স্যান্ডউইচ কিনেছি।" } } },
            { word: "うどん", meanings: { en: "Udon noodles", bn: "উদন নুডলস" }, example: { jp: "寒い日は温かいうどんがいいです。", reading: "さむいひはあたたかいうどんがいいです。", meanings: { en: "On cold days, hot udon is nice.", bn: "ঠান্ডার দিনে গরম উদোন খেতে ভালো লাগে।" } } },
            { word: "そば", meanings: { en: "Soba noodles", bn: "সোবা নুডলস" }, example: { jp: "夏は冷たいそばを食べます。", reading: "なつはつめたいそばをたべます。", meanings: { en: "In summer I eat cold soba.", bn: "গ্রীষ্মে আমি ঠান্ডা সোবা খাই।" } } },
            { word: "ラーメン", meanings: { en: "Ramen", bn: "রামেন" }, example: { jp: "この店のラーメンは有名です。", reading: "このみせのラーメンはゆうめいです。", meanings: { en: "This shop's ramen is famous.", bn: "এই দোকানের রামেন বিখ্যাত।" } } },
            { word: "すし", meanings: { en: "Sushi", bn: "সুশি" }, example: { jp: "すしを食べたことがありますか。", reading: "すしをたべたことがありますか。", meanings: { en: "Have you ever eaten sushi?", bn: "আপনি কি কখনো সুশি খেয়েছেন?" } } },
            { word: "てんぷら", meanings: { en: "Tempura", bn: "টেম্পুরা" }, example: { jp: "てんぷらは日本の料理です。", reading: "てんぷらはにほんのりょうりです。", meanings: { en: "Tempura is a Japanese dish.", bn: "তেম্পুরা একটি জাপানি খাবার।" } } },
            { word: "みそ汁", reading: "みそしる", meanings: { en: "Miso soup", bn: "মিসো স্যুপ" }, example: { jp: "毎朝みそ汁を飲みます。", reading: "まいあさみそしるをのみます。", meanings: { en: "I have miso soup every morning.", bn: "আমি প্রতিদিন সকালে মিসো স্যুপ খাই।" } } }
        ]
    },
    {
        id: "town-places",
        title: "Places in Town",
        icon: "fa-solid fa-city",
        chapterRef: "getting-around-time-sequencing",
        items: [
            { word: "博物館", reading: "はくぶつかん", meanings: { en: "Museum", bn: "জাদুঘর" }, example: { jp: "博物館で古い刀を見ました。", reading: "はくぶつかんでふるいかたなをみました。", meanings: { en: "I saw an old sword at the museum.", bn: "আমি জাদুঘরে একটি পুরোনো তলোয়ার দেখেছি।" } } },
            { word: "美術館", reading: "びじゅつかん", meanings: { en: "Art museum", bn: "আর্ট মিউজিয়াম" }, example: { jp: "美術館で有名な絵を見ました。", reading: "びじゅつかんでゆうめいなえをみました。", meanings: { en: "I saw a famous painting at the art museum.", bn: "আর্ট মিউজিয়ামে একটি বিখ্যাত ছবি দেখেছি।" } } },
            { word: "図書館", reading: "としょかん", meanings: { en: "Library", bn: "গ্রন্থাগার" }, example: { jp: "図書館で勉強します。", reading: "としょかんでべんきょうします。", meanings: { en: "I study at the library.", bn: "আমি লাইব্রেরিতে পড়াশোনা করি।" } } },
            { word: "映画館", reading: "えいがかん", meanings: { en: "Movie theater", bn: "সিনেমা হল" }, example: { jp: "映画館は駅の前にあります。", reading: "えいがかんはえきのまえにあります。", meanings: { en: "The movie theater is in front of the station.", bn: "সিনেমা হল স্টেশনের সামনে।" } } },
            { word: "動物園", reading: "どうぶつえん", meanings: { en: "Zoo", bn: "চিড়িয়াখানা" }, example: { jp: "動物園でパンダを見ました。", reading: "どうぶつえんでパンダをみました。", meanings: { en: "I saw a panda at the zoo.", bn: "চিড়িয়াখানায় একটি পান্ডা দেখেছি।" } } },
            { word: "遊園地", reading: "ゆうえんち", meanings: { en: "Amusement park", bn: "বিনোদন পার্ক" }, example: { jp: "遊園地で一日遊びました。", reading: "ゆうえんちでいちにちあそびました。", meanings: { en: "I spent the whole day at the amusement park.", bn: "আমি সারাদিন বিনোদন পার্কে খেলেছি।" } } },
            { word: "お寺", reading: "おてら", meanings: { en: "Buddhist temple", bn: "বৌদ্ধ মন্দির" }, example: { jp: "京都には古いお寺がたくさんあります。", reading: "きょうとにはふるいおてらがたくさんあります。", meanings: { en: "Kyoto has many old temples.", bn: "কিয়োতোতে অনেক পুরোনো মন্দির আছে।" } } },
            { word: "神社", reading: "じんじゃ", meanings: { en: "Shinto shrine", bn: "শিন্তো মন্দির" }, example: { jp: "お正月に神社へ行きます。", reading: "おしょうがつにじんじゃへいきます。", meanings: { en: "I go to a shrine at New Year.", bn: "নববর্ষে আমি শিন্তো মন্দিরে যাই।" } } },
            { word: "市役所", reading: "しやくしょ", meanings: { en: "City hall", bn: "পৌরসভা" }, example: { jp: "市役所で住民登録をしました。", reading: "しやくしょでじゅうみんとうろくをしました。", meanings: { en: "I registered my residence at city hall.", bn: "আমি সিটি হলে ঠিকানা নিবন্ধন করেছি।" } } },
            { word: "警察署", reading: "けいさつしょ", meanings: { en: "Police station", bn: "থানা" }, example: { jp: "さいふを警察署に届けました。", reading: "さいふをけいさつしょにとどけました。", meanings: { en: "I took the wallet to the police station.", bn: "আমি মানিব্যাগটি থানায় জমা দিয়েছি।" } } },
            { word: "消防署", reading: "しょうぼうしょ", meanings: { en: "Fire station", bn: "দমকল স্টেশন" }, example: { jp: "消防署は学校のとなりです。", reading: "しょうぼうしょはがっこうのとなりです。", meanings: { en: "The fire station is next to the school.", bn: "ফায়ার স্টেশন স্কুলের পাশে।" } } },
            { word: "大使館", reading: "たいしかん", meanings: { en: "Embassy", bn: "দূতাবাস" }, example: { jp: "大使館でビザをもらいました。", reading: "たいしかんでビザをもらいました。", meanings: { en: "I got a visa at the embassy.", bn: "আমি দূতাবাস থেকে ভিসা পেয়েছি।" } } }
        ]
    },
    {
        id: "occupations",
        title: "Occupations",
        icon: "fa-solid fa-briefcase",
        chapterRef: "errands-verbs-connecting",
        items: [
            { word: "公務員", reading: "こうむいん", meanings: { en: "Civil servant", bn: "সরকারি কর্মচারী" }, example: { jp: "父は市役所の公務員です。", reading: "ちちはしやくしょのこうむいんです。", meanings: { en: "My father is a civil servant at city hall.", bn: "আমার বাবা সিটি হলের সরকারি কর্মচারী।" } } },
            { word: "店員", reading: "てんいん", meanings: { en: "Shop clerk", bn: "দোকান কর্মী" }, example: { jp: "店員さんに道を聞きました。", reading: "てんいんさんにみちをききました。", meanings: { en: "I asked the shop clerk for directions.", bn: "আমি দোকানের কর্মীর কাছে পথ জিজ্ঞেস করেছি।" } } },
            { word: "調理師", reading: "ちょうりし", meanings: { en: "Cook", bn: "রাঁধুনি" }, example: { jp: "調理師の学校に通っています。", reading: "ちょうりしのがっこうにかよっています。", meanings: { en: "I attend a culinary school.", bn: "আমি রান্নার (শেফ) স্কুলে পড়ি।" } } },
            { word: "理容師", reading: "りようし", meanings: { en: "Barber", bn: "নাপিত" }, example: { jp: "理容師に髪を切ってもらいました。", reading: "りようしにかみをきってもらいました。", meanings: { en: "I had my hair cut by a barber.", bn: "নাপিতের কাছে চুল কাটিয়েছি।" } } },
            { word: "弁護士", reading: "べんごし", meanings: { en: "Lawyer", bn: "আইনজীবী" }, example: { jp: "弁護士に相談しました。", reading: "べんごしにそうだんしました。", meanings: { en: "I consulted a lawyer.", bn: "আমি একজন আইনজীবীর পরামর্শ নিয়েছি।" } } },
            { word: "運転手", reading: "うんてんしゅ", meanings: { en: "Driver", bn: "চালক" }, example: { jp: "タクシーの運転手はとても親切でした。", reading: "タクシーのうんてんしゅはとてもしんせつでした。", meanings: { en: "The taxi driver was very kind.", bn: "ট্যাক্সিচালক খুব ভদ্র ছিলেন।" } } },
            { word: "警察官", reading: "けいさつかん", meanings: { en: "Police officer", bn: "পুলিশ কর্মকর্তা" }, example: { jp: "警察官に道を教えてもらいました。", reading: "けいさつかんにみちをおしえてもらいました。", meanings: { en: "A police officer showed me the way.", bn: "একজন পুলিশ আমাকে পথ দেখিয়ে দিয়েছেন।" } } },
            { word: "外交官", reading: "がいこうかん", meanings: { en: "Diplomat", bn: "কূটনীতিক" }, example: { jp: "外交官はいろいろな国で働きます。", reading: "がいこうかんはいろいろなくにではたらきます。", meanings: { en: "Diplomats work in many different countries.", bn: "কূটনীতিকরা বিভিন্ন দেশে কাজ করেন।" } } },
            { word: "政治家", reading: "せいじか", meanings: { en: "Politician", bn: "রাজনীতিবিদ" }, example: { jp: "あの政治家はとても有名です。", reading: "あのせいじかはとてもゆうめいです。", meanings: { en: "That politician is very famous.", bn: "ওই রাজনীতিবিদ খুব বিখ্যাত।" } } },
            { word: "画家", reading: "がか", meanings: { en: "Painter", bn: "চিত্রশিল্পী" }, example: { jp: "この絵をかいた画家はフランス人です。", reading: "このえをかいたがかはフランスじんです。", meanings: { en: "The painter who painted this is French.", bn: "এই ছবিটি যে চিত্রশিল্পী এঁকেছেন তিনি ফরাসি।" } } },
            { word: "作家", reading: "さっか", meanings: { en: "Author", bn: "লেখক" }, example: { jp: "私は作家になりたいです。", reading: "わたしはさっかになりたいです。", meanings: { en: "I want to become a writer.", bn: "আমি লেখক হতে চাই।" } } },
            { word: "建築家", reading: "けんちくか", meanings: { en: "Architect", bn: "স্থপতি" }, example: { jp: "建築家がこの家を設計しました。", reading: "けんちくかがこのいえをせっけいしました。", meanings: { en: "An architect designed this house.", bn: "একজন স্থপতি এই বাড়ির নকশা করেছেন।" } } },
            { word: "デザイナー", meanings: { en: "Designer", bn: "ডিজাইনার" }, example: { jp: "姉は服のデザイナーです。", reading: "あねはふくのデザイナーです。", meanings: { en: "My older sister is a clothing designer.", bn: "আমার বড় বোন পোশাক ডিজাইনার।" } } },
            { word: "ジャーナリスト", meanings: { en: "Journalist", bn: "সাংবাদিক" }, example: { jp: "ジャーナリストがニュースを書いています。", reading: "ジャーナリストがニュースをかいています。", meanings: { en: "A journalist is writing the news.", bn: "একজন সাংবাদিক সংবাদ লিখছেন।" } } }
        ]
    },
    {
        id: "body-symptoms",
        title: "Body & Symptoms",
        icon: "fa-solid fa-user-injured",
        chapterRef: "body-health-resultant-states",
        items: [
            { word: "頭", reading: "あたま", meanings: { en: "Head", bn: "মাথা" }, example: { jp: "頭が痛いです。", reading: "あたまがいたいです。", meanings: { en: "I have a headache.", bn: "আমার মাথা ব্যথা করছে।" } } },
            { word: "髪", reading: "かみ", meanings: { en: "Hair", bn: "চুল" }, example: { jp: "妹は髪が長いです。", reading: "いもうとはかみがながいです。", meanings: { en: "My younger sister has long hair.", bn: "আমার ছোট বোনের চুল লম্বা।" } } },
            { word: "顔", reading: "かお", meanings: { en: "Face", bn: "মুখ" }, example: { jp: "朝、顔を洗います。", reading: "あさ、かおをあらいます。", meanings: { en: "I wash my face in the morning.", bn: "সকালে আমি মুখ ধুই।" } } },
            { word: "目", reading: "め", meanings: { en: "Eye", bn: "চোখ" }, example: { jp: "目が赤いですね。", reading: "めがあかいですね。", meanings: { en: "Your eyes are red.", bn: "তোমার চোখ লাল হয়ে আছে।" } } },
            { word: "耳", reading: "みみ", meanings: { en: "Ear", bn: "কান" }, example: { jp: "うさぎは耳が長いです。", reading: "うさぎはみみがながいです。", meanings: { en: "Rabbits have long ears.", bn: "খরগোশের কান লম্বা।" } } },
            { word: "口", reading: "くち", meanings: { en: "Mouth", bn: "মুখগহ্বর" }, example: { jp: "口を大きく開けてください。", reading: "くちをおおきくあけてください。", meanings: { en: "Please open your mouth wide.", bn: "অনুগ্রহ করে মুখ বড় করে খুলুন।" } } },
            { word: "歯", reading: "は", meanings: { en: "Tooth", bn: "দাঁত" }, example: { jp: "歯が痛くて、歯医者に行きました。", reading: "はがいたくて、はいしゃにいきました。", meanings: { en: "My tooth hurt, so I went to the dentist.", bn: "দাঁত ব্যথা করায় দাঁতের ডাক্তারের কাছে গিয়েছিলাম।" } } },
            { word: "のど", meanings: { en: "Throat", bn: "গলা" }, example: { jp: "風邪でのどが痛いです。", reading: "かぜでのどがいたいです。", meanings: { en: "My throat hurts because of a cold.", bn: "ঠান্ডায় আমার গলা ব্যথা করছে।" } } },
            { word: "手", reading: "て", meanings: { en: "Hand", bn: "হাত" }, example: { jp: "食べる前に手を洗いましょう。", reading: "たべるまえにてをあらいましょう。", meanings: { en: "Let's wash our hands before eating.", bn: "খাওয়ার আগে হাত ধুয়ে নিই।" } } },
            { word: "足", reading: "あし", meanings: { en: "Leg / foot", bn: "পা" }, example: { jp: "たくさん歩いて、足が痛いです。", reading: "たくさんあるいて、あしがいたいです。", meanings: { en: "I walked a lot and my feet hurt.", bn: "অনেক হেঁটে আমার পা ব্যথা করছে।" } } },
            { word: "せきが出る", reading: "せきがでる", meanings: { en: "To have a cough", bn: "কাশি হওয়া" }, example: { jp: "昨日からせきが出ます。", reading: "きのうからせきがでます。", meanings: { en: "I have had a cough since yesterday.", bn: "গতকাল থেকে আমার কাশি হচ্ছে।" } } },
            { word: "鼻水が出る", reading: "はなみずがでる", meanings: { en: "To have a runny nose", bn: "নাক দিয়ে পানি পড়া" }, example: { jp: "風邪で鼻水が出ます。", reading: "かぜではなみずがでます。", meanings: { en: "I have a runny nose because of a cold.", bn: "ঠান্ডায় আমার নাক দিয়ে পানি পড়ছে।" } } },
            { word: "めまいがする", meanings: { en: "To feel dizzy", bn: "মাথা ঘোরা" }, example: { jp: "急に立つと、めまいがします。", reading: "きゅうにたつと、めまいがします。", meanings: { en: "When I stand up suddenly, I feel dizzy.", bn: "হঠাৎ দাঁড়ালে মাথা ঘোরে।" } } }
        ]
    },
    {
        id: "physical-actions",
        title: "Physical Actions",
        icon: "fa-solid fa-person-running",
        chapterRef: "everyday-actions-howto",
        items: [
            { word: "飛ぶ", reading: "とぶ", meanings: { en: "To fly", bn: "ওড়া" }, example: { jp: "鳥が空を飛んでいます。", reading: "とりがそらをとんでいます。", meanings: { en: "A bird is flying in the sky.", bn: "একটি পাখি আকাশে উড়ছে।" } } },
            { word: "跳ぶ", reading: "とぶ", meanings: { en: "To jump", bn: "লাফানো" }, example: { jp: "カエルが高く跳びました。", reading: "カエルがたかくとびました。", meanings: { en: "The frog jumped high.", bn: "ব্যাঙটি উঁচুতে লাফ দিয়েছে।" } } },
            { word: "登る", reading: "のぼる", meanings: { en: "To climb", bn: "আরোহণ করা" }, example: { jp: "富士山に登りたいです。", reading: "ふじさんにのぼりたいです。", meanings: { en: "I want to climb Mt. Fuji.", bn: "আমি ফুজি পর্বতে উঠতে চাই।" } } },
            { word: "走る", reading: "はしる", meanings: { en: "To run", bn: "দৌড়ানো" }, example: { jp: "毎朝公園を走ります。", reading: "まいあさこうえんをはしります。", meanings: { en: "I run in the park every morning.", bn: "আমি প্রতিদিন সকালে পার্কে দৌড়াই।" } } },
            { word: "泳ぐ", reading: "およぐ", meanings: { en: "To swim", bn: "সাঁতার কাটা" }, example: { jp: "海で泳ぐのが好きです。", reading: "うみでおよぐのがすきです。", meanings: { en: "I like swimming in the sea.", bn: "আমি সমুদ্রে সাঁতার কাটতে পছন্দ করি।" } } },
            { word: "転ぶ", reading: "ころぶ", meanings: { en: "To fall down", bn: "পড়ে যাওয়া" }, example: { jp: "雪の日に道で転びました。", reading: "ゆきのひにみちでころびました。", meanings: { en: "I fell down on the road on a snowy day.", bn: "তুষারের দিনে রাস্তায় পড়ে গিয়েছিলাম।" } } },
            { word: "投げる", reading: "なげる", meanings: { en: "To throw", bn: "ছোঁড়া" }, example: { jp: "犬にボールを投げました。", reading: "いぬにボールをなげました。", meanings: { en: "I threw a ball to the dog.", bn: "আমি কুকুরের দিকে বল ছুড়েছি।" } } },
            { word: "引く", reading: "ひく", meanings: { en: "To pull", bn: "টানা" }, example: { jp: "このドアは引いて開けてください。", reading: "このドアはひいてあけてください。", meanings: { en: "Please pull this door to open it.", bn: "এই দরজাটা টেনে খুলুন।" } } },
            { word: "押す", reading: "おす", meanings: { en: "To push", bn: "ধাক্কা দেওয়া" }, example: { jp: "このボタンを押してください。", reading: "このボタンをおしてください。", meanings: { en: "Please press this button.", bn: "অনুগ্রহ করে এই বোতামটি চাপুন।" } } },
            { word: "曲げる", reading: "まげる", meanings: { en: "To bend", bn: "বাঁকানো" }, example: { jp: "ひざを曲げて座ってください。", reading: "ひざをまげてすわってください。", meanings: { en: "Please bend your knees and sit down.", bn: "হাঁটু ভাঁজ করে বসুন।" } } },
            { word: "伸ばす", reading: "のばす", meanings: { en: "To extend / stretch", bn: "প্রসারিত করা" }, example: { jp: "朝、体を伸ばします。", reading: "あさ、からだをのばします。", meanings: { en: "I stretch my body in the morning.", bn: "সকালে আমি শরীর টানটান করি (স্ট্রেচ করি)।" } } }
        ]
    },
    {
        id: "traditional-culture",
        title: "Traditional Culture",
        icon: "fa-solid fa-torii-gate",
        chapterRef: "travel-life-events-experience",
        items: [
            { word: "茶道", reading: "さどう", meanings: { en: "Tea ceremony", bn: "চা অনুষ্ঠান" }, example: { jp: "京都で茶道を体験しました。", reading: "きょうとでさどうをたいけんしました。", meanings: { en: "I experienced a tea ceremony in Kyoto.", bn: "কিয়োতোতে আমি চা অনুষ্ঠানের অভিজ্ঞতা নিয়েছি।" } } },
            { word: "華道", reading: "かどう", meanings: { en: "Flower arrangement", bn: "ফুল সাজানোর শিল্প" }, example: { jp: "母は華道を習っています。", reading: "はははかどうをならっています。", meanings: { en: "My mother is learning flower arrangement.", bn: "মা ফুল সাজানোর শিল্প শিখছেন।" } } },
            { word: "書道", reading: "しょどう", meanings: { en: "Calligraphy", bn: "ক্যালিগ্রাফি" }, example: { jp: "小学校で書道を習いました。", reading: "しょうがっこうでしょどうをならいました。", meanings: { en: "I learned calligraphy in elementary school.", bn: "প্রাথমিক বিদ্যালয়ে আমি ক্যালিগ্রাফি শিখেছি।" } } },
            { word: "歌舞伎", reading: "かぶき", meanings: { en: "Kabuki (theater)", bn: "কাবুকি নাট্যধারা" }, example: { jp: "東京で歌舞伎を見ました。", reading: "とうきょうでかぶきをみました。", meanings: { en: "I watched kabuki in Tokyo.", bn: "আমি টোকিওতে কাবুকি দেখেছি।" } } },
            { word: "能", reading: "のう", meanings: { en: "Noh (theater)", bn: "নো নাট্যধারা" }, example: { jp: "能は古い日本の劇です。", reading: "のうはふるいにほんのげきです。", meanings: { en: "Noh is an old Japanese theater.", bn: "নো একটি প্রাচীন জাপানি নাট্যকলা।" } } },
            { word: "相撲", reading: "すもう", meanings: { en: "Sumo wrestling", bn: "সুমো কুস্তি" }, example: { jp: "テレビで相撲を見るのが好きです。", reading: "テレビですもうをみるのがすきです。", meanings: { en: "I like watching sumo on TV.", bn: "আমি টিভিতে সুমো দেখতে পছন্দ করি।" } } },
            { word: "柔道", reading: "じゅうどう", meanings: { en: "Judo", bn: "জুডো" }, example: { jp: "弟は柔道を習っています。", reading: "おとうとはじゅうどうをならっています。", meanings: { en: "My younger brother is learning judo.", bn: "আমার ছোট ভাই জুডো শিখছে।" } } },
            { word: "剣道", reading: "けんどう", meanings: { en: "Kendo", bn: "কেন্ডো" }, example: { jp: "剣道では竹の刀を使います。", reading: "けんどうではたけのかたなをつかいます。", meanings: { en: "In kendo, you use a bamboo sword.", bn: "কেন্দোতে বাঁশের তলোয়ার ব্যবহার করা হয়।" } } },
            { word: "空手", reading: "からて", meanings: { en: "Karate", bn: "কারাতে" }, example: { jp: "空手は沖縄から来ました。", reading: "からてはおきなわからきました。", meanings: { en: "Karate came from Okinawa.", bn: "কারাতে ওকিনাওয়া থেকে এসেছে।" } } },
            { word: "カラオケ", meanings: { en: "Karaoke", bn: "ক্যারাওকে" }, example: { jp: "週末に友だちとカラオケに行きます。", reading: "しゅうまつにともだちとカラオケにいきます。", meanings: { en: "I go to karaoke with friends on weekends.", bn: "সপ্তাহান্তে বন্ধুদের সাথে কারাওকে যাই।" } } },
            { word: "盆踊り", reading: "ぼんおどり", meanings: { en: "Bon dance", bn: "বন নৃত্য" }, example: { jp: "夏祭りで盆踊りをおどりました。", reading: "なつまつりでぼんおどりをおどりました。", meanings: { en: "I danced the Bon dance at the summer festival.", bn: "গ্রীষ্ম উৎসবে আমি বোন নাচ নেচেছি।" } } }
        ]
    },
    {
        id: "clothes",
        title: "Clothes",
        icon: "fa-solid fa-shirt",
        chapterRef: "shopping-money-clothing",
        items: [
            { word: "スーツ", meanings: { en: "Suit", bn: "স্যুট" }, example: { jp: "会社にスーツを着て行きます。", reading: "かいしゃにスーツをきていきます。", meanings: { en: "I wear a suit to work.", bn: "আমি অফিসে স্যুট পরে যাই।" } } },
            { word: "ワンピース", meanings: { en: "One-piece dress", bn: "ওয়ানপিস" }, example: { jp: "青いワンピースがかわいいです。", reading: "あおいワンピースがかわいいです。", meanings: { en: "The blue dress is cute.", bn: "নীল ওয়ানপিসটা সুন্দর।" } } },
            { word: "上着", reading: "うわぎ", meanings: { en: "Jacket", bn: "জ্যাকেট" }, example: { jp: "寒いので上着を着てください。", reading: "さむいのでうわぎをきてください。", meanings: { en: "It's cold, so please wear a jacket.", bn: "ঠান্ডা, তাই জ্যাকেট পরে নিন।" } } },
            { word: "ズボン", meanings: { en: "Trousers / pants", bn: "প্যান্ট" }, example: { jp: "このズボンは長すぎます。", reading: "このズボンはながすぎます。", meanings: { en: "These trousers are too long.", bn: "এই প্যান্টটা খুব বেশি লম্বা।" } } },
            { word: "スカート", meanings: { en: "Skirt", bn: "স্কার্ট" }, example: { jp: "学校ではスカートをはきます。", reading: "がっこうではスカートをはきます。", meanings: { en: "I wear a skirt at school.", bn: "আমি স্কুলে স্কার্ট পরি।" } } },
            { word: "ブラウス", meanings: { en: "Blouse", bn: "ব্লাউজ" }, example: { jp: "白いブラウスを買いました。", reading: "しろいブラウスをかいました。", meanings: { en: "I bought a white blouse.", bn: "আমি একটি সাদা ব্লাউজ কিনেছি।" } } },
            { word: "セーター", meanings: { en: "Sweater", bn: "সোয়েটার" }, example: { jp: "母がセーターを作ってくれました。", reading: "ははがセーターをつくってくれました。", meanings: { en: "My mother made me a sweater.", bn: "মা আমার জন্য একটি সোয়েটার বানিয়েছেন।" } } },
            { word: "下着", reading: "したぎ", meanings: { en: "Underwear", bn: "আন্ডারওয়্যার" }, example: { jp: "旅行に下着を三枚持って行きます。", reading: "りょこうにしたぎをさんまいもっていきます。", meanings: { en: "I'll take three sets of underwear on the trip.", bn: "ভ্রমণে তিনটি অন্তর্বাস নিয়ে যাব।" } } },
            { word: "くつした", meanings: { en: "Socks", bn: "মোজা" }, example: { jp: "くつしたに穴があいています。", reading: "くつしたにあながあいています。", meanings: { en: "There is a hole in my sock.", bn: "আমার মোজায় ফুটো হয়েছে।" } } },
            { word: "着物", reading: "きもの", meanings: { en: "Kimono", bn: "কিমোনো" }, example: { jp: "お正月に着物を着ました。", reading: "おしょうがつにきものをきました。", meanings: { en: "I wore a kimono at New Year.", bn: "নববর্ষে আমি কিমোনো পরেছিলাম।" } } },
            { word: "ネクタイ", meanings: { en: "Necktie", bn: "টাই" }, example: { jp: "父は毎日ネクタイをしめます。", reading: "ちちはまいにちネクタイをしめます。", meanings: { en: "My father wears a necktie every day.", bn: "আমার বাবা প্রতিদিন টাই পরেন।" } } },
            { word: "ベルト", meanings: { en: "Belt", bn: "বেল্ট" }, example: { jp: "このベルトは少し長いです。", reading: "このベルトはすこしながいです。", meanings: { en: "This belt is a little long.", bn: "এই বেল্টটা একটু লম্বা।" } } },
            { word: "手袋", reading: "てぶくろ", meanings: { en: "Gloves", bn: "দস্তানা" }, example: { jp: "冬は手袋をします。", reading: "ふゆはてぶくろをします。", meanings: { en: "I wear gloves in winter.", bn: "শীতে আমি দস্তানা পরি।" } } }
        ]
    },
    {
        id: "road-traffic",
        title: "Road & Traffic",
        icon: "fa-solid fa-road",
        chapterRef: "transportation-directions-movement",
        items: [
            { word: "歩道", reading: "ほどう", meanings: { en: "Sidewalk", bn: "ফুটপাত" }, example: { jp: "歩道を歩いてください。", reading: "ほどうをあるいてください。", meanings: { en: "Please walk on the sidewalk.", bn: "অনুগ্রহ করে ফুটপাত দিয়ে হাঁটুন।" } } },
            { word: "車道", reading: "しゃどう", meanings: { en: "Road (for vehicles)", bn: "গাড়ির রাস্তা" }, example: { jp: "車道で遊ばないでください。", reading: "しゃどうであそばないでください。", meanings: { en: "Please don't play in the road.", bn: "রাস্তায় খেলবেন না।" } } },
            { word: "高速道路", reading: "こうそくどうろ", meanings: { en: "Expressway", bn: "এক্সপ্রেসওয়ে" }, example: { jp: "高速道路で大阪へ行きました。", reading: "こうそくどうろでおおさかへいきました。", meanings: { en: "I went to Osaka on the expressway.", bn: "আমি এক্সপ্রেসওয়ে দিয়ে ওসাকা গিয়েছি।" } } },
            { word: "交差点", reading: "こうさてん", meanings: { en: "Intersection", bn: "মোড়" }, example: { jp: "次の交差点を右に曲がってください。", reading: "つぎのこうさてんをみぎにまがってください。", meanings: { en: "Please turn right at the next intersection.", bn: "পরের মোড়ে ডানে ঘুরুন।" } } },
            { word: "横断歩道", reading: "おうだんほどう", meanings: { en: "Pedestrian crossing", bn: "জেব্রা ক্রসিং" }, example: { jp: "横断歩道をわたりましょう。", reading: "おうだんほどうをわたりましょう。", meanings: { en: "Let's cross at the pedestrian crossing.", bn: "চলো জেব্রা ক্রসিং দিয়ে রাস্তা পার হই।" } } },
            { word: "信号", reading: "しんごう", meanings: { en: "Traffic light", bn: "সিগন্যাল" }, example: { jp: "信号が青になったら、わたります。", reading: "しんごうがあおになったら、わたります。", meanings: { en: "I cross when the light turns green.", bn: "সিগন্যাল সবুজ হলে রাস্তা পার হই।" } } },
            { word: "坂", reading: "さか", meanings: { en: "Slope", bn: "ঢাল" }, example: { jp: "この坂はとても急です。", reading: "このさかはとてもきゅうです。", meanings: { en: "This slope is very steep.", bn: "এই ঢালটা খুব খাড়া।" } } },
            { word: "踏切", reading: "ふみきり", meanings: { en: "Railroad crossing", bn: "রেলক্রসিং" }, example: { jp: "踏切の前で止まってください。", reading: "ふみきりのまえでとまってください。", meanings: { en: "Please stop in front of the railroad crossing.", bn: "রেলক্রসিংয়ের সামনে থামুন।" } } },
            { word: "ガソリンスタンド", meanings: { en: "Gas station", bn: "গ্যাস স্টেশন" }, example: { jp: "ガソリンスタンドはどこにありますか。", meanings: { en: "Where is the gas station?", bn: "পেট্রোল পাম্প কোথায়?" } } },
            { word: "駐車禁止", reading: "ちゅうしゃきんし", meanings: { en: "No parking", bn: "পার্কিং নিষেধ" }, example: { jp: "ここは駐車禁止です。", reading: "ここはちゅうしゃきんしです。", meanings: { en: "No parking here.", bn: "এখানে পার্কিং নিষেধ।" } } },
            { word: "一方通行", reading: "いっぽうつうこう", meanings: { en: "One way", bn: "একমুখী রাস্তা" }, example: { jp: "この道は一方通行です。", reading: "このみちはいっぽうつうこうです。", meanings: { en: "This road is one-way.", bn: "এই রাস্তাটি একমুখী।" } } }
        ]
    }
];

if (typeof module !== "undefined" && module.exports) { module.exports = vocabularyTopicsData; }
