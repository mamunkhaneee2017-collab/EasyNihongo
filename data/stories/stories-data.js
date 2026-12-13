/* ==========================================
   STORIES DATA — Level → Chapter → Short Stories
   At least one short story per N5 chapter (some
   have two), keyed by the same `id` slug used in
   vocabulary-data.js, grammar-data.js and
   conversations-data.js. N5 chapter N follows the
   grammar of Minna no Nihongo I lesson N, and each
   story uses only that lesson's grammar plus
   earlier lessons'. The stories themselves are our
   own (everyday life of Bangladeshi/Nepali students
   in Japan), not taken from any textbook.

   Difficulty pacing: chapters 1-14 are written
   entirely in hiragana/katakana (no kanji, no
   `reading` field). Kanji (always with furigana
   in `reading`) is phased back in from chapter 15
   onward. Like a beginners' textbook, those
   kana-only lines put a space after each phrase
   (分かち書き: "わたしは ラキブです。") so a new
   reader can see where words end.

   Shape: { id, title, stories: [ { title,
   paragraphs: [ { jp, reading, en, bn } ] },
   { ...second story } ] }.

   Only N5 has content so far — N4-N1 stay
   empty/locked, same convention as the rest of
   the site.
========================================== */

const storiesData = {

    n5: {
        chapters: [
            {
                id: "greetings-self-intro-numbers",
                title: "Introductions, People & Numbers",
                stories: [
                    {
                        title: "わたしの クラス",
                        paragraphs: [
                            { jp: "わたしは ラキブです。バングラデシュじんです。にほんごがっこうの がくせいです。にじゅういっさいです。", en: "I'm Rakib. I'm from Bangladesh. I'm a student at a Japanese-language school. I'm twenty-one.", bn: "আমি রাকিব। আমি বাংলাদেশি। জাপানি ভাষা স্কুলের ছাত্র। আমার বয়স একুশ।", ne: "म राकिब हुँ। म बंगलादेशी हुँ। जापानी भाषा विद्यालयको विद्यार्थी हुँ। म एक्काइस वर्षको हुँ।" },
                            { jp: "ビカシュさんは わたしの ともだちです。ネパールじんです。ビカシュさんも がくせいです。", en: "Bikash is my friend. He's Nepali. Bikash is a student too.", bn: "বিকাশ আমার বন্ধু। সে নেপালি। বিকাশও ছাত্র।", ne: "बिकास मेरो साथी हो। ऊ नेपाली हो। बिकास पनि विद्यार्थी हो।" },
                            { jp: "たなかさんは にほんごの せんせいです。にほんじんです。がくせいじゃ ありません。", en: "Ms. Tanaka is our Japanese teacher. She's Japanese. She isn't a student.", bn: "তানাকা সান জাপানি ভাষার শিক্ষক। উনি জাপানি। উনি ছাত্র নন।", ne: "तानाकाजी जापानी भाषाको शिक्षक हुनुहुन्छ। उहाँ जापानी हुनुहुन्छ। उहाँ विद्यार्थी होइन।" }
                        ]
                    }
                ]
            },
            {
                id: "family-desu",
                title: "Things Around Us",
                stories: [
                    {
                        title: "わたしの かばん",
                        paragraphs: [
                            { jp: "これは わたしの かばんです。にほんの かばんじゃ ありません。バングラデシュの かばんです。", en: "This is my bag. It isn't a Japanese bag. It's a Bangladeshi bag.", bn: "এটা আমার ব্যাগ। জাপানের ব্যাগ না। বাংলাদেশের ব্যাগ।", ne: "यो मेरो झोला हो। जापानको झोला होइन। बंगलादेशको झोला हो।" },
                            { jp: "これは にほんごの ほんです。それは わたしの じしょです。あの かさも わたしのです。", en: "This is a Japanese book. That is my dictionary. That umbrella over there is mine too.", bn: "এটা জাপানি ভাষার বই। ওটা আমার অভিধান। ওই ছাতাটাও আমার।", ne: "यो जापानी भाषाको किताब हो। त्यो मेरो शब्दकोश हो। उ त्यो छाता पनि मेरो हो।" },
                            { jp: "この ボールペンは わたしのじゃ ありません。ビカシュさんのです。", en: "This ballpoint pen isn't mine. It's Bikash's.", bn: "এই বলপেনটা আমার না। বিকাশের।", ne: "यो डटपेन मेरो होइन। बिकासको हो।" }
                        ]
                    }
                ]
            },
            {
                id: "daily-routine-time-dates",
                title: "Places, Floors & Prices",
                stories: [
                    {
                        title: "わたしの がっこう",
                        paragraphs: [
                            { jp: "ここは わたしの にほんごがっこうです。きょうしつは さんがいです。", en: "This is my Japanese-language school. The classroom is on the third floor.", bn: "এটা আমার জাপানি ভাষা স্কুল। ক্লাসরুম তিনতলায়।", ne: "यो मेरो जापानी भाषा विद्यालय हो। कक्षाकोठा तेस्रो तलामा छ।" },
                            { jp: "じむしょは いっかいです。しょくどうは ちかいっかいです。トイレは あそこです。", en: "The office is on the ground floor. The cafeteria is in the basement. The toilet is over there.", bn: "অফিস নিচতলায়। ক্যান্টিন বেসমেন্টে। টয়লেট ওখানে।", ne: "कार्यालय भुइँ तलामा छ। क्यान्टिन भूमिगत तलामा छ। शौचालय उता छ।" },
                            { jp: "しょくどうの カレーは さんびゃくごじゅうえんです。コーヒーは ひゃくえんです。", en: "Curry in the cafeteria is 350 yen. Coffee is 100 yen.", bn: "ক্যান্টিনে কারি তিনশ পঞ্চাশ ইয়েন। কফি একশ ইয়েন।", ne: "क्यान्टिनमा करी तीन सय पचास येन हो। कफी सय येन हो।" }
                        ]
                    }
                ]
            },
            {
                id: "adjectives-comparison",
                title: "Time, Days & Daily Verbs",
                stories: [
                    {
                        title: "ラキブさんの いちにち",
                        paragraphs: [
                            { jp: "ラキブさんは まいあさ ごじはんに おきます。ろくじから しちじまで べんきょうします。", en: "Rakib gets up at 5:30 every morning. He studies from six to seven.", bn: "রাকিব প্রতিদিন সকাল সাড়ে পাঁচটায় ওঠে। ছয়টা থেকে সাতটা পর্যন্ত পড়ে।", ne: "राकिब हरेक बिहान साढे पाँच बजे उठ्छन्। छ बजेदेखि सात बजेसम्म पढ्छन्।" },
                            { jp: "がっこうは くじから じゅうにじまでです。ごごは いちじから ごじまで はたらきます。", en: "School is from nine to twelve. In the afternoon he works from one to five.", bn: "স্কুল নয়টা থেকে বারোটা পর্যন্ত। বিকেলে একটা থেকে পাঁচটা পর্যন্ত কাজ করে।", ne: "विद्यालय नौ बजेदेखि बाह्र बजेसम्म हुन्छ। दिउँसो एक बजेदेखि पाँच बजेसम्म काम गर्छन्।" },
                            { jp: "きのうは にちようびでした。ラキブさんは はたらきませんでした。よく やすみました。", en: "Yesterday was Sunday. Rakib didn't work. He rested well.", bn: "গতকাল রবিবার ছিল। রাকিব কাজ করেনি। ভালো করে বিশ্রাম নিয়েছে।", ne: "हिजो आइतबार थियो। राकिबले काम गरेनन्। राम्ररी आराम गरे।" }
                        ]
                    }
                ]
            },
            {
                id: "school-requests-rules",
                title: "Going & Coming: Transport and Dates",
                stories: [
                    {
                        title: "はじめての おおさか",
                        paragraphs: [
                            { jp: "せんしゅうの どようび、ラキブさんは はじめて おおさかへ いきました。", en: "Last Saturday, Rakib went to Osaka for the first time.", bn: "গত শনিবার রাকিব প্রথমবার ওসাকা গিয়েছিল।", ne: "गत शनिबार राकिब पहिलो पटक ओसाका गए।" },
                            { jp: "ビカシュさんと いきました。しんかんせんで いきました。", en: "He went with Bikash. They went by bullet train.", bn: "বিকাশের সাথে গিয়েছিল। শিনকানসেনে করে গিয়েছিল।", ne: "बिकाससँग गए। सिन्कान्सेनमा गए।" },
                            { jp: "よるの くじに とうきょうへ かえりました。らいげつは きょうとへ いきます。", en: "They came back to Tokyo at nine at night. Next month he'll go to Kyoto.", bn: "রাত নয়টায় টোকিওতে ফিরেছে। আগামী মাসে কিয়োটো যাবে।", ne: "राति नौ बजे टोकियो फर्के। अर्को महिना क्योटो जान्छन्।" }
                        ]
                    }
                ]
            },
            {
                id: "hobbies-skills-ability",
                title: "Food, Drink & Everyday Actions",
                stories: [
                    {
                        title: "にちようびの ごご",
                        paragraphs: [
                            { jp: "にちようび、ラキブさんは こうえんで ともだちと サッカーを しました。", en: "On Sunday, Rakib played football with friends in the park.", bn: "রবিবার রাকিব পার্কে বন্ধুদের সাথে ফুটবল খেলেছে।", ne: "आइतबार राकिबले पार्कमा साथीहरूसँग फुटबल खेले।" },
                            { jp: "それから、えきの ちかくの レストランで ひるごはんを たべました。ラキブさんは カレーを たべました。ビカシュさんは ラーメンを たべました。", en: "Then they had lunch at a restaurant near the station. Rakib had curry. Bikash had ramen.", bn: "তারপর স্টেশনের কাছের রেস্টুরেন্টে দুপুরের খাবার খেয়েছে। রাকিব কারি খেয়েছে। বিকাশ রামেন খেয়েছে।", ne: "त्यसपछि स्टेसन नजिकको रेस्टुरेन्टमा दिउँसोको खाना खाए। राकिबले करी खाए। बिकासले रामेन खाए।" },
                            { jp: "ビカシュさん：「あした、いっしょに としょかんで べんきょうしませんか。」ラキブさん：「ええ、べんきょうしましょう。」", en: "Bikash: \"Shall we study together at the library tomorrow?\" Rakib: \"Yes, let's.\"", bn: "বিকাশ: \"কাল একসাথে লাইব্রেরিতে পড়বে?\" রাকিব: \"হ্যাঁ, পড়ি চলো।\"", ne: "बिकास: \"भोलि सँगै पुस्तकालयमा पढौं?\" राकिब: \"हुन्छ, पढौं।\"" }
                        ]
                    }
                ]
            },
            {
                id: "home-furniture-existence",
                title: "Family, Tools, Giving & Receiving",
                stories: [
                    {
                        title: "ははの ひ",
                        paragraphs: [
                            { jp: "きのうは ははの ひでした。ラキブさんは バングラデシュの ははに でんわを かけました。", en: "Yesterday was Mother's Day. Rakib phoned his mother in Bangladesh.", bn: "গতকাল ছিল মা দিবস। রাকিব বাংলাদেশে মাকে ফোন করেছে।", ne: "हिजो आमाको दिन थियो। राकिबले बंगलादेशमा आमालाई फोन गरे।" },
                            { jp: "ラキブさんは インターネットで ははに はなを おくりました。", en: "Rakib sent his mother flowers over the internet.", bn: "রাকিব ইন্টারনেটে মাকে ফুল পাঠিয়েছে।", ne: "राकिबले इन्टरनेटबाट आमालाई फूल पठाए।" },
                            { jp: "ラキブさんも ははに てがみを もらいました。てがみは ベンガルごです。ラキブさんは もう へんじを かきました。", en: "Rakib also got a letter from his mother. It's in Bengali. He has already written a reply.", bn: "রাকিবও মায়ের কাছ থেকে চিঠি পেয়েছে। চিঠিটা বাংলায়। রাকিব ইতিমধ্যে উত্তর লিখে ফেলেছে।", ne: "राकिबले पनि आमाबाट चिठी पाए। चिठी बंगाली भाषामा छ। राकिबले जवाफ लेखिसके।" }
                        ]
                    }
                ]
            },
            {
                id: "objects-places-demonstratives",
                title: "Describing Things: Adjectives & Colours",
                stories: [
                    {
                        title: "わたしの まち",
                        paragraphs: [
                            { jp: "わたしの まちは ちいさいですが、とても きれいです。", en: "My town is small, but it's very clean.", bn: "আমার শহর ছোট, কিন্তু খুব পরিষ্কার।", ne: "मेरो सहर सानो छ, तर धेरै सफा छ।" },
                            { jp: "えきの まえの スーパーは やすいです。でも、あまり おおきくないです。", en: "The supermarket in front of the station is cheap. But it's not very big.", bn: "স্টেশনের সামনের সুপারমার্কেটে দাম কম। তবে খুব একটা বড় না।", ne: "स्टेसनअगाडिको सुपरमार्केट सस्तो छ। तर त्यति ठूलो छैन।" },
                            { jp: "まちの ひとは とても しんせつです。ふゆは さむいですが、なつは あまり あつくないです。いい まちです。", en: "The people here are very kind. Winter is cold, but summer isn't very hot. It's a nice town.", bn: "শহরের মানুষ খুব ভালো। শীতকালে ঠান্ডা, কিন্তু গরমকালে খুব একটা গরম না। ভালো শহর।", ne: "सहरका मानिस धेरै दयालु छन्। जाडो चिसो हुन्छ, तर गर्मी त्यति तातो हुँदैन। राम्रो सहर हो।" }
                        ]
                    }
                ]
            },
            {
                id: "shopping-money-clothing",
                title: "Likes, Skills & Hobbies",
                stories: [
                    {
                        title: "ビカシュさんの りょうり",
                        paragraphs: [
                            { jp: "ビカシュさんは りょうりが すきです。ネパールりょうりが じょうずです。", en: "Bikash likes cooking. He's good at Nepali food.", bn: "বিকাশ রান্না করতে পছন্দ করে। নেপালি রান্নায় দক্ষ।", ne: "बिकासलाई खाना पकाउन मन पर्छ। नेपाली खाना पकाउन सिपालु छ।" },
                            { jp: "ラキブさんは りょうりが へたです。でも、ビカシュさんの モモが だいすきです。", en: "Rakib is bad at cooking. But he loves Bikash's momo.", bn: "রাকিব রান্নায় কাঁচা। তবে বিকাশের মোমো খুব পছন্দ করে।", ne: "राकिब खाना पकाउनमा कमजोर छन्। तर बिकासको मःम धेरै मन पराउँछन्।" },
                            { jp: "ビカシュさんは にほんの うたが よく わかりますから、ときどき カラオケへ いきます。ラキブさんは うたが あまり わかりません。", en: "Bikash understands Japanese songs well, so he sometimes goes to karaoke. Rakib doesn't understand songs very well.", bn: "বিকাশ জাপানি গান ভালো বোঝে, তাই মাঝে মাঝে কারাওকে যায়। রাকিব গান খুব একটা বোঝে না।", ne: "बिकास जापानी गीत राम्ररी बुझ्छ, त्यसैले कहिलेकाहीँ कराओके जान्छ। राकिब गीत त्यति बुझ्दैनन्।" }
                        ]
                    }
                ]
            },
            {
                id: "getting-around-time-sequencing",
                title: "Home, Places & Position",
                stories: [
                    {
                        title: "わたしの へや",
                        paragraphs: [
                            { jp: "わたしの へやは アパートの にかいに あります。へやに つくえや ベッドや ほんだなが あります。", en: "My room is on the second floor of the apartment building. In it there's a desk, a bed, a bookshelf and so on.", bn: "আমার ঘর অ্যাপার্টমেন্টের দোতলায়। ঘরে টেবিল, খাট, বইয়ের তাক এসব আছে।", ne: "मेरो कोठा अपार्टमेन्टको दोस्रो तलामा छ। कोठामा टेबल, खाट, किताबको दराज आदि छन्।" },
                            { jp: "つくえの うえに パソコンが あります。ベッドの したに かばんが あります。", en: "There's a computer on the desk. There's a bag under the bed.", bn: "টেবিলের উপর কম্পিউটার আছে। খাটের নিচে ব্যাগ আছে।", ne: "टेबलमाथि कम्प्युटर छ। खाटमुनि झोला छ।" },
                            { jp: "まどの そとに さくらの きが あります。きの うえに ちいさい とりが います。", en: "Outside the window there's a cherry tree. There's a small bird in the tree.", bn: "জানালার বাইরে একটা চেরি গাছ আছে। গাছের উপর একটা ছোট পাখি আছে।", ne: "झ्यालबाहिर चेरीको रूख छ। रूखमाथि सानो चरा छ।" }
                        ]
                    },
                    {
                        title: "ゆうめいな ねこ",
                        paragraphs: [
                            { jp: "この まちに ゆうめいな ねこが います。とても きれいな ねこです。えきの まえに います。", en: "There's a famous cat in this town. A very pretty cat. It's in front of the station.", bn: "এই শহরে একটা বিখ্যাত বিড়াল আছে। খুব সুন্দর বিড়াল। স্টেশনের সামনে থাকে।", ne: "यो सहरमा एउटा प्रसिद्ध बिरालो छ। धेरै राम्रो बिरालो। त्यो स्टेसनअगाडि हुन्छ।" },
                            { jp: "あの ねこは どんな ねこですか。とても やさしい ねこです。", en: "What kind of cat is it? A very gentle cat.", bn: "বিড়ালটা কেমন? খুব শান্ত, আদুরে বিড়াল।", ne: "कस्तो बिरालो हो? धेरै शान्त बिरालो।" },
                            { jp: "こどもたちは その ねこが すきです。にぎやかな えきですが、ねこは いつも しずかです。", en: "The children love that cat. It's a busy station, but the cat is always calm.", bn: "বাচ্চারা সেই বিড়ালটাকে পছন্দ করে। স্টেশনটা প্রাণবন্ত হলেও বিড়ালটা সবসময় শান্ত।", ne: "बच्चाहरूलाई त्यो बिरालो धेरै मन पर्छ। स्टेसनमा चहलपहल हुन्छ, तर बिरालो सधैं शान्त हुन्छ।" }
                        ]
                    }
                ]
            },
            {
                id: "transportation-directions-movement",
                title: "Counting, Quantities & Fruit",
                stories: [
                    {
                        title: "わたしの かぞく",
                        paragraphs: [
                            { jp: "わたしの かぞくは ろくにんです。ちちと ははと、あにが ふたりと、いもうとが ひとり います。", en: "There are six people in my family: my father, my mother, two older brothers and one younger sister.", bn: "আমার পরিবারে ছয়জন। বাবা, মা, দুই বড় ভাই আর এক ছোট বোন।", ne: "मेरो परिवारमा छ जना छन्। बुबा, आमा, दुई दाइ र एउटी बहिनी।" },
                            { jp: "いえに ねこも にひき います。くろい ねこと、しろい ねこです。", en: "We also have two cats at home: a black cat and a white cat.", bn: "বাড়িতে দুটো বিড়ালও আছে। একটা কালো, একটা সাদা।", ne: "घरमा दुईवटा बिरालो पनि छन्। एउटा कालो र एउटा सेतो।" },
                            { jp: "わたしは いちねんに いっかい くにへ かえります。ひこうきで ろくじかんぐらい かかります。", en: "I go back to my country once a year. It takes about six hours by plane.", bn: "আমি বছরে একবার দেশে যাই। প্লেনে ছয় ঘণ্টার মতো লাগে।", ne: "म वर्षमा एकपटक देश जान्छु। हवाईजहाजमा छ घण्टा जति लाग्छ।" }
                        ]
                    },
                    {
                        title: "ラキブさんの しょくせいかつ",
                        paragraphs: [
                            { jp: "ラキブさんは まいあさ、パンと たまごを たべます。ぎゅうにゅうも のみます。", en: "Every morning, Rakib eats bread and eggs. He also drinks milk.", bn: "রাকিব প্রতি সকালে রুটি আর ডিম খায়। দুধও খায়।", ne: "हरेक बिहान राकिब रोटी र अण्डा खान्छन्। दूध पनि पिउँछन्।" },
                            { jp: "ひるごはんは サンドイッチと くだものだけです。にくは いっしゅうかんに にかいだけ たべます。", en: "For lunch it's just a sandwich and fruit. He eats meat only twice a week.", bn: "দুপুরে শুধু স্যান্ডউইচ আর ফল। মাংস সপ্তাহে মাত্র দুবার খায়।", ne: "दिउँसोको खानामा स्यान्डविच र फलफूल मात्र। मासु हप्तामा दुई पटक मात्र खान्छन्।" },
                            { jp: "やさいと さかなが すきです。おさけは ぜんぜん のみません。アイスクリームが だいすきです。", en: "He likes vegetables and fish. He doesn't drink alcohol at all. He loves ice cream.", bn: "সবজি আর মাছ পছন্দ করে। মদ একেবারেই খায় না। আইসক্রিম খুব পছন্দ করে।", ne: "उनलाई तरकारी र माछा मन पर्छ। रक्सी पटक्कै पिउँदैनन्। आइसक्रिम धेरै मन पर्छ।" }
                        ]
                    }
                ]
            },
            {
                id: "everyday-actions-howto",
                title: "Seasons, Weather & Travel",
                stories: [
                    {
                        title: "ダッカと とうきょう",
                        paragraphs: [
                            { jp: "きょねんの なつは とても あつかったです。ダッカは とうきょうより あついです。", en: "Last summer was very hot. Dhaka is hotter than Tokyo.", bn: "গত বছর গরমকাল খুব গরম ছিল। ঢাকা টোকিওর চেয়ে বেশি গরম।", ne: "गत वर्षको गर्मी धेरै तातो थियो। ढाका टोकियोभन्दा तातो छ।" },
                            { jp: "でも、とうきょうの ふゆは ダッカより ずっと さむいです。ゆきも ふります。", en: "But Tokyo's winter is much colder than Dhaka's. It even snows.", bn: "তবে টোকিওর শীত ঢাকার চেয়ে অনেক ঠান্ডা। বরফও পড়ে।", ne: "तर टोकियोको जाडो ढाकाभन्दा धेरै चिसो हुन्छ। हिउँ पनि पर्छ।" },
                            { jp: "ラキブさんは きせつの なかで、はるが いちばん すきです。さくらが とても きれいですから。", en: "Of all the seasons, Rakib likes spring best, because the cherry blossoms are so beautiful.", bn: "সব ঋতুর মধ্যে রাকিব বসন্ত সবচেয়ে পছন্দ করে, কারণ চেরি ফুল খুব সুন্দর।", ne: "सबै ऋतुमध्ये राकिबलाई वसन्त सबैभन्दा मन पर्छ, किनकि चेरी फूल धेरै सुन्दर हुन्छ।" }
                        ]
                    }
                ]
            },
            {
                id: "describing-people-things",
                title: "Town, Shops & Eating Out",
                stories: [
                    {
                        title: "あたらしい パソコンが ほしいです",
                        paragraphs: [
                            { jp: "ラキブさんは あたらしい パソコンが ほしいです。いまの パソコンは ふるいですから。", en: "Rakib wants a new computer, because his current one is old.", bn: "রাকিব একটা নতুন কম্পিউটার চায়। কারণ এখনকারটা পুরনো।", ne: "राकिबलाई नयाँ कम्प्युटर चाहिएको छ, किनकि अहिलेको पुरानो भयो।" },
                            { jp: "にちようび、あきはばらへ パソコンを みに いきました。", en: "On Sunday he went to Akihabara to look at computers.", bn: "রবিবার আকিহাবারায় কম্পিউটার দেখতে গিয়েছিল।", ne: "आइतबार अकिहाबारा कम्प्युटर हेर्न गए।" },
                            { jp: "でも、パソコンは たかかったです。ラキブさんは アルバイトの おかねで、らいげつ かいたいです。", en: "But the computers were expensive. He wants to buy one next month with his part-time pay.", bn: "কিন্তু কম্পিউটার দামি ছিল। রাকিব পার্ট-টাইম কাজের টাকা দিয়ে আগামী মাসে কিনতে চায়।", ne: "तर कम्प्युटर महँगो थियो। राकिब अर्को महिना पार्टटाइम कामको पैसाले किन्न चाहन्छन्।" }
                        ]
                    }
                ]
            },
            {
                id: "weather-seasons-reasons",
                title: "Requests & Actions (て-Form)",
                stories: [
                    {
                        title: "あさの えき",
                        paragraphs: [
                            { jp: "いま、あさの しちじです。えきに ひとが たくさん います。みんな いそいで います。", en: "It's seven in the morning. There are lots of people at the station. Everyone is in a hurry.", bn: "এখন সকাল সাতটা। স্টেশনে অনেক মানুষ। সবাই তাড়াহুড়ো করছে।", ne: "अहिले बिहानको सात बजेको छ। स्टेसनमा धेरै मानिस छन्। सबै हतारमा छन्।" },
                            { jp: "ラキブさんは でんしゃを まって います。アナウンス：「きいろい せんの うちがわで まって ください。」", en: "Rakib is waiting for the train. Announcement: \"Please wait behind the yellow line.\"", bn: "রাকিব ট্রেনের জন্য অপেক্ষা করছে। ঘোষণা: \"হলুদ লাইনের ভেতরে অপেক্ষা করুন।\"", ne: "राकिब रेल पर्खिरहेका छन्। सूचना: \"कृपया पहेंलो रेखाभित्र पर्खनुहोस्।\"" },
                            { jp: "でんしゃが きました。ラキブさんは でんしゃの なかで にほんごの ほんを よんで います。", en: "The train came. Rakib is reading a Japanese book on the train.", bn: "ট্রেন এসেছে। রাকিব ট্রেনে বসে জাপানি বই পড়ছে।", ne: "रेल आयो। राकिब रेलभित्र जापानी किताब पढिरहेका छन्।" }
                        ]
                    },
                    {
                        title: "あめが ふって います",
                        paragraphs: [
                            { jp: "そとは あめが ふって います。かぜも つよいです。", en: "It's raining outside. The wind is strong too.", bn: "বাইরে বৃষ্টি হচ্ছে। বাতাসও জোরে বইছে।", ne: "बाहिर पानी परिरहेको छ। हावा पनि जोडले चलिरहेको छ।" },
                            { jp: "たなかさん：「かさを かしましょうか。」", en: "Tanaka: \"Shall I lend you an umbrella?\"", bn: "তানাকা: \"একটা ছাতা দেব?\"", ne: "तानाका: \"छाता दिऊँ?\"" },
                            { jp: "ラキブさん：「はい、おねがいします。」ラキブさんは たなかさんの かさを かりました。", en: "Rakib: \"Yes, please.\" Rakib borrowed Tanaka's umbrella.", bn: "রাকিব: \"হ্যাঁ, দাও।\" রাকিব তানাকার ছাতা ধার নিল।", ne: "राकिब: \"हुन्छ, कृपया।\" राकिबले तानाकाको छाता सापट लिए।" }
                        ]
                    }
                ]
            },
            {
                id: "food-drink-frequency",
                title: "Living, Working & Rules",
                stories: [
                    {
                        title: "アパートのルール",
                        paragraphs: [
                            { jp: "ラキブさんはさくら町に住んでいます。アパートの二階に住んでいます。", reading: "ラキブさんはさくらちょうにすんでいます。アパートのにかいにすんでいます。", en: "Rakib lives in Sakura Town. He lives on the second floor of an apartment building.", bn: "রাকিব সাকুরা এলাকায় থাকে। অ্যাপার্টমেন্টের দোতলায় থাকে।", ne: "राकिब साकुरा टोलमा बस्छन्। अपार्टमेन्टको दोस्रो तलामा बस्छन्।" },
                            { jp: "このアパートでペットを飼ってはいけません。夜十時から大きい音で音楽を聞いてはいけません。", reading: "このアパートでペットをかってはいけません。よるじゅうじからおおきいおとでおんがくをきいてはいけません。", en: "Pets aren't allowed in this building. After 10 p.m. you mustn't play loud music.", bn: "এই অ্যাপার্টমেন্টে পোষা প্রাণী রাখা যায় না। রাত দশটার পর জোরে গান শোনা যায় না।", ne: "यो अपार्टमेन्टमा घरपालुवा जनावर पाल्न पाइँदैन। राति दस बजेपछि ठूलो आवाजमा गीत सुन्न पाइँदैन।" },
                            { jp: "でも、ベランダで野菜を作ってもいいです。ラキブさんはベランダでトマトを作っています。", reading: "でも、ベランダでやさいをつくってもいいです。ラキブさんはベランダでトマトをつくっています。", en: "But you may grow vegetables on the balcony. Rakib is growing tomatoes on his.", bn: "তবে বারান্দায় সবজি চাষ করা যায়। রাকিব বারান্দায় টমেটো চাষ করছে।", ne: "तर बार्दलीमा तरकारी उमार्न मिल्छ। राकिब बार्दलीमा गोलभेडा उमार्दै छन्।" }
                        ]
                    }
                ]
            },
            {
                id: "gifts-presents-wants",
                title: "Body Description & Daily Steps",
                stories: [
                    {
                        title: "日曜日の朝",
                        paragraphs: [
                            { jp: "日曜日、ラキブさんは七時に起きて、シャワーを浴びて、朝ご飯を食べました。", reading: "にちようび、ラキブさんはしちじにおきて、シャワーをあびて、あさごはんをたべました。", en: "On Sunday, Rakib got up at seven, took a shower and had breakfast.", bn: "রবিবার রাকিব সাতটায় উঠে, গোসল করে, সকালের নাস্তা খেয়েছে।", ne: "आइतबार राकिब सात बजे उठे, नुहाए र बिहानको खाना खाए।" },
                            { jp: "洗濯をしてから、スーパーへ買い物に行きました。スーパーは安くて、便利です。", reading: "せんたくをしてから、スーパーへかいものにいきました。スーパーはやすくて、べんりです。", en: "After doing the laundry, he went shopping at the supermarket. It's cheap and convenient.", bn: "কাপড় ধোয়ার পর সুপারমার্কেটে বাজার করতে গেছে। সুপারমার্কেটটা সস্তা আর সুবিধাজনক।", ne: "लुगा धोएपछि सुपरमार्केट किनमेल गर्न गए। सुपरमार्केट सस्तो र सजिलो छ।" },
                            { jp: "午後は友達に会って、公園を散歩しました。夜は早く寝ました。", reading: "ごごはともだちにあって、こうえんをさんぽしました。よるははやくねました。", en: "In the afternoon he met a friend and walked in the park. He went to bed early that night.", bn: "বিকেলে বন্ধুর সাথে দেখা করে পার্কে হাঁটাহাঁটি করেছে। রাতে তাড়াতাড়ি ঘুমিয়েছে।", ne: "दिउँसो साथीलाई भेटेर पार्कमा घुमे। राति चाँडै सुते।" }
                        ]
                    },
                    {
                        title: "公園への道",
                        paragraphs: [
                            { jp: "どようび、ともだちと こうえんへ いきました。でんしゃに のって、それから バスに のりかえました。", en: "On Saturday, I went to the park with a friend. We rode the train, then changed to a bus.", bn: "শনিবার বন্ধুর সাথে পার্কে গেলাম। ট্রেনে চড়ে, তারপর বাসে বদলালাম।", ne: "शनिबार म साथीसँग पार्क गएँ। हामी रेल चढ्यौं, त्यसपछि बस फेर्यौं।" },
                            { jp: "こうさてんで しんごうを まって、みちを わたりました。かどを まがって、こうえんに つきました。", en: "We waited for the light at the intersection and crossed the road. We turned the corner and arrived at the park.", bn: "মোড়ে সিগন্যালের জন্য অপেক্ষা করে রাস্তা পার হলাম। কোণে ঘুরে পার্কে পৌঁছালাম।", ne: "चोकमा बत्ती पर्खेर बाटो काट्यौं। मोड घुमेर पार्क पुग्यौं।" },
                            { jp: "こうえんで サッカーを しました。しゃしんも とりました。とても たのしかったです。", en: "At the park we played soccer. We took photos too. It was very fun.", bn: "পার্কে ফুটবল খেললাম। ছবিও তুললাম। খুব মজা হয়েছিল।", ne: "पार्कमा हामीले फुटबल खेल्यौं। फोटो पनि खिच्यौं। धेरै रमाइलो भयो।" }
                        ]
                    },
                    {
                        title: "四つの季節",
                        paragraphs: [
                            { jp: "この くにには よっつの きせつが あります。はる、なつ、あき、ふゆです。", en: "This country has four seasons: spring, summer, autumn, and winter.", bn: "এই দেশে চারটা ঋতু আছে। বসন্ত, গ্রীষ্ম, শরৎ আর শীত।", ne: "यो देशमा चार ऋतु छन्: वसन्त, गर्मी, शरद र जाडो।" },
                            { jp: "はるは あたたかくて、はなが さきます。なつは あつくて、あめが よく ふります。", en: "Spring is warm and flowers bloom. Summer is hot and it rains often.", bn: "বসন্তে গরম আর ফুল ফোটে। গ্রীষ্মে গরম আর প্রায়ই বৃষ্টি হয়।", ne: "वसन्तमा न्यानो हुन्छ र फूल फुल्छन्। गर्मीमा गर्मी हुन्छ र प्रायः पानी पर्छ।" },
                            { jp: "あきは すずしくて、すごしやすいです。ふゆは さむくて、ゆきが たくさん ふります。", en: "Autumn is cool and comfortable. Winter is cold and there's a lot of snow.", bn: "শরৎ ঠান্ডা আর আরামদায়ক। শীতে ঠান্ডা আর প্রচুর তুষার পড়ে।", ne: "शरदमा शीतल र आरामदायी हुन्छ। जाडोमा चिसो हुन्छ र धेरै हिउँ पर्छ।" }
                        ]
                    }
                ]
            },
            {
                id: "giving-lending-events",
                title: "Health & Things You Must Do",
                stories: [
                    {
                        title: "ごみの出し方",
                        paragraphs: [
                            { jp: "日本ではごみを分けなければなりません。燃えるごみと燃えないごみがあります。", reading: "にほんではごみをわけなければなりません。もえるごみともえないごみがあります。", en: "In Japan you have to sort your rubbish. There is burnable and non-burnable rubbish.", bn: "জাপানে ময়লা আলাদা করে ফেলতে হয়। পোড়ানো যায় এমন আর পোড়ানো যায় না এমন ময়লা আছে।", ne: "जापानमा फोहोर छुट्याउनुपर्छ। जल्ने फोहोर र नजल्ने फोहोर हुन्छ।" },
                            { jp: "燃えるごみは月曜日と木曜日です。朝八時までに出さなければなりません。", reading: "もえるごみはげつようびともくようびです。あさはちじまでにださなければなりません。", en: "Burnable rubbish goes out on Mondays and Thursdays. You must put it out by 8 a.m.", bn: "পোড়ানো যায় এমন ময়লা সোম আর বৃহস্পতিবার। সকাল আটটার মধ্যে বের করতে হবে।", ne: "जल्ने फोहोर सोमबार र बिहीबार हो। बिहान आठ बजेभित्र निकाल्नुपर्छ।" },
                            { jp: "前の日の夜に出さないでください。カラスが来ますから。ラキブさんは最初は大変でしたが、今は大丈夫です。", reading: "まえのひのよるにださないでください。カラスがきますから。ラキブさんはさいしょはたいへんでしたが、いまはだいじょうぶです。", en: "Don't put it out the night before, because crows come. It was hard for Rakib at first, but now he's fine.", bn: "আগের রাতে বের করবেন না, কারণ কাক আসে। শুরুতে রাকিবের কষ্ট হয়েছিল, কিন্তু এখন ঠিক আছে।", ne: "अघिल्लो रात नराख्नुहोस्, किनकि कागहरू आउँछन्। सुरुमा राकिबलाई गाह्रो भयो, तर अहिले ठिक छ।" }
                        ]
                    },
                    {
                        title: "風邪をひきました",
                        paragraphs: [
                            { jp: "ラキブさんは風邪をひきました。熱があって、頭が痛いです。", reading: "ラキブさんはかぜをひきました。ねつがあって、あたまがいたいです。", en: "Rakib caught a cold. He has a fever and a headache.", bn: "রাকিবয়ের ঠান্ডা লেগেছে। জ্বর আছে আর মাথা ব্যথা।", ne: "राकिबलाई रुघा लाग्यो। ज्वरो आएको छ र टाउको दुखेको छ।" },
                            { jp: "田中さんが薬を持って来ました。田中さん：「お風呂に入らないでください。」", reading: "たなかさんがくすりをもってきました。たなかさん：「おふろにはいらないでください。」", en: "Tanaka brought medicine. Tanaka: \"Please don't take a bath.\"", bn: "তানাকা ওষুধ নিয়ে এল। তানাকা: \"গোসল কোরো না।\"", ne: "तानाकाले औषधि ल्याए। तानाका: \"कृपया ननुहाउनुहोस्।\"" },
                            { jp: "ラキブさんは早く寝ました。次の日、体はもう大丈夫でした。", reading: "ラキブさんははやくねました。つぎのひ、からだはもうだいじょうぶでした。", en: "Rakib went to sleep early. The next day, his body was already fine.", bn: "রাকিব তাড়াতাড়ি ঘুমিয়ে পড়ল। পরদিন শরীর ঠিক হয়ে গেল।", ne: "राकिब चाँडै सुते। भोलिपल्ट उनको शरीर ठीक भइसकेको थियो।" }
                        ]
                    }
                ]
            },
            {
                id: "body-health-resultant-states",
                title: "Abilities, Hobbies & Workplace",
                stories: [
                    {
                        title: "ビカシュさんの夢",
                        paragraphs: [
                            { jp: "ビカシュさんの趣味は写真を撮ることです。ネパールの山の写真がたくさんあります。", reading: "ビカシュさんのしゅみはしゃしんをとることです。ネパールのやまのしゃしんがたくさんあります。", en: "Bikash's hobby is taking photos. He has lots of photos of Nepal's mountains.", bn: "বিকাশের শখ ছবি তোলা। ওর কাছে নেপালের পাহাড়ের অনেক ছবি আছে।", ne: "बिकासको सोख फोटो खिच्नु हो। उसँग नेपालका हिमालका धेरै फोटो छन्।" },
                            { jp: "ビカシュさんは日本語を話すことができます。でも、漢字を読むことはまだあまりできません。", reading: "ビカシュさんはにほんごをはなすことができます。でも、かんじをよむことはまだあまりできません。", en: "Bikash can speak Japanese. But he still can't read kanji very well.", bn: "বিকাশ জাপানি বলতে পারে। তবে কাঞ্জি পড়া এখনো খুব একটা পারে না।", ne: "बिकास जापानी बोल्न सक्छ। तर खान्जी पढ्न अझै त्यति सक्दैन।" },
                            { jp: "寝る前に、毎晩三十分漢字を勉強します。いつか日本で写真の仕事がしたいです。", reading: "ねるまえに、まいばんさんじゅっぷんかんじをべんきょうします。いつかにほんでしゃしんのしごとがしたいです。", en: "Every night before bed, he studies kanji for thirty minutes. One day he wants to work as a photographer in Japan.", bn: "প্রতিরাতে ঘুমানোর আগে ত্রিশ মিনিট কাঞ্জি পড়ে। একদিন জাপানে ছবির কাজ করতে চায়।", ne: "हरेक राति सुत्नुअघि तीस मिनेट खान्जी पढ्छ। एक दिन जापानमा फोटोको काम गर्न चाहन्छ।" }
                        ]
                    },
                    {
                        title: "はしの使い方",
                        paragraphs: [
                            { jp: "にほんりょうりは だいたい はしで たべます。はしの つかいかたは むずかしいですが、ラキブさんは まいにち れんしゅうします。", en: "Japanese food is usually eaten with chopsticks. Using chopsticks is difficult, but Rakib practices every day.", bn: "জাপানি খাবার সাধারণত চপস্টিক দিয়ে খাওয়া হয়। চপস্টিক ব্যবহার করা কঠিন, তবে রাকিব প্রতিদিন অনুশীলন করে।", ne: "जापानी खाना प्रायः चपस्टिकले खाइन्छ। चपस्टिक चलाउन गाह्रो छ, तर राकिब हरेक दिन अभ्यास गर्छन्।" },
                            { jp: "たなかさんは ラキブさんに はしの つかいかたを おしえました。", en: "Tanaka taught Rakib how to use chopsticks.", bn: "তানাকা রাকিবকে চপস্টিক ব্যবহারের নিয়ম শেখাল।", ne: "तानाकाले राकिबलाई चपस्टिक चलाउने तरिका सिकाए।" },
                            { jp: "もう じょうずに つかう ことが できます。うれしいです。", en: "He can already use them well. He's happy.", bn: "সে এখন ভালোভাবে ব্যবহার করতে পারে। খুশি।", ne: "उनी अब राम्ररी चलाउन सक्छन्। उनी खुसी छन्।" }
                        ]
                    }
                ]
            },
            {
                id: "errands-verbs-connecting",
                title: "Experiences & Changes",
                stories: [
                    {
                        title: "日本で初めての経験",
                        paragraphs: [
                            { jp: "ラキブさんは日本へ来てから、いろいろな経験をしました。", reading: "ラキブさんはにほんへきてから、いろいろなけいけんをしました。", en: "Since coming to Japan, Rakib has had all sorts of experiences.", bn: "জাপানে আসার পর রাকিবের নানা অভিজ্ঞতা হয়েছে।", ne: "जापान आएपछि राकिबले धेरै किसिमका अनुभव गरे।" },
                            { jp: "温泉に入ったことがあります。雪を見たこともあります。バングラデシュで雪を見たことはありませんでした。", reading: "おんせんにはいったことがあります。ゆきをみたこともあります。バングラデシュでゆきをみたことはありませんでした。", en: "He has been in a hot spring. He has seen snow too. He had never seen snow in Bangladesh.", bn: "উনি উষ্ণ প্রস্রবণে গোসল করেছেন। বরফও দেখেছেন। বাংলাদেশে কখনো বরফ দেখেননি।", ne: "उनले तातोपानीको कुण्डमा नुहाएका छन्। हिउँ पनि देखेका छन्। बंगलादेशमा कहिल्यै हिउँ देखेका थिएनन्।" },
                            { jp: "休みの日は、料理を作ったり、友達と出かけたりします。日本の生活がだんだん楽しくなりました。", reading: "やすみのひは、りょうりをつくったり、ともだちとでかけたりします。にほんのせいかつがだんだんたのしくなりました。", en: "On days off he cooks, goes out with friends and so on. Life in Japan has gradually become more fun.", bn: "ছুটির দিনে রান্না করে, বন্ধুদের সাথে বেড়াতে যায়। জাপানের জীবন ধীরে ধীরে আনন্দের হয়ে উঠেছে।", ne: "बिदाको दिन खाना पकाउँछन्, साथीहरूसँग घुम्न जान्छन्। जापानको जीवन बिस्तारै रमाइलो हुँदै गयो।" }
                        ]
                    }
                ]
            },
            {
                id: "position-adverbs-ability-emphasis",
                title: "Casual Speech",
                stories: [
                    {
                        title: "ビカシュさんからのメッセージ",
                        paragraphs: [
                            { jp: "ラキブ、元気？来週の土曜日、ひま？", reading: "ラキブ、げんき？らいしゅうのどようび、ひま？", en: "Rakib, how are you? Are you free next Saturday?", bn: "রাকিব, কেমন আছিস? আগামী শনিবার ফ্রি আছিস?", ne: "राकिब, सन्चै छौ? अर्को शनिबार फुर्सद छ?" },
                            { jp: "ネパールのお祭りがある。ダサインのパーティー。友達がたくさん来るよ。", reading: "ネパールのおまつりがある。ダサインのパーティー。ともだちがたくさんくるよ。", en: "There's a Nepali festival — a Dashain party. Lots of friends are coming.", bn: "নেপালের একটা উৎসব আছে। দশাইনের পার্টি। অনেক বন্ধু আসবে।", ne: "नेपाली चाड छ। दसैंको पार्टी। धेरै साथीहरू आउँछन्।" },
                            { jp: "ネパール料理もたくさん作る。いっしょに来ない？返事、待ってる。", reading: "ネパールりょうりもたくさんつくる。いっしょにこない？へんじ、まってる。", en: "I'm cooking lots of Nepali food too. Want to come? Waiting for your reply.", bn: "অনেক নেপালি খাবারও রান্না করব। আসবি? উত্তরের অপেক্ষায় থাকলাম।", ne: "धेरै नेपाली खाना पनि पकाउँछु। आउने? जवाफ पर्खिरहेको छु।" }
                        ]
                    }
                ]
            },
            {
                id: "travel-life-events-experience",
                title: "Opinions, News & Society",
                stories: [
                    {
                        title: "日本のコンビニ",
                        paragraphs: [
                            { jp: "日本のコンビニはとても便利だと思います。二十四時間開いています。", reading: "にほんのコンビニはとてもべんりだとおもいます。にじゅうよじかんあいています。", en: "I think Japanese convenience stores are very convenient. They're open 24 hours.", bn: "আমার মনে হয় জাপানের কনভেনিয়েন্স স্টোর খুব সুবিধাজনক। চব্বিশ ঘণ্টা খোলা থাকে।", ne: "मलाई जापानका कन्भिनियन्स स्टोर धेरै सुविधाजनक लाग्छ। चौबीसै घण्टा खुला हुन्छन्।" },
                            { jp: "田中さんは「日本人はほとんど毎日コンビニへ行く」と言いました。", reading: "たなかさんは「にほんじんはほとんどまいにちコンビニへいく」といいました。", en: "Mr. Tanaka said, \"Japanese people go to a convenience store almost every day.\"", bn: "তানাকা সান বললেন, \"জাপানিরা প্রায় প্রতিদিন কনভেনিয়েন্স স্টোরে যায়।\"", ne: "तानाकाजीले भन्नुभयो, \"जापानीहरू झन्डै हरेक दिन कन्भिनियन्स स्टोर जान्छन्।\"" },
                            { jp: "コンビニで電気代を払うこともできます。バングラデシュにも、いつかこんなコンビニができるでしょう。", reading: "コンビニででんきだいをはらうこともできます。バングラデシュにも、いつかこんなコンビニができるでしょう。", en: "You can even pay your electricity bill there. One day Bangladesh will probably have stores like this too.", bn: "কনভেনিয়েন্স স্টোরে বিদ্যুৎ বিলও দেওয়া যায়। একদিন হয়তো বাংলাদেশেও এমন দোকান হবে।", ne: "कन्भिनियन्स स्टोरमा बिजुलीको बिल पनि तिर्न सकिन्छ। एक दिन बंगलादेशमा पनि यस्ता पसल होलान्।" }
                        ]
                    }
                ]
            },
            {
                id: "opinions-society-politeness",
                title: "Clothes & Describing People",
                stories: [
                    {
                        title: "わたしが住んでいる町",
                        paragraphs: [
                            { jp: "わたしが住んでいる町は東京の西にあります。", reading: "わたしがすんでいるまちはとうきょうのにしにあります。", en: "The town where I live is in the west of Tokyo.", bn: "আমি যে শহরে থাকি সেটা টোকিওর পশ্চিমে।", ne: "म बस्ने सहर टोकियोको पश्चिममा छ।" },
                            { jp: "駅の前に、わたしがよく行くハラルの店があります。店の人はバングラデシュから来た人です。", reading: "えきのまえに、わたしがよくいくハラルのみせがあります。みせのひとはバングラデシュからきたひとです。", en: "In front of the station there's a halal shop I often go to. The owner is someone who came from Bangladesh.", bn: "স্টেশনের সামনে একটা হালাল দোকান আছে, যেখানে আমি প্রায়ই যাই। দোকানের মালিক বাংলাদেশ থেকে আসা মানুষ।", ne: "स्टेसनअगाडि म प्रायः जाने हलाल पसल छ। पसलको मान्छे बंगलादेशबाट आएका हुन्।" },
                            { jp: "日曜日は、近くの公園で、いろいろな国から来た人たちがクリケットをしています。", reading: "にちようびは、ちかくのこうえんで、いろいろなくにからきたひとたちがクリケットをしています。", en: "On Sundays, people who came from many different countries play cricket in the nearby park.", bn: "রবিবারে কাছের পার্কে নানা দেশ থেকে আসা মানুষেরা ক্রিকেট খেলে।", ne: "आइतबार नजिकैको पार्कमा विभिन्न देशबाट आएका मानिसहरू क्रिकेट खेल्छन्।" }
                        ]
                    }
                ]
            },
            {
                id: "family-honorifics-reported-speech",
                title: "Roads, Directions & Traffic",
                stories: [
                    {
                        title: "地震のとき",
                        paragraphs: [
                            { jp: "日本は地震が多い国です。地震のとき、どうしますか。", reading: "にほんはじしんがおおいくにです。じしんのとき、どうしますか。", en: "Japan is a country with many earthquakes. What do you do in an earthquake?", bn: "জাপানে অনেক ভূমিকম্প হয়। ভূমিকম্পের সময় কী করবেন?", ne: "जापानमा धेरै भूकम्प जान्छ। भूकम्प जाँदा के गर्ने?" },
                            { jp: "揺れているとき、机の下に入ってください。火を使っているときは、すぐ火を消してください。", reading: "ゆれているとき、つくえのしたにはいってください。ひをつかっているときは、すぐひをけしてください。", en: "While it's shaking, get under a desk. If you're using fire, turn it off at once.", bn: "কাঁপার সময় টেবিলের নিচে ঢুকে পড়ুন। আগুন ব্যবহার করলে সাথে সাথে নিভিয়ে দিন।", ne: "हल्लिरहेको बेला टेबलमुनि पस्नुहोस्। आगो बालिरहनुभएको छ भने तुरुन्तै निभाउनुहोस्।" },
                            { jp: "スマホに防災アプリを入れると、地震のニュースがすぐわかります。", reading: "スマホにぼうさいアプリをいれると、じしんのニュースがすぐわかります。", en: "If you install a disaster app on your phone, you'll get earthquake news straight away.", bn: "মোবাইলে দুর্যোগের অ্যাপ রাখলে ভূমিকম্পের খবর সাথে সাথে জানা যায়।", ne: "मोबाइलमा विपद् एप राख्नुभयो भने भूकम्पको खबर तुरुन्तै थाहा हुन्छ।" }
                        ]
                    }
                ]
            },
            {
                id: "counting-giving-receiving",
                title: "Helping Each Other",
                stories: [
                    {
                        title: "親切な大家さん",
                        paragraphs: [
                            { jp: "ラキブさんの大家さんはとても親切です。日本に来た日、大家さんが駅まで迎えに来てくれました。", reading: "ラキブさんのおおやさんはとてもしんせつです。にほんにきたひ、おおやさんがえきまでむかえにきてくれました。", en: "Rakib's landlady is very kind. On the day he arrived in Japan, she came to the station to meet him.", bn: "রাকিবের বাড়িওয়ালি খুব ভালো মানুষ। জাপানে আসার দিন উনি স্টেশনে এসে রাকিবকে নিয়ে গিয়েছিলেন।", ne: "राकिबकी घरबेटी धेरै दयालु हुनुहुन्छ। जापान आएको दिन उहाँ स्टेसनमा लिन आउनुभयो।" },
                            { jp: "ラキブさんが病気のとき、大家さんがおかゆを作ってくれました。", reading: "ラキブさんがびょうきのとき、おおやさんがおかゆをつくってくれました。", en: "When Rakib was ill, she made him rice porridge.", bn: "রাকিব অসুস্থ থাকার সময় উনি জাউ রান্না করে দিয়েছিলেন।", ne: "राकिब बिरामी हुँदा उहाँले जाउलो पकाइदिनुभयो।" },
                            { jp: "お礼に、ラキブさんは大家さんにバングラデシュの料理を作ってあげました。大家さんは「おいしい」と言ってくれました。", reading: "おれいに、ラキブさんはおおやさんにバングラデシュのりょうりをつくってあげました。おおやさんは「おいしい」といってくれました。", en: "To thank her, Rakib cooked her Bangladeshi food. She told him it was delicious.", bn: "ধন্যবাদ জানাতে রাকিব ওনাকে বাংলাদেশি খাবার রান্না করে খাইয়েছে। উনি বলেছেন \"খুব মজার\"।", ne: "धन्यवाद दिन राकिबले उहाँलाई बंगलादेशी खाना पकाइदिए। उहाँले \"मीठो\" भन्नुभयो।" }
                        ]
                    },
                    {
                        title: "陽子さんの誕生日",
                        paragraphs: [
                            { jp: "陽子さんの誕生日は二十日です。友達がプレゼントをくれました。", reading: "ようこさんのたんじょうびははつかです。ともだちがプレゼントをくれました。", en: "Yoko's birthday is the twentieth. Friends gave her presents.", bn: "ইয়োকোর জন্মদিন কুড়ি তারিখে। বন্ধুরা তাকে উপহার দিয়েছিল।", ne: "योकोको जन्मदिन बीस गते हो। साथीहरूले उनलाई उपहार दिए।" },
                            { jp: "ラキブさんは花をあげました。田中さんはケーキを三つ買ってくれました。", reading: "ラキブさんははなをあげました。たなかさんはケーキをみっつかってくれました。", en: "Rakib gave her flowers. Tanaka bought three cakes for her.", bn: "রাকিব ফুল দিয়েছিল। তানাকা তিনটা কেক কিনে দিয়েছিল।", ne: "राकिबले उनलाई फूल दिए। तानाकाले उनका लागि तीन वटा केक किने।" },
                            { jp: "「だれが料理を作りましたか」と聞くと、「わたしが作りました」と山田さんが答えました。", reading: "「だれがりょうりをつくりましたか」ときくと、「わたしがつくりました」とやまださんがこたえました。", en: "When asked, \"Who made the food?\" Yamada answered, \"I made it.\"", bn: "\"কে রান্না করেছিল?\" জিজ্ঞেস করলে ইয়ামাদা বলল, \"আমি করেছিলাম।\"", ne: "\"खाना कसले बनायो?\" भनेर सोध्दा यामादाले जवाफ दिए, \"मैले बनाएँ।\"" }
                        ]
                    }
                ]
            },
            {
                id: "everyday-essentials-conditionals",
                title: "Life Events & Plans",
                stories: [
                    {
                        title: "十年後のわたし",
                        paragraphs: [
                            { jp: "十年後、わたしは何をしているでしょうか。", reading: "じゅうねんご、わたしはなにをしているでしょうか。", en: "What will I be doing ten years from now?", bn: "দশ বছর পর আমি কী করব?", ne: "दस वर्षपछि म के गरिरहेको हुँला?" },
                            { jp: "日本語の勉強が終わったら、日本の会社で働きたいです。仕事が大変でも、頑張ります。", reading: "にほんごのべんきょうがおわったら、にほんのかいしゃではたらきたいです。しごとがたいへんでも、がんばります。", en: "When I finish studying Japanese, I want to work at a Japanese company. Even if the work is hard, I'll do my best.", bn: "জাপানি পড়া শেষ হলে জাপানি কোম্পানিতে কাজ করতে চাই। কাজ কঠিন হলেও চেষ্টা করব।", ne: "जापानी पढाइ सकिएपछि जापानी कम्पनीमा काम गर्न चाहन्छु। काम गाह्रो भए पनि मेहनत गर्छु।" },
                            { jp: "もしお金がたまったら、ダッカに小さい日本語学校を作りたいです。そして、バングラデシュの学生に日本語を教えたいです。", reading: "もしおかねがたまったら、ダッカにちいさいにほんごがっこうをつくりたいです。そして、バングラデシュのがくせいににほんごをおしえたいです。", en: "If I save enough money, I want to open a small Japanese school in Dhaka, and teach Japanese to Bangladeshi students.", bn: "যদি টাকা জমাতে পারি, ঢাকায় একটা ছোট জাপানি ভাষা স্কুল খুলতে চাই। আর বাংলাদেশের ছাত্রদের জাপানি শেখাতে চাই।", ne: "पैसा जम्मा भयो भने ढाकामा सानो जापानी भाषा विद्यालय खोल्न चाहन्छु। अनि बंगलादेशी विद्यार्थीलाई जापानी सिकाउन चाहन्छु।" }
                        ]
                    },
                    {
                        title: "もし時間があったら",
                        paragraphs: [
                            { jp: "もし時間があったら、映画のチケットを買いたいです。", reading: "もしじかんがあったら、えいがのチケットをかいたいです。", en: "If I have time, I want to buy movie tickets.", bn: "সময় থাকলে সিনেমার টিকিট কিনতে চাই।", ne: "समय भए म सिनेमाको टिकट किन्न चाहन्छु।" },
                            { jp: "友達と映画を見たら、一緒にご飯を食べます。安くても、おいしい店がいいです。", reading: "ともだちとえいがをみたら、いっしょにごはんをたべます。やすくても、おいしいみせがいいです。", en: "After watching a movie with a friend, we'll eat together. Even if it's cheap, a delicious shop is best.", bn: "বন্ধুর সাথে সিনেমা দেখলে একসাথে খাব। সস্তা হলেও সুস্বাদু দোকানই ভালো।", ne: "साथीसँग सिनेमा हेरेपछि सँगै खाना खान्छौं। सस्तो भए पनि मिठो पसल नै सबैभन्दा राम्रो।" },
                            { jp: "用事が多くても、友達との時間はいつも楽しみです。", reading: "ようじがおおくても、ともだちとのじかんはいつもたのしみです。", en: "Even when I have a lot to do, time with friends is always something to look forward to.", bn: "কাজ বেশি থাকলেও বন্ধুদের সাথে সময় কাটানো সবসময়ই আনন্দের।", ne: "गर्नुपर्ने काम धेरै हुँदा पनि साथीहरूसँगको समय सधैं रमाइलो हुन्छ।" }
                        ]
                    }
                ]
            }
        ]
    },
    n4: {
        chapters: [
{
        id: "obligation-permission-prohibition",
        title: "Obligation, Permission & Prohibition",
        stories: [
            {
                title: "図書館のルール",
                paragraphs: [
                    { jp: "大学の図書館にはルールがあります。本を借りたら、二週間以内に返さなければなりません。", reading: "だいがくのとしょかんにはルールがあります。ほんをかりたら、にしゅうかんいないにかえさなければなりません。", en: "The university library has rules. If you borrow a book, you must return it within two weeks.", bn: "বিশ্ববিদ্যালয়ের লাইব্রেরিতে কিছু নিয়ম আছে। বই ধার নিলে দুই সপ্তাহের মধ্যে ফেরত দিতেই হবে।", ne: "विश्वविद्यालयको पुस्तकालयका नियम छन्। किताब सापट लिए दुई हप्ताभित्र फिर्ता गर्नैपर्छ।" },
                    { jp: "図書館の中で電話をかけてはいけません。でも、静かに話すのはいいです。", reading: "としょかんのなかででんわをかけてはいけません。でも、しずかにはなすのはいいです。", en: "You must not make phone calls inside the library. But it's fine to talk quietly.", bn: "লাইব্রেরির ভেতরে ফোনে কথা বলা যাবে না। তবে চুপচাপ কথা বলা যায়।", ne: "पुस्तकालयभित्र फोन गर्नु हुँदैन। तर बिस्तारै कुरा गरे हुन्छ।" },
                    { jp: "学生証を見せなくてもいいですが、持って来てください。ラキブさんは毎日、図書館で勉強しています。", reading: "がくせいしょうをみせなくてもいいですが、もってきてください。ラキブさんはまいにち、としょかんでべんきょうしています。", en: "You don't have to show your student ID, but please bring it. Rakib studies at the library every day.", bn: "শিক্ষার্থী পরিচয়পত্র না দেখালেও চলবে, তবে সাথে নিয়ে এসো। রাকিব প্রতিদিন লাইব্রেরিতে পড়াশোনা করে।", ne: "विद्यार्थी परिचयपत्र देखाउनु पर्दैन, तर साथमा ल्याउनुहोस्। राकिब हरेक दिन पुस्तकालयमा पढ्छन्।" }
                ]
            },
            {
                title: "宿題を忘れずに",
                paragraphs: [
                    { jp: "田中先生のクラスでは、宿題を毎日出さなければなりません。忘れたら、次の日に二つ出さなければなりません。", reading: "たなかせんせいのクラスでは、しゅくだいをまいにちださなければなりません。わすれたら、つぎのひにふたつださなければなりません。", en: "In Tanaka-sensei's class, you must submit homework every day. If you forget, you must submit two the next day.", bn: "তানাকা শিক্ষকের ক্লাসে প্রতিদিন হোমওয়ার্ক জমা দিতেই হয়। ভুলে গেলে পরদিন দুটো জমা দিতে হয়।", ne: "तानाका गुरुको कक्षामा हरेक दिन गृहकार्य बुझाउनैपर्छ। बिर्से भोलिपल्ट दुईवटा बुझाउनैपर्छ।" },
                    { jp: "テストのとき、辞書を使ってもいいですが、友達と話してはいけません。", reading: "テストのとき、じしょをつかってもいいですが、ともだちとはなしてはいけません。", en: "During the test, you may use a dictionary, but you must not talk with friends.", bn: "পরীক্ষার সময় অভিধান ব্যবহার করা যায়, তবে বন্ধুর সাথে কথা বলা যাবে না।", ne: "परीक्षामा शब्दकोश प्रयोग गर्न पाइन्छ, तर साथीसँग कुरा गर्नु हुँदैन।" },
                    { jp: "病気のときは、休んでもいいです。でも、先生にメールを送らなければなりません。", reading: "びょうきのときは、やすんでもいいです。でも、せんせいにメールをおくらなければなりません。", en: "When you're sick, you may take a day off. But you must send the teacher an email.", bn: "অসুস্থ হলে ছুটি নেওয়া যায়। তবে শিক্ষককে ইমেইল পাঠাতেই হবে।", ne: "बिरामी हुँदा बिदा लिए हुन्छ। तर शिक्षकलाई इमेल पठाउनैपर्छ।" }
                ]
            }
        ]
    },
    {
        id: "conditionals-tara-to",
        title: "Conditionals I: たら & と",
        stories: [
            {
                title: "駅に着いたら",
                paragraphs: [
                    { jp: "駅に着いたら、電話してください。迎えに行きます。", reading: "えきについたら、でんわしてください。むかえにいきます。", en: "When you arrive at the station, please call me. I'll come pick you up.", bn: "স্টেশনে পৌঁছালে ফোন কোরো। আমি নিতে আসব।", ne: "स्टेसन आइपुगेपछि मलाई फोन गर्नुहोस्। म लिन आउँछु।" },
                    { jp: "このボタンを押すと、電気がつきます。分からなかったら、聞いてください。", reading: "このボタンをおすと、でんきがつきます。わからなかったら、きいてください。", en: "If you press this button, the light turns on. If you don't understand, please ask.", bn: "এই বোতাম চাপলে বাতি জ্বলে ওঠে। না বুঝলে জিজ্ঞেস কোরো।", ne: "यो बटन थिच्यो भने बत्ती बल्छ। नबुझे सोध्नुहोस्।" },
                    { jp: "去年、もっと早く準備すればよかったと思いました。今年は、忘れ物をしたら困りますから、リストを作りました。", reading: "きょねん、もっとはやくじゅんびすればよかったとおもいました。ことしは、わすれものをしたらこまりますから、リストをつくりました。", en: "Last year, I thought I should have prepared earlier. This year, since it would be a problem if I forgot something, I made a list.", bn: "গত বছর মনে হয়েছিল আরও আগে প্রস্তুতি নিলে ভালো হতো। এবার জিনিস ভুলে গেলে সমস্যা হবে বলে একটা লিস্ট বানিয়েছি।", ne: "गत वर्ष, अलि पहिले तयारी गरेको भए हुन्थ्यो जस्तो लाग्यो। यस वर्ष केही बिर्सें भने समस्या हुने भएकाले सूची बनाएँ।" }
                ]
            },
            {
                title: "疲れたらどうしますか",
                paragraphs: [
                    { jp: "仕事で疲れたら、どうしますか。田中さんは音楽を聞いて休みます。", reading: "しごとでつかれたら、どうしますか。たなかさんはおんがくをきいてやすみます。", en: "What do you do when you get tired from work? Tanaka listens to music and rests.", bn: "কাজে ক্লান্ত হলে কী করো? তানাকা গান শুনে বিশ্রাম নেয়।", ne: "कामले थाक्दा तपाईं के गर्नुहुन्छ? तानाकाजी संगीत सुनेर आराम गर्नुहुन्छ।" },
                    { jp: "疲れたら、少し休んだらどうですか、とラキブさんに言いました。", reading: "つかれたら、すこしやすんだらどうですか、とラキブさんにいいました。", en: "\"If you get tired, why don't you rest a little?\" she said to Rakib.", bn: "\"ক্লান্ত লাগলে একটু বিশ্রাম নিলে কেমন হয়?\" রাকিবকে বলল।", ne: "'थाक्यौ भने अलिकति आराम गर न?' उनले राकिबलाई भनिन्।" },
                    { jp: "天気がいい日に公園を歩くと、気持ちがよくなります。もっと早く相談すればよかったです。", reading: "てんきがいいひにこうえんをあるくと、きもちがよくなります。もっとはやくそうだんすればよかったです。", en: "Walking in the park on a nice day makes you feel better. I should have talked to him sooner.", bn: "ভালো আবহাওয়ার দিনে পার্কে হাঁটলে মনটা ভালো হয়ে যায়। আরও আগে পরামর্শ করা উচিত ছিল।", ne: "राम्रो दिनमा पार्कमा हिँड्दा मन हलुका हुन्छ। उनीसँग अलि चाँडै कुरा गरेको भए हुन्थ्यो।" }
                ]
            }
        ]
    },
    {
        id: "conditionals-ba-nara",
        title: "Conditionals II: ば & なら",
        stories: [
            {
                title: "日本語が上手になりたいなら",
                paragraphs: [
                    { jp: "日本語が上手になりたいなら、毎日練習しましょう。練習すれば、必ず上手になります。", reading: "にほんごがじょうずになりたいなら、まいにちれんしゅうしましょう。れんしゅうすれば、かならずじょうずになります。", en: "If you want to get good at Japanese, let's practice every day. If you practice, you'll definitely get better.", bn: "জাপানি ভাষায় দক্ষ হতে চাইলে চলো প্রতিদিন অনুশীলন করি। অনুশীলন করলে অবশ্যই উন্নতি হবে।", ne: "जापानीमा सिपालु हुन चाहनुहुन्छ भने हरेक दिन अभ्यास गरौं। अभ्यास गर्नुभयो भने पक्कै सुधार हुन्छ।" },
                    { jp: "時間があれば、映画を見るのもいい勉強になります。難しくても、諦めないでください。", reading: "じかんがあれば、えいがをみるのもいいべんきょうになります。むずかしくても、あきらめないでください。", en: "If you have time, watching movies is also good study. Even if it's difficult, please don't give up.", bn: "সময় থাকলে সিনেমা দেখাও ভালো একটা পড়াশোনা হয়। কঠিন হলেও হাল ছেড়ো না।", ne: "समय छ भने सिनेमा हेर्नु पनि राम्रो पढाइ हो। गाह्रो भए पनि हार नमान्नुहोस्।" },
                    { jp: "分からないことがあるなら、いつでも聞いてください。雨の日でも、クラスは休みません。", reading: "わからないことがあるなら、いつでもきいてください。あめのひでも、クラスはやすみません。", en: "If there's something you don't understand, please ask anytime. Even on rainy days, class doesn't stop.", bn: "না বুঝলে যেকোনো সময় জিজ্ঞেস কোরো। বৃষ্টির দিনেও ক্লাস বন্ধ হয় না।", ne: "नबुझेको कुरा भए जुनसुकै बेला सोध्नुहोस्। पानी परेको दिन पनि कक्षा रोकिँदैन।" }
                ]
            },
            {
                title: "安ければ買います",
                paragraphs: [
                    { jp: "新しい教科書がほしいです。安ければ、今日買います。高ければ、来月まで待ちます。", reading: "あたらしいきょうかしょがほしいです。やすければ、きょうかいます。たかければ、らいげつまでまちます。", en: "I want a new textbook. If it's cheap, I'll buy it today. If it's expensive, I'll wait until next month.", bn: "একটা নতুন পাঠ্যবই চাই। সস্তা হলে আজই কিনব। দাম বেশি হলে আগামী মাস পর্যন্ত অপেক্ষা করব।", ne: "मलाई नयाँ पाठ्यपुस्तक चाहिएको छ। सस्तो भए आज किन्छु। महँगो भए अर्को महिनासम्म पर्खन्छु।" },
                    { jp: "本屋に行くなら、一緒に行きましょう。忙しいなら、また今度でもいいです。", reading: "ほんやにいくなら、いっしょにいきましょう。いそがしいなら、またこんどでもいいです。", en: "If you're going to the bookstore, let's go together. If you're busy, some other time is fine too.", bn: "বইয়ের দোকানে যেতে চাইলে একসাথেই যাই। ব্যস্ত থাকলে পরে অন্য কোনো সময়ও চলবে।", ne: "किताब पसल जाने भए सँगै जाऔं। व्यस्त हुनुहुन्छ भने अर्को पटक भए पनि हुन्छ।" },
                    { jp: "雨が降っても、傘があれば大丈夫です。安くても、いい本を選びたいです。", reading: "あめがふっても、かさがあればだいじょうぶです。やすくても、いいほんをえらびたいです。", en: "Even if it rains, if I have an umbrella, it's fine. Even if it's cheap, I want to choose a good book.", bn: "বৃষ্টি হলেও ছাতা থাকলে ঠিক আছে। সস্তা হলেও ভালো বই বেছে নিতে চাই।", ne: "पानी परे पनि छाता छ भने ठीक छ। सस्तो भए पनि म राम्रो किताब छान्न चाहन्छु।" }
                ]
            }
        ]
    },
    {
        id: "trying-preparing-finishing",
        title: "Trying, Preparing & Finishing Actions",
        stories: [
            {
                title: "新しい料理に挑戦",
                paragraphs: [
                    { jp: "ラキブさんは初めて日本料理を作ってみました。作る前に、レシピを読んでおきました。", reading: "ラキブさんははじめてにほんりょうりをつくってみました。つくるまえに、レシピをよんでおきました。", en: "Rakib tried making Japanese food for the first time. Before making it, he had read the recipe in advance.", bn: "রাকিব প্রথমবার জাপানি খাবার রান্না করে দেখল। রান্নার আগে রেসিপিটা পড়ে রেখেছিল।", ne: "राकिबले पहिलो पटक जापानी खाना बनाएर हेरे। बनाउनुअघि उनले विधि पहिल्यै पढेका थिए।" },
                    { jp: "でも、砂糖を入れすぎてしまいました。少し甘くなってしまいましたが、おいしかったです。", reading: "でも、さとうをいれすぎてしまいました。すこしあまくなってしまいましたが、おいしかったです。", en: "But he ended up putting in too much sugar. It ended up a bit too sweet, but it was delicious.", bn: "তবে চিনি একটু বেশি দিয়ে ফেলল। একটু বেশি মিষ্টি হয়ে গেল, তবে সুস্বাদু হয়েছিল।", ne: "तर उनले धेरै नै चिनी हालिहाले। अलि धेरै गुलियो भयो, तर मिठो थियो।" },
                    { jp: "料理を作り終わったら、田中さんを呼びました。二人で楽しく食べました。", reading: "りょうりをつくりおわったら、たなかさんをよびました。ふたりでたのしくたべました。", en: "When he finished making the food, he called Tanaka over. The two of them ate happily together.", bn: "রান্না শেষ হলে তানাকাকে ডাকল। দুজনে মিলে আনন্দে খেল।", ne: "खाना बनाइसकेपछि उनले तानाकाजीलाई बोलाए। ती दुईले खुसी भएर सँगै खाए।" }
                ]
            },
            {
                title: "引っ越しの準備",
                paragraphs: [
                    { jp: "来月、引っ越します。今のうちに、荷物を整理しておきます。", reading: "らいげつ、ひっこします。いまのうちに、にもつをせいりしておきます。", en: "I'm moving next month. I'll organize my things in advance while I have time now.", bn: "আগামী মাসে বাসা বদলাচ্ছি। এখনই জিনিসপত্র গুছিয়ে রাখছি।", ne: "म अर्को महिना घर सर्दैछु। अहिले समय हुँदै सामान मिलाएर राख्छु।" },
                    { jp: "古い服は捨ててしまいました。新しい部屋のかぎも、もうもらっておきました。", reading: "ふるいふくはすててしまいました。あたらしいへやのかぎも、もうもらっておきました。", en: "I threw away my old clothes. I've already received the key to the new room in advance too.", bn: "পুরনো কাপড় ফেলেই দিয়েছি। নতুন ঘরের চাবিও আগে থেকেই নিয়ে রেখেছি।", ne: "मैले पुराना लुगा फालें। नयाँ कोठाको साँचो पनि पहिल्यै पाइसकेको छु।" },
                    { jp: "荷物をまとめ終わったら、少し休みたいです。新しい生活を、一度やってみたいです。", reading: "にもつをまとめおわったら、すこしやすみたいです。あたらしいせいかつを、いちどやってみたいです。", en: "Once I finish packing, I want to rest a bit. I want to try out this new life once.", bn: "জিনিসপত্র গোছানো শেষ হলে একটু বিশ্রাম নিতে চাই। নতুন জীবনটা একবার চেষ্টা করে দেখতে চাই।", ne: "सामान बाँधिसकेपछि म अलिकति आराम गर्न चाहन्छु। यो नयाँ जीवन एक पटक भोगेर हेर्न चाहन्छु।" }
                ]
            }
        ]
    },
    {
        id: "appearance-hearsay-sou",
        title: "Appearance & Hearsay: そうです",
        stories: [
            {
                title: "美味しそうなケーキ",
                paragraphs: [
                    { jp: "店の窓に、美味しそうなケーキがありました。ラキブさんは食べてみたくなりました。", reading: "みせのまどに、おいしそうなケーキがありました。ラキブさんはたべてみたくなりました。", en: "There was a cake that looked delicious in the shop window. Rakib wanted to try eating it.", bn: "দোকানের জানালায় সুস্বাদু দেখতে একটা কেক ছিল। রাকিবের খেতে ইচ্ছা করে উঠল।", ne: "पसलको झ्यालमा मिठो देखिने केक थियो। राकिबलाई त्यो खाएर हेर्न मन लाग्यो।" },
                    { jp: "店員さんの話によると、そのケーキはとても人気だそうです。今日中に売り切れそうです。", reading: "てんいんさんのはなしによると、そのケーキはとてもにんきだそうです。きょうじゅうにうりきれそうです。", en: "According to the shop clerk, that cake is apparently very popular. It seems like it'll sell out by the end of today.", bn: "দোকানির কথা অনুযায়ী, ওই কেকটা নাকি খুব জনপ্রিয়। শুনে মনে হচ্ছে আজকের মধ্যেই শেষ হয়ে যাবে।", ne: "पसलको कर्मचारीअनुसार त्यो केक निकै लोकप्रिय छ रे। आजभित्रै सकिने जस्तो छ।" },
                    { jp: "ラキブさんは急いで一つ買いました。食べたら、急に笑い出しました。とてもおいしかったからです。", reading: "ラキブさんはいそいでひとつかいました。たべたら、きゅうにわらいだしました。とてもおいしかったからです。", en: "Rakib hurriedly bought one. When he ate it, he suddenly burst out laughing. It's because it was so delicious.", bn: "রাকিব তাড়াতাড়ি একটা কিনল। খেতেই হঠাৎ হেসে উঠল। কারণ খুবই সুস্বাদু ছিল।", ne: "राकिबले हतारिएर एउटा किने। खाँदा उनी अचानक हाँस्न थाले। किनकि निकै मिठो थियो।" }
                ]
            },
            {
                title: "台風が来るそうです",
                paragraphs: [
                    { jp: "ニュースによると、明日大きい台風が来るそうです。空が暗くて、雨が降りそうです。", reading: "ニュースによると、あしただいたいふうがくるそうです。そらがくらくて、あめがふりそうです。", en: "According to the news, a big typhoon is coming tomorrow. The sky is dark and it looks like it's going to rain.", bn: "খবরে বলা হচ্ছে, আগামীকাল একটা বড় টাইফুন আসছে। আকাশ অন্ধকার, বৃষ্টি হবে বলে মনে হচ্ছে।", ne: "समाचारअनुसार भोलि ठूलो आँधी आउँदैछ रे। आकाश अँध्यारो छ, पानी पर्ला जस्तो छ।" },
                    { jp: "田中さんは心配そうな顔をしていました。窓を閉めて、ドアにも鍵をかけておきました。", reading: "たなかさんはしんぱいそうなかおをしていました。まどをしめて、ドアにもかぎをかけておきました。", en: "Tanaka had a worried-looking face. She closed the windows and also locked the door in advance.", bn: "তানাকাকে চিন্তিত দেখাচ্ছিল। জানালা বন্ধ করে দরজাতেও তালা লাগিয়ে রেখেছিল।", ne: "तानाकाजीको अनुहार चिन्तित देखिन्थ्यो। उनले झ्याल बन्द गरिन् र ढोकामा पनि पहिल्यै ताला लगाइन्।" },
                    { jp: "風が急に強くなり、木の枝が折れそうでした。でも、次の日、台風は思ったより弱かったそうです。", reading: "かぜがきゅうにつよくなり、きのえだがおれそうでした。でも、つぎのひ、たいふうはおもったよりよわかったそうです。", en: "The wind suddenly grew strong, and tree branches looked like they might break. But the next day, they say the typhoon was weaker than expected.", bn: "বাতাস হঠাৎ জোরে বইতে শুরু করল, গাছের ডাল ভেঙে যাবে বলে মনে হচ্ছিল। তবে পরদিন শোনা গেল টাইফুনটা ধারণার চেয়ে দুর্বল ছিল।", ne: "हावा अचानक बलियो भयो, रूखका हाँगा भाँचिएलान् जस्तो देखिन्थ्यो। तर भोलिपल्ट आँधी अपेक्षाभन्दा कमजोर रहेछ भनियो।" }
                ]
            }
        ]
    },
{
        id: "seeming-and-comparing",
        title: "Seeming & Comparing: ようだ・らしい・みたい",
        stories: [
            {
                title: "有名な店らしいです",
                paragraphs: [
                    { jp: "この店はとても人気があるようです。いつも人がたくさん並んでいます。", reading: "このみせはとてもにんきがあるようです。いつもひとがたくさんならんでいます。", en: "This shop seems very popular. There are always a lot of people lining up.", bn: "এই দোকানটা খুব জনপ্রিয় মনে হচ্ছে। সবসময় অনেক মানুষ লাইনে দাঁড়িয়ে থাকে।", ne: "यो पसल निकै लोकप्रिय छ जस्तो छ। सधैं धेरै मानिस लाइनमा हुन्छन्।" },
                    { jp: "友達の話では、ラーメンが特に美味しいらしいです。スープは牛乳のようにまろやかだそうです。", reading: "ともだちのはなしでは、ラーメンがとくにおいしいらしいです。スープはぎゅうにゅうのようにまろやかだそうです。", en: "According to a friend, the ramen is apparently especially delicious. The soup is apparently as smooth as milk.", bn: "বন্ধুর কথা অনুযায়ী, রামেনটা নাকি বিশেষভাবে সুস্বাদু। স্যুপটা নাকি দুধের মতো মসৃণ।", ne: "साथीका अनुसार रामेन विशेष गरी मिठो छ रे। सुप दूधजस्तै चिल्लो छ रे।" },
                    { jp: "実際に食べてみると、本当に評判どおりみたいです。まるで高級レストランのような味でした。", reading: "じっさいにたべてみると、ほんとうにひょうばんどおりみたいです。まるでこうきゅうレストランのようなあじでした。", en: "When I actually tried eating it, it really does seem to live up to its reputation. It tasted just like a high-class restaurant.", bn: "আসলে খেয়ে দেখলে সত্যিই খ্যাতি অনুযায়ী মনে হয়। যেন একটা দামি রেস্টুরেন্টের স্বাদের মতো ছিল।", ne: "साँच्चै खाएर हेर्दा, यो साँच्चै आफ्नो नाम अनुसारकै रहेछ। स्वाद उच्चस्तरीय रेस्टुरेन्टकै जस्तो थियो।" }
                ]
            },
            {
                title: "元気がないようです",
                paragraphs: [
                    { jp: "今日、田中さんは元気がないようです。顔色も悪いみたいです。", reading: "きょう、たなかさんはげんきがないようです。かおいろもわるいみたいです。", en: "Today Tanaka seems to have no energy. Her complexion also looks bad.", bn: "আজ তানাকাকে প্রাণহীন মনে হচ্ছে। মুখটাও ফ্যাকাশে দেখাচ্ছে।", ne: "आज तानाकाजीमा जाँगर नभएजस्तो छ। अनुहारको रङ पनि राम्रो देखिँदैन।" },
                    { jp: "聞いた話では、風邪をひいているらしいです。子供のように、ずっと寝ていたそうです。", reading: "きいたはなしでは、かぜをひいているらしいです。こどものように、ずっとねていたそうです。", en: "From what I've heard, apparently she has a cold. Like a child, she was apparently sleeping the whole time.", bn: "শুনেছি নাকি তার ঠান্ডা লেগেছে। বাচ্চার মতো সারাদিন ঘুমিয়ে ছিল বলে শুনলাম।", ne: "सुनेअनुसार, उनलाई रुघा लागेछ। बच्चाजस्तै दिनभर सुतिरहेकी थिइन् रे।" },
                    { jp: "早く元気になってほしいですから、みんなでお見舞いに行きました。", reading: "はやくげんきになってほしいですから、みんなでおみまいにいきました。", en: "We want her to get well soon, so we all went to visit her.", bn: "আমরা চাই সে তাড়াতাড়ি সুস্থ হোক, তাই সবাই মিলে দেখতে গেলাম।", ne: "उनी छिट्टै निको होऊन् भन्ने चाहेर हामी सबै उनलाई भेट्न गयौं।" }
                ]
            }
        ]
    },
    {
        id: "giving-receiving-favors",
        title: "Giving & Receiving Favors",
        stories: [
            {
                title: "友達を助けてあげました",
                paragraphs: [
                    { jp: "ラキブさんは引っ越しのとき、友達を手伝ってあげました。田中さんも荷物を運んでくれました。", reading: "ラキブさんはひっこしのとき、ともだちをてつだってあげました。たなかさんもにもつをはこんでくれました。", en: "When moving, Rakib helped his friend. Tanaka also carried luggage for him.", bn: "বাসা বদলানোর সময় রাকিব বন্ধুকে সাহায্য করেছিল। তানাকাও জিনিসপত্র বয়ে দিয়েছিল।", ne: "घर सर्दा राकिबले साथीलाई सघाए। तानाकाजीले पनि उनको सामान बोकिदिइन्।" },
                    { jp: "山田さんに新しい部屋の場所を教えてもらいました。とても助かりました。", reading: "やまださんにあたらしいへやのばしょをおしえてもらいました。とてもたすかりました。", en: "He had Yamada tell him the location of the new room. It helped a lot.", bn: "ইয়ামাদার কাছ থেকে নতুন ঘরের ঠিকানা জেনে নিয়েছিল। খুব সাহায্য হয়েছিল।", ne: "उनले यामादाजीबाट नयाँ कोठाको ठेगाना थाहा पाए। यसले निकै सहयोग गर्यो।" },
                    { jp: "「箱を少し持っていただけませんか」とラキブさんが頼みました。「もちろん、手伝ってほしいです」と田中さんが答えました。", reading: "「はこをすこしもっていただけませんか」とラキブさんがたのみました。「もちろん、てつだってほしいです」とたなかさんがこたえました。", en: "\"Could you please hold a few boxes?\" Rakib asked. \"Of course, I'd like to help,\" Tanaka answered.", bn: "\"বাক্সগুলো একটু ধরবেন কি?\" রাকিব অনুরোধ করল। \"অবশ্যই, সাহায্য করতে চাই\" তানাকা উত্তর দিল।", ne: "'केही बाकस समातिदिनुहुन्छ कि?' राकिबले सोधे। 'अवश्य, म सघाउन चाहन्छु,' तानाकाजीले जवाफ दिइन्।" }
                ]
            },
            {
                title: "誕生日のお祝い",
                paragraphs: [
                    { jp: "田中さんの誕生日に、みんなでケーキを買ってあげました。ラキブさんは歌を歌ってくれました。", reading: "たなかさんのたんじょうびに、みんなでケーキをかってあげました。ラキブさんはうたをうたってくれました。", en: "For Tanaka's birthday, everyone bought her a cake together. Rakib sang a song for her.", bn: "তানাকার জন্মদিনে সবাই মিলে একটা কেক কিনে দিল। রাকিব একটা গান গেয়ে শোনাল।", ne: "तानाकाजीको जन्मदिनमा सबैले मिलेर केक किनिदिए। राकिबले उनका लागि गीत गाइदिए।" },
                    { jp: "田中さんは友達にプレゼントを選んでもらいました。とても嬉しそうでした。", reading: "たなかさんはともだちにプレゼントをえらんでもらいました。とてもうれしそうでした。", en: "Tanaka had her friends choose a present for her. She looked very happy.", bn: "তানাকা বন্ধুদের কাছ থেকে একটা উপহার বেছে নিতে বলেছিল। খুব খুশি দেখাচ্ছিল।", ne: "तानाकाजीले साथीहरूलाई उपहार छान्न लगाइन्। उनी निकै खुसी देखिन्थिन्।" },
                    { jp: "「来年もパーティーをしていただけませんか」と田中さんが冗談を言いました。みんなで笑いました。", reading: "「らいねんもパーティーをしていただけませんか」とたなかさんがじょうだんをいいました。みんなでわらいました。", en: "\"Could you please have a party next year too?\" Tanaka joked. Everyone laughed.", bn: "\"আগামী বছরও একটা পার্টি করবেন কি?\" তানাকা মজা করে বলল। সবাই মিলে হেসে উঠল।", ne: "'अर्को वर्ष पनि पार्टी गरिदिनुहुन्छ कि?' तानाकाजीले ठट्टा गरिन्। सबैजना हाँसे।" }
                ]
            }
        ]
    },
    {
        id: "potential-form-ability",
        title: "Potential Form & Ability",
        stories: [
            {
                title: "泳げるようになりました",
                paragraphs: [
                    { jp: "ラキブさんは毎日練習しました。今は上手に泳げます。最初は全然泳げませんでした。", reading: "ラキブさんはまいにちれんしゅうしました。いまはじょうずにおよげます。さいしょはぜんぜんおよげませんでした。", en: "Rakib practiced every day. Now he can swim well. At first he couldn't swim at all.", bn: "রাকিব প্রতিদিন অনুশীলন করেছে। এখন সে ভালো সাঁতার কাটতে পারে। প্রথমে একদমই পারত না।", ne: "राकिबले हरेक दिन अभ्यास गरे। अहिले उनी राम्रोसँग पौडी खेल्न सक्छन्। सुरुमा उनी पटक्कै पौडी खेल्न सक्दैनथे।" },
                    { jp: "今は漢字を読むこともできます。少し難しい本も読めます。", reading: "いまはかんじをよむこともできます。すこしむずかしいほんもよめます。", en: "Now he can also read kanji. He can even read slightly difficult books.", bn: "এখন কাঞ্জিও পড়তে পারে। একটু কঠিন বইও পড়তে পারে।", ne: "अहिले उनी कान्जी पनि पढ्न सक्छन्। अलि गाह्रा किताब पनि पढ्न सक्छन्।" },
                    { jp: "海の近くに住んでいるので、波の音がいつも聞こえます。窓から海も見えます。", reading: "うみのちかくにすんでいるので、なみのおとがいつもきこえます。まどからうみもみえます。", en: "Since he lives near the sea, he can always hear the sound of the waves. He can also see the sea from the window.", bn: "সমুদ্রের কাছে থাকায় ঢেউয়ের শব্দ সবসময় শোনা যায়। জানালা থেকে সমুদ্রও দেখা যায়।", ne: "समुद्र नजिकै बस्ने भएकाले उनलाई सधैं छालको आवाज सुनिन्छ। झ्यालबाट समुद्र पनि देखिन्छ।" }
                ]
            },
            {
                title: "運転できますか",
                paragraphs: [
                    { jp: "田中さんは車を運転することができます。でも、まだ夜は運転できません。", reading: "たなかさんはくるまをうんてんすることができます。でも、まだよるはうんてんできません。", en: "Tanaka is able to drive a car. But she still can't drive at night.", bn: "তানাকা গাড়ি চালাতে পারে। তবে এখনও রাতে চালাতে পারে না।", ne: "तानाकाजी कार चलाउन सक्छिन्। तर अझै राति चलाउन सक्दिनन्।" },
                    { jp: "遠くに山が見えます。天気がいい日は、富士山も見えるそうです。", reading: "とおくにやまがみえます。てんきがいいひは、ふじさんもみえるそうです。", en: "You can see mountains in the distance. On days with good weather, apparently you can even see Mt. Fuji.", bn: "দূরে পাহাড় দেখা যায়। আবহাওয়া ভালো থাকলে নাকি ফুজি পাহাড়ও দেখা যায়।", ne: "टाढा पहाडहरू देखिन्छन्। मौसम राम्रो भएको दिन फुजी हिमाल पनि देखिन्छ रे।" },
                    { jp: "静かな場所なので、鳥の声もよく聞こえます。ここでなら、ゆっくり休めます。", reading: "しずかなばしょなので、とりのこえもよくきこえます。ここでなら、ゆっくりやすめます。", en: "Since it's a quiet place, you can hear birds well too. If it's here, you can rest peacefully.", bn: "শান্ত জায়গা বলে পাখির ডাকও ভালোভাবে শোনা যায়। এখানে হলে আরামে বিশ্রাম নেওয়া যায়।", ne: "शान्त ठाउँ भएकाले चराको आवाज पनि राम्ररी सुनिन्छ। यहाँ भए शान्तिसँग आराम गर्न सकिन्छ।" }
                ]
            }
        ]
    },
    {
        id: "passive-voice",
        title: "Passive Voice",
        stories: [
            {
                title: "財布を盗まれました",
                paragraphs: [
                    { jp: "昨日、電車の中で財布を盗まれました。とても驚きました。", reading: "きのう、でんしゃのなかでさいふをぬすまれました。とてもおどろきました。", en: "Yesterday, my wallet was stolen on the train. I was very surprised.", bn: "গতকাল ট্রেনের ভেতরে মানিব্যাগ চুরি হয়ে গিয়েছিল। খুব অবাক হয়েছিলাম।", ne: "हिजो रेलमा मेरो बटुवा चोरियो। म निकै छक्क परें।" },
                    { jp: "駅員に色々と質問されましたが、財布はまだ見つかっていません。", reading: "えきいんにいろいろとしつもんされましたが、さいふはまだみつかっていません。", en: "The station staff asked me various questions, but the wallet still hasn't been found.", bn: "স্টেশনের কর্মীরা নানারকম প্রশ্ন করেছিলেন, তবে মানিব্যাগ এখনো পাওয়া যায়নি।", ne: "स्टेसनका कर्मचारीले मलाई विभिन्न प्रश्न सोधे, तर बटुवा अझै भेटिएको छैन।" },
                    { jp: "この駅は多くの人によって毎日使われています。もっと気をつけなければなりません。", reading: "このえきはおおくのひとによってまいにちつかわれています。もっときをつけなければなりません。", en: "This station is used by many people every day. I have to be more careful.", bn: "এই স্টেশনটা প্রতিদিন অনেক মানুষ ব্যবহার করে। আরও সাবধান থাকতে হবে।", ne: "यो स्टेसन हरेक दिन धेरै मानिसले प्रयोग गर्छन्। म अझ होसियार हुनुपर्छ।" }
                ]
            },
            {
                title: "有名な小説",
                paragraphs: [
                    { jp: "この小説は世界中の人に読まれています。有名な作家によって書かれました。", reading: "このしょうせつはせかいじゅうのひとによまれています。ゆうめいなさっかによってかかれました。", en: "This novel is read by people all over the world. It was written by a famous author.", bn: "এই উপন্যাসটা সারা বিশ্বের মানুষ পড়ে। একজন বিখ্যাত লেখক এটা লিখেছিলেন।", ne: "यो उपन्यास संसारभरका मानिसहरूले पढ्छन्। यो एक प्रसिद्ध लेखकद्वारा लेखिएको हो।" },
                    { jp: "子供のとき、母によく読んでもらいました。だから、この本にとても好かれています。", reading: "こどものとき、ははによくよんでもらいました。だから、このほんにとてもすかれています。", en: "As a child, my mother often read it to me. That's why this book is very much loved by me.", bn: "ছোটবেলায় মা প্রায়ই আমাকে পড়ে শোনাতেন। তাই এই বইটা খুব প্রিয়।", ne: "सानो छँदा आमाले मलाई प्रायः पढेर सुनाउनुहुन्थ्यो। त्यसैले यो किताब मलाई निकै प्यारो छ।" },
                    { jp: "最近、この小説は映画にもされました。多くの人に見られているそうです。", reading: "さいきん、このしょうせつはえいがにもされました。おおくのひとにみられているそうです。", en: "Recently, this novel was also made into a movie. Apparently it's being watched by many people.", bn: "সম্প্রতি এই উপন্যাসটা সিনেমাও বানানো হয়েছে। শোনা যায় অনেক মানুষ এটা দেখছেন।", ne: "हालै यो उपन्यासमा सिनेमा पनि बन्यो। धेरै मानिसले हेरिरहेका छन् रे।" }
                ]
            }
        ]
    },
    {
        id: "causative-form",
        title: "Causative Form",
        stories: [
            {
                title: "子供に野菜を食べさせます",
                paragraphs: [
                    { jp: "田中さんは子供に毎日野菜を食べさせます。子供は野菜が好きではありませんが、頑張って食べます。", reading: "たなかさんはこどもにまいにちやさいをたべさせます。こどもはやさいがすきではありませんが、がんばってたべます。", en: "Tanaka makes her child eat vegetables every day. The child doesn't like vegetables, but tries hard to eat them.", bn: "তানাকা প্রতিদিন বাচ্চাকে সবজি খাওয়ায়। বাচ্চা সবজি পছন্দ করে না, তবে চেষ্টা করে খায়।", ne: "तानाकाजी बच्चालाई हरेक दिन तरकारी खुवाउँछिन्। बच्चालाई तरकारी मन पर्दैन, तर खान मेहनत गर्छ।" },
                    { jp: "週末は、子供を公園で自由に遊ばせます。とても楽しそうです。", reading: "しゅうまつは、こどもをこうえんでじゆうにあそばせます。とてもたのしそうです。", en: "On weekends, she lets the child play freely at the park. He looks very happy.", bn: "সপ্তাহান্তে বাচ্চাকে পার্কে স্বাধীনভাবে খেলতে দেয়। খুব আনন্দিত দেখায়।", ne: "सप्ताहान्तमा उनी बच्चालाई पार्कमा स्वतन्त्र रूपमा खेल्न दिन्छिन्। बच्चा निकै खुसी देखिन्छ।" },
                    { jp: "「今日は休ませてください」と子供が言いました。「分かりました」と田中さんは答えました。", reading: "「きょうはやすませてください」とこどもがいいました。「わかりました」とたなかさんはこたえました。", en: "\"Please let me rest today,\" the child said. \"Okay,\" Tanaka answered.", bn: "\"আজ বিশ্রাম নিতে দাও\" বাচ্চা বলল। \"ঠিক আছে\" তানাকা উত্তর দিল।", ne: "'आज मलाई आराम गर्न दिनुहोस्,' बच्चाले भन्यो। 'हुन्छ,' तानाकाजीले जवाफ दिइन्।" }
                ]
            },
            {
                title: "発表させてもらいました",
                paragraphs: [
                    { jp: "会議で、部長は私に意見を発表させてくれました。とても緊張しました。", reading: "かいぎで、ぶちょうはわたしにいけんをはっぴょうさせてくれました。とてもきんちょうしました。", en: "At the meeting, the department head let me present my opinion. I was very nervous.", bn: "মিটিংয়ে ম্যানেজার আমাকে মতামত উপস্থাপন করতে দিয়েছিলেন। খুব নার্ভাস লাগছিল।", ne: "बैठकमा विभाग प्रमुखले मलाई आफ्नो राय प्रस्तुत गर्न दिनुभयो। म निकै नर्भस थिएँ।" },
                    { jp: "「新しいプロジェクトを担当させていただけますか」と課長に聞きました。", reading: "「あたらしいプロジェクトをたんとうさせていただけますか」とかちょうにききました。", en: "\"Could you please let me be in charge of the new project?\" I asked the section chief.", bn: "\"নতুন প্রকল্পের দায়িত্ব দেওয়া যাবে কি?\" সেকশন চিফকে জিজ্ঞেস করলাম।", ne: "'नयाँ परियोजनाको जिम्मा मलाई दिनुहुन्छ कि?' मैले शाखा प्रमुखलाई सोधें।" },
                    { jp: "課長は喜んで、担当させてくれました。頑張って働こうと思います。", reading: "かちょうはよろこんで、たんとうさせてくれました。がんばってはたらこうとおもいます。", en: "The section chief happily let me take charge. I'm thinking of working hard.", bn: "সেকশন চিফ খুশি হয়ে দায়িত্ব দিলেন। কঠোর পরিশ্রম করব বলে ভাবছি।", ne: "शाखा प्रमुखले खुसीसाथ मलाई जिम्मा दिनुभयो। म मेहनत गर्ने सोच्दैछु।" }
                ]
            }
        ]
    },
{
        id: "causative-passive",
        title: "Causative-Passive Form",
        stories: [
            {
                title: "母に野菜を食べさせられました",
                paragraphs: [
                    { jp: "子供のころ、母に毎日野菜を食べさせられました。あまり好きではありませんでした。", reading: "こどものころ、ははにまいにちやさいをたべさせられました。あまりすきではありませんでした。", en: "When I was a child, my mother made me eat vegetables every day. I didn't like it very much.", bn: "ছোটবেলায় মা প্রতিদিন জোর করে সবজি খাওয়াতেন। খুব একটা পছন্দ ছিল না।", ne: "सानो छँदा आमाले मलाई हरेक दिन तरकारी खुवाउनुहुन्थ्यो। मलाई त्यति मन पर्दैनथ्यो।" },
                    { jp: "学校でも、漢字を百回書かされました。手が疲れました。", reading: "がっこうでも、かんじをひゃっかいかかされました。てがつかれました。", en: "At school too, I was made to write kanji a hundred times. My hand got tired.", bn: "স্কুলেও কাঞ্জি একশোবার লিখতে বাধ্য করা হতো। হাত ক্লান্ত হয়ে যেত।", ne: "स्कुलमा पनि कान्जी सय पटक लेख्न लगाइन्थ्यो। हात थाक्थ्यो।" },
                    { jp: "でも、その映画を見て、本当に泣かされました。感動的な話でした。", reading: "でも、そのえいがをみて、ほんとうになかされました。かんどうてきなはなしでした。", en: "But watching that movie really made me cry. It was a moving story.", bn: "তবে ওই সিনেমাটা দেখে সত্যিই কাঁদতে বাধ্য হয়েছিলাম। খুবই হৃদয়স্পর্শী গল্প ছিল।", ne: "तर त्यो सिनेमाले साँच्चै मलाई रुवायो। भावुक कथा थियो।" }
                ]
            },
            {
                title: "驚かされることが多いです",
                paragraphs: [
                    { jp: "田中さんの話にはいつも驚かされます。とても面白い経験をたくさんしています。", reading: "たなかさんのはなしにはいつもおどろかされます。とてもおもしろいけいけんをたくさんしています。", en: "I'm always surprised by Tanaka's stories. She's had a lot of very interesting experiences.", bn: "তানাকার গল্পে সবসময়ই অবাক হয়ে যাই। খুব মজার অনেক অভিজ্ঞতা তার আছে।", ne: "तानाकाजीका कथाले म सधैं अचम्मित हुन्छु। उनका धेरै रोचक अनुभव छन्।" },
                    { jp: "先週、パーティーで歌を歌わされました。恥ずかしかったですが、楽しかったです。", reading: "せんしゅう、パーティーでうたをうたわされました。はずかしかったですが、たのしかったです。", en: "Last week, I was made to sing a song at a party. It was embarrassing, but fun.", bn: "গত সপ্তাহে পার্টিতে জোর করে গান গাওয়ানো হয়েছিল। লজ্জা লাগলেও মজা হয়েছিল।", ne: "गत हप्ता पार्टीमा मलाई गीत गाउन लगाइयो। लाज लाग्यो, तर रमाइलो भयो।" },
                    { jp: "子供の一言に、よく考えさせられます。子供から学ぶことも多いです。", reading: "こどものひとことに、よくかんがえさせられます。こどもからまなぶこともおおいです。", en: "Children's remarks often make me think. There's a lot to learn from children too.", bn: "বাচ্চাদের একটা কথায় প্রায়ই ভাবতে বাধ্য হই। বাচ্চাদের কাছ থেকেও অনেক কিছু শেখার আছে।", ne: "बच्चाका कुराले मलाई प्रायः सोच्न बाध्य बनाउँछन्। बच्चाबाट पनि सिक्ने कुरा धेरै छन्।" }
                ]
            }
        ]
    },
    {
        id: "respectful-keigo",
        title: "Respectful Keigo (尊敬語)",
        stories: [
            {
                title: "社長がいらっしゃいます",
                paragraphs: [
                    { jp: "明日、社長が会社にいらっしゃいます。みんな緊張しています。", reading: "あした、しゃちょうがかいしゃにいらっしゃいます。みんなきんちょうしています。", en: "Tomorrow, the president will come to the office. Everyone is nervous.", bn: "আগামীকাল প্রেসিডেন্ট অফিসে আসবেন। সবাই নার্ভাস।", ne: "भोलि अध्यक्षज्यू अफिस आउनुहुन्छ। सबैजना नर्भस छन्।" },
                    { jp: "「資料をもうお読みになりましたか」と部長が聞きました。", reading: "「しりょうをもうおよみになりましたか」とぶちょうがききました。", en: "\"Have you already read the materials?\" the department head asked.", bn: "\"কাগজপত্র ইতিমধ্যে পড়েছেন কি?\" ম্যানেজার জিজ্ঞেস করলেন।", ne: "'सामग्री पढिसक्नुभयो?' विभाग प्रमुखले सोध्नुभयो।" },
                    { jp: "「どうぞこちらにお座りください」と社員が案内しました。社長はにこにこしていました。", reading: "「どうぞこちらにおすわりください」としゃいんがあんないしました。しゃちょうはにこにこしていました。", en: "\"Please sit here,\" an employee showed him. The president was smiling.", bn: "\"দয়া করে এখানে বসুন\" একজন কর্মী নির্দেশ দিলেন। প্রেসিডেন্ট মিটমিট করে হাসছিলেন।", ne: "'कृपया यहाँ बस्नुहोस्,' एक कर्मचारीले देखाए। अध्यक्षज्यू मुस्कुराइरहनुभएको थियो।" }
                ]
            },
            {
                title: "先生がおっしゃいました",
                paragraphs: [
                    { jp: "山田先生は、明日試験があるとおっしゃいました。学生は驚きました。", reading: "やまだせんせいは、あしたしけんがあるとおっしゃいました。がくせいはおどろきました。", en: "Yamada-sensei said that there's a test tomorrow. The students were surprised.", bn: "ইয়ামাদা শিক্ষক বললেন যে আগামীকাল পরীক্ষা আছে। শিক্ষার্থীরা অবাক হলো।", ne: "यामादा गुरुले भोलि परीक्षा छ भन्नुभयो। विद्यार्थीहरू छक्क परे।" },
                    { jp: "「静かに勉強なさってください」と先生はおっしゃいました。", reading: "「しずかにべんきょうなさってください」とせんせいはおっしゃいました。", en: "\"Please study quietly,\" the teacher said.", bn: "\"চুপচাপ পড়াশোনা করুন\" শিক্ষক বললেন।", ne: "'कृपया चुपचाप पढ्नुहोस्,' शिक्षकले भन्नुभयो।" },
                    { jp: "先生はいつも学生のことをよくご覧になっています。とても優しい先生です。", reading: "せんせいはいつもがくせいのことをよくごらんになっています。とてもやさしいせんせいです。", en: "The teacher always watches over the students carefully. A very kind teacher.", bn: "শিক্ষক সবসময় শিক্ষার্থীদের ভালোভাবে খেয়াল রাখেন। খুবই ভালো শিক্ষক।", ne: "शिक्षक सधैं विद्यार्थीहरूलाई ध्यानपूर्वक हेर्नुहुन्छ। निकै दयालु शिक्षक।" }
                ]
            }
        ]
    },
    {
        id: "humble-keigo",
        title: "Humble Keigo (謙譲語)",
        stories: [
            {
                title: "面接の日",
                paragraphs: [
                    { jp: "面接の日、ラキブさんは「ラキブと申します」と自己紹介しました。", reading: "めんせつのひ、ラキブさんは「ラキブともうします」とじこしょうかいしました。", en: "On the day of the interview, Rakib introduced himself, saying, \"My name is Rakib.\"", bn: "ইন্টারভিউয়ের দিন রাকিব \"আমার নাম রাকিব\" বলে নিজের পরিচয় দিল।", ne: "अन्तर्वार्ताको दिन राकिबले 'मेरो नाम राकिब हो' भनेर आफ्नो परिचय दिए।" },
                    { jp: "「資料は拝見しました」と言って、質問に答えました。", reading: "「しりょうははいけんしました」といって、しつもんにこたえました。", en: "He said, \"I have looked over the materials,\" and answered the questions.", bn: "\"কাগজপত্র দেখে নিয়েছি\" বলে প্রশ্নের উত্তর দিল।", ne: "उनले 'मैले सामग्री हेरिसकेको छु' भनेर प्रश्नहरूको उत्तर दिए।" },
                    { jp: "面接官に「弊社のことをご存じですか」と聞かれ、「はい、存じております」と答えました。", reading: "めんせつかんに「へいしゃのことをごぞんじですか」ときかれ、「はい、ぞんじております」とこたえました。", en: "When the interviewer asked, \"Do you know about our company?\" he answered, \"Yes, I am aware of it.\"", bn: "ইন্টারভিউয়ার জিজ্ঞেস করলেন, \"আমাদের কোম্পানি সম্পর্কে জানেন কি?\" উত্তর দিল, \"হ্যাঁ, জানি।\"", ne: "अन्तर्वार्ताकारले 'हाम्रो कम्पनीबारे थाहा छ?' भनेर सोध्दा उनले 'हजुर, मलाई थाहा छ' भनी जवाफ दिए।" }
                ]
            },
            {
                title: "お客様への挨拶",
                paragraphs: [
                    { jp: "店員は「いらっしゃいませ」と挨拶して、「少々お待ちください」と言いました。", reading: "てんいんは「いらっしゃいませ」とあいさつして、「しょうしょうおまちください」といいました。", en: "The clerk greeted, \"Welcome,\" and said, \"Please wait a moment.\"", bn: "দোকানি \"স্বাগতম\" বলে সম্ভাষণ করে বলল, \"একটু অপেক্ষা করুন।\"", ne: "कर्मचारीले 'स्वागत छ' भनेर अभिवादन गरे र 'कृपया एकछिन पर्खनुहोस्' भने।" },
                    { jp: "「こちらの資料をお持ちいたしました」と丁寧に渡しました。", reading: "「こちらのしりょうをおもちいたしました」とていねいにわたしました。", en: "\"I have brought these materials,\" they said, handing them over politely.", bn: "\"এই কাগজপত্রগুলো নিয়ে এসেছি\" বিনয়ের সাথে হাতে দিল।", ne: "'यी सामग्री ल्याएको छु' भन्दै नम्रतापूर्वक हस्तान्तरण गरे।" },
                    { jp: "お客様に「どうぞ召し上がってください」とお菓子を差し上げました。", reading: "おきゃくさまに「どうぞめしあがってください」とおかしをさしあげました。", en: "They offered the customer sweets, saying, \"Please go ahead and enjoy these.\"", bn: "গ্রাহককে \"দয়া করে খেয়ে নিন\" বলে মিষ্টি দিলেন।", ne: "'कृपया लिनुहोस्' भन्दै उनले ग्राहकलाई मिठाई दिए।" }
                ]
            }
        ]
    },
    {
        id: "commands-and-orders",
        title: "Commands, Orders & Strong Requests",
        stories: [
            {
                title: "先生の言葉",
                paragraphs: [
                    { jp: "高校のとき、先生はよく「早く来い」と言いました。とても厳しかったです。", reading: "こうこうのとき、せんせいはよく「はやくこい」といいました。とてもきびしかったです。", en: "In high school, the teacher often said, \"Come quickly!\" He was very strict.", bn: "হাইস্কুলে শিক্ষক প্রায়ই বলতেন \"তাড়াতাড়ি আয়!\" খুব কঠোর ছিলেন।", ne: "उच्च माध्यमिकमा शिक्षक प्रायः 'छिटो आइज!' भन्नुहुन्थ्यो। उहाँ निकै कडा हुनुहुन्थ्यो।" },
                    { jp: "「廊下を走るな」というルールもありました。「宿題を忘れるな」ともよく言われました。", reading: "「ろうかをはしるな」というルールもありました。「しゅくだいをわすれるな」ともよくいわれました。", en: "There was also a rule, \"Don't run in the hallway.\" I was also often told, \"Don't forget your homework.\"", bn: "\"বারান্দায় দৌড়াবি না\" এমন নিয়মও ছিল। \"হোমওয়ার্ক ভুলবি না\" এটাও প্রায়ই শুনতাম।", ne: "'करिडोरमा नदौड' भन्ने नियम पनि थियो। मलाई 'गृहकार्य नबिर्स' पनि प्रायः भनिन्थ्यो।" },
                    { jp: "母にも「野菜を食べなさい」とよく言われました。今、懐かしく思い出します。", reading: "ははにも「やさいをたべなさい」とよくいわれました。いま、なつかしくおもいだします。", en: "My mother also often told me, \"Eat your vegetables.\" Now, I recall it fondly.", bn: "মায়ের কাছ থেকেও প্রায়ই শুনতাম \"সবজি খাও।\" এখন নস্টালজিক লাগে মনে পড়লে।", ne: "आमाले पनि मलाई प्रायः 'तरकारी खाऊ' भन्नुहुन्थ्यो। अहिले ती कुरा मायालु सम्झना बनेका छन्।" }
                ]
            },
            {
                title: "危ないから、触るな",
                paragraphs: [
                    { jp: "工事現場に「危ないから、入るな」という看板がありました。", reading: "こうじげんばに「あぶないから、はいるな」というかんばんがありました。", en: "At the construction site, there was a sign that said, \"It's dangerous, so don't enter.\"", bn: "নির্মাণস্থলে \"বিপজ্জনক, ঢুকবেন না\" এমন একটা সাইনবোর্ড ছিল।", ne: "निर्माणस्थलमा 'खतरा छ, नपस' भन्ने सूचना थियो।" },
                    { jp: "父はいつも「電気を消せ」「静かにしろ」と大きい声で言います。", reading: "ちちはいつも「でんきをけせ」「しずかにしろ」とおおきいこえでいいます。", en: "My father always says loudly, \"Turn off the light!\" \"Be quiet!\"", bn: "বাবা সবসময় জোরে বলেন \"বাতি নিভা!\" \"চুপ থাক!\"", ne: "मेरो बुबा सधैं ठूलो स्वरमा 'बत्ती निभाऊ!' 'चुप लाग!' भन्नुहुन्छ।" },
                    { jp: "「危ないから、そこに触るな」と兄が妹に注意しました。「分かった」と妹は言いました。", reading: "「あぶないから、そこにさわるな」とあにがいもうとにちゅういしました。「わかった」といもうとはいいました。", en: "\"Don't touch that, it's dangerous,\" the older brother warned his younger sister. \"Got it,\" she said.", bn: "\"বিপজ্জনক, ওখানে ছোঁবে না\" বড় ভাই ছোট বোনকে সতর্ক করল। \"বুঝেছি\" বোন বলল।", ne: "'त्यो नछो, खतरा छ,' दाजुले बहिनीलाई सचेत गराए। 'बुझें,' उनले भनिन्।" }
                ]
            }
        ]
    },
    {
        id: "volitional-and-intentions",
        title: "Volitional Form & Intentions",
        stories: [
            {
                title: "将来の夢",
                paragraphs: [
                    { jp: "ラキブさんは将来、自分の会社を作ろうと思っています。今から準備するつもりです。", reading: "ラキブさんはしょうらい、じぶんのかいしゃをつくろうとおもっています。いまからじゅんびするつもりです。", en: "Rakib is thinking of starting his own company in the future. He intends to start preparing now.", bn: "রাকিব ভবিষ্যতে নিজের একটা কোম্পানি বানাবে বলে ভাবছে। এখন থেকেই প্রস্তুতি নেওয়ার ইচ্ছা করছে।", ne: "राकिब भविष्यमा आफ्नै कम्पनी सुरु गर्ने सोच्दैछन्। उनी अहिलेदेखि नै तयारी सुरु गर्ने इरादामा छन्।" },
                    { jp: "田中さんは大学院に進学する予定です。来年の三月に卒業する予定です。", reading: "たなかさんはだいがくいんにしんがくするよていです。らいねんのさんがつにそつぎょうするよていです。", en: "Tanaka is scheduled to go on to graduate school. She's scheduled to graduate next March.", bn: "তানাকা গ্র্যাজুয়েট স্কুলে যাওয়ার পরিকল্পনা করছে। আগামী বছরের মার্চে গ্র্যাজুয়েট হওয়ার কথা।", ne: "तानाकाजी स्नातकोत्तर पढ्ने तालिकामा छिन्। अर्को मार्चमा स्नातक हुने तालिका छ।" },
                    { jp: "「一緒に頑張ろう」と二人は約束しました。困ったら、いつでも相談しに行こうと思っています。", reading: "「いっしょにがんばろう」とふたりはやくそくしました。こまったら、いつでもそうだんしにいこうとおもっています。", en: "\"Let's do our best together,\" the two promised each other. They're thinking of coming to each other for advice anytime they're in trouble.", bn: "\"একসাথে চেষ্টা করি\" দুজন প্রতিশ্রুতি দিল। সমস্যা হলে যেকোনো সময় পরামর্শ নিতে যাবে বলে ভাবছে।", ne: "'सँगै मेहनत गरौं,' ती दुईले एकअर्कालाई वचन दिए। समस्या परे जुनसुकै बेला एकअर्कासँग सल्लाह लिने सोचमा छन्।" }
                ]
            },
            {
                title: "旅行の計画",
                paragraphs: [
                    { jp: "夏休みに、家族で旅行に行こうと思います。海に行くつもりです。", reading: "なつやすみに、かぞくでりょこうにいこうとおもいます。うみにいくつもりです。", en: "During summer vacation, I'm thinking of going on a trip with my family. I intend to go to the sea.", bn: "গ্রীষ্মের ছুটিতে পরিবার নিয়ে ভ্রমণে যাব বলে ভাবছি। সমুদ্রে যাওয়ার ইচ্ছা করছি।", ne: "गर्मी बिदामा म परिवारसँग यात्रा जाने सोच्दैछु। समुद्र जाने इरादा छ।" },
                    { jp: "ホテルは、駅の近くに予約する予定です。天気がよければ、泳ごうと思っています。", reading: "ホテルは、えきのちかくによやくするよていです。てんきがよければ、およごうとおもっています。", en: "I'm planning to book a hotel near the station. If the weather's good, I'm thinking of swimming.", bn: "হোটেলটা স্টেশনের কাছেই বুক করার পরিকল্পনা করছি। আবহাওয়া ভালো থাকলে সাঁতার কাটব বলে ভাবছি।", ne: "स्टेसन नजिकको होटल बुक गर्ने योजना छ। मौसम राम्रो भए पौडी खेल्ने सोच्दैछु।" },
                    { jp: "帰ってきたら、写真をみんなに見せようと思います。楽しい旅行にするつもりです。", reading: "かえってきたら、しゃしんをみんなにみせようとおもいます。たのしいりょこうにするつもりです。", en: "When I get back, I'm thinking of showing everyone the photos. I intend to make it a fun trip.", bn: "ফিরে এসে সবাইকে ছবি দেখাব বলে ভাবছি। আনন্দের একটা ভ্রমণ করার ইচ্ছা করছি।", ne: "फर्केपछि सबैलाई फोटो देखाउने सोच्दैछु। रमाइलो यात्रा बनाउने इरादा छ।" }
                ]
            }
        ]
    },
{
        id: "reasons-and-connectors",
        title: "Reasons & Connecting Sentences",
        stories: [
            {
                title: "休みの日の過ごし方",
                paragraphs: [
                    { jp: "休みの日は、本を読んだり、料理をしたりします。音楽を聞きながら過ごすのが好きです。", reading: "やすみのひは、ほんをよんだり、りょうりをしたりします。おんがくをききながらすごすのがすきです。", en: "On days off, I read books, cook, and so on. I like spending time while listening to music.", bn: "ছুটির দিনে বই পড়া, রান্না করা—এসবই করি। গান শুনতে শুনতে সময় কাটাতে পছন্দ করি।", ne: "बिदाको दिन म किताब पढ्ने, खाना पकाउने आदि गर्छु। मलाई संगीत सुन्दै समय बिताउन मन पर्छ।" },
                    { jp: "この店は安いし、料理もおいしいし、よく行きます。散歩したり、写真を撮ったりするのも好きです。", reading: "このみせはやすいし、りょうりもおいしいし、よくいきます。さんぽしたり、しゃしんをとったりするのもすきです。", en: "This shop is cheap and the food is delicious, so I go there often. I also like taking walks and taking photos.", bn: "এই দোকানটা সস্তাও, খাবারও সুস্বাদু, তাই প্রায়ই যাই। হাঁটাহাঁটি করা, ছবি তোলা—এসবও পছন্দ করি।", ne: "यो पसल सस्तो पनि छ, खाना मिठो पनि छ, त्यसैले म प्रायः जान्छु। मलाई टहलिने र फोटो खिच्ने पनि मन पर्छ।" },
                    { jp: "頭が痛いし、少し疲れているし、今日はゆっくりしたいです。今日は無理をしないつもりです。", reading: "あたまがいたいし、すこしつかれているし、きょうはゆっくりしたいです。きょうはむりをしないつもりです。", en: "My head hurts and I'm a bit tired, so I want to relax today. I don't plan to push myself today.", bn: "মাথা ব্যথা করছে, একটু ক্লান্তও লাগছে, তাই আজ একটু আরাম করতে চাই। আজ নিজেকে বেশি চাপ দেব না।", ne: "टाउको पनि दुखेको छ, अलि थाकेको पनि छु, त्यसैले आज आराम गर्न चाहन्छु। आज अति नगर्ने विचार छ।" }
                ]
            },
            {
                title: "忙しい一週間",
                paragraphs: [
                    { jp: "今週は、会議があるし、宿題も多いし、とても忙しいです。", reading: "こんしゅうは、かいぎがあるし、しゅくだいもおおいし、とてもいそがしいです。", en: "This week, there's a meeting, and I also have a lot of homework, so I'm very busy.", bn: "এই সপ্তাহে মিটিং আছে, হোমওয়ার্কও অনেক, তাই খুব ব্যস্ত।", ne: "यो हप्ता बैठक पनि छ, गृहकार्य पनि धेरै छ, त्यसैले म निकै व्यस्त छु।" },
                    { jp: "電車の中で本を読んだり、単語を覚えたりします。歩きながら考えることも多いです。", reading: "でんしゃのなかでほんをよんだり、たんごをおぼえたりします。あるきながらかんがえることもおおいです。", en: "On the train, I read books, memorize words, and so on. I also think a lot while walking.", bn: "ট্রেনে বই পড়া, শব্দ মুখস্থ করা—এসবই করি। হাঁটতে হাঁটতেও অনেক কিছু ভাবি।", ne: "रेलमा म किताब पढ्ने, शब्द याद गर्ने आदि गर्छु। हिँड्दै पनि धेरै कुरा सोच्छु।" },
                    { jp: "忙しいし、疲れているし、週末はゆっくり休むつもりです。", reading: "いそがしいし、つかれているし、しゅうまつはゆっくりやすむつもりです。", en: "I'm busy and I'm tired, so I intend to rest peacefully on the weekend.", bn: "ব্যস্ত, ক্লান্তও, তাই সপ্তাহান্তে আরামে বিশ্রাম নেওয়ার ইচ্ছা করছি।", ne: "व्यस्त पनि छु, थाकेको पनि छु, त्यसैले सप्ताहान्तमा शान्तिसँग आराम गर्ने इरादा छ।" }
                ]
            }
        ]
    },
    {
        id: "concession-and-contrast",
        title: "Concession, Contrast & Unexpected Outcomes",
        stories: [
            {
                title: "諦めない気持ち",
                paragraphs: [
                    { jp: "一生懸命勉強したのに、試験の結果はあまりよくありませんでした。", reading: "いっしょうけんめいべんきょうしたのに、しけんのけっかはあまりよくありませんでした。", en: "Even though I studied hard, the exam results weren't very good.", bn: "প্রাণপণ পড়াশোনা করার পরও পরীক্ষার ফলাফল খুব একটা ভালো হয়নি।", ne: "धेरै मेहनतले पढे तापनि परीक्षाको नतिजा त्यति राम्रो आएन।" },
                    { jp: "残念でしたが、それでも、諦めませんでした。難しいけれど、来月もう一度受けるつもりです。", reading: "ざんねんでしたが、それでも、あきらめませんでした。むずかしいけれど、らいげつもういちどうけるつもりです。", en: "It was disappointing, but even so, I didn't give up. Even though it's difficult, I plan to take it again next month.", bn: "খারাপ লেগেছিল, তবু হাল ছাড়িনি। কঠিন হলেও, আগামী মাসে আবার পরীক্ষা দেওয়ার ইচ্ছা আছে।", ne: "निराश भएँ, तर तैपनि हार मानिनँ। गाह्रो भए पनि अर्को महिना फेरि दिने योजना छ।" },
                    { jp: "天気がいいのに、家でずっと勉強していました。外に出たかったけれど、我慢しました。", reading: "てんきがいいのに、いえでずっとべんきょうしていました。そとにでたかったけれど、がまんしました。", en: "Even though the weather was nice, I was studying at home the whole time. I wanted to go outside, but I held back.", bn: "আবহাওয়া সুন্দর হওয়া সত্ত্বেও বাসায় সারাক্ষণ পড়াশোনা করছিলাম। বাইরে যেতে ইচ্ছা করলেও সামলে নিয়েছিলাম।", ne: "मौसम राम्रो भए तापनि म दिनभर घरमै पढिरहें। बाहिर जान मन थियो, तर मन थामें।" }
                ]
            },
            {
                title: "小さいけれど、丈夫です",
                paragraphs: [
                    { jp: "この部屋は小さいけれど、とても便利です。駅から近いのに、家賃は安いです。", reading: "このへやはちいさいけれど、とてもべんりです。えきからちかいのに、やちんはやすいです。", en: "This room is small, but very convenient. Even though it's close to the station, the rent is cheap.", bn: "এই ঘরটা ছোট হলেও খুব সুবিধাজনক। স্টেশনের কাছে হওয়া সত্ত্বেও ভাড়া কম।", ne: "यो कोठा सानो छ, तर निकै सुविधाजनक छ। स्टेसन नजिकै भए तापनि भाडा सस्तो छ।" },
                    { jp: "古いのに、部屋の中はきれいです。それでも、少し狭いと感じることもあります。", reading: "ふるいのに、へやのなかはきれいです。それでも、すこしせまいとかんじることもあります。", en: "Even though it's old, the inside of the room is clean. Even so, sometimes I feel it's a bit cramped.", bn: "পুরনো হওয়া সত্ত্বেও ঘরের ভেতরটা পরিষ্কার। তবুও মাঝেমধ্যে একটু ছোট মনে হয়।", ne: "पुरानो भए तापनि कोठाभित्र सफा छ। तैपनि कहिलेकाहीं अलि साँघुरो लाग्छ।" },
                    { jp: "家具は少ないけれど、必要な物は全部あります。それでも、いつか広い家に住みたいです。", reading: "かぐはすくないけれど、ひつようなものはぜんぶあります。それでも、いつかひろいいえにすみたいです。", en: "There's not much furniture, but everything I need is there. Even so, someday I want to live in a spacious house.", bn: "আসবাবপত্র কম হলেও দরকারি সবকিছুই আছে। তবুও একদিন একটা বড় বাড়িতে থাকতে চাই।", ne: "फर्निचर धेरै छैन, तर चाहिने सबै कुरा छ। तैपनि कुनै दिन फराकिलो घरमा बस्न चाहन्छु।" }
                ]
            }
        ]
    },
    {
        id: "quoting-and-reported-speech",
        title: "Quoting & Reported Speech",
        stories: [
            {
                title: "噂を聞きました",
                paragraphs: [
                    { jp: "田中さんによると、山田さんは来月結婚するそうです。とても幸せだと言っていました。", reading: "たなかさんによると、やまださんはらいげつけっこんするそうです。とてもしあわせだといっていました。", en: "According to Tanaka, Yamada is getting married next month. She said she's very happy.", bn: "তানাকার মতে, ইয়ামাদা আগামী মাসে বিয়ে করছে। সে নাকি বলেছিল খুব খুশি।", ne: "तानाकाजीका अनुसार यामादाजीको अर्को महिना विवाह हुँदैछ। उहाँ निकै खुसी हुनुहुन्छ रे।" },
                    { jp: "相手はとても優しい人だということです。二人はきっと幸せになると思います。", reading: "あいてはとてもやさしいひとだということです。ふたりはきっとしあわせになるとおもいます。", en: "I hear the partner is a very kind person. I think the two of them will surely be happy.", bn: "তার সঙ্গী নাকি খুব ভালো মানুষ। মনে হয় দুজনেই নিশ্চয়ই সুখী হবে।", ne: "उहाँको जीवनसाथी निकै दयालु व्यक्ति हुनुहुन्छ रे। ती दुई पक्कै सुखी हुनुहुनेछ जस्तो लाग्छ।" },
                    { jp: "「ラキブさんも結婚するつもりだって」と誰かが言っていました。冗談でしょう。", reading: "「ラキブさんもけっこんするつもりだって」とだれかがいっていました。じょうだんでしょう。", en: "Someone said, \"I heard Rakib is planning to get married too.\" It's probably a joke.", bn: "\"রাকিবও নাকি বিয়ে করার ইচ্ছা করছে\" কেউ একজন বলছিল। মনে হয় মজা করছিল।", ne: "कसैले 'राकिब पनि विवाह गर्ने योजनामा छन् रे' भन्यो। सायद ठट्टा होला।" }
                ]
            },
            {
                title: "先生の話",
                paragraphs: [
                    { jp: "先生は、来週テストがあると言っていました。学生たちは少し驚きました。", reading: "せんせいは、らいしゅうテストがあるといっていました。がくせいたちはすこしおどろきました。", en: "The teacher said there would be a test next week. The students were a bit surprised.", bn: "শিক্ষক বলেছিলেন যে আগামী সপ্তাহে পরীক্ষা আছে। শিক্ষার্থীরা একটু অবাক হয়েছিল।", ne: "शिक्षकले अर्को हप्ता परीक्षा हुने भन्नुभयो। विद्यार्थीहरू अलि छक्क परे।" },
                    { jp: "「今回のテストは難しいということです」とラキブさんが教えてくれました。", reading: "「こんかいのテストはむずかしいということです」とラキブさんがおしえてくれました。", en: "\"I hear this test is difficult,\" Rakib told me.", bn: "\"এবারের পরীক্ষাটা নাকি কঠিন\" রাকিব জানিয়ে দিল।", ne: "'यो परीक्षा गाह्रो हुन्छ रे,' राकिबले मलाई भने।" },
                    { jp: "「頑張って勉強しなきゃ」って田中さんが言いました。それで、みんなで一緒に勉強しました。", reading: "「がんばってべんきょうしなきゃ」ってたなかさんがいいました。それで、みんなでいっしょにべんきょうしました。", en: "\"I've gotta study hard,\" Tanaka said. So everyone studied together.", bn: "\"পরিশ্রম করে পড়তে হবে\" তানাকা বলল। তাই সবাই মিলে একসাথে পড়াশোনা করল।", ne: "'मेहनतले पढ्नैपर्छ,' तानाकाजीले भनिन्। त्यसैले सबैले सँगै पढे।" }
                ]
            }
        ]
    },
    {
        id: "degree-and-extent",
        title: "Degree & Extent",
        stories: [
            {
                title: "飲みすぎました",
                paragraphs: [
                    { jp: "昨日の飲み会で、ラキブさんは少し飲みすぎました。今日は頭が痛いです。", reading: "きのうののみかいで、ラキブさんはすこしのみすぎました。きょうはあたまがいたいです。", en: "At yesterday's drinking party, Rakib drank a bit too much. Today his head hurts.", bn: "গতকালের পার্টিতে রাকিব একটু বেশি মদ খেয়ে ফেলেছিল। আজ মাথা ব্যথা করছে।", ne: "हिजोको भोजमा राकिबले अलि धेरै नै पिए। आज उनको टाउको दुखेको छ।" },
                    { jp: "動けないほど痛いわけではありませんが、少し辛いです。水を五杯くらい飲みました。", reading: "うごけないほどいたいわけではありませんが、すこしつらいです。みずをごはいくらいのみました。", en: "It's not so painful that he can't move, but it's a bit rough. He drank about five glasses of water.", bn: "নড়তে না পারার মতো ব্যথা না হলেও একটু কষ্ট হচ্ছে। প্রায় পাঁচ গ্লাস পানি খেয়েছে।", ne: "हिँड्नै नसक्ने गरी दुखेको त होइन, तर अलि गाह्रो छ। उनले करिब पाँच गिलास पानी पिए।" },
                    { jp: "彼ほどお酒に強い人はいません。でも、次はあまり飲まないと言いました。", reading: "かれほどおさけにつよいひとはいません。でも、つぎはあまりのまないといいました。", en: "There's no one who can hold their liquor as well as he can. But he said he won't drink much next time.", bn: "তার মতো মদ সহ্য করতে পারে এমন কেউ নেই। তবে সে বলেছে পরের বার বেশি খাবে না।", ne: "उनीजत्तिको रक्सी धान्न सक्ने कोही छैन। तर अर्को पटक धेरै नपिउने भने।" }
                ]
            },
            {
                title: "働きすぎです",
                paragraphs: [
                    { jp: "田中さんは最近、働きすぎだと思います。毎日十時間くらい会社にいます。", reading: "たなかさんはさいきん、はたらきすぎだとおもいます。まいにちじゅうじかんくらいかいしゃにいます。", en: "I think Tanaka has been working too much lately. She's at the office about ten hours every day.", bn: "মনে হয় তানাকা সম্প্রতি অতিরিক্ত কাজ করছে। প্রতিদিন প্রায় দশ ঘণ্টা অফিসে থাকে।", ne: "मलाई लाग्छ तानाकाजीले आजकल धेरै नै काम गरिरहेकी छिन्। उनी हरेक दिन करिब दस घण्टा अफिसमा हुन्छिन्।" },
                    { jp: "疲れが顔に出るほど、無理をしています。少しくらい休んでください。", reading: "つかれがかおにでるほど、むりをしています。すこしくらいやすんでください。", en: "She's pushing herself so hard that the tiredness shows on her face. Please rest at least a little.", bn: "ক্লান্তি মুখে ফুটে ওঠার মতো নিজেকে চাপ দিচ্ছে। অন্তত একটু বিশ্রাম নাও।", ne: "अनुहारमा थकान देखिने गरी अति गरिरहेकी छिन्। कृपया अलिकति भए पनि आराम गर्नुहोस्।" },
                    { jp: "「働きすぎですよ」とラキブさんが心配して言いました。田中さんも少し休むと約束しました。", reading: "「はたらきすぎですよ」とラキブさんがしんぱいしていいました。たなかさんもすこしやすむとやくそくしました。", en: "\"You're working too much,\" Rakib said worriedly. Tanaka also promised to rest a bit.", bn: "\"অতিরিক্ত কাজ করছ\" রাকিব চিন্তিত হয়ে বলল। তানাকাও একটু বিশ্রাম নেবে বলে প্রতিশ্রুতি দিল।", ne: "'तपाईं धेरै नै काम गर्दै हुनुहुन्छ,' राकिबले चिन्तित भएर भने। तानाकाजीले पनि अलि आराम गर्ने वचन दिइन्।" }
                ]
            }
        ]
    },
    {
        id: "difficulty-and-ease",
        title: "Difficulty & Ease of Doing",
        stories: [
            {
                title: "使いやすいアプリ",
                paragraphs: [
                    { jp: "ラキブさんは新しいアプリを使ってみました。画面が見やすくて、使いやすいです。", reading: "ラキブさんはあたらしいアプリをつかってみました。がめんがみやすくて、つかいやすいです。", en: "Rakib tried using a new app. The screen is easy to see and easy to use.", bn: "রাকিব নতুন একটা অ্যাপ ব্যবহার করে দেখল। স্ক্রিনটা দেখতে সহজ, ব্যবহারও সহজ।", ne: "राकिबले नयाँ एप चलाएर हेरे। स्क्रिन हेर्न सजिलो छ र चलाउन पनि सजिलो छ।" },
                    { jp: "古いアプリは字が読みにくくて、設定の仕方も分かりにくかったです。", reading: "ふるいアプリはじがよみにくくて、せっていのしかたもわかりにくかったです。", en: "The old app had text that was hard to read, and the setup method was also hard to understand.", bn: "পুরনো অ্যাপটায় লেখা পড়া কষ্টকর ছিল, সেটিংস করার পদ্ধতিও বোঝা কঠিন ছিল।", ne: "पुरानो एपका अक्षर पढ्न गाह्रो थिए, सेटिङ गर्ने तरिका पनि बुझ्न गाह्रो थियो।" },
                    { jp: "田中さんに写真の撮り方を教えてもらいました。とても簡単で、覚えやすかったです。", reading: "たなかさんにしゃしんのとりかたをおしえてもらいました。とてもかんたんで、おぼえやすかったです。", en: "Tanaka taught him how to take photos. It was very simple and easy to remember.", bn: "তানাকার কাছে ছবি তোলার পদ্ধতি শিখে নিল। খুব সহজ, মনে রাখাও সহজ ছিল।", ne: "तानाकाजीले उनलाई फोटो खिच्ने तरिका सिकाइन्। निकै सरल र याद गर्न सजिलो थियो।" }
                ]
            },
            {
                title: "食べやすい料理",
                paragraphs: [
                    { jp: "このパンは柔らかくて、とても食べやすいです。子供にも食べやすい味です。", reading: "このパンはやわらかくて、とてもたべやすいです。こどもにもたべやすいあじです。", en: "This bread is soft and very easy to eat. It's a taste that's easy for children to eat too.", bn: "এই রুটিটা নরম, খেতেও খুব সহজ। বাচ্চাদেরও খেতে সহজ স্বাদ।", ne: "यो रोटी नरम छ, खान निकै सजिलो छ। बच्चाहरूलाई पनि खान सजिलो हुने स्वाद हो।" },
                    { jp: "反対に、あの店の料理は硬くて、少し食べにくいです。", reading: "はんたいに、あのみせのりょうりはかたくて、すこしたべにくいです。", en: "On the other hand, that shop's food is hard and a bit difficult to eat.", bn: "বিপরীতে, ওই দোকানের খাবার শক্ত, খেতে একটু কষ্ট হয়।", ne: "अर्कोतिर, त्यो पसलको खाना कडा छ र खान अलि गाह्रो छ।" },
                    { jp: "料理の作り方が分かりやすいレシピの本を買いました。今度、作ってみたいです。", reading: "りょうりのつくりかたがわかりやすいレシピのほんをかいました。こんど、つくってみたいです。", en: "I bought a recipe book where the way of cooking is easy to understand. I want to try making it sometime.", bn: "রান্নার পদ্ধতি সহজে বোঝা যায় এমন একটা রেসিপি বই কিনলাম। কখনো বানিয়ে দেখতে চাই।", ne: "मैले पकाउने तरिका बुझ्न सजिलो भएको विधिको किताब किनें। कुनै बेला बनाएर हेर्न चाहन्छु।" }
                ]
            }
        ]
    },
{
        id: "change-of-state",
        title: "Change of State & Decisions",
        stories: [
            {
                title: "福岡に引っ越すことになりました",
                paragraphs: [
                    { jp: "田中さんは来月から福岡で働くことになりました。急な話で、驚きました。", reading: "たなかさんはらいげつからふくおかではたらくことになりました。きゅうなはなしで、おどろきました。", en: "It's been decided that Tanaka will work in Fukuoka starting next month. It was a sudden thing, and I was surprised.", bn: "তানাকার আগামী মাস থেকে ফুকুওকায় কাজ করার সিদ্ধান্ত হয়ে গেছে। হঠাৎ ব্যাপার, অবাক হয়েছিলাম।", ne: "अर्को महिनादेखि तानाकाजी फुकुओकामा काम गर्ने निर्णय भयो। अचानक भएकाले म छक्क परें।" },
                    { jp: "だから、今住んでいる部屋を引っ越すことにしました。荷物の整理もしました。", reading: "だから、いますんでいるへやをひっこすことにしました。にもつのせいりもしました。", en: "So, she decided to move out of the room she's living in now. She also sorted out her belongings.", bn: "তাই এখন যে ঘরে থাকছে সেটা ছেড়ে চলে যাওয়ার সিদ্ধান্ত নিল। জিনিসপত্রও গুছিয়ে নিল।", ne: "त्यसैले उनले अहिले बसिरहेको कोठा छोड्ने निर्णय गरिन्। आफ्ना सामान पनि मिलाइन्।" },
                    { jp: "最近、敬語も上手に使えるようになりました。新しい生活にも、すぐ慣れると思います。", reading: "さいきん、けいごもじょうずにつかえるようになりました。あたらしいせいかつにも、すぐなれるとおもいます。", en: "Lately she's become able to use keigo well too. She thinks she'll get used to the new life quickly too.", bn: "সম্প্রতি কেইগোও ভালোভাবে ব্যবহার করতে পারছে। নতুন জীবনেও শীঘ্রই অভ্যস্ত হয়ে যাবে বলে মনে করে।", ne: "आजकल उनी केइगो पनि राम्ररी प्रयोग गर्न सक्ने भएकी छिन्। नयाँ जीवनमा पनि छिट्टै अभ्यस्त होउँला भन्ने उनलाई लाग्छ।" }
                ]
            },
            {
                title: "毎日運動することにしました",
                paragraphs: [
                    { jp: "医者に、もっと運動してくださいと言われました。だから、毎日運動することにしました。", reading: "いしゃに、もっとうんどうしてくださいといわれました。だから、まいにちうんどうすることにしました。", en: "The doctor told me to exercise more. So, I decided to exercise every day.", bn: "ডাক্তার আরও ব্যায়াম করতে বলেছেন। তাই প্রতিদিন ব্যায়াম করার সিদ্ধান্ত নিলাম।", ne: "डाक्टरले मलाई अझ व्यायाम गर्न भन्नुभयो। त्यसैले मैले हरेक दिन व्यायाम गर्ने निर्णय गरें।" },
                    { jp: "最初は大変でしたが、今は楽しく運動できるようになりました。", reading: "さいしょはたいへんでしたが、いまはたのしくうんどうできるようになりました。", en: "At first it was hard, but now I've become able to exercise happily.", bn: "প্রথমে কষ্ট হলেও এখন আনন্দের সাথে ব্যায়াম করতে পারা শুরু করেছি।", ne: "सुरुमा गाह्रो थियो, तर अहिले खुसीसाथ व्यायाम गर्न सक्ने भएको छु।" },
                    { jp: "来月から、ジムに通うことになりました。健康的な生活をしたいです。", reading: "らいげつから、ジムにかようことになりました。けんこうてきなせいかつをしたいです。", en: "Starting next month, it's been arranged that I'll go to the gym. I want to live a healthy life.", bn: "আগামী মাস থেকে জিমে যাওয়া ঠিক হয়েছে। স্বাস্থ্যকর জীবনযাপন করতে চাই।", ne: "अर्को महिनादेखि म जिम जाने व्यवस्था भएको छ। म स्वस्थ जीवन बिताउन चाहन्छु।" }
                ]
            }
        ]
    },
    {
        id: "time-and-simultaneity",
        title: "Time Relations & Simultaneous Actions",
        stories: [
            {
                title: "引っ越しの準備中",
                paragraphs: [
                    { jp: "今、荷物を整理しているところです。実は、さっき箱を全部閉じたところです。", reading: "いま、にもつをせいりしているところです。じつは、さっきはこをぜんぶとじたところです。", en: "I'm just in the middle of organizing my things right now. Actually, I just finished closing all the boxes a moment ago.", bn: "এখন জিনিসপত্র গুছাচ্ছি। আসলে এইমাত্র সব বাক্স বন্ধ করা শেষ করলাম।", ne: "म अहिले सामान मिलाउँदैछु। वास्तवमा, भर्खरै सबै बाकस बन्द गरिसकें।" },
                    { jp: "先月、引っ越したばかりのラキブさんが手伝いに来てくれました。", reading: "せんげつ、ひっこしたばかりのラキブさんがてつだいにきてくれました。", en: "Rakib, who just moved last month, came to help.", bn: "গত মাসেই মাত্র বাসা বদলানো রাকিব সাহায্য করতে এসেছিল।", ne: "गत महिना मात्र घर सरेका राकिब सघाउन आए।" },
                    { jp: "この箱、開けたままでした。窓も開いたままなので、閉めましょう。", reading: "このはこ、あけたままでした。まどもあいたままなので、しめましょう。", en: "This box was left open. The window is also left open, so let's close it.", bn: "এই বাক্সটা খোলাই ছিল। জানালাও খোলা রয়ে গেছে, তাই বন্ধ করি।", ne: "यो बाकस खुलै छोडिएछ। झ्याल पनि खुलै छ, बन्द गरौं।" }
                ]
            },
            {
                title: "会議が終わったところです",
                paragraphs: [
                    { jp: "ちょうど会議が終わったところです。少し疲れました。", reading: "ちょうどかいぎがおわったところです。すこしつかれました。", en: "The meeting just ended. I'm a bit tired.", bn: "এইমাত্র মিটিং শেষ হলো। একটু ক্লান্ত লাগছে।", ne: "बैठक भर्खरै सकियो। म अलि थाकेको छु।" },
                    { jp: "資料を作っているところに、電話がかかってきました。", reading: "しりょうをつくっているところに、でんわがかかってきました。", en: "While I was in the middle of making materials, a call came in.", bn: "কাগজপত্র বানানোর সময়ই একটা ফোন এলো।", ne: "म सामग्री तयार गर्दै गर्दा फोन आयो।" },
                    { jp: "電話に出たばかりなのに、もう会議室に呼ばれました。今日は忙しいままです。", reading: "でんわにでたばかりなのに、もうかいぎしつによばれました。きょうはいそがしいままです。", en: "I had only just answered the phone, but I was already called to the meeting room. Today remains busy.", bn: "এইমাত্র ফোন ধরেছি, তবুও মিটিং রুমে ডাকা হলো। আজ ব্যস্ততাই থেকে যাচ্ছে।", ne: "भर्खरै फोन उठाएको थिएँ, तर तुरुन्तै बैठक कक्षमा बोलाइयो। आज पनि व्यस्त नै छ।" }
                ]
            }
        ]
    },
    {
        id: "uncertainty-and-possibility",
        title: "Uncertainty, Possibility & Confirmation",
        stories: [
            {
                title: "明日の天気",
                paragraphs: [
                    { jp: "明日雨が降るかどうか、まだ分かりません。曇っていますから、降るかもしれません。", reading: "あしたあめがふるかどうか、まだわかりません。くもっていますから、ふるかもしれません。", en: "I still don't know whether it will rain tomorrow or not. Since it's cloudy, it might rain.", bn: "আগামীকাল বৃষ্টি হবে কিনা এখনো জানা নেই। মেঘলা তো, তাই হতেও পারে।", ne: "भोलि पानी पर्छ कि पर्दैन अझै थाहा छैन। बादल लागेकाले पानी पर्न सक्छ।" },
                    { jp: "天気予報によると、午後は晴れるはずです。朝は少し寒いでしょう。", reading: "てんきよほうによると、ごごははれるはずです。あさはすこしさむいでしょう。", en: "According to the weather forecast, it should clear up in the afternoon. It'll probably be a bit cold in the morning.", bn: "পূর্বাভাস অনুযায়ী বিকেলে রোদ ওঠার কথা। সকালে একটু ঠান্ডা থাকবে হয়তো।", ne: "मौसम पूर्वानुमानअनुसार दिउँसो उघ्रिनुपर्छ। बिहान अलि चिसो होला।" },
                    { jp: "ハイキングに行けるかどうか、まだ決まっていませんが、たぶん行けるはずです。", reading: "ハイキングにいけるかどうか、まだきまっていませんが、たぶんいけるはずです。", en: "It's still not decided whether we can go hiking or not, but we should probably be able to go.", bn: "হাইকিংয়ে যেতে পারব কিনা এখনো ঠিক না হলেও, সম্ভবত যেতে পারব।", ne: "पदयात्रा जान सकिन्छ कि सकिँदैन अझै तय भएको छैन, तर सायद जान सकिनुपर्छ।" }
                ]
            },
            {
                title: "田中さんは来られるでしょうか",
                paragraphs: [
                    { jp: "田中さんが来られるかどうか、まだ分かりません。忙しいかもしれません。", reading: "たなかさんがこられるかどうか、まだわかりません。いそがしいかもしれません。", en: "I still don't know whether Tanaka can come or not. She might be busy.", bn: "তানাকা আসতে পারবে কিনা এখনো জানা নেই। হয়তো ব্যস্ত থাকতে পারে।", ne: "तानाकाजी आउन सक्छिन् कि सक्दिनन् अझै थाहा छैन। उनी व्यस्त हुन सक्छिन्।" },
                    { jp: "でも、もう返事をくれたはずです。たぶん、大丈夫でしょう。", reading: "でも、もうへんじをくれたはずです。たぶん、だいじょうぶでしょう。", en: "But she should have already given a reply. It's probably fine.", bn: "তবে ততক্ষণে উত্তর দেওয়ার কথা। সম্ভবত ঠিক আছে।", ne: "तर उनले जवाफ दिइसकेको हुनुपर्छ। सायद ठीकै होला।" },
                    { jp: "本当に来るかどうか、明日確認するつもりです。来られるといいですね。", reading: "ほんとうにくるかどうか、あしたかくにんするつもりです。こられるといいですね。", en: "I intend to confirm tomorrow whether she's really coming or not. It would be nice if she can come.", bn: "সত্যিই আসবে কিনা আগামীকাল নিশ্চিত করার ইচ্ছা করছি। আসতে পারলে ভালো হয়।", ne: "उनी साँच्चै आउँछिन् कि आउँदिनन् भोलि पक्का गर्ने इरादा छ। आउन सकिन् भने राम्रो हुन्थ्यो।" }
                ]
            }
        ]
    },
    {
        id: "purpose-and-advice",
        title: "Purpose & Giving Advice",
        stories: [
            {
                title: "健康のために",
                paragraphs: [
                    { jp: "太らないように、野菜をたくさん食べたほうがいいです。", reading: "ふとらないように、やさいをたくさんたべたほうがいいです。", en: "So as not to gain weight, you should eat plenty of vegetables.", bn: "মোটা না হওয়ার জন্য প্রচুর সবজি খাওয়া ভালো।", ne: "मोटाउनुहुन्न भनेर प्रशस्त तरकारी खानुपर्छ।" },
                    { jp: "よく眠れるように、夜遅くに食べないほうがいいです。", reading: "よくねむれるように、よるおそくにたべないほうがいいです。", en: "So that you can sleep well, you'd better not eat late at night.", bn: "ভালো ঘুমের জন্য রাতে দেরিতে না খাওয়াই ভালো।", ne: "राम्रो निद्रा लागोस् भनेर राति अबेर नखानु राम्रो।" },
                    { jp: "健康のために、毎日少し運動したほうがいいと医者に言われました。", reading: "けんこうのために、まいにちすこしうんどうしたほうがいいといしゃにいわれました。", en: "The doctor told me that for my health, I should exercise a little every day.", bn: "স্বাস্থ্যের জন্য প্রতিদিন একটু ব্যায়াম করা ভালো বলে ডাক্তার জানিয়েছিলেন।", ne: "डाक्टरले स्वास्थ्यका लागि हरेक दिन अलिकति व्यायाम गर्नुपर्छ भन्नुभयो।" }
                ]
            },
            {
                title: "試験のアドバイス",
                paragraphs: [
                    { jp: "忘れないように、今からノートにまとめたほうがいいです。", reading: "わすれないように、いまからノートにまとめたほうがいいです。", en: "So as not to forget, you should summarize it in your notebook starting now.", bn: "ভুলে না যাওয়ার জন্য এখন থেকেই নোটবুকে গুছিয়ে রাখা ভালো।", ne: "नबिर्सनका लागि अहिलेदेखि नै कापीमा सारांश लेख्नुपर्छ।" },
                    { jp: "試験の前の日は、遅くまで勉強しないほうがいいですよ。", reading: "しけんのまえのひは、おそくまでべんきょうしないほうがいいですよ。", en: "The day before the exam, you shouldn't study late.", bn: "পরীক্ষার আগের দিন রাত করে পড়াশোনা না করাই ভালো।", ne: "परीक्षाको अघिल्लो दिन अबेरसम्म पढ्नु हुँदैन।" },
                    { jp: "分かるように、田中さんは丁寧に説明してくれました。おかげで、少し安心しました。", reading: "わかるように、たなかさんはていねいにせつめいしてくれました。おかげで、すこしあんしんしました。", en: "So that I would understand, Tanaka explained carefully. Thanks to that, I felt a bit relieved.", bn: "বোঝার জন্য তানাকা বিস্তারিতভাবে ব্যাখ্যা করে দিল। তার কারণে একটু স্বস্তি পেলাম।", ne: "मैले बुझूँ भनेर तानाकाजीले ध्यानपूर्वक बुझाइन्। त्यसैको कारण म अलि ढुक्क भएँ।" }
                ]
            }
        ]
    },
    {
        id: "compound-verbs-and-review",
        title: "Compound Verbs & Everyday Expressions",
        stories: [
            {
                title: "三年間の日本語学習",
                paragraphs: [
                    { jp: "ラキブさんは三年前から日本語を勉強し始めました。今もまだ勉強し続けています。", reading: "ラキブさんはさんねんまえからにほんごをべんきょうしはじめました。いまもまだべんきょうしつづけています。", en: "Rakib started studying Japanese three years ago. He's still continuing to study even now.", bn: "রাকিব তিন বছর আগে থেকে জাপানি ভাষা শেখা শুরু করেছিল। এখনও পড়াশোনা চালিয়ে যাচ্ছে।", ne: "राकिबले तीन वर्षअघि जापानी पढ्न थाले। अहिले पनि पढाइ जारी राखेका छन्।" },
                    { jp: "妹も日本語を習いたがっています。漢字とか、文法とか、色々教えてあげたいです。", reading: "いもうともにほんごをならいたがっています。かんじとか、ぶんぽうとか、いろいろおしえてあげたいです。", en: "His little sister wants to learn Japanese too. He wants to teach her various things like kanji and grammar.", bn: "তার ছোট বোনও জাপানি শিখতে চাইছে। কাঞ্জি, ব্যাকরণ—নানা কিছু শেখাতে চায়।", ne: "उनकी बहिनी पनि जापानी सिक्न चाहन्छिन्। उनी बहिनीलाई कान्जी र व्याकरणजस्ता विभिन्न कुरा सिकाउन चाहन्छन्।" },
                    { jp: "この三年間、本当にたくさんのことを学びました。これからも一緒に勉強し続けようと思っています。", reading: "このさんねんかん、ほんとうにたくさんのことをまなびました。これからもいっしょにべんきょうしつづけようとおもっています。", en: "Over these three years, he's really learned a lot. He's thinking of continuing to study together from now on too.", bn: "এই তিন বছরে সত্যিই অনেক কিছু শিখেছে। এখন থেকেও একসাথে পড়াশোনা চালিয়ে যাবে বলে ভাবছে।", ne: "यी तीन वर्षमा उनले साँच्चै धेरै सिके। अबदेखि पनि सँगै पढाइ जारी राख्ने सोचमा छन्।" }
                ]
            },
            {
                title: "新しいことに挑戦したがる子供",
                paragraphs: [
                    { jp: "田中さんの子供はいつも新しいことに挑戦したがります。最近、ピアノを習い始めました。", reading: "たなかさんのこどもはいつもあたらしいことにちょうせんしたがります。さいきん、ピアノをならいはじめました。", en: "Tanaka's child always wants to try new things. Recently, they started learning piano.", bn: "তানাকার বাচ্চা সবসময় নতুন কিছু চেষ্টা করতে চায়। সম্প্রতি পিয়ানো শেখা শুরু করেছে।", ne: "तानाकाजीको बच्चा सधैं नयाँ कुरा गरेर हेर्न चाहन्छ। हालै उसले पियानो सिक्न थाल्यो।" },
                    { jp: "難しいですが、諦めないで練習し続けています。ダンスとか、水泳とか、他にもやりたがっています。", reading: "むずかしいですが、あきらめないでれんしゅうしつづけています。ダンスとか、すいえいとか、ほかにもやりたがっています。", en: "It's difficult, but they keep practicing without giving up. They also want to do other things like dance and swimming.", bn: "কঠিন হলেও হাল না ছেড়ে অনুশীলন চালিয়ে যাচ্ছে। নাচ, সাঁতার—আরও অনেক কিছু করতে চায়।", ne: "गाह्रो छ, तर हार नमानी अभ्यास जारी राखेको छ। ऊ नाच र पौडीजस्ता अरू कुरा पनि गर्न चाहन्छ।" },
                    { jp: "子供は新しいことを覚えたがりますから、田中さんも一緒に楽しみ続けています。", reading: "こどもはあたらしいことをおぼえたがりますから、たなかさんもいっしょにたのしみつづけています。", en: "Since children want to learn new things, Tanaka continues to enjoy it together with them.", bn: "বাচ্চারা নতুন কিছু শিখতে চায় বলে তানাকাও একসাথে উপভোগ করে চলেছে।", ne: "बच्चाहरू नयाँ कुरा सिक्न चाहने भएकाले तानाकाजी पनि उनीहरूसँगै रमाइलो गरिरहन्छिन्।" }
                ]
            }
        ]
    }
        ]
    },
    n3: { chapters: [] },
    n2: { chapters: [] },
    n1: { chapters: [] }

};

if (typeof module !== "undefined" && module.exports) { module.exports = storiesData; }
