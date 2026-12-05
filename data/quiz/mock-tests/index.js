/* ==========================================
   JLPT MOCK TEST INDEX
   Every mock test set that exists, so the Test
   page can list them without loading each
   set's questions. Add a new set by creating
   data/quiz/mock-tests/<id>.js and one line
   here — `questions` must match the file
   (checked by the server at startup, see
   backend/lib/contentData.js).
========================================== */

const mockTestIndex = [
    { id: "n5-1", level: "n5", set: 1, questions: 67 },
    { id: "n5-2", level: "n5", set: 2, questions: 67 },
    { id: "n5-3", level: "n5", set: 3, questions: 67 },
    { id: "n5-4", level: "n5", set: 4, questions: 67 },
    { id: "n5-5", level: "n5", set: 5, questions: 67 },
    { id: "n5-6", level: "n5", set: 6, questions: 67 },
    { id: "n5-7", level: "n5", set: 7, questions: 67 },
    { id: "n5-8", level: "n5", set: 8, questions: 67 },
    { id: "n5-9", level: "n5", set: 9, questions: 67 },
    { id: "n5-10", level: "n5", set: 10, questions: 67 },
    { id: "n4-1", level: "n4", set: 1, questions: 85 },
    { id: "n4-2", level: "n4", set: 2, questions: 85 },
    { id: "n4-3", level: "n4", set: 3, questions: 85 },
    { id: "n4-4", level: "n4", set: 4, questions: 85 },
    { id: "n4-5", level: "n4", set: 5, questions: 85 },
    { id: "n4-6", level: "n4", set: 6, questions: 85 },
    { id: "n4-7", level: "n4", set: 7, questions: 85 },
    { id: "n4-8", level: "n4", set: 8, questions: 85 },
    { id: "n4-9", level: "n4", set: 9, questions: 85 },
    { id: "n4-10", level: "n4", set: 10, questions: 85 },
    { id: "n3-1", level: "n3", set: 1, questions: 102 },
    { id: "n3-2", level: "n3", set: 2, questions: 102 },
    { id: "n3-3", level: "n3", set: 3, questions: 102 },
    { id: "n3-4", level: "n3", set: 4, questions: 102 },
    { id: "n3-5", level: "n3", set: 5, questions: 102 },
    { id: "n3-6", level: "n3", set: 6, questions: 102 },
    { id: "n3-7", level: "n3", set: 7, questions: 102 },
    { id: "n3-8", level: "n3", set: 8, questions: 102 },
    { id: "n3-9", level: "n3", set: 9, questions: 102 },
    { id: "n3-10", level: "n3", set: 10, questions: 102 },
    { id: "n2-1", level: "n2", set: 1, questions: 104 },
    { id: "n2-2", level: "n2", set: 2, questions: 104 },
    { id: "n2-3", level: "n2", set: 3, questions: 104 },
    { id: "n2-4", level: "n2", set: 4, questions: 104 },
    { id: "n2-5", level: "n2", set: 5, questions: 104 },
    { id: "n2-6", level: "n2", set: 6, questions: 104 },
    { id: "n2-7", level: "n2", set: 7, questions: 104 },
    { id: "n2-8", level: "n2", set: 8, questions: 104 },
    { id: "n2-9", level: "n2", set: 9, questions: 104 },
    { id: "n2-10", level: "n2", set: 10, questions: 104 },
    { id: "n1-1", level: "n1", set: 1, questions: 99 },
    { id: "n1-2", level: "n1", set: 2, questions: 99 },
    { id: "n1-3", level: "n1", set: 3, questions: 99 },
    { id: "n1-4", level: "n1", set: 4, questions: 99 },
    { id: "n1-5", level: "n1", set: 5, questions: 99 },
    { id: "n1-6", level: "n1", set: 6, questions: 99 },
    { id: "n1-7", level: "n1", set: 7, questions: 99 },
    { id: "n1-8", level: "n1", set: 8, questions: 99 },
    { id: "n1-9", level: "n1", set: 9, questions: 99 },
    { id: "n1-10", level: "n1", set: 10, questions: 99 }
];

// Public base URL of the Cloudflare R2 bucket holding the listening MP3s
// (uploaded by scripts/upload-mock-audio.js), e.g.
// "https://pub-xxxx.r2.dev/mock". Empty = play the site's own copy in
// assets/audio/mock/.
const mockAudioBase = "";

if (typeof module !== "undefined" && module.exports) {
    module.exports = mockTestIndex;
    module.exports.mockAudioBase = mockAudioBase;
}
