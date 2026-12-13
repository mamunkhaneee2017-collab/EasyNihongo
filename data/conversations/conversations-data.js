/* ==========================================
   CONVERSATIONS DATA — Level → Chapter → Dialogue
   One conversation per chapter, keyed by the same
   `id` slug used in vocabulary-data.js and
   grammar-data.js — each conversation is built
   from that chapter's own vocabulary and grammar
   points (plus material from earlier chapters),
   so it can be looked up by chapter id from
   js/pages/chapter.js regardless of chapter
   position/renumbering. N5 chapter N follows
   Minna no Nihongo I lesson N for grammar order,
   but every dialogue is our own everyday-life
   scene, not the textbook's.

   Difficulty pacing: chapters 1-14 are written
   entirely in hiragana/katakana (no kanji at all,
   so no `reading` field either — a kana gloss
   over kana is redundant, same rule the rest of
   the site follows). Kanji (always with furigana
   in `reading`) is phased back in from chapter 15
   onward. The kana-only lines put a space after
   each phrase (分かち書き: "わたしは ラキブです。"),
   as beginners' textbooks do.

   Shape: { id, title, conversation: { title,
   participants: [...], lines: [ { speaker, jp,
   reading, en, bn } ] } }.

   Only N5 has content so far — N4-N1 stay
   empty/locked, same convention as the rest of
   the site.
========================================== */

const conversationsData = {

    n5: {
        chapters: [
            {
                id: "greetings-self-intro-numbers",
                title: "First Day at School",
                conversation: {
                    title: "はじめまして",
                    participants: ["田中先生", "ラキブ", "ビカシュ"],
                    lines: [
                        { speaker: "田中先生", jp: "はじめまして。たなかです。にほんごの せんせいです。", en: "Nice to meet you. I'm Tanaka, the Japanese teacher.", bn: "পরিচিত হয়ে ভালো লাগলো। আমি তানাকা, জাপানি ভাষার শিক্ষক।", ne: "भेटेर खुसी लाग्यो। म तानाका, जापानी भाषाको शिक्षक हुँ।" },
                        { speaker: "ラキブ", jp: "はじめまして。ラキブです。バングラデシュじんです。", en: "Nice to meet you. I'm Rakib. I'm from Bangladesh.", bn: "পরিচিত হয়ে ভালো লাগলো। আমি রাকিব। আমি বাংলাদেশি।", ne: "भेटेर खुसी लाग्यो। म राकिब हुँ। म बंगलादेशी हुँ।" },
                        { speaker: "田中先生", jp: "ラキブさんは だいがくせいですか。", en: "Are you a university student, Rakib?", bn: "রাকিব সান, আপনি কি বিশ্ববিদ্যালয়ের ছাত্র?", ne: "राकिबजी, तपाईं विश्वविद्यालयको विद्यार्थी हो?" },
                        { speaker: "ラキブ", jp: "いいえ、だいがくせいじゃ ありません。にほんごがっこうの がくせいです。", en: "No, I'm not a university student. I'm a Japanese-language-school student.", bn: "না, বিশ্ববিদ্যালয়ের ছাত্র না। জাপানি ভাষা স্কুলের ছাত্র।", ne: "होइन, विश्वविद्यालयको विद्यार्थी होइन। जापानी भाषा विद्यालयको विद्यार्थी हुँ।" },
                        { speaker: "田中先生", jp: "ビカシュさんも バングラデシュじんですか。", en: "Bikash, are you from Bangladesh too?", bn: "বিকাশ সান, আপনিও কি বাংলাদেশি?", ne: "बिकासजी, तपाईं पनि बंगलादेशी हो?" },
                        { speaker: "ビカシュ", jp: "いいえ、ネパールじんです。カトマンズの ビカシュです。", en: "No, I'm Nepali. I'm Bikash from Kathmandu.", bn: "না, আমি নেপালি। কাঠমান্ডুর বিকাশ।", ne: "होइन, म नेपाली हुँ। काठमाडौंको बिकास हुँ।" },
                        { speaker: "田中先生", jp: "ビカシュさんは なんさいですか。", en: "How old are you, Bikash?", bn: "বিকাশ সান, আপনার বয়স কত?", ne: "बिकासजी, तपाईं कति वर्षको हुनुभयो?" },
                        { speaker: "ビカシュ", jp: "にじゅういっさいです。", en: "I'm twenty-one.", bn: "একুশ বছর।", ne: "म एक्काइस वर्षको हुँ।" },
                        { speaker: "ラキブ", jp: "わたしも にじゅういっさいです。", en: "I'm twenty-one too.", bn: "আমিও একুশ।", ne: "म पनि एक्काइस वर्षको हुँ।" },
                        { speaker: "ビカシュ", jp: "どうぞ よろしく おねがいします。", en: "I look forward to working with you.", bn: "সবার সাথে ভালো সময় কাটুক, আশা করি।", ne: "सबैसँग चिनजान भएकोमा खुसी छु।" }
                    ]
                }
            },
            {
                id: "family-desu",
                title: "Whose Is This?",
                conversation: {
                    title: "これは だれのですか",
                    participants: ["田中先生", "ラキブ", "ビカシュ"],
                    lines: [
                        { speaker: "田中先生", jp: "ラキブさん、これは ラキブさんの かさですか。", en: "Rakib, is this your umbrella?", bn: "রাকিব সান, এটা কি আপনার ছাতা?", ne: "राकिबजी, यो तपाईंको छाता हो?" },
                        { speaker: "ラキブ", jp: "いいえ、わたしのじゃ ありません。", en: "No, it isn't mine.", bn: "না, এটা আমার না।", ne: "होइन, मेरो होइन।" },
                        { speaker: "ビカシュ", jp: "あ、それは わたしのです。すみません。", en: "Oh, that's mine. Sorry.", bn: "ওহ, ওটা আমার। দুঃখিত।", ne: "ओहो, त्यो मेरो हो। माफ गर्नुहोस्।" },
                        { speaker: "田中先生", jp: "この ノートも ビカシュさんのですか。", en: "Is this notebook yours too, Bikash?", bn: "এই খাতাটাও কি আপনার, বিকাশ সান?", ne: "बिकासजी, यो कापी पनि तपाईंको हो?" },
                        { speaker: "ビカシュ", jp: "はい、そうです。ありがとう ございます。", en: "Yes, it is. Thank you.", bn: "হ্যাঁ, ঠিক। ধন্যবাদ।", ne: "हो, त्यही हो। धन्यवाद।" },
                        { speaker: "ラキブ", jp: "せんせい、これ、どうぞ。バングラデシュの おみやげです。", en: "Teacher, this is for you. A souvenir from Bangladesh.", bn: "শিক্ষক, এটা আপনার জন্য। বাংলাদেশের উপহার।", ne: "गुरु, यो लिनुहोस्। बंगलादेशको उपहार हो।" },
                        { speaker: "田中先生", jp: "ありがとう ございます。これは なんですか。", en: "Thank you. What is it?", bn: "ধন্যবাদ। এটা কী?", ne: "धन्यवाद। यो के हो?" },
                        { speaker: "ラキブ", jp: "おちゃです。", en: "It's tea.", bn: "চা।", ne: "चिया हो।" },
                        { speaker: "田中先生", jp: "こうちゃですか、みどりの おちゃですか。", en: "Is it black tea or green tea?", bn: "লাল চা নাকি সবুজ চা?", ne: "कालो चिया हो कि हरियो चिया?" },
                        { speaker: "ラキブ", jp: "こうちゃです。シレットの こうちゃです。", en: "Black tea. Tea from Sylhet.", bn: "লাল চা। সিলেটের চা।", ne: "कालो चिया हो। सिलेटको चिया।" },
                        { speaker: "田中先生", jp: "そうですか。どうも ありがとう。", en: "I see. Thank you very much.", bn: "তাই নাকি। অনেক ধন্যবাদ।", ne: "हो र? धेरै धन्यवाद।" }
                    ]
                }
            },
            {
                id: "daily-routine-time-dates",
                title: "At the Shopping Mall",
                conversation: {
                    title: "トイレは どこですか",
                    participants: ["ラキブ", "店員"],
                    lines: [
                        { speaker: "ラキブ", jp: "すみません、トイレは どこですか。", en: "Excuse me, where is the toilet?", bn: "মাফ করবেন, টয়লেট কোথায়?", ne: "माफ गर्नुहोस्, शौचालय कहाँ छ?" },
                        { speaker: "店員", jp: "トイレは あそこです。", en: "The toilet is over there.", bn: "টয়লেট ওখানে।", ne: "शौचालय उता छ।" },
                        { speaker: "ラキブ", jp: "どうも。あのう、けいたいでんわの うりばは なんがいですか。", en: "Thanks. Um, which floor is the mobile phone section?", bn: "ধন্যবাদ। আচ্ছা, মোবাইল ফোনের দোকান কয় তলায়?", ne: "धन्यवाद। अनि, मोबाइल फोन पसल कुन तलामा छ?" },
                        { speaker: "店員", jp: "ごかいです。エレベーターは あちらです。", en: "The fifth floor. The lift is that way.", bn: "পাঁচতলায়। লিফট ওদিকে।", ne: "पाँचौं तलामा। लिफ्ट उता छ।" },
                        { speaker: "ラキブ", jp: "すみません、その じゅうでんきは いくらですか。", en: "Excuse me, how much is that charger?", bn: "মাফ করবেন, ওই চার্জারটার দাম কত?", ne: "माफ गर्नुहोस्, त्यो चार्जर कति हो?" },
                        { speaker: "店員", jp: "これですか。にせんごひゃくえんです。", en: "This one? It's 2,500 yen.", bn: "এটা? দুই হাজার পাঁচশ ইয়েন।", ne: "यो? दुई हजार पाँच सय येन।" },
                        { speaker: "ラキブ", jp: "どこのですか。", en: "Where is it made?", bn: "কোন দেশের?", ne: "कहाँको हो?" },
                        { speaker: "店員", jp: "にほんのです。", en: "It's Japanese.", bn: "জাপানের।", ne: "जापानको हो।" },
                        { speaker: "ラキブ", jp: "じゃ、それを ください。", en: "Then I'll take that one.", bn: "তাহলে ওটা দিন।", ne: "ल, त्यो दिनुहोस्।" },
                        { speaker: "店員", jp: "ありがとう ございます。", en: "Thank you very much.", bn: "অনেক ধন্যবাদ।", ne: "धेरै धन्यवाद।" }
                    ]
                }
            },
            {
                id: "adjectives-comparison",
                title: "My Daily Schedule",
                conversation: {
                    title: "なんじに おきますか",
                    participants: ["田中", "ラキブ"],
                    lines: [
                        { speaker: "田中", jp: "ラキブさん、まいあさ なんじに おきますか。", en: "Rakib, what time do you get up every morning?", bn: "রাকিব সান, প্রতিদিন সকালে কয়টায় ওঠেন?", ne: "राकिबजी, हरेक बिहान कति बजे उठ्नुहुन्छ?" },
                        { speaker: "ラキブ", jp: "ごじはんに おきます。", en: "I get up at half past five.", bn: "সাড়ে পাঁচটায় উঠি।", ne: "साढे पाँच बजे उठ्छु।" },
                        { speaker: "田中", jp: "ごじはんですか。わたしは しちじに おきます。", en: "Half past five? I get up at seven.", bn: "সাড়ে পাঁচটা? আমি সাতটায় উঠি।", ne: "साढे पाँच? म सात बजे उठ्छु।" },
                        { speaker: "ラキブ", jp: "たなかさん、しごとは なんじから なんじまでですか。", en: "Mr. Tanaka, what are your working hours?", bn: "তানাকা সান, আপনার কাজ কয়টা থেকে কয়টা পর্যন্ত?", ne: "तानाकाजी, तपाईंको काम कति बजेदेखि कति बजेसम्म हो?" },
                        { speaker: "田中", jp: "くじから ろくじまでです。どようびと にちようびは やすみです。", en: "From nine to six. Saturdays and Sundays are off.", bn: "নয়টা থেকে ছয়টা পর্যন্ত। শনিবার আর রবিবার ছুটি।", ne: "नौ बजेदेखि छ बजेसम्म। शनिबार र आइतबार बिदा हो।" },
                        { speaker: "田中", jp: "ラキブさんは きのう べんきょうしましたか。", en: "Did you study yesterday, Rakib?", bn: "রাকিব সান, গতকাল পড়াশোনা করেছেন?", ne: "राकिबजी, हिजो पढ्नुभयो?" },
                        { speaker: "ラキブ", jp: "はい、よるの はちじから じゅうじまで べんきょうしました。", en: "Yes, I studied from eight to ten at night.", bn: "হ্যাঁ, রাত আটটা থেকে দশটা পর্যন্ত পড়েছি।", ne: "हो, राति आठ बजेदेखि दस बजेसम्म पढें।" },
                        { speaker: "田中", jp: "そうですか。わたしは きのう べんきょうしませんでした。", en: "I see. I didn't study yesterday.", bn: "তাই নাকি। আমি গতকাল পড়িনি।", ne: "हो र? म हिजो पढिनँ।" },
                        { speaker: "ラキブ", jp: "あ、いま なんじですか。", en: "Oh, what time is it now?", bn: "ওহ, এখন কয়টা বাজে?", ne: "ओहो, अहिले कति बज्यो?" },
                        { speaker: "田中", jp: "はちじ じゅっぷんです。", en: "It's ten past eight.", bn: "আটটা দশ।", ne: "आठ बजेर दस मिनेट।" },
                        { speaker: "ラキブ", jp: "がっこうは はちじはんからです。じゃ、また。", en: "School starts at half past eight. See you!", bn: "স্কুল সাড়ে আটটা থেকে। আচ্ছা, আবার দেখা হবে।", ne: "विद्यालय साढे आठ बजेदेखि हो। ल, फेरि भेटौंला।" }
                    ]
                }
            },
            {
                id: "school-requests-rules",
                title: "Weekend Plans",
                conversation: {
                    title: "どこへ いきますか",
                    participants: ["田中", "ラキブ"],
                    lines: [
                        { speaker: "ラキブ", jp: "たなかさん、にちようび どこへ いきますか。", en: "Mr. Tanaka, where are you going on Sunday?", bn: "তানাকা সান, রবিবার কোথায় যাবেন?", ne: "तानाकाजी, आइतबार कहाँ जानुहुन्छ?" },
                        { speaker: "田中", jp: "おおさかへ いきます。", en: "I'm going to Osaka.", bn: "ওসাকা যাবো।", ne: "ओसाका जान्छु।" },
                        { speaker: "ラキブ", jp: "なんで いきますか。", en: "How are you getting there?", bn: "কিসে করে যাবেন?", ne: "केमा जानुहुन्छ?" },
                        { speaker: "田中", jp: "しんかんせんで いきます。", en: "By bullet train.", bn: "শিনকানসেনে করে যাবো।", ne: "सिन्कान्सेनमा जान्छु।" },
                        { speaker: "ラキブ", jp: "だれと いきますか。", en: "Who are you going with?", bn: "কার সাথে যাবেন?", ne: "कोसँग जानुहुन्छ?" },
                        { speaker: "田中", jp: "かぞくと いきます。ラキブさんは？", en: "With my family. And you, Rakib?", bn: "পরিবারের সাথে। আর আপনি, রাকিব সান?", ne: "परिवारसँग। अनि राकिबजी?" },
                        { speaker: "ラキブ", jp: "わたしは どこへも いきません。うちで べんきょうします。", en: "I'm not going anywhere. I'll study at home.", bn: "আমি কোথাও যাবো না। বাসায় পড়ব।", ne: "म कतै जान्नँ। घरमा पढ्छु।" },
                        { speaker: "田中", jp: "ラキブさんは いつ くにへ かえりますか。", en: "When are you going back to your country?", bn: "আপনি কবে দেশে ফিরবেন?", ne: "तपाईं कहिले देश फर्कनुहुन्छ?" },
                        { speaker: "ラキブ", jp: "じゅうにがつに かえります。ひこうきで ろくじかんです。", en: "In December. It's six hours by plane.", bn: "ডিসেম্বরে ফিরব। প্লেনে ছয় ঘণ্টা।", ne: "डिसेम्बरमा फर्कन्छु। हवाईजहाजमा छ घण्टा लाग्छ।" },
                        { speaker: "田中", jp: "そうですか。バングラデシュの じゅうにがつは ふゆですか。", en: "I see. Is December winter in Bangladesh?", bn: "তাই নাকি। বাংলাদেশে ডিসেম্বর কি শীতকাল?", ne: "हो र? बंगलादेशमा डिसेम्बर जाडो हो?" },
                        { speaker: "ラキブ", jp: "ええ、ふゆですよ。", en: "Yes, it's winter.", bn: "হ্যাঁ, শীতকাল।", ne: "हो, जाडो हो।" }
                    ]
                }
            },
            {
                id: "hobbies-skills-ability",
                title: "Shall We See a Movie?",
                conversation: {
                    title: "いっしょに みませんか",
                    participants: ["田中", "ラキブ"],
                    lines: [
                        { speaker: "田中", jp: "ラキブさん、あした なにを しますか。", en: "Rakib, what are you doing tomorrow?", bn: "রাকিব সান, কাল কী করবেন?", ne: "राकिबजी, भोलि के गर्नुहुन्छ?" },
                        { speaker: "ラキブ", jp: "ごぜんは としょかんで べんきょうします。ごごは ともだちと サッカーを します。", en: "In the morning I'll study at the library. In the afternoon I'll play football with friends.", bn: "সকালে লাইব্রেরিতে পড়ব। বিকেলে বন্ধুদের সাথে ফুটবল খেলব।", ne: "बिहान पुस्तकालयमा पढ्छु। दिउँसो साथीहरूसँग फुटबल खेल्छु।" },
                        { speaker: "田中", jp: "あさっては？ いっしょに えいがを みませんか。", en: "How about the day after? Would you like to see a movie together?", bn: "পরশু? একসাথে সিনেমা দেখবেন?", ne: "पर्सि नि? सँगै फिल्म हेरौं?" },
                        { speaker: "ラキブ", jp: "いいですね。みましょう。", en: "Sounds good. Let's go.", bn: "ভালো তো। দেখি চলুন।", ne: "राम्रो। हेरौं।" },
                        { speaker: "ラキブ", jp: "どこで あいますか。", en: "Where shall we meet?", bn: "কোথায় দেখা করব?", ne: "कहाँ भेट्ने?" },
                        { speaker: "田中", jp: "しぶやえきで あいましょう。じゅうじは どうですか。", en: "Let's meet at Shibuya Station. How about ten?", bn: "শিবুয়া স্টেশনে দেখা করি। দশটায় কেমন হয়?", ne: "सिबुया स्टेसनमा भेटौं। दस बजे कस्तो हुन्छ?" },
                        { speaker: "ラキブ", jp: "はい、じゅうじに あいましょう。", en: "OK, let's meet at ten.", bn: "আচ্ছা, দশটায় দেখা করি।", ne: "हुन्छ, दस बजे भेटौं।" },
                        { speaker: "ラキブ", jp: "それから、いっしょに ひるごはんを たべませんか。", en: "And then shall we have lunch together?", bn: "তারপর একসাথে দুপুরের খাবার খাবেন?", ne: "त्यसपछि सँगै दिउँसोको खाना खाऔं?" },
                        { speaker: "田中", jp: "ええ。えきの ちかくの ハラルの レストランで たべましょう。", en: "Sure. Let's eat at the halal restaurant near the station.", bn: "হ্যাঁ। স্টেশনের কাছের হালাল রেস্টুরেন্টে খাই।", ne: "हुन्छ। स्टेसन नजिकको हलाल रेस्टुरेन्टमा खाऔं।" },
                        { speaker: "ラキブ", jp: "ありがとう ございます。じゃ、あさって。", en: "Thank you. See you the day after tomorrow.", bn: "ধন্যবাদ। তাহলে পরশু দেখা হবে।", ne: "धन्यवाद। ल, पर्सि भेटौं।" }
                    ]
                }
            },
            {
                id: "home-furniture-existence",
                title: "Chopsticks and Hands",
                conversation: {
                    title: "にほんごで なんですか",
                    participants: ["田中", "ラキブ"],
                    lines: [
                        { speaker: "ラキブ", jp: "たなかさん、これは にほんごで なんですか。", en: "Mr. Tanaka, what is this called in Japanese?", bn: "তানাকা সান, এটাকে জাপানিতে কী বলে?", ne: "तानाकाजी, यसलाई जापानीमा के भनिन्छ?" },
                        { speaker: "田中", jp: "「はし」です。にほんじんは はしで ごはんを たべます。", en: "\"Hashi\" — chopsticks. Japanese people eat rice with chopsticks.", bn: "\"হাশি\" (চপস্টিক)। জাপানিরা চপস্টিক দিয়ে ভাত খায়।", ne: "\"हासी\" (चपस्टिक)। जापानीहरू चपस्टिकले भात खान्छन्।" },
                        { speaker: "田中", jp: "バングラデシュじんは なんで たべますか。", en: "What do Bangladeshi people eat with?", bn: "বাংলাদেশিরা কী দিয়ে খায়?", ne: "बंगलादेशीहरू केले खान्छन्?" },
                        { speaker: "ラキブ", jp: "てで たべます。", en: "We eat with our hands.", bn: "হাত দিয়ে খাই।", ne: "हातले खान्छौं।" },
                        { speaker: "田中", jp: "そうですか。「ありがとう」は ベンガルごで なんですか。", en: "I see. How do you say \"thank you\" in Bengali?", bn: "তাই নাকি। \"আরিগাতো\" বাংলায় কী?", ne: "हो र? \"धन्यवाद\" लाई बंगालीमा के भनिन्छ?" },
                        { speaker: "ラキブ", jp: "「ドンノバード」です。", en: "\"Dhonnobad.\"", bn: "\"ধন্যবাদ\"।", ne: "\"धोन्नोबाद\"।" },
                        { speaker: "田中", jp: "その かばん、だれに もらいましたか。", en: "Who did you get that bag from?", bn: "ওই ব্যাগটা কার কাছ থেকে পেয়েছেন?", ne: "त्यो झोला कसबाट पाउनुभयो?" },
                        { speaker: "ラキブ", jp: "ははに もらいました。たんじょうびの プレゼントです。", en: "From my mother. It was a birthday present.", bn: "মায়ের কাছ থেকে। জন্মদিনের উপহার।", ne: "आमाबाट पाएँ। जन्मदिनको उपहार हो।" },
                        { speaker: "田中", jp: "ラキブさん、もう しゅくだいを しましたか。", en: "Rakib, have you done your homework yet?", bn: "রাকিব সান, বাড়ির কাজ করেছেন?", ne: "राकिबजी, गृहकार्य गरिसक्नुभयो?" },
                        { speaker: "ラキブ", jp: "いいえ、まだです。これから します。", en: "No, not yet. I'll do it now.", bn: "না, এখনো না। এখন করব।", ne: "अहँ, अझै छैन। अब गर्छु।" }
                    ]
                }
            },
            {
                id: "objects-places-demonstratives",
                title: "Life in Japan",
                conversation: {
                    title: "にほんの せいかつは どうですか",
                    participants: ["田中", "ラキブ"],
                    lines: [
                        { speaker: "田中", jp: "ラキブさん、にほんの せいかつは どうですか。", en: "Rakib, how is life in Japan?", bn: "রাকিব সান, জাপানের জীবন কেমন?", ne: "राकिबजी, जापानको जीवन कस्तो छ?" },
                        { speaker: "ラキブ", jp: "とても たのしいです。でも、ちょっと さむいです。", en: "It's a lot of fun. But it's a bit cold.", bn: "খুব মজার। তবে একটু ঠান্ডা।", ne: "धेरै रमाइलो छ। तर अलि जाडो छ।" },
                        { speaker: "田中", jp: "アパートは どうですか。", en: "How is your apartment?", bn: "অ্যাপার্টমেন্ট কেমন?", ne: "अपार्टमेन्ट कस्तो छ?" },
                        { speaker: "ラキブ", jp: "しずかです。でも、あまり ひろくないです。", en: "It's quiet. But it's not very big.", bn: "শান্ত। তবে খুব একটা বড় না।", ne: "शान्त छ। तर त्यति फराकिलो छैन।" },
                        { speaker: "田中", jp: "どんな まちですか。", en: "What kind of town is it?", bn: "কেমন শহর?", ne: "कस्तो सहर हो?" },
                        { speaker: "ラキブ", jp: "きれいな まちです。えきは ちかいですが、スーパーは とおいです。", en: "It's a clean town. The station is close, but the supermarket is far.", bn: "পরিষ্কার শহর। স্টেশন কাছে, কিন্তু সুপারমার্কেট দূরে।", ne: "सफा सहर हो। स्टेसन नजिक छ, तर सुपरमार्केट टाढा छ।" },
                        { speaker: "田中", jp: "にほんの たべものは どうですか。", en: "How is Japanese food?", bn: "জাপানি খাবার কেমন?", ne: "जापानी खाना कस्तो छ?" },
                        { speaker: "ラキブ", jp: "おいしいですが、ちょっと たかいです。", en: "It's tasty, but a bit expensive.", bn: "মজার, কিন্তু একটু দামি।", ne: "मीठो छ, तर अलि महँगो छ।" },
                        { speaker: "田中", jp: "そうですね。にほんは なんでも たかいですね。", en: "That's true. Everything is expensive in Japan.", bn: "ঠিক বলেছেন। জাপানে সবকিছুই দামি।", ne: "हो नि। जापानमा सबै कुरा महँगो छ।" }
                    ]
                }
            },
            {
                id: "shopping-money-clothing",
                title: "Likes and Skills",
                conversation: {
                    title: "どんな スポーツが すきですか",
                    participants: ["田中", "ラキブ"],
                    lines: [
                        { speaker: "田中", jp: "ラキブさんは どんな スポーツが すきですか。", en: "Rakib, what sports do you like?", bn: "রাকিব সান, কোন খেলা পছন্দ করেন?", ne: "राकिबजी, तपाईंलाई कस्तो खेल मन पर्छ?" },
                        { speaker: "ラキブ", jp: "クリケットが すきです。バングラデシュじんは みんな クリケットが だいすきです。", en: "I like cricket. All Bangladeshis love cricket.", bn: "ক্রিকেট পছন্দ করি। বাংলাদেশের সবাই ক্রিকেট খুব ভালোবাসে।", ne: "क्रिकेट मन पर्छ। सबै बंगलादेशीलाई क्रिकेट धेरै मन पर्छ।" },
                        { speaker: "田中", jp: "そうですか。わたしは やきゅうが すきです。", en: "I see. I like baseball.", bn: "তাই নাকি। আমি বেসবল পছন্দ করি।", ne: "हो र? मलाई बेसबल मन पर्छ।" },
                        { speaker: "田中", jp: "ラキブさん、かんじが わかりますか。", en: "Rakib, do you understand kanji?", bn: "রাকিব সান, কাঞ্জি বোঝেন?", ne: "राकिबजी, खान्जी बुझ्नुहुन्छ?" },
                        { speaker: "ラキブ", jp: "ひらがなは よく わかりますが、かんじは すこしだけ わかります。", en: "I understand hiragana well, but only a little kanji.", bn: "হিরাগানা ভালো বুঝি, কিন্তু কাঞ্জি একটু একটু বুঝি।", ne: "हिरागाना राम्ररी बुझ्छु, तर खान्जी थोरै मात्र बुझ्छु।" },
                        { speaker: "田中", jp: "こんばん カラオケへ いきませんか。", en: "Would you like to go to karaoke tonight?", bn: "আজ রাতে কারাওকে যাবেন?", ne: "आज राति कराओके जाऔं?" },
                        { speaker: "ラキブ", jp: "すみません、こんばんは ちょっと…。", en: "Sorry, tonight is a bit…", bn: "দুঃখিত, আজ রাতে একটু…", ne: "माफ गर्नुहोस्, आज राति अलि…" },
                        { speaker: "田中", jp: "どうしてですか。", en: "Why?", bn: "কেন?", ne: "किन?" },
                        { speaker: "ラキブ", jp: "あした テストですから。それに、わたしは うたが へたですから。", en: "Because I have a test tomorrow. And I'm bad at singing.", bn: "কারণ কাল পরীক্ষা। তাছাড়া আমি গান গাইতে পারি না।", ne: "किनकि भोलि परीक्षा छ। अनि म गीत गाउनमा कमजोर छु।" },
                        { speaker: "田中", jp: "そうですか。じゃ、また こんど。", en: "I see. Next time, then.", bn: "আচ্ছা। তাহলে পরের বার।", ne: "हो र? ल, अर्को पटक।" }
                    ]
                }
            },
            {
                id: "getting-around-time-sequencing",
                title: "Is There a Convenience Store Near Here?",
                conversation: {
                    title: "コンビニは どこに ありますか",
                    participants: ["ラキブ", "近所の人"],
                    lines: [
                        { speaker: "ラキブ", jp: "すみません、この ちかくに コンビニが ありますか。", en: "Excuse me, is there a convenience store near here?", bn: "মাফ করবেন, এখানে কাছে কোনো কনভেনিয়েন্স স্টোর আছে?", ne: "माफ गर्नुहोस्, यहाँ नजिक कुनै कन्भिनियन्स स्टोर छ?" },
                        { speaker: "近所の人", jp: "ええ、ありますよ。あの ぎんこうの となりです。", en: "Yes, there is. It's next to that bank.", bn: "হ্যাঁ, আছে। ওই ব্যাংকের পাশে।", ne: "हो, छ। त्यो बैंकको छेउमा।" },
                        { speaker: "ラキブ", jp: "ぎんこうの となりですね。", en: "Next to the bank, right?", bn: "ব্যাংকের পাশে, তাই তো?", ne: "बैंकको छेउमा, हैन?" },
                        { speaker: "近所の人", jp: "ええ。コンビニの まえに ポストも あります。", en: "Yes. There's also a postbox in front of the store.", bn: "হ্যাঁ। দোকানের সামনে একটা পোস্টবক্সও আছে।", ne: "हो। पसलअगाडि हुलाक बाकस पनि छ।" },
                        { speaker: "ラキブ", jp: "コンビニに なにが ありますか。", en: "What do they have at the convenience store?", bn: "কনভেনিয়েন্স স্টোরে কী কী আছে?", ne: "कन्भिनियन्स स्टोरमा के के छ?" },
                        { speaker: "近所の人", jp: "パンや のみものや くすりなどが あります。ATMも ありますよ。", en: "Bread, drinks, medicine and so on. There's an ATM too.", bn: "রুটি, পানীয়, ওষুধ এসব আছে। এটিএমও আছে।", ne: "पाउरोटी, पेय पदार्थ, औषधि आदि छन्। एटिएम पनि छ।" },
                        { speaker: "ラキブ", jp: "あのう、こうばんは どこに ありますか。", en: "Um, where is the police box?", bn: "আচ্ছা, পুলিশ বক্স কোথায়?", ne: "अनि, प्रहरी चौकी कहाँ छ?" },
                        { speaker: "近所の人", jp: "えきの まえに あります。いつも おまわりさんが いますよ。", en: "In front of the station. There's always a police officer there.", bn: "স্টেশনের সামনে। সবসময় একজন পুলিশ থাকে।", ne: "स्टेसनअगाडि छ। त्यहाँ सधैं प्रहरी हुनुहुन्छ।" },
                        { speaker: "ラキブ", jp: "ありがとう ございました。", en: "Thank you very much.", bn: "অনেক ধন্যবাদ।", ne: "धेरै धन्यवाद।" }
                    ]
                }
            },
            {
                id: "transportation-directions-movement",
                title: "At the Post Office",
                conversation: {
                    title: "にもつを おくります",
                    participants: ["ラキブ", "局員"],
                    lines: [
                        { speaker: "ラキブ", jp: "すみません、この にもつを バングラデシュへ おくります。", en: "Excuse me, I'd like to send this parcel to Bangladesh.", bn: "মাফ করবেন, এই পার্সেলটা বাংলাদেশে পাঠাব।", ne: "माफ गर्नुहोस्, यो पार्सल बंगलादेश पठाउँछु।" },
                        { speaker: "局員", jp: "にもつは いくつですか。", en: "How many parcels are there?", bn: "পার্সেল কয়টা?", ne: "पार्सल कतिवटा छन्?" },
                        { speaker: "ラキブ", jp: "ひとつだけです。", en: "Just one.", bn: "শুধু একটা।", ne: "एउटा मात्र।" },
                        { speaker: "局員", jp: "こうくうびんですか、ふなびんですか。", en: "Airmail or sea mail?", bn: "বিমান ডাক না জাহাজ ডাক?", ne: "हवाई डाक कि समुद्री डाक?" },
                        { speaker: "ラキブ", jp: "こうくうびんで いくらですか。", en: "How much is it by airmail?", bn: "বিমান ডাকে কত?", ne: "हवाई डाकमा कति हुन्छ?" },
                        { speaker: "局員", jp: "よんせんごひゃくえんです。", en: "4,500 yen.", bn: "চার হাজার পাঁচশ ইয়েন।", ne: "चार हजार पाँच सय येन।" },
                        { speaker: "ラキブ", jp: "なんにちぐらい かかりますか。", en: "About how many days does it take?", bn: "কয় দিন লাগে?", ne: "कति दिन जति लाग्छ?" },
                        { speaker: "局員", jp: "いっしゅうかんぐらい かかります。", en: "About one week.", bn: "এক সপ্তাহের মতো।", ne: "एक हप्ता जति लाग्छ।" },
                        { speaker: "ラキブ", jp: "じゃ、こうくうびんで おねがいします。それから、はちじゅうえんの きってを ごまい ください。", en: "Then airmail, please. And five 80-yen stamps.", bn: "তাহলে বিমান ডাকে দিন। আর আশি ইয়েনের পাঁচটা ডাকটিকিট দিন।", ne: "ल, हवाई डाकबाट पठाइदिनुहोस्। अनि असी येनका पाँचवटा टिकट दिनुहोस्।" },
                        { speaker: "局員", jp: "ごまいですね。ぜんぶで よんせんきゅうひゃくえんです。", en: "Five stamps. That's 4,900 yen in total.", bn: "পাঁচটা, তাই তো? সব মিলিয়ে চার হাজার নয়শ ইয়েন।", ne: "पाँचवटा, हैन? जम्मा चार हजार नौ सय येन।" }
                    ]
                }
            },
            {
                id: "everyday-actions-howto",
                title: "After the Trip",
                conversation: {
                    title: "りょこうは どうでしたか",
                    participants: ["田中", "ラキブ"],
                    lines: [
                        { speaker: "田中", jp: "ラキブさん、ほっかいどうの りょこうは どうでしたか。", en: "Rakib, how was your trip to Hokkaido?", bn: "রাকিব সান, হোক্কাইদো ভ্রমণ কেমন হলো?", ne: "राकिबजी, होक्काइदोको यात्रा कस्तो भयो?" },
                        { speaker: "ラキブ", jp: "とても たのしかったです。でも、とても さむかったです。", en: "It was a lot of fun. But it was very cold.", bn: "খুব মজার ছিল। কিন্তু খুব ঠান্ডা ছিল।", ne: "धेरै रमाइलो भयो। तर धेरै जाडो थियो।" },
                        { speaker: "田中", jp: "てんきは どうでしたか。", en: "How was the weather?", bn: "আবহাওয়া কেমন ছিল?", ne: "मौसम कस्तो थियो?" },
                        { speaker: "ラキブ", jp: "いい てんきでした。ほっかいどうは とうきょうより ずっと さむいですね。", en: "The weather was good. Hokkaido is much colder than Tokyo.", bn: "আবহাওয়া ভালো ছিল। হোক্কাইদো টোকিওর চেয়ে অনেক ঠান্ডা।", ne: "मौसम राम्रो थियो। होक्काइदो टोकियोभन्दा धेरै जाडो छ।" },
                        { speaker: "田中", jp: "ダッカと とうきょうと、どちらが あついですか。", en: "Which is hotter, Dhaka or Tokyo?", bn: "ঢাকা আর টোকিওর মধ্যে কোনটা বেশি গরম?", ne: "ढाका र टोकियोमा कुन बढी गर्मी छ?" },
                        { speaker: "ラキブ", jp: "ダッカの ほうが あついです。", en: "Dhaka is hotter.", bn: "ঢাকা বেশি গরম।", ne: "ढाका बढी गर्मी छ।" },
                        { speaker: "田中", jp: "バングラデシュの たべもので、なにが いちばん おいしいですか。", en: "What's the most delicious Bangladeshi food?", bn: "বাংলাদেশি খাবারের মধ্যে কোনটা সবচেয়ে মজার?", ne: "बंगलादेशी खानामा कुन सबैभन्दा मीठो छ?" },
                        { speaker: "ラキブ", jp: "ビリヤニが いちばん おいしいです。", en: "Biryani is the most delicious.", bn: "বিরিয়ানি সবচেয়ে মজার।", ne: "बिरयानी सबैभन्दा मीठो छ।" },
                        { speaker: "田中", jp: "ビリヤニは からいですか。", en: "Is biryani spicy?", bn: "বিরিয়ানি কি ঝাল?", ne: "बिरयानी पिरो हुन्छ?" },
                        { speaker: "ラキブ", jp: "すこし からいです。でも、にほんの カレーより おいしいですよ。", en: "A little. But it's tastier than Japanese curry!", bn: "একটু ঝাল। তবে জাপানি কারির চেয়ে মজার!", ne: "अलिकति पिरो। तर जापानी करीभन्दा मीठो छ!" }
                    ]
                }
            },
            {
                id: "describing-people-things",
                title: "I'm Hungry",
                conversation: {
                    title: "なにが たべたいですか",
                    participants: ["田中", "ラキブ"],
                    lines: [
                        { speaker: "田中", jp: "ラキブさん、ごかぞくは おげんきですか。", en: "Rakib, is your family well?", bn: "রাকিব সান, আপনার পরিবার ভালো আছে?", ne: "राकिबजी, तपाईंको परिवार सन्चै हुनुहुन्छ?" },
                        { speaker: "ラキブ", jp: "はい、げんきです。あ、もう いちじですね。", en: "Yes, they're fine. Oh, it's already one o'clock.", bn: "হ্যাঁ, সবাই ভালো। ওহ, একটা বেজে গেছে।", ne: "हो, सन्चै हुनुहुन्छ। ओहो, एक बजिसक्यो।" },
                        { speaker: "田中", jp: "おなかが すきましたね。なにか たべませんか。", en: "I'm hungry. Shall we eat something?", bn: "খিদে পেয়েছে। কিছু খাবেন?", ne: "भोक लाग्यो। केही खाऔं?" },
                        { speaker: "ラキブ", jp: "ええ。なにが たべたいですか。", en: "Sure. What do you want to eat?", bn: "হ্যাঁ। কী খেতে চান?", ne: "हुन्छ। के खान मन छ?" },
                        { speaker: "田中", jp: "わたしは ラーメンが たべたいです。ラキブさんは？", en: "I want ramen. And you?", bn: "আমি রামেন খেতে চাই। আপনি?", ne: "मलाई रामेन खान मन छ। तपाईंलाई?" },
                        { speaker: "ラキブ", jp: "わたしは カレーが たべたいです。", en: "I want curry.", bn: "আমি কারি খেতে চাই।", ne: "मलाई करी खान मन छ।" },
                        { speaker: "田中", jp: "じゃ、えきの ちかくの インドりょうりの みせへ たべに いきましょう。", en: "Then let's go and eat at the Indian place near the station.", bn: "তাহলে স্টেশনের কাছের ভারতীয় রেস্টুরেন্টে খেতে যাই।", ne: "ल, स्टेसन नजिकको भारतीय खाना पसलमा खान जाऔं।" },
                        { speaker: "ラキブ", jp: "いいですね。それから、デパートへ かいものに いきたいです。", en: "Good idea. After that I want to go shopping at the department store.", bn: "ভালো তো। তারপর ডিপার্টমেন্ট স্টোরে কেনাকাটা করতে যেতে চাই।", ne: "राम्रो। त्यसपछि डिपार्टमेन्ट स्टोरमा किनमेल गर्न जान मन छ।" },
                        { speaker: "田中", jp: "なにが ほしいですか。", en: "What do you want to buy?", bn: "কী চান?", ne: "के चाहिएको छ?" },
                        { speaker: "ラキブ", jp: "あたらしい くつが ほしいです。ふゆの くつです。", en: "I want new shoes. Winter shoes.", bn: "নতুন জুতা চাই। শীতের জুতা।", ne: "नयाँ जुत्ता चाहिएको छ। जाडोको जुत्ता।" }
                    ]
                }
            },
            {
                id: "weather-seasons-reasons",
                title: "Help at the Ticket Machine",
                conversation: {
                    title: "ちょっと てつだって ください",
                    participants: ["ラキブ", "駅員"],
                    lines: [
                        { speaker: "ラキブ", jp: "すみませんが、ちょっと てつだって ください。", en: "Excuse me, could you help me a moment?", bn: "মাফ করবেন, একটু সাহায্য করবেন?", ne: "माफ गर्नुहोस्, अलिकति सहयोग गरिदिनुहोस्।" },
                        { speaker: "駅員", jp: "はい、なんですか。", en: "Yes, what is it?", bn: "জি, বলুন।", ne: "हजुर, के भयो?" },
                        { speaker: "ラキブ", jp: "しんじゅくまで いきたいです。きっぷは いくらですか。", en: "I want to go to Shinjuku. How much is the ticket?", bn: "শিনজুকু যেতে চাই। টিকিটের দাম কত?", ne: "सिन्जुकु जान चाहन्छु। टिकट कति हो?" },
                        { speaker: "駅員", jp: "にひゃくえんです。ここに おかねを いれて ください。", en: "200 yen. Please put the money in here.", bn: "দুইশ ইয়েন। এখানে টাকা ঢোকান।", ne: "दुई सय येन। यहाँ पैसा हाल्नुहोस्।" },
                        { speaker: "駅員", jp: "それから、この ボタンを おして ください。", en: "Then press this button.", bn: "তারপর এই বোতামটা চাপুন।", ne: "त्यसपछि यो बटन थिच्नुहोस्।" },
                        { speaker: "ラキブ", jp: "わかりました。…あ、きっぷが でました。", en: "I see. …Oh, the ticket came out.", bn: "বুঝেছি। …ওহ, টিকিট বেরিয়েছে।", ne: "बुझें। …ओहो, टिकट निस्कियो।" },
                        { speaker: "駅員", jp: "でんしゃは さんばんせんです。いそいで ください。", en: "The train is on platform 3. Please hurry.", bn: "ট্রেন তিন নম্বর প্ল্যাটফর্মে। তাড়াতাড়ি করুন।", ne: "रेल तीन नम्बर प्लेटफर्ममा छ। हतार गर्नुहोस्।" },
                        { speaker: "ラキブ", jp: "あ、そとは あめが ふって いますね。", en: "Oh, it's raining outside.", bn: "ওহ, বাইরে বৃষ্টি হচ্ছে।", ne: "ओहो, बाहिर पानी परिरहेको छ।" },
                        { speaker: "駅員", jp: "かさを かしましょうか。", en: "Shall I lend you an umbrella?", bn: "ছাতা ধার দেব?", ne: "छाता दिऊँ?" },
                        { speaker: "ラキブ", jp: "ありがとう ございます。あした かえします。", en: "Thank you. I'll return it tomorrow.", bn: "ধন্যবাদ। কাল ফেরত দেব।", ne: "धन्यवाद। भोलि फिर्ता गर्छु।" }
                    ]
                }
            },
            {
                id: "food-drink-frequency",
                title: "First Day at the Part-Time Job",
                conversation: {
                    title: "ここにおいてもいいですか",
                    participants: ["店長", "ラキブ"],
                    lines: [
                        { speaker: "店長", jp: "今日からよろしくお願いします。", reading: "きょうからよろしくおねがいします。", en: "Welcome aboard from today.", bn: "আজ থেকে একসাথে কাজ করব।", ne: "आजदेखि सँगै काम गरौं।" },
                        { speaker: "ラキブ", jp: "よろしくお願いします。店長、ここにかばんを置いてもいいですか。", reading: "よろしくおねがいします。てんちょう、ここにかばんをおいてもいいですか。", en: "Pleased to work with you. Manager, may I put my bag here?", bn: "আপনার সাথে কাজ করতে পেরে ভালো লাগছে। ম্যানেজার সাহেব, এখানে ব্যাগ রাখতে পারি?", ne: "तपाईंसँग काम गर्न पाउँदा खुसी लाग्यो। म्यानेजरजी, यहाँ झोला राख्न मिल्छ?" },
                        { speaker: "店長", jp: "はい、いいですよ。でも、店でスマホを使ってはいけません。", reading: "はい、いいですよ。でも、みせでスマホをつかってはいけません。", en: "Yes, that's fine. But you must not use your phone in the shop.", bn: "হ্যাঁ, রাখতে পারেন। কিন্তু দোকানে মোবাইল ব্যবহার করা যাবে না।", ne: "हो, मिल्छ। तर पसलमा मोबाइल चलाउन पाइँदैन।" },
                        { speaker: "ラキブ", jp: "わかりました。制服はどこにありますか。", reading: "わかりました。せいふくはどこにありますか。", en: "Understood. Where is the uniform?", bn: "বুঝেছি। ইউনিফর্ম কোথায়?", ne: "बुझें। पोसाक कहाँ छ?" },
                        { speaker: "店長", jp: "あの棚に入っています。それから、この名札に名前を書いてください。", reading: "あのたなにはいっています。それから、このなふだになまえをかいてください。", en: "It's on that shelf. And please write your name on this name tag.", bn: "ওই তাকে আছে। আর এই নামের ব্যাজে আপনার নাম লিখুন।", ne: "त्यो दराजमा छ। अनि यो नाम पट्टीमा आफ्नो नाम लेख्नुहोस्।" },
                        { speaker: "店長", jp: "ラキブさんは田中さんを知っていますか。", reading: "ラキブさんはたなかさんをしっていますか。", en: "Do you know Mr. Tanaka?", bn: "আপনি কি তানাকা সানকে চেনেন?", ne: "तपाईं तानाकाजीलाई चिन्नुहुन्छ?" },
                        { speaker: "ラキブ", jp: "いいえ、知りません。", reading: "いいえ、しりません。", en: "No, I don't know him.", bn: "না, চিনি না।", ne: "अहँ, चिन्दिनँ।" },
                        { speaker: "店長", jp: "田中さんもここで働いています。大学生です。", reading: "たなかさんもここではたらいています。だいがくせいです。", en: "He works here too. He's a university student.", bn: "তানাকা সানও এখানে কাজ করেন। বিশ্ববিদ্যালয়ের ছাত্র।", ne: "तानाकाजी पनि यहाँ काम गर्नुहुन्छ। विश्वविद्यालयको विद्यार्थी हुनुहुन्छ।" },
                        { speaker: "ラキブ", jp: "あのう、休憩の時間にお祈りをしてもいいですか。", reading: "あのう、きゅうけいのじかんにおいのりをしてもいいですか。", en: "Um, may I pray during my break?", bn: "আচ্ছা, বিরতির সময় নামাজ পড়তে পারি?", ne: "अनि, विश्रामको समयमा प्रार्थना गर्न मिल्छ?" },
                        { speaker: "店長", jp: "ええ、どうぞ。奥の部屋を使ってもいいですよ。", reading: "ええ、どうぞ。おくのへやをつかってもいいですよ。", en: "Of course. You can use the back room.", bn: "অবশ্যই। ভেতরের ঘরটা ব্যবহার করতে পারেন।", ne: "अवश्य। भित्री कोठा प्रयोग गर्न सक्नुहुन्छ।" }
                    ]
                }
            },
            {
                id: "gifts-presents-wants",
                title: "Using the ATM",
                conversation: {
                    title: "どうやって使いますか",
                    participants: ["ラキブ", "銀行員"],
                    lines: [
                        { speaker: "ラキブ", jp: "すみません、このATMはどうやって使いますか。", reading: "すみません、このATMはどうやってつかいますか。", en: "Excuse me, how do I use this ATM?", bn: "মাফ করবেন, এই এটিএম কীভাবে ব্যবহার করব?", ne: "माफ गर्नुहोस्, यो एटिएम कसरी चलाउने?" },
                        { speaker: "銀行員", jp: "まず、カードを入れて、暗証番号を押してください。", reading: "まず、カードをいれて、あんしょうばんごうをおしてください。", en: "First, insert your card and enter your PIN.", bn: "প্রথমে কার্ড ঢুকিয়ে পিন নম্বর চাপুন।", ne: "पहिले कार्ड हालेर पिन नम्बर थिच्नुहोस्।" },
                        { speaker: "ラキブ", jp: "お金を下ろしたいです。どのボタンですか。", reading: "おかねをおろしたいです。どのボタンですか。", en: "I want to withdraw money. Which button?", bn: "টাকা তুলতে চাই। কোন বোতাম?", ne: "पैसा निकाल्न चाहन्छु। कुन बटन हो?" },
                        { speaker: "銀行員", jp: "この「お引き出し」です。金額を押してから、「確認」を押してください。", reading: "この「おひきだし」です。きんがくをおしてから、「かくにん」をおしてください。", en: "This one, \"Withdrawal.\" Enter the amount, then press \"Confirm.\"", bn: "এই \"উত্তোলন\" বোতাম। টাকার পরিমাণ চেপে তারপর \"নিশ্চিত\" চাপুন।", ne: "यो \"निकासी\" बटन हो। रकम थिचेपछि \"पुष्टि\" थिच्नुहोस्।" },
                        { speaker: "ラキブ", jp: "わかりました。…あ、カードが出ました。", reading: "わかりました。…あ、カードがでました。", en: "I see. …Oh, the card came out.", bn: "বুঝেছি। …ওহ, কার্ড বেরিয়েছে।", ne: "बुझें। …ओहो, कार्ड निस्कियो।" },
                        { speaker: "銀行員", jp: "カードを取ってから、お金を取ってください。", reading: "カードをとってから、おかねをとってください。", en: "Take your card first, then take the money.", bn: "আগে কার্ড নিন, তারপর টাকা নিন।", ne: "पहिले कार्ड लिनुहोस्, त्यसपछि पैसा लिनुहोस्।" },
                        { speaker: "ラキブ", jp: "ありがとうございます。この町は銀行が多くて、便利ですね。", reading: "ありがとうございます。このまちはぎんこうがおおくて、べんりですね。", en: "Thank you. This town has lots of banks; it's convenient.", bn: "ধন্যবাদ। এই শহরে অনেক ব্যাংক, খুব সুবিধা।", ne: "धन्यवाद। यो सहरमा धेरै बैंक छन्, सजिलो छ।" },
                        { speaker: "銀行員", jp: "ええ。駅前は交通も便利ですよ。", reading: "ええ。えきまえはこうつうもべんりですよ。", en: "Yes. The area in front of the station has good transport too.", bn: "হ্যাঁ। স্টেশনের সামনের এলাকায় যাতায়াতও সুবিধাজনক।", ne: "हो। स्टेसन अगाडि यातायात पनि सजिलो छ।" }
                    ]
                }
            },
            {
                id: "giving-lending-events",
                title: "At the Clinic",
                conversation: {
                    title: "どこが痛いですか",
                    participants: ["医者", "ラキブ"],
                    lines: [
                        { speaker: "医者", jp: "どこが痛いですか。", reading: "どこがいたいですか。", en: "Where does it hurt?", bn: "কোথায় ব্যথা?", ne: "कहाँ दुख्छ?" },
                        { speaker: "ラキブ", jp: "頭が痛いです。それから、熱があります。", reading: "あたまがいたいです。それから、ねつがあります。", en: "I have a headache. And I have a fever.", bn: "মাথা ব্যথা। আর জ্বরও আছে।", ne: "टाउको दुख्छ। अनि ज्वरो पनि छ।" },
                        { speaker: "医者", jp: "口を開けてください。…かぜですね。", reading: "くちをあけてください。…かぜですね。", en: "Open your mouth, please. …It's a cold.", bn: "মুখ খুলুন। …সর্দিজ্বর।", ne: "मुख खोल्नुहोस्। …रुघा लागेको हो।" },
                        { speaker: "ラキブ", jp: "学校を休まなければなりませんか。", reading: "がっこうをやすまなければなりませんか。", en: "Do I have to stay off school?", bn: "স্কুল কি কামাই করতে হবে?", ne: "विद्यालय बिदा लिनैपर्छ?" },
                        { speaker: "医者", jp: "ええ、二、三日休んでください。今晩はお風呂に入らないでください。", reading: "ええ、に、さんにちやすんでください。こんばんはおふろにはいらないでください。", en: "Yes, rest for two or three days. Please don't take a bath tonight.", bn: "হ্যাঁ, দু-তিন দিন বিশ্রাম নিন। আজ রাতে গোসল করবেন না।", ne: "हो, दुई-तीन दिन आराम गर्नुहोस्। आज राति नुहाउनु हुँदैन।" },
                        { speaker: "ラキブ", jp: "薬は毎日飲まなければなりませんか。", reading: "くすりはまいにちのまなければなりませんか。", en: "Do I have to take medicine every day?", bn: "ওষুধ কি প্রতিদিন খেতে হবে?", ne: "औषधि हरेक दिन खानैपर्छ?" },
                        { speaker: "医者", jp: "この赤い薬は朝と晩に飲んでください。白い薬は毎日飲まなくてもいいです。", reading: "このあかいくすりはあさとばんにのんでください。しろいくすりはまいにちのまなくてもいいです。", en: "Take this red medicine morning and evening. You don't have to take the white one every day.", bn: "এই লাল ওষুধটা সকাল আর রাতে খাবেন। সাদাটা প্রতিদিন না খেলেও চলবে।", ne: "यो रातो औषधि बिहान र बेलुका खानुहोस्। सेतो औषधि हरेक दिन नखाए पनि हुन्छ।" },
                        { speaker: "医者", jp: "金曜日までにもう一度来てください。", reading: "きんようびまでにもういちどきてください。", en: "Please come back once more by Friday.", bn: "শুক্রবারের মধ্যে আরেকবার আসবেন।", ne: "शुक्रबारभित्र फेरि एकपटक आउनुहोस्।" },
                        { speaker: "ラキブ", jp: "わかりました。ありがとうございました。", en: "I understand. Thank you very much.", bn: "বুঝেছি। অনেক ধন্যবাদ।", ne: "बुझें। धेरै धन्यवाद।" },
                        { speaker: "医者", jp: "お大事に。", reading: "おだいじに。", en: "Take care of yourself.", bn: "ভালো থাকবেন, সাবধানে থাকবেন।", ne: "आफ्नो ख्याल राख्नुहोस्।" }
                    ]
                }
            },
            {
                id: "body-health-resultant-states",
                title: "Job Interview",
                conversation: {
                    title: "日本語を書くことができますか",
                    participants: ["店長", "ラキブ"],
                    lines: [
                        { speaker: "店長", jp: "ラキブさんは日本語を書くことができますか。", reading: "ラキブさんはにほんごをかくことができますか。", en: "Rakib, can you write Japanese?", bn: "রাকিব সান, আপনি কি জাপানি লিখতে পারেন?", ne: "राकिबजी, तपाईं जापानी लेख्न सक्नुहुन्छ?" },
                        { speaker: "ラキブ", jp: "はい、ひらがなとカタカナは書くことができます。漢字は少しできます。", reading: "はい、ひらがなとカタカナはかくことができます。かんじはすこしできます。", en: "Yes, I can write hiragana and katakana. I can write a little kanji.", bn: "হ্যাঁ, হিরাগানা আর কাতাকানা লিখতে পারি। কাঞ্জি একটু পারি।", ne: "हो, हिरागाना र काताकाना लेख्न सक्छु। खान्जी थोरै सक्छु।" },
                        { speaker: "店長", jp: "趣味は何ですか。", reading: "しゅみはなんですか。", en: "What are your hobbies?", bn: "আপনার শখ কী?", ne: "तपाईंको सोख के हो?" },
                        { speaker: "ラキブ", jp: "趣味は料理をすることです。", reading: "しゅみはりょうりをすることです。", en: "My hobby is cooking.", bn: "আমার শখ রান্না করা।", ne: "मेरो सोख खाना पकाउनु हो।" },
                        { speaker: "店長", jp: "車を運転することができますか。", reading: "くるまをうんてんすることができますか。", en: "Can you drive a car?", bn: "গাড়ি চালাতে পারেন?", ne: "गाडी चलाउन सक्नुहुन्छ?" },
                        { speaker: "ラキブ", jp: "いいえ、できません。でも、自転車に乗ることはできます。", reading: "いいえ、できません。でも、じてんしゃにのることはできます。", en: "No, I can't. But I can ride a bicycle.", bn: "না, পারি না। তবে সাইকেল চালাতে পারি।", ne: "अहँ, सक्दिनँ। तर साइकल चलाउन सक्छु।" },
                        { speaker: "店長", jp: "いつから働くことができますか。", reading: "いつからはたらくことができますか。", en: "When can you start working?", bn: "কবে থেকে কাজ শুরু করতে পারবেন?", ne: "कहिलेदेखि काम गर्न सक्नुहुन्छ?" },
                        { speaker: "ラキブ", jp: "来週からできます。", reading: "らいしゅうからできます。", en: "From next week.", bn: "আগামী সপ্তাহ থেকে পারব।", ne: "अर्को हप्तादेखि सक्छु।" },
                        { speaker: "店長", jp: "じゃ、仕事を始める前に、店のルールを読んでください。", reading: "じゃ、しごとをはじめるまえに、みせのルールをよんでください。", en: "Then please read the shop rules before you start.", bn: "তাহলে কাজ শুরু করার আগে দোকানের নিয়মগুলো পড়ে নিন।", ne: "ल, काम सुरु गर्नुअघि पसलका नियम पढ्नुहोस्।" },
                        { speaker: "ラキブ", jp: "はい。ぜひここで働きたいです。", reading: "はい。ぜひここではたらきたいです。", en: "Yes. I'd really like to work here.", bn: "জি। আমি সত্যিই এখানে কাজ করতে চাই।", ne: "हजुर। म यहाँ काम गर्न साँच्चै चाहन्छु।" }
                    ]
                }
            },
            {
                id: "errands-verbs-connecting",
                title: "Have You Ever…?",
                conversation: {
                    title: "富士山に登ったことがありますか",
                    participants: ["田中", "ラキブ"],
                    lines: [
                        { speaker: "田中", jp: "ラキブさんは富士山に登ったことがありますか。", reading: "ラキブさんはふじさんにのぼったことがありますか。", en: "Rakib, have you ever climbed Mt. Fuji?", bn: "রাকিব সান, কখনো ফুজি পর্বতে উঠেছেন?", ne: "राकिबजी, कहिल्यै फुजी हिमाल चढ्नुभएको छ?" },
                        { speaker: "ラキブ", jp: "いいえ、まだありません。田中さんは？", reading: "いいえ、まだありません。たなかさんは？", en: "No, not yet. How about you, Mr. Tanaka?", bn: "না, এখনো না। আপনি, তানাকা সান?", ne: "अहँ, अझै छैन। तानाकाजी नि?" },
                        { speaker: "田中", jp: "二回あります。上からの景色はとてもきれいでしたよ。", reading: "にかいあります。うえからのけしきはとてもきれいでしたよ。", en: "Twice. The view from the top was beautiful.", bn: "দুবার। চূড়া থেকে দৃশ্যটা খুব সুন্দর ছিল।", ne: "दुई पटक। माथिबाटको दृश्य धेरै सुन्दर थियो।" },
                        { speaker: "ラキブ", jp: "いいですね。わたしは京都へ行ったことがあります。", reading: "いいですね。わたしはきょうとへいったことがあります。", en: "Nice. I've been to Kyoto.", bn: "দারুণ। আমি কিয়োটো গিয়েছি।", ne: "राम्रो। म क्योटो गएको छु।" },
                        { speaker: "田中", jp: "京都で何をしましたか。", reading: "きょうとでなにをしましたか。", en: "What did you do in Kyoto?", bn: "কিয়োটোতে কী করেছেন?", ne: "क्योटोमा के गर्नुभयो?" },
                        { speaker: "ラキブ", jp: "お寺を見たり、写真を撮ったりしました。", reading: "おてらをみたり、しゃしんをとったりしました。", en: "I saw temples, took photos and so on.", bn: "মন্দির দেখেছি, ছবি তুলেছি — এসব।", ne: "मन्दिर हेरें, फोटो खिचें, यस्तै।" },
                        { speaker: "田中", jp: "ラキブさん、日本語が上手になりましたね。", reading: "ラキブさん、にほんごがじょうずになりましたね。", en: "Rakib, your Japanese has really improved.", bn: "রাকিব সান, আপনার জাপানি অনেক ভালো হয়েছে।", ne: "राकिबजी, तपाईंको जापानी धेरै राम्रो भयो।" },
                        { speaker: "ラキブ", jp: "ありがとうございます。でも、まだまだです。", en: "Thank you. But I still have a long way to go.", bn: "ধন্যবাদ। তবে এখনো অনেক শিখতে হবে।", ne: "धन्यवाद। तर अझै धेरै सिक्न बाँकी छ।" },
                        { speaker: "田中", jp: "来年の夏、いっしょに富士山に登りませんか。", reading: "らいねんのなつ、いっしょにふじさんにのぼりませんか。", en: "Shall we climb Mt. Fuji together next summer?", bn: "আগামী গ্রীষ্মে একসাথে ফুজি পর্বতে উঠবেন?", ne: "अर्को गर्मीमा सँगै फुजी हिमाल चढौं?" },
                        { speaker: "ラキブ", jp: "ぜひ！", en: "Absolutely!", bn: "অবশ্যই!", ne: "अवश्य!" }
                    ]
                }
            },
            {
                id: "position-adverbs-ability-emphasis",
                title: "Chatting with a Friend",
                conversation: {
                    title: "週末、何する？",
                    participants: ["田中", "ラキブ"],
                    lines: [
                        { speaker: "田中", jp: "ラキブ、週末、何する？", reading: "ラキブ、しゅうまつ、なにする？", en: "Rakib, what are you doing this weekend?", bn: "রাকিব, সপ্তাহান্তে কী করবি?", ne: "राकिब, हप्ताको अन्त्यमा के गर्छौ?" },
                        { speaker: "ラキブ", jp: "特に何もしない。田中は？", reading: "とくになにもしない。たなかは？", en: "Nothing special. You?", bn: "তেমন কিছু না। তুই?", ne: "खासै केही गर्दिनँ। तिमी नि?" },
                        { speaker: "田中", jp: "映画を見に行く。一緒に行かない？", reading: "えいがをみにいく。いっしょにいかない？", en: "I'm going to see a movie. Want to come?", bn: "সিনেমা দেখতে যাব। যাবি একসাথে?", ne: "फिल्म हेर्न जान्छु। सँगै जाने?" },
                        { speaker: "ラキブ", jp: "いいね。何の映画？", reading: "いいね。なんのえいが？", en: "Sounds good. What movie?", bn: "ভালো তো। কোন সিনেমা?", ne: "राम्रो। कुन फिल्म?" },
                        { speaker: "田中", jp: "アニメ。すごくおもしろいよ。", en: "An anime. It's really good.", bn: "অ্যানিমে। খুব মজার।", ne: "एनिमे। धेरै रमाइलो छ।" },
                        { speaker: "ラキブ", jp: "何時にどこで会う？", reading: "なんじにどこであう？", en: "Where and when shall we meet?", bn: "কয়টায় কোথায় দেখা করব?", ne: "कति बजे कहाँ भेट्ने?" },
                        { speaker: "田中", jp: "土曜日の二時に駅の前は？", reading: "どようびのにじにえきのまえは？", en: "How about Saturday at two in front of the station?", bn: "শনিবার দুইটায় স্টেশনের সামনে?", ne: "शनिबार दुई बजे स्टेसनअगाडि?" },
                        { speaker: "ラキブ", jp: "うん、いいよ。チケットはもう買った？", reading: "うん、いいよ。チケットはもうかった？", en: "Yeah, OK. Did you already buy the tickets?", bn: "হ্যাঁ, ঠিক আছে। টিকিট কিনে ফেলেছিস?", ne: "हुन्छ। टिकट किनिसक्यौ?" },
                        { speaker: "田中", jp: "まだ。あとでネットで買う。", reading: "まだ。あとでネットでかう。", en: "Not yet. I'll buy them online later.", bn: "এখনো না। পরে অনলাইনে কিনব।", ne: "अझै छैन। पछि अनलाइन किन्छु।" },
                        { speaker: "ラキブ", jp: "わかった。じゃ、土曜日に。", reading: "わかった。じゃ、どようびに。", en: "Got it. See you Saturday.", bn: "আচ্ছা। তাহলে শনিবার।", ne: "ठिक छ। ल, शनिबार भेटौं।" }
                    ]
                }
            },
            {
                id: "travel-life-events-experience",
                title: "What Do You Think?",
                conversation: {
                    title: "雨が降ると思いますか",
                    participants: ["田中", "ラキブ"],
                    lines: [
                        { speaker: "田中", jp: "明日、雨が降ると思いますか。", reading: "あした、あめがふるとおもいますか。", en: "Do you think it will rain tomorrow?", bn: "কাল বৃষ্টি হবে বলে মনে করেন?", ne: "भोलि पानी पर्छ जस्तो लाग्छ?" },
                        { speaker: "ラキブ", jp: "天気予報で「明日は雨だ」と言っていました。", reading: "てんきよほうで「あしたはあめだ」といっていました。", en: "The weather forecast said, \"It will rain tomorrow.\"", bn: "আবহাওয়ার খবরে বলেছিল \"কাল বৃষ্টি হবে\"।", ne: "मौसम पूर्वानुमानमा \"भोलि पानी पर्छ\" भनेको थियो।" },
                        { speaker: "田中", jp: "じゃ、公園のお祭りはないでしょうね。", reading: "じゃ、こうえんのおまつりはないでしょうね。", en: "Then the festival in the park probably won't happen.", bn: "তাহলে পার্কের উৎসব মনে হয় হবে না।", ne: "ल, पार्कको चाडपर्व सायद हुँदैन होला।" },
                        { speaker: "ラキブ", jp: "いいえ、雨でもあります。公民館であります。", reading: "いいえ、あめでもあります。こうみんかんであります。", en: "No, it's on even if it rains. It'll be held at the community centre.", bn: "না, বৃষ্টি হলেও হবে। কমিউনিটি সেন্টারে হবে।", ne: "होइन, पानी परे पनि हुन्छ। सामुदायिक भवनमा हुन्छ।" },
                        { speaker: "田中", jp: "そうですか。ラキブさんは日本の電車をどう思いますか。", reading: "そうですか。ラキブさんはにほんのでんしゃをどうおもいますか。", en: "I see. What do you think of Japanese trains?", bn: "তাই নাকি। জাপানের ট্রেন সম্পর্কে আপনার কী মনে হয়?", ne: "हो र? जापानका रेलबारे तपाईंलाई के लाग्छ?" },
                        { speaker: "ラキブ", jp: "とても便利だと思います。でも、朝はとても込んでいると思います。", reading: "とてもべんりだとおもいます。でも、あさはとてもこんでいるとおもいます。", en: "I think they're very convenient. But I think they're very crowded in the morning.", bn: "খুব সুবিধাজনক মনে হয়। তবে সকালে খুব ভিড় থাকে।", ne: "धेरै सजिलो छ जस्तो लाग्छ। तर बिहान धेरै भीड हुन्छ जस्तो लाग्छ।" },
                        { speaker: "田中", jp: "わたしもそう思います。", reading: "わたしもそうおもいます。", en: "I think so too.", bn: "আমারও তাই মনে হয়।", ne: "मलाई पनि त्यस्तै लाग्छ।" },
                        { speaker: "ラキブ", jp: "あ、もう五時ですね。そろそろ帰らないと。", reading: "あ、もうごじですね。そろそろかえらないと。", en: "Oh, it's already five. I'd better get going.", bn: "ওহ, পাঁচটা বেজে গেছে। এবার ফিরতে হবে।", ne: "ओहो, पाँच बजिसक्यो। अब फर्कनुपर्छ।" }
                    ]
                }
            },
            {
                id: "opinions-society-politeness",
                title: "Looking for an Apartment",
                conversation: {
                    title: "どんな部屋がいいですか",
                    participants: ["不動産屋", "ラキブ"],
                    lines: [
                        { speaker: "不動産屋", jp: "どんな部屋を探していますか。", reading: "どんなへやをさがしていますか。", en: "What kind of room are you looking for?", bn: "কেমন ঘর খুঁজছেন?", ne: "कस्तो कोठा खोज्दै हुनुहुन्छ?" },
                        { speaker: "ラキブ", jp: "駅から近くて、安い部屋がいいです。", reading: "えきからちかくて、やすいへやがいいです。", en: "A cheap room close to the station would be good.", bn: "স্টেশনের কাছে, কম ভাড়ার ঘর হলে ভালো।", ne: "स्टेसन नजिक, सस्तो कोठा भए राम्रो।" },
                        { speaker: "不動産屋", jp: "これはどうですか。駅から歩いて五分の部屋です。", reading: "これはどうですか。えきからあるいてごふんのへやです。", en: "How about this one? It's five minutes' walk from the station.", bn: "এটা কেমন? স্টেশন থেকে হেঁটে পাঁচ মিনিটের ঘর।", ne: "यो कस्तो छ? स्टेसनबाट हिँडेर पाँच मिनेटको कोठा हो।" },
                        { speaker: "ラキブ", jp: "家賃はいくらですか。", reading: "やちんはいくらですか。", en: "How much is the rent?", bn: "ভাড়া কত?", ne: "भाडा कति हो?" },
                        { speaker: "不動産屋", jp: "五万円です。", reading: "ごまんえんです。", en: "50,000 yen.", bn: "পঞ্চাশ হাজার ইয়েন।", ne: "पचास हजार येन।" },
                        { speaker: "ラキブ", jp: "ちょっと高いですね。料理ができる大きい台所がある部屋がいいです。", reading: "ちょっとたかいですね。りょうりができるおおきいだいどころがあるへやがいいです。", en: "That's a bit expensive. I'd like a room with a big kitchen where I can cook.", bn: "একটু বেশি দাম। রান্না করা যায় এমন বড় রান্নাঘরওয়ালা ঘর হলে ভালো।", ne: "अलि महँगो भयो। खाना पकाउन मिल्ने ठूलो भान्सा भएको कोठा राम्रो।" },
                        { speaker: "不動産屋", jp: "じゃ、これはどうですか。先月できた部屋です。家賃は四万円です。", reading: "じゃ、これはどうですか。せんげつできたへやです。やちんはよんまんえんです。", en: "Then how about this? It was built last month. The rent is 40,000 yen.", bn: "তাহলে এটা কেমন? গত মাসে তৈরি হওয়া ঘর। ভাড়া চল্লিশ হাজার ইয়েন।", ne: "ल, यो कस्तो छ? गत महिना बनेको कोठा हो। भाडा चालीस हजार येन।" },
                        { speaker: "ラキブ", jp: "いいですね。今日、部屋を見る時間がありますか。", reading: "いいですね。きょう、へやをみるじかんがありますか。", en: "Nice. Do you have time to show me the room today?", bn: "ভালো তো। আজ ঘরটা দেখার সময় হবে?", ne: "राम्रो। आज कोठा हेर्ने समय छ?" },
                        { speaker: "不動産屋", jp: "はい。三時はどうですか。", reading: "はい。さんじはどうですか。", en: "Yes. How about three o'clock?", bn: "জি। তিনটায় কেমন হয়?", ne: "हजुर। तीन बजे कस्तो हुन्छ?" },
                        { speaker: "ラキブ", jp: "すみません、三時は友達と会う約束があります。四時はどうですか。", reading: "すみません、さんじはともだちとあうやくそくがあります。よじはどうですか。", en: "Sorry, at three I've promised to meet a friend. How about four?", bn: "দুঃখিত, তিনটায় বন্ধুর সাথে দেখা করার কথা আছে। চারটায় কেমন হয়?", ne: "माफ गर्नुहोस्, तीन बजे साथीलाई भेट्ने वाचा छ। चार बजे कस्तो हुन्छ?" },
                        { speaker: "不動産屋", jp: "いいですよ。", en: "That's fine.", bn: "ঠিক আছে।", ne: "हुन्छ।" }
                    ]
                }
            },
            {
                id: "family-honorifics-reported-speech",
                title: "How to Get to My Place",
                conversation: {
                    title: "駅に着いたとき、電話してください",
                    participants: ["田中", "ラキブ"],
                    lines: [
                        { speaker: "田中", jp: "ラキブさんの家へ行くとき、どの駅で降りますか。", reading: "ラキブさんのいえへいくとき、どのえきでおりますか。", en: "When I go to your place, which station do I get off at?", bn: "আপনার বাসায় যাওয়ার সময় কোন স্টেশনে নামব?", ne: "तपाईंको घर जाँदा कुन स्टेसनमा ओर्लने?" },
                        { speaker: "ラキブ", jp: "さくら駅で降ります。北口を出て、まっすぐ行ってください。", reading: "さくらえきでおります。きたぐちをでて、まっすぐいってください。", en: "Get off at Sakura Station. Leave by the north exit and go straight.", bn: "সাকুরা স্টেশনে নামবেন। উত্তর গেট দিয়ে বেরিয়ে সোজা যাবেন।", ne: "साकुरा स्टेसनमा ओर्लनुहोस्। उत्तर ढोकाबाट निस्केर सिधा जानुहोस्।" },
                        { speaker: "ラキブ", jp: "橋を渡ると、右にコンビニがあります。", reading: "はしをわたると、みぎにコンビニがあります。", en: "When you cross the bridge, there's a convenience store on the right.", bn: "ব্রিজ পার হলে ডান দিকে একটা কনভেনিয়েন্স স্টোর পাবেন।", ne: "पुल तरेपछि दायाँतिर एउटा कन्भिनियन्स स्टोर छ।" },
                        { speaker: "ラキブ", jp: "その角を左へ曲がると、わたしのアパートが見えます。", reading: "そのかどをひだりへまがると、わたしのアパートがみえます。", en: "Turn left at that corner and you'll see my apartment.", bn: "ওই মোড়ে বাঁয়ে ঘুরলেই আমার অ্যাপার্টমেন্ট দেখতে পাবেন।", ne: "त्यो मोडमा बायाँ मोडिएपछि मेरो अपार्टमेन्ट देखिन्छ।" },
                        { speaker: "田中", jp: "わかりました。道がわからないとき、電話してもいいですか。", reading: "わかりました。みちがわからないとき、でんわしてもいいですか。", en: "Got it. May I call you if I can't find the way?", bn: "বুঝেছি। রাস্তা না চিনলে ফোন করতে পারি?", ne: "बुझें। बाटो थाहा नभएमा फोन गर्न मिल्छ?" },
                        { speaker: "ラキブ", jp: "ええ、どうぞ。駅に着いたとき、電話してください。", reading: "ええ、どうぞ。えきについたとき、でんわしてください。", en: "Of course. Call me when you get to the station.", bn: "অবশ্যই। স্টেশনে পৌঁছে ফোন দেবেন।", ne: "अवश्य। स्टेसन पुगेपछि फोन गर्नुहोस्।" },
                        { speaker: "田中", jp: "何か持って行きましょうか。", reading: "なにかもっていきましょうか。", en: "Shall I bring something?", bn: "কিছু নিয়ে আসব?", ne: "केही लिएर आऊँ?" },
                        { speaker: "ラキブ", jp: "いいえ、何も要りません。あ、夜は道が暗いですから、公園を通るとき、気をつけてください。", reading: "いいえ、なにもいりません。あ、よるはみちがくらいですから、こうえんをとおるとき、きをつけてください。", en: "No, you don't need anything. Oh, the road is dark at night, so be careful when you go through the park.", bn: "না, কিছু লাগবে না। ওহ, রাতে রাস্তা অন্ধকার থাকে, পার্কের ভেতর দিয়ে আসার সময় সাবধানে আসবেন।", ne: "अहँ, केही चाहिँदैन। अनि राति बाटो अँध्यारो हुन्छ, पार्क हुँदै आउँदा होसियार हुनुहोस्।" }
                    ]
                }
            },
            {
                id: "counting-giving-receiving",
                title: "Moving Day",
                conversation: {
                    title: "友達が手伝ってくれました",
                    participants: ["田中", "ラキブ"],
                    lines: [
                        { speaker: "田中", jp: "ラキブさん、引っ越しは大変でしたか。", reading: "ラキブさん、ひっこしはたいへんでしたか。", en: "Rakib, was the move hard?", bn: "রাকিব সান, বাসা বদলাতে কষ্ট হয়েছিল?", ne: "राकिबजी, घर सर्दा गाह्रो भयो?" },
                        { speaker: "ラキブ", jp: "いいえ。友達が手伝ってくれましたから、早く終わりました。", reading: "いいえ。ともだちがてつだってくれましたから、はやくおわりました。", en: "No. My friends helped me, so it was over quickly.", bn: "না। বন্ধুরা সাহায্য করেছে, তাই তাড়াতাড়ি শেষ হয়েছে।", ne: "अहँ। साथीहरूले सहयोग गरिदिए, त्यसैले चाँडै सकियो।" },
                        { speaker: "田中", jp: "だれが手伝ってくれましたか。", reading: "だれがてつだってくれましたか。", en: "Who helped you?", bn: "কে সাহায্য করেছে?", ne: "कसले सहयोग गरिदियो?" },
                        { speaker: "ラキブ", jp: "ビカシュさんが来てくれました。車で荷物を運んでくれました。", reading: "ビカシュさんがきてくれました。くるまでにもつをはこんでくれました。", en: "Bikash came. He carried my things in his car.", bn: "বিকাশ সান এসেছিল। গাড়িতে করে জিনিসপত্র নিয়ে দিয়েছে।", ne: "बिकासजी आइदिनुभयो। गाडीमा सामान बोकिदिनुभयो।" },
                        { speaker: "田中", jp: "よかったですね。", en: "That's great.", bn: "খুব ভালো হয়েছে।", ne: "राम्रो भयो।" },
                        { speaker: "ラキブ", jp: "それから、大家さんが町を案内してくれました。ごみの出し方も教えてくれました。", reading: "それから、おおやさんがまちをあんないしてくれました。ごみのだしかたもおしえてくれました。", en: "And the landlord showed me around town. She also taught me how to put out the rubbish.", bn: "তারপর বাড়িওয়ালা এলাকা ঘুরিয়ে দেখিয়েছেন। ময়লা কীভাবে ফেলতে হয় তাও শিখিয়েছেন।", ne: "अनि घरबेटीले सहर घुमाइदिनुभयो। फोहोर कसरी फाल्ने भनेर पनि सिकाइदिनुभयो।" },
                        { speaker: "田中", jp: "親切な人ですね。わたしも何か手伝いましょうか。", reading: "しんせつなひとですね。わたしもなにかてつだいましょうか。", en: "What a kind person. Shall I help with something too?", bn: "কী ভালো মানুষ। আমিও কিছু সাহায্য করব?", ne: "कति दयालु मान्छे। म पनि केही सहयोग गरूँ?" },
                        { speaker: "ラキブ", jp: "じゃ、カーテンの安い店を教えてください。", reading: "じゃ、カーテンのやすいみせをおしえてください。", en: "Then please tell me a cheap shop for curtains.", bn: "তাহলে সস্তায় পর্দা পাওয়া যায় এমন দোকান বলে দিন।", ne: "ल, सस्तो पर्दा पाइने पसल बताइदिनुहोस्।" },
                        { speaker: "田中", jp: "明日、わたしが連れて行ってあげますよ。", reading: "あした、わたしがつれていってあげますよ。", en: "I'll take you there tomorrow.", bn: "কাল আমি আপনাকে নিয়ে যাব।", ne: "भोलि म तपाईंलाई लिएर जान्छु।" },
                        { speaker: "ラキブ", jp: "ありがとうございます。今度、ビリヤニを作りますね。", reading: "ありがとうございます。こんど、ビリヤニをつくりますね。", en: "Thank you. Next time I'll cook you biryani.", bn: "ধন্যবাদ। পরের বার আপনার জন্য বিরিয়ানি রান্না করব।", ne: "धन्यवाद। अर्को पटक बिरयानी पकाउँछु है।" }
                    ]
                }
            },
            {
                id: "everyday-essentials-conditionals",
                title: "After Graduation",
                conversation: {
                    title: "卒業したら、どうしますか",
                    participants: ["田中", "ラキブ"],
                    lines: [
                        { speaker: "田中", jp: "ラキブさん、学校を卒業したら、どうしますか。", reading: "ラキブさん、がっこうをそつぎょうしたら、どうしますか。", en: "Rakib, what will you do after you graduate?", bn: "রাকিব সান, স্কুল শেষ হলে কী করবেন?", ne: "राकिबजी, विद्यालय सकिएपछि के गर्नुहुन्छ?" },
                        { speaker: "ラキブ", jp: "もし日本で仕事が見つかったら、日本で働きたいです。", reading: "もしにほんでしごとがみつかったら、にほんではたらきたいです。", en: "If I find a job in Japan, I want to work here.", bn: "যদি জাপানে চাকরি পাই, তাহলে জাপানে কাজ করতে চাই।", ne: "यदि जापानमा काम पाएँ भने, जापानमै काम गर्न चाहन्छु।" },
                        { speaker: "田中", jp: "どんな仕事がしたいですか。", reading: "どんなしごとがしたいですか。", en: "What kind of work do you want to do?", bn: "কেমন কাজ করতে চান?", ne: "कस्तो काम गर्न चाहनुहुन्छ?" },
                        { speaker: "ラキブ", jp: "ITの仕事です。でも、すぐ見つからなくても、あきらめません。", reading: "ITのしごとです。でも、すぐみつからなくても、あきらめません。", en: "IT work. But even if I don't find it right away, I won't give up.", bn: "আইটির কাজ। তবে সাথে সাথে না পেলেও হাল ছাড়ব না।", ne: "आईटीको काम। तर तुरुन्तै नपाए पनि हार मान्दिनँ।" },
                        { speaker: "田中", jp: "ラキブさんはいつも頑張っていますから、きっと大丈夫ですよ。", reading: "ラキブさんはいつもがんばっていますから、きっとだいじょうぶですよ。", en: "You always work hard, so I'm sure you'll be fine.", bn: "আপনি সবসময় অনেক চেষ্টা করেন, নিশ্চয়ই সব ঠিক হবে।", ne: "तपाईं सधैं मेहनत गर्नुहुन्छ, पक्कै ठिक हुन्छ।" },
                        { speaker: "ラキブ", jp: "ありがとうございます。仕事が決まったら、家族を日本に呼びたいです。", reading: "ありがとうございます。しごとがきまったら、かぞくをにほんによびたいです。", en: "Thank you. Once I have a job, I want to bring my family to Japan.", bn: "ধন্যবাদ। চাকরি ঠিক হলে পরিবারকে জাপানে আনতে চাই।", ne: "धन्यवाद। काम पक्का भएपछि परिवारलाई जापान बोलाउन चाहन्छु।" },
                        { speaker: "田中", jp: "ご家族が来たら、ぜひ紹介してください。", reading: "ごかぞくがきたら、ぜひしょうかいしてください。", en: "When your family comes, please introduce me.", bn: "পরিবার এলে অবশ্যই পরিচয় করিয়ে দেবেন।", ne: "परिवार आएपछि अवश्य चिनाउनुहोला।" },
                        { speaker: "ラキブ", jp: "はい。田中さんがバングラデシュへ来たら、わたしが案内しますね。", reading: "はい。たなかさんがバングラデシュへきたら、わたしがあんないしますね。", en: "Yes. And if you come to Bangladesh, I'll show you around.", bn: "জি। আপনি বাংলাদেশে এলে আমি ঘুরিয়ে দেখাব।", ne: "हजुर। तानाकाजी बंगलादेश आउनुभयो भने म घुमाउँछु।" },
                        { speaker: "田中", jp: "楽しみにしています。", reading: "たのしみにしています。", en: "I'm looking forward to it.", bn: "অপেক্ষায় থাকলাম।", ne: "म पर्खिरहेको छु।" }
                    ]
                }
            }
        ]
    },
    n4: {
        chapters: [
            {
                id: "obligation-permission-prohibition",
                title: "Obligation, Permission & Prohibition",
                conversation: {
                    title: "テストの前に",
                    participants: ["田中", "ラキブ"],
                    lines: [
                        { speaker: "田中", jp: "明日、テストがありますよね。", reading: "あした、テストがありますよね。", en: "There's a test tomorrow, right?", bn: "আগামীকাল তো পরীক্ষা আছে, তাই না?", ne: "भोलि परीक्षा छ, होइन?" },
                        { speaker: "ラキブ", jp: "はい。今日中に文法を復習しなければなりません。", reading: "はい。きょうじゅうにぶんぽうをふくしゅうしなければなりません。", en: "Yes. I have to review the grammar by the end of today.", bn: "হ্যাঁ। আজকের মধ্যেই গ্রামার রিভিশন করতেই হবে।", ne: "हो। आजभित्रै व्याकरण दोहोर्याउनुपर्छ।" },
                        { speaker: "田中", jp: "テストのとき、辞書を使ってもいいですか。", reading: "テストのとき、じしょをつかってもいいですか。", en: "May I use a dictionary during the test?", bn: "পরীক্ষার সময় অভিধান ব্যবহার করা যাবে কি?", ne: "परीक्षामा शब्दकोश प्रयोग गर्न पाइन्छ?" },
                        { speaker: "ラキブ", jp: "いいえ、テストのときは辞書を使ってはいけませんよ。", reading: "いいえ、テストのときはじしょをつかってはいけませんよ。", en: "No, you must not use a dictionary during the test.", bn: "না, পরীক্ষার সময় অভিধান ব্যবহার করা যাবে না।", ne: "अहँ, परीक्षामा शब्दकोश प्रयोग गर्न पाइँदैन।" },
                        { speaker: "田中", jp: "そうですか。じゃ、単語を全部覚えなければなりませんね。", reading: "そうですか。じゃ、たんごをぜんぶおぼえなければなりませんね。", en: "I see. Then I have to memorize all the words.", bn: "আচ্ছা। তাহলে তো সব শব্দ মুখস্থ করতেই হবে।", ne: "ए, बुझें। त्यसो भए सबै शब्द याद गर्नुपर्यो।" },
                        { speaker: "ラキブ", jp: "でも、漢字は全部書かなくてもいいですよ。読むことが大切です。", reading: "でも、かんじはぜんぶかかなくてもいいですよ。よむことがたいせつです。", en: "But you don't have to write all the kanji. Reading them is what matters.", bn: "তবে সব কাঞ্জি লিখতে হবে না। পড়তে পারাটাই আসল।", ne: "तर सबै कान्जी लेख्नु पर्दैन। पढ्न सक्नु मुख्य कुरा हो।" },
                        { speaker: "田中", jp: "良かったです。少し安心しました。一緒に勉強しませんか。", reading: "よかったです。すこしあんしんしました。いっしょにべんきょうしませんか。", en: "That's a relief. I feel a bit more at ease. Shall we study together?", bn: "যাক, একটু স্বস্তি পেলাম। একসাথে পড়ব কি?", ne: "ढुक्क भयो। मन अलि हलुका भयो। सँगै पढौं?" },
                        { speaker: "ラキブ", jp: "いいですね。図書館へ行きましょう。", reading: "いいですね。としょかんへいきましょう。", en: "Sounds good. Let's go to the library.", bn: "বেশ ভালো। লাইব্রেরিতে যাই চলো।", ne: "हुन्छ। पुस्तकालय जाऔं।" }
                    ]
                }
            },
            {
                id: "conditionals-tara-to",
                title: "Conditionals I: たら & と",
                conversation: {
                    title: "週末の予定",
                    participants: ["田中", "ラキブ"],
                    lines: [
                        { speaker: "田中", jp: "ラキブさん、週末、暇だったら、何をしますか。", reading: "ラキブさん、しゅうまつ、ひまだったら、なにをしますか。", en: "Rakib, if you're free this weekend, what will you do?", bn: "রাকিব, সপ্তাহান্তে ফ্রি থাকলে কী করবে?", ne: "राकिब, यो सप्ताहान्त फुर्सद भयो भने के गर्छौ?" },
                        { speaker: "ラキブ", jp: "天気が良かったら、山に登りたいです。", reading: "てんきがよかったら、やまにのぼりたいです。", en: "If the weather's good, I want to climb a mountain.", bn: "আবহাওয়া ভালো থাকলে পাহাড়ে উঠতে চাই।", ne: "मौसम राम्रो भयो भने पहाड चढ्न मन छ।" },
                        { speaker: "田中", jp: "いいですね。疲れたら、家で休んだらどうですか。", reading: "いいですね。つかれたら、いえでやすんだらどうですか。", en: "That's nice. But if you get tired, why don't you rest at home?", bn: "বেশ ভালো। ক্লান্ত লাগলে বাসায় বিশ্রাম নিলে কেমন হয়?", ne: "राम्रो। तर थाक्यौ भने घरमै आराम गर न?" },
                        { speaker: "ラキブ", jp: "大丈夫です。この道をまっすぐ行くと、山の入り口がありますよね。", reading: "だいじょうぶです。このみちをまっすぐいくと、やまのいりぐちがありますよね。", en: "I'm fine. If you go straight down this road, there's the mountain entrance, right?", bn: "ঠিক আছি। এই রাস্তা ধরে সোজা গেলেই পাহাড়ের প্রবেশপথ পাওয়া যায়, তাই না?", ne: "म ठीक छु। यो बाटो सिधा गएपछि पहाड चढ्ने ठाउँ आउँछ, होइन?" },
                        { speaker: "田中", jp: "はい、そうです。去年、もっと早く準備すればよかったと思いました。", reading: "はい、そうです。きょねん、もっとはやくじゅんびすればよかったとおもいました。", en: "Yes, that's right. Last year I thought I should have prepared earlier.", bn: "হ্যাঁ, ঠিক। গত বছর মনে হয়েছিল আরও আগে প্রস্তুতি নিলে ভালো হতো।", ne: "हो, ठीक हो। गत वर्ष मलाई अलि पहिले तयारी गरेको भए हुन्थ्यो जस्तो लाग्यो।" },
                        { speaker: "ラキブ", jp: "どうしてですか。", reading: "どうしてですか。", en: "Why is that?", bn: "কেন?", ne: "त्यो किन हो?" },
                        { speaker: "田中", jp: "山に着いたら、もう暗くなっていましたから。", reading: "やまについたら、もうくらくなっていましたから。", en: "Because by the time I got to the mountain, it was already dark.", bn: "কারণ পাহাড়ে পৌঁছাতে পৌঁছাতে অন্ধকার হয়ে গিয়েছিল।", ne: "किनकि पहाड पुग्दा अँध्यारो भइसकेको थियो।" },
                        { speaker: "ラキブ", jp: "今度は、早く出発しましょう。", reading: "こんどは、はやくしゅっぱつしましょう。", en: "Let's set out early this time.", bn: "এবার তাড়াতাড়ি রওনা দিই চলো।", ne: "यस पटक चाँडै निस्कौं।" }
                    ]
                }
            },
            {
                id: "conditionals-ba-nara",
                title: "Conditionals II: ば & なら",
                conversation: {
                    title: "日本語が上手になりたい",
                    participants: ["ラキブ", "田中"],
                    lines: [
                        { speaker: "ラキブ", jp: "日本語が上手になりたいです。どうしたらいいですか。", reading: "にほんごがじょうずになりたいです。どうしたらいいですか。", en: "I want to get good at Japanese. What should I do?", bn: "জাপানি ভাষায় দক্ষ হতে চাই। কী করলে ভালো হবে?", ne: "म जापानीमा सिपालु हुन चाहन्छु। के गर्नुपर्ला?" },
                        { speaker: "田中", jp: "毎日練習すれば、必ず上手になりますよ。", reading: "まいにちれんしゅうすれば、かならずじょうずになりますよ。", en: "If you practice every day, you'll definitely improve.", bn: "প্রতিদিন অনুশীলন করলে অবশ্যই দক্ষ হয়ে যাবে।", ne: "हरेक दिन अभ्यास गर्नुभयो भने पक्कै सुधार हुन्छ।" },
                        { speaker: "ラキブ", jp: "日本語を習いたいのなら、いい先生も必要ですよね。", reading: "にほんごをならいたいのなら、いいせんせいもひつようですよね。", en: "If I want to learn Japanese, I need a good teacher too, right?", bn: "জাপানি শিখতে চাইলে তো একজন ভালো শিক্ষকও দরকার, তাই না?", ne: "जापानी सिक्ने हो भने राम्रो शिक्षक पनि चाहिन्छ, होइन?" },
                        { speaker: "田中", jp: "そうですね。時間があれば、私が手伝います。", reading: "そうですね。じかんがあれば、わたしがてつだいます。", en: "That's true. If I have time, I'll help you.", bn: "ঠিক তাই। সময় থাকলে আমিই সাহায্য করব।", ne: "हो। समय भयो भने म सघाउँछु।" },
                        { speaker: "ラキブ", jp: "ありがとうございます。難しくても、頑張ります。", reading: "ありがとうございます。むずかしくても、がんばります。", en: "Thank you. Even if it's difficult, I'll do my best.", bn: "ধন্যবাদ। কঠিন হলেও চেষ্টা করে যাব।", ne: "धन्यवाद। गाह्रो भए पनि म सक्दो मेहनत गर्छु।" },
                        { speaker: "田中", jp: "いいですね。雨の日でも、一緒に勉強しましょう。", reading: "いいですね。あめのひでも、いっしょにべんきょうしましょう。", en: "Good. Let's study together even on rainy days.", bn: "বেশ ভালো। বৃষ্টির দিনেও একসাথে পড়ব চলো।", ne: "राम्रो। पानी परेको दिन पनि सँगै पढौं।" },
                        { speaker: "ラキブ", jp: "分かりました。安ければ、新しい教科書も買いたいです。", reading: "わかりました。やすければ、あたらしいきょうかしょもかいたいです。", en: "Got it. If it's cheap, I want to buy a new textbook too.", bn: "বুঝেছি। সস্তা হলে নতুন পাঠ্যবইও কিনতে চাই।", ne: "बुझें। सस्तो भए नयाँ पाठ्यपुस्तक पनि किन्न चाहन्छु।" },
                        { speaker: "田中", jp: "本屋に行くなら、一緒に行きましょう。", reading: "ほんやにいくなら、いっしょにいきましょう。", en: "If you're going to the bookstore, let's go together.", bn: "বইয়ের দোকানে যেতে চাইলে একসাথেই যাই চলো।", ne: "किताब पसल जाने भए सँगै जाऔं।" }
                    ]
                }
            },
            {
                id: "trying-preparing-finishing",
                title: "Trying, Preparing & Finishing Actions",
                conversation: {
                    title: "新しい店で",
                    participants: ["田中", "ラキブ"],
                    lines: [
                        { speaker: "田中", jp: "あの新しい店、行ってみましたか。", reading: "あのあたらしいみせ、いってみましたか。", en: "Have you tried going to that new shop?", bn: "ওই নতুন দোকানটায় গিয়েছিলে নাকি?", ne: "त्यो नयाँ पसलमा गएर हेर्नुभयो?" },
                        { speaker: "ラキブ", jp: "いいえ、まだです。今度、行ってみたいです。", reading: "いいえ、まだです。こんど、いってみたいです。", en: "No, not yet. I'd like to try going sometime.", bn: "না, এখনো যাইনি। এবার গিয়ে দেখতে চাই।", ne: "अहँ, अझै गएको छैन। कुनै बेला गएर हेर्न चाहन्छु।" },
                        { speaker: "田中", jp: "人気がありますから、予約しておきましょう。", reading: "にんきがありますから、よやくしておきましょう。", en: "Since it's popular, let's make a reservation in advance.", bn: "ওটা জনপ্রিয়, তাই আগে থেকে বুকিং করে রাখি।", ne: "लोकप्रिय भएकाले पहिल्यै बुकिङ गरौं।" },
                        { speaker: "ラキブ", jp: "分かりました。今、電話しておきます。", reading: "わかりました。いま、でんわしておきます。", en: "Got it. I'll call now, in advance.", bn: "বুঝেছি। এখনই ফোন করে রাখছি।", ne: "बुझें। म अहिल्यै फोन गरेर राख्छु।" },
                        { speaker: "田中", jp: "すみません、さっき晩ご飯を全部食べてしまいました。", reading: "すみません、さっきばんごはんをぜんぶたべてしまいました。", en: "Sorry, I already ate up all of dinner earlier.", bn: "দুঃখিত, একটু আগে রাতের খাবার পুরোটাই খেয়ে ফেলেছি।", ne: "माफ गर, मैले बेलुकाको खाना अघि नै सबै खाइसकें।" },
                        { speaker: "ラキブ", jp: "大丈夫です。デザートだけ食べ終わったら、出かけましょう。", reading: "だいじょうぶです。デザートだけたべおわったら、でかけましょう。", en: "It's fine. Once you finish eating just the dessert, let's head out.", bn: "কোনো ব্যাপার না। শুধু ডেজার্টটা খাওয়া শেষ হলেই বেরিয়ে পড়ি।", ne: "ठीक छ। मिठाई मात्र खाइसकेपछि निस्कौं।" },
                        { speaker: "田中", jp: "はい。宿題も終わったし、時間がありますね。", reading: "はい。しゅくだいもおわったし、じかんがありますね。", en: "Yes. My homework is done too, so I have time.", bn: "হ্যাঁ। হোমওয়ার্কও শেষ, সময়ও আছে।", ne: "हुन्छ। मेरो गृहकार्य पनि सकियो, त्यसैले समय छ।" },
                        { speaker: "ラキブ", jp: "じゃ、一緒に新しい店を見てみましょう。", reading: "じゃ、いっしょにあたらしいみせをみてみましょう。", en: "Then, let's go see the new shop together.", bn: "তাহলে চলো, একসাথে নতুন দোকানটা দেখে আসি।", ne: "त्यसो भए, सँगै नयाँ पसल हेर्न जाऔं।" }
                    ]
                }
            },
            {
                id: "appearance-hearsay-sou",
                title: "Appearance & Hearsay: そうです",
                conversation: {
                    title: "天気予報",
                    participants: ["ラキブ", "田中"],
                    lines: [
                        { speaker: "ラキブ", jp: "空が暗いですね。雨が降りそうです。", reading: "そらがくらいですね。あめがふりそうです。", en: "The sky is dark. It looks like it's going to rain.", bn: "আকাশ তো অন্ধকার হয়ে আছে। বৃষ্টি হবে বলে মনে হচ্ছে।", ne: "आकाश अँध्यारो छ। पानी पर्ला जस्तो छ।" },
                        { speaker: "田中", jp: "天気予報によると、午後から大雨だそうです。", reading: "てんきよほうによると、ごごからおおあめだそうです。", en: "According to the weather forecast, I heard there'll be heavy rain from the afternoon.", bn: "আবহাওয়ার পূর্বাভাস অনুযায়ী, বিকেল থেকে নাকি ভারী বৃষ্টি হবে।", ne: "मौसम पूर्वानुमानअनुसार दिउँसोदेखि ठूलो पानी पर्छ रे।" },
                        { speaker: "ラキブ", jp: "本当ですか。傘を持ってきて良かったです。", reading: "ほんとうですか。かさをもってきてよかったです。", en: "Really? I'm glad I brought an umbrella.", bn: "সত্যি? ছাতা নিয়ে আসা ভালোই হলো তাহলে।", ne: "साँच्चै? छाता ल्याएकोमा खुसी लाग्यो।" },
                        { speaker: "田中", jp: "このケーキ、美味しそうですね。一つどうですか。", reading: "このケーキ、おいしそうですね。ひとつどうですか。", en: "This cake looks delicious. Would you like one?", bn: "এই কেকটা তো দেখতে সুস্বাদু লাগছে। একটা নেবে?", ne: "यो केक मिठो देखिन्छ। एउटा लिनुहुन्छ?" },
                        { speaker: "ラキブ", jp: "ありがとうございます。あ、外で誰かが急に歌い出しましたよ。", reading: "ありがとうございます。あ、そとでだれかがきゅうにうたいだしましたよ。", en: "Thank you. Oh, someone outside suddenly started singing.", bn: "ধন্যবাদ। আরে, বাইরে কেউ হঠাৎ গান গাইতে শুরু করল দেখো।", ne: "धन्यवाद। ए, बाहिर कोही अचानक गाउन थाल्यो।" },
                        { speaker: "田中", jp: "本当ですね。あの人は歌手だそうですよ。", reading: "ほんとうですね。あのひとはかしゅだそうですよ。", en: "True. I hear that person is a singer.", bn: "তাই তো। শুনেছি ওই লোকটা নাকি একজন গায়ক।", ne: "हो त। ती व्यक्ति गायक हुन् रे।" },
                        { speaker: "ラキブ", jp: "そうなんですか。じゃ、雨が降り出す前に、聞きましょう。", reading: "そうなんですか。じゃ、あめがふりだすまえに、ききましょう。", en: "Is that so? Then let's listen before the rain starts.", bn: "তাই নাকি? তাহলে বৃষ্টি শুরু হওয়ার আগেই শুনে নিই চলো।", ne: "हो र? त्यसो भए पानी पर्नुअघि सुनौं।" },
                        { speaker: "田中", jp: "いいですね。", reading: "いいですね。", en: "Sounds good.", bn: "বেশ ভালো।", ne: "हुन्छ।" }
                    ]
                }
            },
            {
                id: "seeming-and-comparing",
                title: "Seeming & Comparing: ようだ・らしい・みたい",
                conversation: {
                    title: "有名なレストラン",
                    participants: ["田中", "ラキブ"],
                    lines: [
                        { speaker: "田中", jp: "あの店、いつも人がたくさん並んでいますね。", reading: "あのみせ、いつもひとがたくさんならんでいますね。", en: "That shop always has a lot of people lining up.", bn: "ওই দোকানটায় তো সবসময় অনেক মানুষ লাইনে দাঁড়িয়ে থাকে দেখো।", ne: "त्यो पसलमा सधैं धेरै मानिस लाइनमा हुन्छन्।" },
                        { speaker: "ラキブ", jp: "はい。とても人気があるようです。", reading: "はい。とてもにんきがあるようです。", en: "Yes. It seems to be very popular.", bn: "হ্যাঁ। খুব জনপ্রিয় বলে মনে হচ্ছে।", ne: "हो। निकै लोकप्रिय छ जस्तो छ।" },
                        { speaker: "田中", jp: "料理がおいしいらしいですよ。友達がそう言っていました。", reading: "りょうりがおいしいらしいですよ。ともだちがそういっていました。", en: "I hear the food is delicious. My friend said so.", bn: "শুনেছি খাবারটা নাকি সুস্বাদু। বন্ধু তাই বলেছিল।", ne: "खाना मिठो छ रे। मेरो साथीले भन्यो।" },
                        { speaker: "ラキブ", jp: "値段も高くないみたいですね。", reading: "ねだんもたかくないみたいですね。", en: "It seems the price isn't high either.", bn: "দামও বেশি না বলে মনে হচ্ছে।", ne: "मूल्य पनि महँगो छैन जस्तो छ।" },
                        { speaker: "田中", jp: "そうですね。まるで家族のようなお店だと聞きました。", reading: "そうですね。まるでかぞくのようなおみせだときました。", en: "That's right. I heard it's like a family-run shop.", bn: "ঠিক তাই। শুনেছি এটা যেন একদম পারিবারিক দোকানের মতো।", ne: "हो। परिवारले चलाएको पसलजस्तो रे।" },
                        { speaker: "ラキブ", jp: "楽しみですね。今度、一緒に行ってみましょう。", reading: "たのしみですね。こんど、いっしょにいってみましょう。", en: "I'm looking forward to it. Let's go together sometime.", bn: "বেশ আগ্রহ জাগছে তো। এবার একসাথে গিয়ে দেখি চলো।", ne: "म उत्सुक छु। कुनै बेला सँगै जाऔं।" },
                        { speaker: "田中", jp: "はい。今週末は忙しいようですから、来週はどうですか。", reading: "はい。こんしゅうまつはいそがしいようですから、らいしゅうはどうですか。", en: "Yes. It seems I'm busy this weekend, so how about next week?", bn: "হ্যাঁ। এই সপ্তাহান্তে ব্যস্ত থাকব বলে মনে হচ্ছে, তাহলে আগামী সপ্তাহে কেমন হয়?", ne: "हुन्छ। यो सप्ताहान्त म व्यस्त हुने जस्तो छ, अर्को हप्ता कसो होला?" },
                        { speaker: "ラキブ", jp: "いいですよ。楽しみに待っています。", reading: "いいですよ。たのしみにまっています。", en: "Sounds good. I'll be looking forward to it.", bn: "ঠিক আছে। অপেক্ষায় থাকব।", ne: "हुन्छ। म प्रतीक्षा गर्छु।" }
                    ]
                }
            },
            {
                id: "giving-receiving-favors",
                title: "Giving & Receiving Favors",
                conversation: {
                    title: "引っ越しの手伝い",
                    participants: ["ラキブ", "田中"],
                    lines: [
                        { speaker: "ラキブ", jp: "今度の日曜日、引っ越しをします。", reading: "こんどのにちようび、ひっこしをします。", en: "I'm moving this coming Sunday.", bn: "আগামী রবিবার বাসা পরিবর্তন করছি।", ne: "म यो आइतबार घर सर्दैछु।" },
                        { speaker: "田中", jp: "大変ですね。荷物を運ぶのを手伝ってあげましょうか。", reading: "たいへんですね。にもつをはこぶのをてつだってあげましょうか。", en: "That sounds tough. Shall I help you carry your things?", bn: "কঠিন কাজ তো। জিনিসপত্র বহন করতে সাহায্য করি?", ne: "गाह्रो होला। सामान बोक्न सघाइदिऊँ?" },
                        { speaker: "ラキブ", jp: "本当ですか。手伝ってくれるなら、とても助かります。", reading: "ほんとうですか。てつだってくれるなら、とてもたすかります。", en: "Really? If you help me, it would be a great help.", bn: "সত্যি? সাহায্য করলে খুব উপকার হবে।", ne: "साँच्चै? सघाइदियौ भने ठूलो सहयोग हुन्छ।" },
                        { speaker: "田中", jp: "友達にも車を貸してもらいます。", reading: "ともだちにもくるまをかしてもらいます。", en: "I'll also have a friend lend me a car.", bn: "বন্ধুর কাছ থেকেও গাড়ি ধার নেব।", ne: "म साथीबाट कार पनि सापट लिन्छु।" },
                        { speaker: "ラキブ", jp: "すみません、朝九時に来ていただけませんか。", reading: "すみません、あさくじにきていただけませんか。", en: "Sorry, could you come at nine in the morning?", bn: "দুঃখিত, সকাল নয়টায় আসতে পারবে কি?", ne: "माफ गर, बिहान नौ बजे आउन सक्छौ?" },
                        { speaker: "田中", jp: "はい、大丈夫です。他に何か手伝ってほしいことがありますか。", reading: "はい、だいじょうぶです。ほかになにかてつだってほしいことがありますか。", en: "Yes, that's fine. Is there anything else you'd like help with?", bn: "হ্যাঁ, ঠিক আছে। আর কিছুতে সাহায্য দরকার?", ne: "हुन्छ, ठीक छ। अरू केहीमा सघाउनुपर्छ?" },
                        { speaker: "ラキブ", jp: "箱を組み立ててほしいです。一人では時間がかかりますから。", reading: "はこをくみたててほしいです。ひとりではじかんがかかりますから。", en: "I'd like you to help assemble the boxes. It takes time to do alone.", bn: "বাক্সগুলো জোড়া লাগাতে সাহায্য চাই। একা করলে সময় লাগবে তো।", ne: "बाकसहरू जोड्न सघाइदेऊ। एक्लै गर्दा समय लाग्छ।" },
                        { speaker: "田中", jp: "分かりました。日曜日、頑張りましょう。", reading: "わかりました。にちようび、がんばりましょう。", en: "Got it. Let's do our best on Sunday.", bn: "বুঝেছি। রবিবার একসাথে করে ফেলি।", ne: "बुझें। आइतबार मेहनत गरौं।" }
                    ]
                }
            },
            {
                id: "potential-form-ability",
                title: "Potential Form & Ability",
                conversation: {
                    title: "マラソン大会",
                    participants: ["田中", "ラキブ"],
                    lines: [
                        { speaker: "田中", jp: "ラキブさんは何キロ走れますか。", reading: "ラキブさんはなんキロはしれますか。", en: "How many kilometers can you run, Rakib?", bn: "রাকিব, তুমি কত কিলোমিটার দৌড়াতে পারো?", ne: "राकिब, तिमी कति किलोमिटर दौडन सक्छौ?" },
                        { speaker: "ラキブ", jp: "十キロぐらいなら走れます。フルマラソンはまだ走ることができません。", reading: "じゅっキロぐらいならはしれます。フルマラソンはまだはしることができません。", en: "I can run about ten kilometers. I still can't run a full marathon.", bn: "প্রায় দশ কিলোমিটার দৌড়াতে পারি। পুরো ম্যারাথন এখনো দৌড়াতে পারি না।", ne: "म करिब दस किलोमिटर दौडन सक्छु। पूरै म्याराथन अझै दौडन सक्दिनँ।" },
                        { speaker: "田中", jp: "すごいですね。私は五キロしか走れません。", reading: "すごいですね。わたしはごキロしかはしれません。", en: "That's amazing. I can only run five kilometers.", bn: "দারুণ তো। আমি মাত্র পাঁচ কিলোমিটার দৌড়াতে পারি।", ne: "गजब। म त पाँच किलोमिटर मात्र दौडन सक्छु।" },
                        { speaker: "ラキブ", jp: "練習すれば、もっと長く走れますよ。", reading: "れんしゅうすれば、もっとながくはしれますよ。", en: "If you practice, you'll be able to run longer.", bn: "অনুশীলন করলে আরও বেশি দূর দৌড়াতে পারবে।", ne: "अभ्यास गर्यौ भने अझ लामो दौडन सक्ने हुन्छौ।" },
                        { speaker: "田中", jp: "この公園から海が見えますね。", reading: "このこうえんからうみがみえますね。", en: "You can see the ocean from this park.", bn: "এই পার্ক থেকে সমুদ্র দেখা যায় দেখো।", ne: "यो पार्कबाट समुद्र देखिन्छ।" },
                        { speaker: "ラキブ", jp: "はい、鳥の声も聞こえます。走るのに気持ちがいい場所です。", reading: "はい、とりのこえもきこえます。はしるのにきもちがいいばしょです。", en: "Yes, you can hear the birds too. It's a nice place to run.", bn: "হ্যাঁ, পাখির ডাকও শোনা যায়। দৌড়ানোর জন্য বেশ আরামদায়ক জায়গা।", ne: "हो, चराको आवाज पनि सुनिन्छ। दौडनका लागि राम्रो ठाउँ हो।" },
                        { speaker: "田中", jp: "来月のマラソン大会に参加することができますか。", reading: "らいげつのマラソンたいかいにさんかすることができますか。", en: "Can you participate in next month's marathon race?", bn: "আগামী মাসের ম্যারাথন প্রতিযোগিতায় অংশ নিতে পারবে?", ne: "अर्को महिनाको म्याराथन दौडमा सहभागी हुन सक्छौ?" },
                        { speaker: "ラキブ", jp: "はい、もう申し込みました。一緒に頑張りましょう。", reading: "はい、もうもうしこみました。いっしょにがんばりましょう。", en: "Yes, I've already signed up. Let's do our best together.", bn: "হ্যাঁ, ইতিমধ্যে নিবন্ধন করে ফেলেছি। একসাথে চেষ্টা করি চলো।", ne: "हो, मैले नाम दर्ता गरिसकें। सँगै मेहनत गरौं।" }
                    ]
                }
            },
            {
                id: "passive-voice",
                title: "Passive Voice",
                conversation: {
                    title: "会議での出来事",
                    participants: ["ラキブ", "田中"],
                    lines: [
                        { speaker: "ラキブ", jp: "今日の会議はどうでしたか。", reading: "きょうのかいぎはどうでしたか。", en: "How was today's meeting?", bn: "আজকের মিটিং কেমন হলো?", ne: "आजको बैठक कस्तो रह्यो?" },
                        { speaker: "田中", jp: "部長にみんなの前で褒められました。", reading: "ぶちょうにみんなのまえでほめられました。", en: "I was praised by the manager in front of everyone.", bn: "সবার সামনে ম্যানেজার আমাকে প্রশংসা করেছেন।", ne: "सबैको अगाडि प्रबन्धकले मेरो प्रशंसा गर्नुभयो।" },
                        { speaker: "ラキブ", jp: "すごいですね。おめでとうございます。", reading: "すごいですね。おめでとうございます。", en: "That's amazing. Congratulations.", bn: "দারুণ তো। অভিনন্দন।", ne: "गजब। बधाई छ।" },
                        { speaker: "田中", jp: "ありがとうございます。でも、帰るとき、雨に降られて大変でした。", reading: "ありがとうございます。でも、かえるとき、あめにふられてたいへんでした。", en: "Thank you. But on my way home, I got caught in the rain and it was rough.", bn: "ধন্যবাদ। তবে ফেরার সময় বৃষ্টিতে ভিজে খুব কষ্ট হয়েছে।", ne: "धन्यवाद। तर घर फर्कँदा पानीमा परें, साह्रै दुःख भयो।" },
                        { speaker: "ラキブ", jp: "それは大変でしたね。この本、有名な作家によって書かれたそうです。", reading: "それはたいへんでしたね。このほん、ゆうめいなさっかによってかかれたそうです。", en: "That sounds tough. I heard this book was written by a famous author.", bn: "কষ্ট হয়েছে তাহলে। এই বইটা নাকি একজন বিখ্যাত লেখকের লেখা।", ne: "गाह्रो भयो होला। यो किताब एक प्रसिद्ध लेखकले लेखेको हो रे।" },
                        { speaker: "田中", jp: "本当ですか。読んでみたいです。", reading: "ほんとうですか。よんでみたいです。", en: "Really? I'd like to try reading it.", bn: "সত্যি? পড়ে দেখতে চাই।", ne: "साँच्चै? म पढेर हेर्न चाहन्छु।" },
                        { speaker: "ラキブ", jp: "電車の中で、足を踏まれたことがありますか。", reading: "でんしゃのなかで、あしをふまれたことがありますか。", en: "Have you ever had your foot stepped on in the train?", bn: "ট্রেনে কখনো কারো পায়ে চাপা পড়েছ?", ne: "तपाईंको रेलमा कहिल्यै कसैले खुट्टा कुल्चेको छ?" },
                        { speaker: "田中", jp: "はい、何度もあります。", reading: "はい、なんどもあります。", en: "Yes, many times.", bn: "হ্যাঁ, অনেকবার হয়েছে।", ne: "छ, धेरै पटक।" }
                    ]
                }
            },
            {
                id: "causative-form",
                title: "Causative Form",
                conversation: {
                    title: "子供のしつけ",
                    participants: ["田中", "ラキブ"],
                    lines: [
                        { speaker: "田中", jp: "お子さんに、毎日野菜を食べさせていますか。", reading: "おこさんに、まいにちやさいをたべさせていますか。", en: "Do you make your child eat vegetables every day?", bn: "তোমার বাচ্চাকে কি প্রতিদিন সবজি খাওয়াও?", ne: "तपाईं बच्चालाई हरेक दिन तरकारी खुवाउनुहुन्छ?" },
                        { speaker: "ラキブ", jp: "はい、食べさせています。でも、なかなか食べてくれません。", reading: "はい、たべさせています。でも、なかなかたべてくれません。", en: "Yes, I make them. But they won't easily eat them.", bn: "হ্যাঁ, খাওয়াই। তবে সহজে খেতে চায় না।", ne: "हो, खुवाउँछु। तर सजिलै खाँदैन।" },
                        { speaker: "田中", jp: "大変ですね。うちの子は、毎晩本を読ませています。", reading: "たいへんですね。うちのこは、まいばんほんをよませています。", en: "That sounds hard. I have my child read a book every night.", bn: "কঠিন তো। আমার বাচ্চাকে প্রতি রাতে বই পড়াই।", ne: "गाह्रो होला। म बच्चालाई हरेक राति किताब पढ्न लगाउँछु।" },
                        { speaker: "ラキブ", jp: "いいですね。あ、ちょっとこの資料を確認させてください。", reading: "いいですね。あ、ちょっとこのしりょうをかくにんさせてください。", en: "That's nice. Oh, please let me check this document for a moment.", bn: "ভালোই তো। ও, একটু এই কাগজটা দেখে নিতে দাও।", ne: "राम्रो। ए, मलाई यो कागजात एकछिन हेर्न दिनुहोस्।" },
                        { speaker: "田中", jp: "どうぞ。今日は早く帰らせてもらいます。子供が熱を出しましたから。", reading: "どうぞ。きょうははやくかえらせてもらいます。こどもがねつをだしましたから。", en: "Go ahead. I'll go home early today, if that's okay — my child came down with a fever.", bn: "নাও। আজ একটু তাড়াতাড়ি বাসায় ফিরতে হবে, বাচ্চার জ্বর এসেছে তো।", ne: "लिनुहोस्। हुन्छ भने आज म चाँडै घर जान्छु — मेरो बच्चालाई ज्वरो आयो।" },
                        { speaker: "ラキブ", jp: "それは心配ですね。お大事に。", reading: "それはしんぱいですね。おだいじに。", en: "That's worrying. Take care.", bn: "চিন্তার বিষয় তো। যত্ন নিও।", ne: "चिन्ताको कुरा भयो। ख्याल गर्नुहोस्।" },
                        { speaker: "田中", jp: "ありがとうございます。明日も休ませていただけませんか。", reading: "ありがとうございます。あしたもやすませていただけませんか。", en: "Thank you. Could you let me take tomorrow off as well?", bn: "ধন্যবাদ। আগামীকালও কি ছুটি নিতে দেবেন?", ne: "धन्यवाद। भोलि पनि मलाई बिदा दिन मिल्छ?" },
                        { speaker: "ラキブ", jp: "大丈夫ですよ。子供のことを優先してください。", reading: "だいじょうぶですよ。こどものことをゆうせんしてください。", en: "That's fine. Please prioritize your child.", bn: "কোনো ব্যাপার না। বাচ্চার দিকেই আগে খেয়াল রেখো।", ne: "हुन्छ। बच्चालाई प्राथमिकता दिनुहोस्।" }
                    ]
                }
            },
            {
                id: "causative-passive",
                title: "Causative-Passive Form",
                conversation: {
                    title: "子供のころの思い出",
                    participants: ["ラキブ", "田中"],
                    lines: [
                        { speaker: "ラキブ", jp: "子供のころ、よく親に野菜を食べさせられました。", reading: "こどものころ、よくおやにやさいをたべさせられました。", en: "When I was a child, my parents often made me eat vegetables.", bn: "ছোটবেলায় বাবা-মা প্রায়ই জোর করে সবজি খাওয়াতেন।", ne: "सानो छँदा आमाबुबाले मलाई प्रायः तरकारी खुवाउनुहुन्थ्यो।" },
                        { speaker: "田中", jp: "私もです。学校でも、漢字を百回書かされました。", reading: "わたしもです。がっこうでも、かんじをひゃっかいかかされました。", en: "Me too. At school, I was also made to write kanji a hundred times.", bn: "আমারও তাই। স্কুলেও কাঞ্জি একশোবার লেখাতে বাধ্য করা হতো।", ne: "मलाई पनि। स्कुलमा कान्जी सय पटक लेख्न पनि लगाइन्थ्यो।" },
                        { speaker: "ラキブ", jp: "大変でしたね。パーティーで歌を歌わされたこともあります。", reading: "たいへんでしたね。パーティーでうたをうたわされたこともあります。", en: "That sounds tough. I've also been made to sing a song at a party.", bn: "কষ্টের ছিল তো। পার্টিতে জোর করে গানও গাওয়ানো হয়েছিল একবার।", ne: "गाह्रो रहेछ। मलाई पनि पार्टीमा गीत गाउन लगाइएको छ।" },
                        { speaker: "田中", jp: "それは恥ずかしいですね。私はその映画を見て、泣かされました。", reading: "それははずかしいですね。わたしはそのえいがをみて、なかされました。", en: "That's embarrassing. That movie made me cry.", bn: "লজ্জার ব্যাপার তো। আমাকে তো ওই সিনেমাটা দেখে কাঁদিয়ে দিয়েছিল।", ne: "लाजको कुरा। त्यो सिनेमाले मलाई रुवायो।" },
                        { speaker: "ラキブ", jp: "分かります。彼の話にはいつも驚かされますよね。", reading: "わかります。かれのはなしにはいつもおどろかされますよね。", en: "I understand. His stories always surprise us, don't they?", bn: "বুঝি। তার গল্পগুলো সবসময়ই অবাক করে দেয়, তাই না?", ne: "बुझ्छु। उनका कथाले हामीलाई सधैं अचम्मित पार्छन्, होइन?" },
                        { speaker: "田中", jp: "本当に。でも、いい思い出です。", reading: "ほんとうに。でも、いいおもいでです。", en: "Really. But they're good memories.", bn: "সত্যিই তাই। তবে সুন্দর স্মৃতি।", ne: "साँच्चै। तर ती राम्रा सम्झना हुन्।" },
                        { speaker: "ラキブ", jp: "娘の一言に、よく考えさせられます。", reading: "むすめのひとことに、よくかんがえさせられます。", en: "My daughter's remarks often make me think.", bn: "মেয়ের একটা কথায় প্রায়ই ভাবতে বাধ্য হই।", ne: "छोरीका कुराले मलाई प्रायः सोच्न बाध्य बनाउँछन्।" },
                        { speaker: "田中", jp: "子供から学ぶことも多いですね。", reading: "こどもからまなぶこともおおいですね。", en: "There's a lot to learn from children too.", bn: "বাচ্চাদের কাছ থেকেও অনেক কিছু শেখার আছে, তাই না।", ne: "बच्चाबाट पनि सिक्ने कुरा धेरै छन्।" }
                    ]
                }
            },
            {
                id: "respectful-keigo",
                title: "Respectful Keigo (尊敬語)",
                conversation: {
                    title: "敬語の練習",
                    participants: ["ラキブ", "田中"],
                    lines: [
                        { speaker: "ラキブ", jp: "田中さん、社長はもう会社にいらっしゃいますか。", reading: "たなかさん、しゃちょうはもうかいしゃにいらっしゃいますか。", en: "Tanaka, has the president already arrived at the office?", bn: "তানাকা, প্রেসিডেন্ট কি ইতিমধ্যে অফিসে চলে এসেছেন?", ne: "तानाकाजी, अध्यक्षज्यू अफिस आइपुग्नुभयो?" },
                        { speaker: "田中", jp: "はい、もういらっしゃいます。何かおっしゃっていましたよ。", reading: "はい、もういらっしゃいます。なにかおっしゃっていましたよ。", en: "Yes, he's already here. He said something.", bn: "হ্যাঁ, ইতিমধ্যে এসে গেছেন। কিছু একটা বলেছিলেন।", ne: "हजुर, आइसक्नुभयो। उहाँले केही भन्नुभयो।" },
                        { speaker: "ラキブ", jp: "そうですか。何とおっしゃいましたか。", reading: "そうですか。なんとおっしゃいましたか。", en: "I see. What did he say?", bn: "তাই নাকি? কী বলেছিলেন?", ne: "ए, के भन्नुभयो?" },
                        { speaker: "田中", jp: "「会議の資料をお読みになりましたか」とおっしゃいました。", reading: "「かいぎのしりょうをおよみになりましたか」とおっしゃいました。", en: "He said, \"Have you read the meeting materials?\"", bn: "\"মিটিংয়ের কাগজপত্র পড়েছেন কি?\" বলেছিলেন।", ne: "'बैठकका सामग्री पढ्नुभयो?' भन्नुभयो।" },
                        { speaker: "ラキブ", jp: "大変です。まだ読んでいません。少々お待ちくださいと伝えてください。", reading: "たいへんです。まだよんでいません。しょうしょうおまちくださいとつたえてください。", en: "That's a problem. I haven't read them yet. Please tell him to wait a moment.", bn: "সমস্যা তো। এখনো পড়িনি। একটু অপেক্ষা করতে বলে দাও।", ne: "समस्या भयो। मैले अझै पढेको छैन। उहाँलाई एकछिन पर्खनुहोस् भनिदिनुहोस्।" },
                        { speaker: "田中", jp: "分かりました。お茶もお持ちしましょうか。", reading: "わかりました。おちゃもおもちしましょうか。", en: "Understood. Shall I bring some tea as well?", bn: "বুঝেছি। চা-ও নিয়ে যাই কি?", ne: "हवस्। चिया पनि लिएर जाऊँ?" },
                        { speaker: "ラキブ", jp: "お願いします。社長にどうぞ召し上がってくださいと伝えてください。", reading: "おねがいします。しゃちょうにどうぞめしあがってくださいとつたえてください。", en: "Please do. Please tell the president to go ahead and enjoy it.", bn: "দাও। প্রেসিডেন্টকে বলে দাও দয়া করে খেয়ে নিতে।", ne: "कृपया। अध्यक्षज्यूलाई निर्धक्क लिनुहोस् भनिदिनुहोस्।" },
                        { speaker: "田中", jp: "はい、伝えます。", reading: "はい、つたえます。", en: "Yes, I'll tell him.", bn: "হ্যাঁ, বলে দেব।", ne: "हवस्, भनिदिन्छु।" }
                    ]
                }
            },
            {
                id: "humble-keigo",
                title: "Humble Keigo (謙譲語)",
                conversation: {
                    title: "面接の練習",
                    participants: ["田中", "ラキブ"],
                    lines: [
                        { speaker: "田中", jp: "明日、面接がありますよね。練習しましょうか。", reading: "あした、めんせつがありますよね。れんしゅうしましょうか。", en: "You have an interview tomorrow, right? Shall we practice?", bn: "আগামীকাল তো ইন্টারভিউ আছে। অনুশীলন করি চলো?", ne: "भोलि अन्तर्वार्ता छ, होइन? अभ्यास गरौं?" },
                        { speaker: "ラキブ", jp: "お願いします。まず、自己紹介からですか。", reading: "おねがいします。まず、じこしょうかいからですか。", en: "Please. Should I start with a self-introduction?", bn: "দয়া করে করাও। প্রথমে কি নিজের পরিচয় দিয়ে শুরু করব?", ne: "कृपया। आत्मपरिचयबाट सुरु गरूँ?" },
                        { speaker: "田中", jp: "はい、どうぞ。", reading: "はい、どうぞ。", en: "Yes, go ahead.", bn: "হ্যাঁ, শুরু করো।", ne: "हुन्छ, सुरु गर्नुहोस्।" },
                        { speaker: "ラキブ", jp: "ラキブと申します。よろしくお願いいたします。", reading: "ラキブともうします。よろしくおねがいいたします。", en: "My name is Rakib. Pleased to meet you.", bn: "আমার নাম রাকিব। আপনার সাথে কাজ করতে পেরে ভালো লাগবে।", ne: "मेरो नाम राकिब हो। भेटेर खुसी लाग्यो।" },
                        { speaker: "田中", jp: "いいですね。「明日、そちらに伺います」も言えますか。", reading: "いいですね。「あした、そちらにうかがいます」もいえますか。", en: "Good. Can you also say, \"I will visit you there tomorrow\"?", bn: "বেশ ভালো। \"আগামীকাল আপনার কাছে যাব\" এটাও বলতে পারবে?", ne: "राम्रो। 'भोलि म तपाईंकहाँ आउँछु' पनि भन्न सक्नुहुन्छ?" },
                        { speaker: "ラキブ", jp: "明日、そちらに伺います。資料は拝見しました。", reading: "あした、そちらにうかがいます。しりょうははいけんしました。", en: "I will visit you there tomorrow. I have looked over the materials.", bn: "আগামীকাল আপনার কাছে যাব। কাগজপত্র দেখে নিয়েছি।", ne: "भोलि म तपाईंकहाँ आउँछु। मैले सामग्री हेरिसकेको छु।" },
                        { speaker: "田中", jp: "完璧です。「うちの会社のことをご存じですか」と聞かれたら、何と答えますか。", reading: "かんぺきです。「うちのかいしゃのことをごぞんじですか」ときかれたら、なんとこたえますか。", en: "Perfect. If they ask, \"Do you know about our company?\" what will you answer?", bn: "একদম নিখুঁত। \"আমাদের কোম্পানি সম্পর্কে জানেন কি?\" জিজ্ঞেস করলে কী উত্তর দেবে?", ne: "उत्कृष्ट। 'हाम्रो कम्पनीबारे थाहा छ?' भनेर सोधे के उत्तर दिनुहुन्छ?" },
                        { speaker: "ラキブ", jp: "「はい、存じております」と申し上げます。", reading: "「はい、ぞんじております」ともうしあげます。", en: "I'll say, \"Yes, I am aware of it.\"", bn: "\"হ্যাঁ, জানি\" বলে বিনয়ের সাথে উত্তর দেব।", ne: "'हजुर, मलाई थाहा छ' भन्छु।" }
                    ]
                }
            },
            {
                id: "commands-and-orders",
                title: "Commands, Orders & Strong Requests",
                conversation: {
                    title: "厳しい先生の思い出",
                    participants: ["ラキブ", "田中"],
                    lines: [
                        { speaker: "ラキブ", jp: "田中さんの高校の先生は厳しかったですか。", reading: "たなかさんのこうこうのせんせいはきびしかったですか。", en: "Was your high school teacher strict, Tanaka?", bn: "তানাকা, তোমার হাইস্কুলের শিক্ষক কি কঠোর ছিলেন?", ne: "तानाकाजी, तपाईंको उच्च माध्यमिकका शिक्षक कडा हुनुहुन्थ्यो?" },
                        { speaker: "田中", jp: "はい、とても厳しかったです。よく「早く来い」と言われました。", reading: "はい、とてもきびしかったです。よく「はやくこい」といわれました。", en: "Yes, very strict. I was often told, \"Come quickly!\"", bn: "হ্যাঁ, খুব কঠোর ছিলেন। প্রায়ই বলতেন, \"তাড়াতাড়ি আয়!\"", ne: "हो, निकै कडा। मलाई प्रायः 'छिटो आइज!' भनिन्थ्यो।" },
                        { speaker: "ラキブ", jp: "怖いですね。私の先生は「静かにしろ」とよく言っていました。", reading: "こわいですね。わたしのせんせいは「しずかにしろ」とよくいっていました。", en: "That's scary. My teacher often said, \"Be quiet!\"", bn: "ভয়ংকর তো। আমার শিক্ষক প্রায়ই বলতেন, \"চুপ থাক!\"", ne: "डरलाग्दो। मेरो शिक्षक प्रायः 'चुप लाग!' भन्नुहुन्थ्यो।" },
                        { speaker: "田中", jp: "分かります。「廊下を走るな」というルールもありましたね。", reading: "わかります。「ろうかをはしるな」というルールもありましたね。", en: "I know what you mean. There was also a rule, \"Don't run in the hallway.\"", bn: "বুঝি। \"বারান্দায় দৌড়াবি না\" নিয়মও ছিল, তাই না।", ne: "बुझें। 'करिडोरमा नदौड' भन्ने नियम पनि थियो।" },
                        { speaker: "ラキブ", jp: "うちの学校にもありました。「宿題を忘れるな」ともよく言われました。", reading: "うちのがっこうにもありました。「しゅくだいをわすれるな」ともよくいわれました。", en: "We had that at my school too. I was also often told, \"Don't forget your homework.\"", bn: "আমাদের স্কুলেও ছিল। \"হোমওয়ার্ক ভুলবি না\" এটাও প্রায়ই শুনতে হতো।", ne: "मेरो स्कुलमा पनि थियो। मलाई 'गृहकार्य नबिर्स' पनि प्रायः भनिन्थ्यो।" },
                        { speaker: "田中", jp: "母にも「野菜を食べなさい」とよく言われました。", reading: "ははにも「やさいをたべなさい」とよくいわれました。", en: "My mother also often told me, \"Eat your vegetables.\"", bn: "মায়ের কাছ থেকেও প্রায়ই শুনতাম, \"সবজি খাও।\"", ne: "आमाले पनि मलाई प्रायः 'तरकारी खाऊ' भन्नुहुन्थ्यो।" },
                        { speaker: "ラキブ", jp: "懐かしいですね。でも、そのおかげで、今の私たちがあります。", reading: "なつかしいですね。でも、そのおかげで、いまのわたしたちがあります。", en: "That's nostalgic. But thanks to that, we are who we are today.", bn: "নস্টালজিক লাগছে তো। তবে তার কারণেই আজকের আমরা এমন হয়েছি।", ne: "पुराना दिन सम्झना भयो। तर त्यसैको कारण आज हामी यस्ता छौं।" },
                        { speaker: "田中", jp: "そうですね。今度、先生に会いに行きましょう。", reading: "そうですね。こんど、せんせいにあいにいきましょう。", en: "That's true. Let's go visit our teachers sometime.", bn: "ঠিক তাই। একদিন শিক্ষকদের সাথে দেখা করতে যাই চলো।", ne: "हो। कुनै दिन शिक्षकहरूलाई भेट्न जाऔं।" }
                    ]
                }
            },
            {
                id: "volitional-and-intentions",
                title: "Volitional Form & Intentions",
                conversation: {
                    title: "将来の夢",
                    participants: ["田中", "ラキブ"],
                    lines: [
                        { speaker: "田中", jp: "ラキブさんは将来、何をしようと思っていますか。", reading: "ラキブさんはしょうらい、なにをしようとおもっていますか。", en: "What are you thinking of doing in the future, Rakib?", bn: "রাকিব, ভবিষ্যতে কী করবে বলে ভাবছ?", ne: "राकिब, भविष्यमा के गर्ने सोच्दैछौ?" },
                        { speaker: "ラキブ", jp: "自分の会社を作ろうと思っています。田中さんは?", reading: "じぶんのかいしゃをつくろうとおもっています。たなかさんは?", en: "I'm thinking of starting my own company. What about you, Tanaka?", bn: "নিজের একটা কোম্পানি বানাব বলে ভাবছি। তানাকা, তুমি?", ne: "म आफ्नै कम्पनी सुरु गर्ने सोच्दैछु। तानाकाजी, तपाईं नि?" },
                        { speaker: "田中", jp: "私は大学院に進学するつもりです。", reading: "わたしはだいがくいんにしんがくするつもりです。", en: "I intend to go on to graduate school.", bn: "আমি গ্র্যাজুয়েট স্কুলে পড়াশোনা চালিয়ে যাওয়ার ইচ্ছা করছি।", ne: "म स्नातकोत्तर पढ्ने इरादामा छु।" },
                        { speaker: "ラキブ", jp: "いいですね。いつごろ卒業する予定ですか。", reading: "いいですね。いつごろそつぎょうするよていですか。", en: "That's nice. When are you scheduled to graduate?", bn: "ভালো তো। কখন গ্র্যাজুয়েট হওয়ার পরিকল্পনা?", ne: "राम्रो। कहिले स्नातक हुने तालिका छ?" },
                        { speaker: "田中", jp: "来年の三月に卒業する予定です。そのあと、少し休もうと思います。", reading: "らいねんのさんがつにそつぎょうするよていです。そのあと、すこしやすもうとおもいます。", en: "I'm scheduled to graduate next March. After that, I'm thinking of resting a bit.", bn: "আগামী বছরের মার্চে গ্র্যাজুয়েট হওয়ার কথা। তারপর একটু বিশ্রাম নেব বলে ভাবছি।", ne: "अर्को मार्चमा स्नातक हुने तालिका छ। त्यसपछि अलिकति आराम गर्ने सोच्दैछु।" },
                        { speaker: "ラキブ", jp: "いいですね。私は今年中に準備をするつもりです。", reading: "いいですね。わたしはことしじゅうにじゅんびをするつもりです。", en: "That's good. I intend to get ready within this year.", bn: "ভালো তো। আমি এই বছরের মধ্যেই প্রস্তুতি নেওয়ার ইচ্ছা রাখি।", ne: "राम्रो। म यही वर्षभित्र तयारी गर्ने इरादामा छु।" },
                        { speaker: "田中", jp: "応援しています。困ったことがあれば、いつでも相談しに行こうと思っています。", reading: "おうえんしています。こまったことがあれば、いつでもそうだんしにいこうとおもっています。", en: "I'm rooting for you. If you have any trouble, I'm thinking of coming to you for advice anytime.", bn: "পাশে আছি। কোনো সমস্যা হলে যেকোনো সময় পরামর্শ নিতে যাব বলে ভাবছি।", ne: "म तिम्रो साथमा छु। केही समस्या परे जुनसुकै बेला सल्लाह लिन आउने सोच्दैछु।" },
                        { speaker: "ラキブ", jp: "ありがとうございます。頑張りましょう。", reading: "ありがとうございます。がんばりましょう。", en: "Thank you. Let's do our best.", bn: "ধন্যবাদ। একসাথে চেষ্টা করি চলো।", ne: "धन्यवाद। मेहनत गरौं।" }
                    ]
                }
            },
            {
                id: "reasons-and-connectors",
                title: "Reasons & Connecting Sentences",
                conversation: {
                    title: "休みの日の過ごし方",
                    participants: ["ラキブ", "田中"],
                    lines: [
                        { speaker: "ラキブ", jp: "休みの日は何をしますか。", reading: "やすみのひはなにをしますか。", en: "What do you do on your days off?", bn: "ছুটির দিনে কী করো?", ne: "बिदाको दिन के गर्नुहुन्छ?" },
                        { speaker: "田中", jp: "本を読んだり、料理をしたりします。", reading: "ほんをよんだり、りょうりをしたりします。", en: "I do things like reading books and cooking.", bn: "বই পড়া, রান্না করা—এসবই করি।", ne: "किताब पढ्ने, खाना पकाउने जस्ता काम गर्छु।" },
                        { speaker: "ラキブ", jp: "いいですね。この店は安いし、料理もおいしいし、よく来ます。", reading: "いいですね。このみせはやすいし、りょうりもおいしいし、よくきます。", en: "Nice. This shop is cheap and the food is delicious, so I come here often.", bn: "ভালোই তো। এই দোকানটা সস্তাও, খাবারও সুস্বাদু, তাই প্রায়ই আসি।", ne: "राम्रो। यो पसल सस्तो पनि छ, खाना मिठो पनि छ, त्यसैले म प्रायः आउँछु।" },
                        { speaker: "田中", jp: "本当ですね。音楽を聞きながら食べると、もっとおいしく感じます。", reading: "ほんとうですね。おんがくをききながらたべると、もっとおいしくかんじます。", en: "True. If you eat while listening to music, it feels even more delicious.", bn: "ঠিক তাই। গান শুনতে শুনতে খেলে আরও সুস্বাদু মনে হয়।", ne: "हो। संगीत सुन्दै खाँदा झन् मिठो लाग्छ।" },
                        { speaker: "ラキブ", jp: "そうですね。私は散歩したり、写真を撮ったりするのも好きです。", reading: "そうですね。わたしはさんぽしたり、しゃしんをとったりするのもすきです。", en: "That's right. I also like doing things like taking walks and taking photos.", bn: "ঠিক। আমারও হাঁটাহাঁটি করা, ছবি তোলা—এসবও পছন্দ।", ne: "हो। मलाई टहलिने, फोटो खिच्ने जस्ता काम पनि मन पर्छ।" },
                        { speaker: "田中", jp: "頭も痛いし、少し疲れているし、今日はゆっくりしたいです。", reading: "あたまもいたいし、すこしつかれているし、きょうはゆっくりしたいです。", en: "My head hurts and I'm a bit tired, so I want to relax today.", bn: "মাথাও ব্যথা করছে, একটু ক্লান্তও লাগছে, তাই আজ একটু আরাম করতে চাই।", ne: "टाउको पनि दुखेको छ, अलि थाकेको पनि छु, त्यसैले आज आराम गर्न चाहन्छु।" },
                        { speaker: "ラキブ", jp: "大丈夫ですか。休みながら、無理をしないでくださいね。", reading: "だいじょうぶですか。やすみながら、むりをしないでくださいね。", en: "Are you okay? Please rest and don't push yourself too hard.", bn: "ঠিক আছ তো? বিশ্রাম নাও, নিজেকে বেশি কষ্ট দিও না।", ne: "ठीक हुनुहुन्छ? अति नगरी आराम गर्नुहोस्।" },
                        { speaker: "田中", jp: "ありがとうございます。少し休んだら、元気になると思います。", reading: "ありがとうございます。すこしやすんだら、げんきになるとおもいます。", en: "Thank you. I think I'll feel better after resting a bit.", bn: "ধন্যবাদ। একটু বিশ্রাম নিলে ভালো লাগবে বলে মনে হয়।", ne: "धन्यवाद। अलिकति आराम गरेपछि ठीक होला जस्तो लाग्छ।" }
                    ]
                }
            },
            {
                id: "concession-and-contrast",
                title: "Concession, Contrast & Unexpected Outcomes",
                conversation: {
                    title: "諦めない気持ち",
                    participants: ["田中", "ラキブ"],
                    lines: [
                        { speaker: "田中", jp: "試験、どうでしたか。", reading: "しけん、どうでしたか。", en: "How was the exam?", bn: "পরীক্ষা কেমন হলো?", ne: "परीक्षा कस्तो भयो?" },
                        { speaker: "ラキブ", jp: "一生懸命勉強したのに、あまりできませんでした。", reading: "いっしょうけんめいべんきょうしたのに、あまりできませんでした。", en: "Even though I studied hard, I couldn't do very well.", bn: "প্রাণপণ পড়াশোনা করেছিলাম, তবুও ভালো হয়নি।", ne: "धेरै मेहनतले पढे तापनि राम्रो गर्न सकिनँ।" },
                        { speaker: "田中", jp: "それは残念でしたね。でも、それでも、諦めないでくださいね。", reading: "それはざんねんでしたね。でも、それでも、あきらめないでくださいね。", en: "That's a shame. But even so, please don't give up.", bn: "খারাপ লাগল শুনে। তবে তাও, হাল ছেড়ো না কিন্তু।", ne: "दुःखको कुरा। तर तैपनि हार नमान्नुहोस्।" },
                        { speaker: "ラキブ", jp: "はい。難しいけれど、来月もう一度受けます。", reading: "はい。むずかしいけれど、らいげつもういちどうけます。", en: "Yes. It's difficult, but I'll take it again next month.", bn: "হ্যাঁ। কঠিন হলেও আগামী মাসে আবার পরীক্ষা দেব।", ne: "हुन्छ। गाह्रो छ, तर अर्को महिना फेरि दिन्छु।" },
                        { speaker: "田中", jp: "いいですね。天気がいいのに、今日はずっと勉強していましたか。", reading: "いいですね。てんきがいいのに、きょうはずっとべんきょうしていましたか。", en: "That's good. Even though the weather is nice, were you studying the whole time today?", bn: "ভালো তো। আবহাওয়া এত সুন্দর হওয়া সত্ত্বেও আজ সারাদিন পড়াশোনা করছিলে?", ne: "राम्रो। मौसम राम्रो भए तापनि आज दिनभर पढिरहनुभयो?" },
                        { speaker: "ラキブ", jp: "はい。外に出たかったけれど、我慢しました。", reading: "はい。そとにでたかったけれど、がまんしました。", en: "Yes. I wanted to go outside, but I held back.", bn: "হ্যাঁ। বাইরে যেতে ইচ্ছা করছিল, তবু সামলে নিয়েছি।", ne: "हो। बाहिर जान मन थियो, तर मन थामें।" },
                        { speaker: "田中", jp: "偉いですね。それでも、たまには休んでくださいね。", reading: "えらいですね。それでも、たまにはやすんでくださいね。", en: "That's admirable. Even so, please rest sometimes too.", bn: "খুব ভালো। তবু, মাঝেমধ্যে একটু বিশ্রামও নিও কিন্তু।", ne: "प्रशंसनीय। तैपनि कहिलेकाहीं आराम पनि गर्नुहोस्।" },
                        { speaker: "ラキブ", jp: "分かりました。ありがとうございます。", reading: "わかりました。ありがとうございます。", en: "Understood. Thank you.", bn: "বুঝেছি। ধন্যবাদ।", ne: "बुझें। धन्यवाद।" }
                    ]
                }
            },
            {
                id: "quoting-and-reported-speech",
                title: "Quoting & Reported Speech",
                conversation: {
                    title: "噂を聞きました",
                    participants: ["ラキブ", "田中"],
                    lines: [
                        { speaker: "ラキブ", jp: "田中さん、山田さんが来月結婚するって聞きましたか。", reading: "たなかさん、やまださんがらいげつけっこんするってききましたか。", en: "Tanaka, did you hear that Yamada is getting married next month?", bn: "তানাকা, শুনেছ ইয়ামাদা আগামী মাসে বিয়ে করছে?", ne: "तानाकाजी, यामादाजीको अर्को महिना विवाह हुँदैछ भन्ने सुन्नुभयो?" },
                        { speaker: "田中", jp: "はい、聞きました。とても幸せだと言っていました。", reading: "はい、ききました。とてもしあわせだといっていました。", en: "Yes, I heard. She said she's very happy.", bn: "হ্যাঁ, শুনেছি। বলেছিল খুব খুশি।", ne: "हो, सुनें। उहाँ निकै खुसी हुनुहुन्छ रे।" },
                        { speaker: "ラキブ", jp: "私もそう思います。相手はとても優しい人だということです。", reading: "わたしもそうおもいます。あいてはとてもやさしいひとだということです。", en: "I think so too. I hear the partner is a very kind person.", bn: "আমারও তাই মনে হয়। শুনেছি ওর সঙ্গী নাকি খুব ভালো মানুষ।", ne: "मलाई पनि त्यस्तै लाग्छ। उहाँको जीवनसाथी निकै दयालु व्यक्ति हुनुहुन्छ रे।" },
                        { speaker: "田中", jp: "いいですね。私は、二人はきっと幸せになると思います。", reading: "いいですね。わたしは、ふたりはきっとしあわせになるとおもいます。", en: "That's wonderful. I think the two of them will surely be happy.", bn: "ভালো তো। আমার মনে হয় দুজনেই নিশ্চয়ই সুখী হবে।", ne: "अद्भुत। ती दुई पक्कै सुखी हुनुहुनेछ जस्तो लाग्छ।" },
                        { speaker: "ラキブ", jp: "田中さんも結婚するつもりだって、誰かが言っていましたよ。", reading: "たなかさんもけっこんするつもりだって、だれかがいっていましたよ。", en: "Someone said that you're planning to get married too, Tanaka.", bn: "তানাকা, তুমিও নাকি বিয়ে করার ইচ্ছা করছ, কেউ একজন বলছিল।", ne: "कसैले तानाकाजी पनि विवाह गर्ने योजनामा हुनुहुन्छ भन्दै थियो।" },
                        { speaker: "田中", jp: "え、誰がそんなことを言っていましたか。", reading: "え、だれがそんなことをいっていましたか。", en: "What, who said such a thing?", bn: "আরে, কে এমন কথা বলল?", ne: "के, कसले त्यस्तो भन्यो?" },
                        { speaker: "ラキブ", jp: "冗談です。でも、いつか幸せになってほしいということです。", reading: "じょうだんです。でも、いつかしあわせになってほしいということです。", en: "I'm joking. But it means I hope you'll be happy someday.", bn: "মজা করছিলাম। তবে বলতে চাইছি, একদিন তুমি সুখী হও এটাই চাই।", ne: "ठट्टा गरेको। तर तपाईं पनि कुनै दिन सुखी हुनुहोस् भन्ने चाहना हो।" },
                        { speaker: "田中", jp: "ありがとうございます。", reading: "ありがとうございます。", en: "Thank you.", bn: "ধন্যবাদ।", ne: "धन्यवाद।" }
                    ]
                }
            },
            {
                id: "degree-and-extent",
                title: "Degree & Extent",
                conversation: {
                    title: "昨日の飲み会",
                    participants: ["田中", "ラキブ"],
                    lines: [
                        { speaker: "田中", jp: "昨日、飲みすぎましたか。顔色が悪いですよ。", reading: "きのう、のみすぎましたか。かおいろがわるいですよ。", en: "Did you drink too much yesterday? You look pale.", bn: "গতকাল কি বেশি মদ খেয়েছিলে? মুখটা ফ্যাকাশে দেখাচ্ছে তো।", ne: "हिजो धेरै नै पिउनुभयो? अनुहार फुस्रो देखिन्छ।" },
                        { speaker: "ラキブ", jp: "はい、少し飲みすぎました。頭が痛いです。", reading: "はい、すこしのみすぎました。あたまがいたいです。", en: "Yes, I drank a bit too much. My head hurts.", bn: "হ্যাঁ, একটু বেশিই খেয়ে ফেলেছিলাম। মাথা ব্যথা করছে।", ne: "हो, अलि धेरै नै पिएँ। टाउको दुखेको छ।" },
                        { speaker: "田中", jp: "大丈夫ですか。動けないほど痛いですか。", reading: "だいじょうぶですか。うごけないほどいたいですか。", en: "Are you okay? Does it hurt so much you can't move?", bn: "ঠিক আছ তো? এতটাই ব্যথা যে নড়তেও পারছ না?", ne: "ठीक हुनुहुन्छ? हिँड्नै नसक्ने गरी दुखेको छ?" },
                        { speaker: "ラキブ", jp: "そこまでではないです。少し休めば良くなると思います。", reading: "そこまでではないです。すこしやすめばよくなるとおもいます。", en: "Not that much. I think I'll get better if I rest a little.", bn: "অতটা না। একটু বিশ্রাম নিলে ভালো হয়ে যাবে মনে হয়।", ne: "त्यति होइन। अलिकति आराम गरेपछि ठीक होला।" },
                        { speaker: "田中", jp: "駅まで十分くらい歩けますか。", reading: "えきまでじゅっぷんくらいあるけますか。", en: "Can you walk about ten minutes to the station?", bn: "স্টেশন পর্যন্ত মিনিট দশেক হাঁটতে পারবে?", ne: "स्टेसनसम्म करिब दस मिनेट हिँड्न सक्नुहुन्छ?" },
                        { speaker: "ラキブ", jp: "はい、大丈夫です。もう水をたくさん飲みましたから。", reading: "はい、だいじょうぶです。もうみずをたくさんのみましたから。", en: "Yes, I'm fine. I've already drunk a lot of water.", bn: "হ্যাঁ, পারব। ইতিমধ্যে অনেক পানি খেয়ে নিয়েছি তো।", ne: "हो, ठीक छु। धेरै पानी पिइसकें।" },
                        { speaker: "田中", jp: "それはいいですね。彼ほどお酒に強い人はいませんね。", reading: "それはいいですね。かれほどおさけにつよいひとはいませんね。", en: "That's good. There's no one who can hold their liquor as well as he can, huh.", bn: "ভালো তো। তার মতো মদ সহ্য করার ক্ষমতা কারো নেই, তাই না।", ne: "राम्रो। उनीजत्तिको रक्सी धान्न सक्ने त कोही छैन है।" },
                        { speaker: "ラキブ", jp: "本当ですね。次はあまり飲まないつもりです。", reading: "ほんとうですね。つぎはあまりのまないつもりです。", en: "True. Next time I don't plan to drink much.", bn: "সত্যিই তাই। পরের বার বেশি না খাওয়ার ইচ্ছা আছে।", ne: "हो। अर्को पटक धेरै नपिउने विचार छ।" }
                    ]
                }
            },
            {
                id: "difficulty-and-ease",
                title: "Difficulty & Ease of Doing",
                conversation: {
                    title: "新しい携帯電話",
                    participants: ["ラキブ", "田中"],
                    lines: [
                        { speaker: "ラキブ", jp: "新しい携帯電話を買いましたね。使いやすいですか。", reading: "あたらしいけいたいでんわをかいましたね。つかいやすいですか。", en: "You bought a new phone, right? Is it easy to use?", bn: "নতুন মোবাইল ফোন কিনেছ তো। ব্যবহার করা সহজ?", ne: "नयाँ फोन किन्नुभयो, होइन? चलाउन सजिलो छ?" },
                        { speaker: "田中", jp: "はい、とても使いやすいです。画面も見やすいです。", reading: "はい、とてもつかいやすいです。がめんもみやすいです。", en: "Yes, it's very easy to use. The screen is also easy to see.", bn: "হ্যাঁ, খুব সহজে ব্যবহার করা যায়। স্ক্রিনটাও দেখতে সুবিধাজনক।", ne: "हो, चलाउन निकै सजिलो छ। स्क्रिन पनि हेर्न सजिलो छ।" },
                        { speaker: "ラキブ", jp: "いいですね。私の携帯は古くて、字が読みにくいです。", reading: "いいですね。わたしのけいたいはふるくて、じがよみにくいです。", en: "That's nice. My phone is old and the letters are hard to read.", bn: "ভালো তো। আমার ফোনটা পুরনো, লেখা পড়তে কষ্ট হয়।", ne: "राम्रो। मेरो फोन पुरानो छ, अक्षर पढ्न गाह्रो हुन्छ।" },
                        { speaker: "田中", jp: "このアプリの使い方を教えましょうか。", reading: "このアプリのつかいかたをおしえましょうか。", en: "Shall I teach you how to use this app?", bn: "এই অ্যাপটা কীভাবে ব্যবহার করতে হয় শিখিয়ে দিই?", ne: "यो एप चलाउने तरिका सिकाइदिऊँ?" },
                        { speaker: "ラキブ", jp: "お願いします。設定の仕方が分かりにくいんです。", reading: "おねがいします。せっていのしかたがわかりにくいんです。", en: "Please. The way to set it up is hard to understand.", bn: "দাও। সেটিংস করার পদ্ধতিটা বুঝতে কষ্ট হচ্ছে।", ne: "कृपया। सेटिङ गर्ने तरिका बुझ्न गाह्रो छ।" },
                        { speaker: "田中", jp: "分かりました。この操作は覚えやすいですよ。", reading: "わかりました。このそうさはおぼえやすいですよ。", en: "Got it. This operation is easy to remember.", bn: "বুঝেছি। এই অপারেশনটা মনে রাখা সহজ।", ne: "बुझें। यो प्रक्रिया याद गर्न सजिलो छ।" },
                        { speaker: "ラキブ", jp: "ありがとうございます。写真の撮り方も教えてください。", reading: "ありがとうございます。しゃしんのとりかたもおしえてください。", en: "Thank you. Please also teach me how to take photos.", bn: "ধন্যবাদ। ছবি তোলার পদ্ধতিও শিখিয়ে দাও।", ne: "धन्यवाद। फोटो खिच्ने तरिका पनि सिकाइदिनुहोस्।" },
                        { speaker: "田中", jp: "いいですよ。とても簡単で、分かりやすいです。", reading: "いいですよ。とてもかんたんで、わかりやすいです。", en: "Sure. It's very simple and easy to understand.", bn: "ঠিক আছে। খুব সহজ, বোঝাও সহজ।", ne: "हुन्छ। निकै सरल र बुझ्न सजिलो छ।" }
                    ]
                }
            },
            {
                id: "change-of-state",
                title: "Change of State & Decisions",
                conversation: {
                    title: "引っ越しのニュース",
                    participants: ["田中", "ラキブ"],
                    lines: [
                        { speaker: "田中", jp: "ラキブさん、来月から福岡で働くことになりました。", reading: "ラキブさん、らいげつからふくおかではたらくことになりました。", en: "Rakib, it's been decided that I'll work in Fukuoka starting next month.", bn: "রাকিব, আগামী মাস থেকে ফুকুওকায় কাজ করার সিদ্ধান্ত হয়ে গেছে।", ne: "राकिब, अर्को महिनादेखि म फुकुओकामा काम गर्ने निर्णय भयो।" },
                        { speaker: "ラキブ", jp: "本当ですか。急ですね。", reading: "ほんとうですか。きゅうですね。", en: "Really? That's sudden.", bn: "সত্যি? বেশ হঠাৎই তো।", ne: "साँच्चै? अचानक भयो।" },
                        { speaker: "田中", jp: "はい。だから、この部屋を引っ越すことにしました。", reading: "はい。だから、このへやをひっこすことにしました。", en: "Yes. So I decided to move out of this apartment.", bn: "হ্যাঁ। তাই এই ঘরটা ছেড়ে চলে যাওয়ার সিদ্ধান্ত নিয়েছি।", ne: "हो। त्यसैले यो अपार्टमेन्ट छोड्ने निर्णय गरें।" },
                        { speaker: "ラキブ", jp: "寂しくなりますね。でも、日本語がとても上手になりましたね。", reading: "さびしくなりますね。でも、にほんごがとてもじょうずになりましたね。", en: "It'll be lonely. But you've become really good at Japanese, haven't you.", bn: "মন খারাপ হয়ে যাবে তো। তবে জাপানি ভাষায় তো খুব ভালো হয়ে গেছ, তাই না।", ne: "न्यास्रो लाग्नेछ। तर तपाईं जापानीमा साँच्चै सिपालु हुनुभयो, होइन?" },
                        { speaker: "田中", jp: "ありがとうございます。最近、敬語も上手に使えるようになりました。", reading: "ありがとうございます。さいきん、けいごもじょうずにつかえるようになりました。", en: "Thank you. Lately I've also become able to use keigo well.", bn: "ধন্যবাদ। সম্প্রতি কেইগোও ভালোভাবে ব্যবহার করতে পারি এখন।", ne: "धन्यवाद। आजकल केइगो (आदरार्थी भाषा) पनि राम्ररी प्रयोग गर्न सक्ने भएको छु।" },
                        { speaker: "ラキブ", jp: "素晴らしいです。福岡でも、時々連絡することにしましょう。", reading: "すばらしいです。ふくおかでも、ときどきれんらくすることにしましょう。", en: "That's wonderful. Let's make sure to keep in touch sometimes even from Fukuoka.", bn: "চমৎকার। ফুকুওকা থেকেও মাঝেমধ্যে যোগাযোগ করার চেষ্টা কোরো।", ne: "अद्भुत। फुकुओकाबाट पनि कहिलेकाहीं सम्पर्कमा रहौं।" },
                        { speaker: "田中", jp: "はい、ぜひ。新しい生活にも、すぐ慣れると思います。", reading: "はい、ぜひ。あたらしいせいかつにも、すぐなれるとおもいます。", en: "Yes, definitely. I think I'll get used to the new life quickly too.", bn: "হ্যাঁ, অবশ্যই। নতুন জীবনেও শীঘ্রই অভ্যস্ত হয়ে যাব মনে হয়।", ne: "हुन्छ, अवश्य। नयाँ जीवनमा पनि छिट्टै अभ्यस्त होउँला जस्तो लाग्छ।" },
                        { speaker: "ラキブ", jp: "きっとそうですね。応援しています。", reading: "きっとそうですね。おうえんしています。", en: "I'm sure you will. I'm rooting for you.", bn: "নিশ্চয়ই তাই হবে। পাশে আছি।", ne: "पक्कै हुनुहुन्छ। म तपाईंको साथमा छु।" }
                    ]
                }
            },
            {
                id: "time-and-simultaneity",
                title: "Time Relations & Simultaneous Actions",
                conversation: {
                    title: "引っ越しの準備",
                    participants: ["ラキブ", "田中"],
                    lines: [
                        { speaker: "ラキブ", jp: "今、何をしていますか。", reading: "いま、なにをしていますか。", en: "What are you doing right now?", bn: "এখন কী করছ?", ne: "अहिले के गर्दै हुनुहुन्छ?" },
                        { speaker: "田中", jp: "ちょうど荷物を整理しているところです。", reading: "ちょうどにもつをせいりしているところです。", en: "I'm just in the middle of organizing my things.", bn: "এইমাত্র জিনিসপত্র গুছাচ্ছিলাম।", ne: "म अहिले सामान मिलाउँदैछु।" },
                        { speaker: "ラキブ", jp: "手伝いましょうか。", reading: "てつだいましょうか。", en: "Shall I help?", bn: "সাহায্য করি?", ne: "सघाइदिऊँ?" },
                        { speaker: "田中", jp: "ありがとうございます。実は、さっき箱を全部閉じたところなんです。", reading: "ありがとうございます。じつは、さっきはこをぜんぶとじたところなんです。", en: "Thank you. Actually, I just finished closing all the boxes a moment ago.", bn: "ধন্যবাদ। আসলে এইমাত্র সব বাক্সগুলো বন্ধ করা শেষ করলাম।", ne: "धन्यवाद। वास्तवमा, भर्खरै सबै बाकस बन्द गरिसकें।" },
                        { speaker: "ラキブ", jp: "そうですか。私も先月、引っ越したばかりですから、大変さが分かります。", reading: "そうですか。わたしもせんげつ、ひっこしたばかりですから、たいへんさがわかります。", en: "I see. Since I just moved last month too, I understand how tough it is.", bn: "তাই নাকি। আমিও গত মাসেই মাত্র বাসা বদলেছি, তাই কষ্টটা বুঝি।", ne: "ए। म पनि गत महिना मात्र सरेकाले कति गाह्रो हुन्छ बुझ्छु।" },
                        { speaker: "田中", jp: "本当ですね。あ、この箱、開けたままでした。", reading: "ほんとうですね。あ、このはこ、あけたままでした。", en: "True. Oh, this box was left open.", bn: "ঠিক তাই। ওহ, এই বাক্সটা তো খোলাই রয়ে গেছে।", ne: "हो। ए, यो बाकस खुलै छोडिएछ।" },
                        { speaker: "ラキブ", jp: "大丈夫です。閉めておきます。窓も開いたままですよ。", reading: "だいじょうぶです。しめておきます。まどもあいたままですよ。", en: "It's fine. I'll close it. The window is also left open.", bn: "ঠিক আছে। বন্ধ করে রাখছি। জানালাও খোলা রয়ে গেছে।", ne: "ठीक छ। म बन्द गर्छु। झ्याल पनि खुलै छ।" },
                        { speaker: "田中", jp: "あ、本当ですね。閉めましょう。", reading: "あ、ほんとうですね。しめましょう。", en: "Oh, that's true. Let's close it.", bn: "ওহ, সত্যিই তো। বন্ধ করে দিই।", ne: "ए, हो त। बन्द गरौं।" }
                    ]
                }
            },
            {
                id: "uncertainty-and-possibility",
                title: "Uncertainty, Possibility & Confirmation",
                conversation: {
                    title: "明日の天気",
                    participants: ["ラキブ", "田中"],
                    lines: [
                        { speaker: "ラキブ", jp: "明日の天気予報、見ましたか。雨が降るかどうか知っていますか。", reading: "あしたのてんきよほう、みましたか。あめがふるかどうかしっていますか。", en: "Did you see tomorrow's weather forecast? Do you know whether it'll rain or not?", bn: "আগামীকালের আবহাওয়ার পূর্বাভাস দেখেছ? বৃষ্টি হবে কিনা জানো?", ne: "भोलिको मौसम पूर्वानुमान हेर्नुभयो? पानी पर्छ कि पर्दैन थाहा छ?" },
                        { speaker: "田中", jp: "いいえ、まだです。でも、曇っていますから、降るかもしれませんね。", reading: "いいえ、まだです。でも、くもっていますから、ふるかもしれませんね。", en: "No, not yet. But it's cloudy, so it might rain.", bn: "না, এখনো দেখিনি। তবে মেঘলা তো, তাই হতেও পারে।", ne: "अहँ, अझै हेरेको छैन। तर बादल लागेकाले पानी पर्न सक्छ।" },
                        { speaker: "ラキブ", jp: "そうですね。ハイキングの予定なのに、心配です。", reading: "そうですね。ハイキングのよていなのに、しんぱいです。", en: "That's right. I'm worried since we have a hike planned.", bn: "ঠিক তাই। হাইকিংয়ের পরিকল্পনা আছে, তাই চিন্তা হচ্ছে।", ne: "हो। पदयात्राको योजना भएकाले चिन्ता लागिरहेको छ।" },
                        { speaker: "田中", jp: "大丈夫ですよ。天気予報によると、午後は晴れるはずです。", reading: "だいじょうぶですよ。てんきよほうによると、ごごははれるはずです。", en: "It's fine. According to the forecast, it should clear up in the afternoon.", bn: "চিন্তা কোরো না। পূর্বাভাস অনুযায়ী বিকেলে রোদ ওঠার কথা।", ne: "ठीक छ। पूर्वानुमानअनुसार दिउँसो उघ्रिनुपर्छ।" },
                        { speaker: "ラキブ", jp: "それを聞いて安心しました。朝は少し寒いでしょうね。", reading: "それをきいてあんしんしました。あさはすこしさむいでしょうね。", en: "That's a relief to hear. It'll probably be a bit cold in the morning, right?", bn: "শুনে স্বস্তি পেলাম। সকালে একটু ঠান্ডা থাকবে, তাই না?", ne: "सुनेर ढुक्क भयो। बिहान अलि चिसो होला, होइन?" },
                        { speaker: "田中", jp: "そうでしょう。上着が要るかもしれません。", reading: "そうでしょう。うわぎがいるかもしれません。", en: "Probably. You might need a jacket.", bn: "হয়তো তাই। একটা জ্যাকেট লাগতে পারে।", ne: "होला। ज्याकेट चाहिन सक्छ।" },
                        { speaker: "ラキブ", jp: "はい、そうします。田中さんも来られるかどうか、まだ分かりませんか。", reading: "はい、そうします。たなかさんもこられるかどうか、まだわかりませんか。", en: "Yes, I'll do that. Do you still not know whether you can come too, Tanaka?", bn: "হ্যাঁ, তাই করব। তানাকা, তুমি আসতে পারবে কিনা এখনো জানো না?", ne: "हुन्छ, त्यसै गर्छु। तानाकाजी, तपाईं पनि आउन सक्नुहुन्छ कि अझै थाहा छैन?" },
                        { speaker: "田中", jp: "いいえ、もう決まりました。私も行けるはずです。", reading: "いいえ、もうきまりました。わたしもいけるはずです。", en: "No, it's already decided. I should be able to go too.", bn: "না, এখন ঠিক হয়ে গেছে। আমারও যাওয়া হয়ে যাবে মনে হয়।", ne: "अहँ, तय भइसक्यो। म पनि जान सक्नुपर्छ।" }
                    ]
                }
            },
            {
                id: "purpose-and-advice",
                title: "Purpose & Giving Advice",
                conversation: {
                    title: "健康のために",
                    participants: ["田中", "ラキブ"],
                    lines: [
                        { speaker: "田中", jp: "最近、体の調子はどうですか。", reading: "さいきん、からだのちょうしはどうですか。", en: "How's your health been lately?", bn: "সম্প্রতি শরীর কেমন আছে?", ne: "आजकल स्वास्थ्य कस्तो छ?" },
                        { speaker: "ラキブ", jp: "あまり良くないです。少し太ってしまいました。", reading: "あまりよくないです。すこしふとってしまいました。", en: "Not very good. I've gained a little weight.", bn: "খুব একটা ভালো না। একটু মোটা হয়ে গেছি।", ne: "त्यति राम्रो छैन। अलिकति मोटाएँ।" },
                        { speaker: "田中", jp: "健康のために、毎日運動したほうがいいですよ。", reading: "けんこうのために、まいにちうんどうしたほうがいいですよ。", en: "For your health, you'd better exercise every day.", bn: "স্বাস্থ্যের জন্য প্রতিদিন ব্যায়াম করা ভালো।", ne: "स्वास्थ्यका लागि हरेक दिन व्यायाम गर्नु राम्रो।" },
                        { speaker: "ラキブ", jp: "そうですね。甘い物も食べすぎないほうがいいですよね。", reading: "そうですね。あまいものもたべすぎないほうがいいですよね。", en: "That's true. I'd also better not eat too many sweets, right?", bn: "ঠিক তাই। মিষ্টি জিনিসও বেশি না খাওয়া ভালো, তাই না?", ne: "हो। धेरै मिठाई पनि नखानु राम्रो, होइन?" },
                        { speaker: "田中", jp: "はい。太らないように、野菜をたくさん食べてください。", reading: "はい。ふとらないように、やさいをたくさんたべてください。", en: "Yes. Please eat plenty of vegetables so you don't gain weight.", bn: "হ্যাঁ। মোটা না হওয়ার জন্য প্রচুর সবজি খাও।", ne: "हो। मोटाउनुहुन्न भनेर प्रशस्त तरकारी खानुहोस्।" },
                        { speaker: "ラキブ", jp: "分かりました。夜遅くに食べないほうがいいですか。", reading: "わかりました。よるおそくにたべないほうがいいですか。", en: "Got it. Is it better not to eat late at night?", bn: "বুঝেছি। রাতে দেরিতে না খাওয়াই ভালো?", ne: "बुझें। राति अबेर नखानु राम्रो हो?" },
                        { speaker: "田中", jp: "はい、そうです。よく眠れるように、早く寝たほうがいいですよ。", reading: "はい、そうです。よくねむれるように、はやくねたほうがいいですよ。", en: "Yes, that's right. You'd better sleep early so you can sleep well.", bn: "হ্যাঁ, ঠিক। ভালো ঘুমের জন্য তাড়াতাড়ি ঘুমানো ভালো।", ne: "हो, ठीक हो। राम्रो निद्रा लागोस् भनेर चाँडै सुत्नु राम्रो।" },
                        { speaker: "ラキブ", jp: "分かりました。今日から気をつけます。", reading: "わかりました。きょうからきをつけます。", en: "Got it. I'll be careful starting today.", bn: "বুঝেছি। আজ থেকেই খেয়াল রাখব।", ne: "बुझें। आजदेखि ख्याल गर्छु।" }
                    ]
                }
            },
            {
                id: "compound-verbs-and-review",
                title: "Compound Verbs & Everyday Expressions",
                conversation: {
                    title: "三年間の日本語学習",
                    participants: ["田中", "ラキブ"],
                    lines: [
                        { speaker: "田中", jp: "ラキブさんはいつから日本語を勉強し始めましたか。", reading: "ラキブさんはいつからにほんごをべんきょうしはじめましたか。", en: "When did you start studying Japanese, Rakib?", bn: "রাকিব, তুমি কবে থেকে জাপানি ভাষা শেখা শুরু করেছিলে?", ne: "राकिब, तिमीले जापानी पढ्न कहिले सुरु गर्यौ?" },
                        { speaker: "ラキブ", jp: "三年前から勉強し始めました。今もまだ勉強し続けています。", reading: "さんねんまえからべんきょうしはじめました。いまもまだべんきょうしつづけています。", en: "I started studying three years ago. I'm still continuing to study even now.", bn: "তিন বছর আগে থেকে শুরু করেছিলাম। এখনও পড়াশোনা চালিয়ে যাচ্ছি।", ne: "तीन वर्षअघि पढ्न थालें। अहिले पनि पढाइ जारी राखेको छु।" },
                        { speaker: "田中", jp: "すごいですね。よく諦めないで続けられましたね。", reading: "すごいですね。よくあきらめないでつづけられましたね。", en: "That's amazing. You managed to keep going without giving up, huh.", bn: "দারুণ তো। হাল না ছেড়ে চালিয়ে যেতে পেরেছ, খুব ভালো।", ne: "गजब। हार नमानी जारी राख्न सक्यौ, है।" },
                        { speaker: "ラキブ", jp: "妹も日本語を習いたがっています。一緒に勉強するとか、教えるとかしたいです。", reading: "いもうともにほんごをならいたがっています。いっしょにべんきょうするとか、おしえるとかしたいです。", en: "My little sister wants to learn Japanese too. I'd like to do things like study together or teach her.", bn: "আমার ছোট বোনও জাপানি শিখতে চাইছে। একসাথে পড়া বা শেখানো—এমন কিছু করতে চাই।", ne: "मेरी बहिनी पनि जापानी सिक्न चाहन्छे। सँगै पढ्ने वा सिकाउने जस्ता काम गर्न चाहन्छु।" },
                        { speaker: "田中", jp: "いいですね。子供は新しいことを覚えたがりますからね。", reading: "いいですね。こどもはあたらしいことをおぼえたがりますからね。", en: "That's nice. Children want to learn new things, after all.", bn: "ভালো তো। বাচ্চারা নতুন কিছু শিখতে চায় তো সবসময়।", ne: "राम्रो। बच्चाहरू नयाँ कुरा सिक्न चाहन्छन् नि।" },
                        { speaker: "ラキブ", jp: "はい。この三年間、本当にたくさんのことを学びました。", reading: "はい。このさんねんかん、ほんとうにたくさんのことをまなびました。", en: "Yes. Over these three years, I've really learned a lot.", bn: "হ্যাঁ। এই তিন বছরে সত্যিই অনেক কিছু শিখেছি।", ne: "हो। यी तीन वर्षमा मैले साँच्चै धेरै सिकें।" },
                        { speaker: "田中", jp: "これからも一緒に勉強し続けましょう。", reading: "これからもいっしょにべんきょうしつづけましょう。", en: "Let's keep studying together from now on too.", bn: "এখন থেকেও একসাথে পড়াশোনা চালিয়ে যাই চলো।", ne: "अबदेखि पनि सँगै पढिरहौं।" },
                        { speaker: "ラキブ", jp: "はい、よろしくお願いします。", reading: "はい、よろしくおねがいします。", en: "Yes, I look forward to it.", bn: "হ্যাঁ, তোমার সাথে কাজ করতে পেরে ভালো লাগবে।", ne: "हुन्छ, म उत्सुक छु।" }
                    ]
                }
            }
        ]
    },
    n3: { chapters: [] },
    n2: { chapters: [] },
    n1: { chapters: [] }

};

if (typeof module !== "undefined" && module.exports) { module.exports = conversationsData; }
