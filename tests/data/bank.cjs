const { gradeAnswer } = require(__dirname + '/../.out/grading.js');
const { demoAnswerFor } = require(__dirname + '/../.out/demoAnswers.js');
const { createDemoData } = require(__dirname + '/../.out/assessmentData.js');
const data = createDemoData();
const expect = { strong: [4,4], developing: [2,2], emerging: [0,1] };
let bad = 0, n = 0;
for (const a of data.assessments) for (const q of a.questions.en.filter(q => !q.custom)) {
  for (const level of ['strong','developing','emerging']) for (const v of [0,1]) {
    const res = {};
    for (const lang of ['en','de']) {
      const qq = a.questions[lang].find(x => x.id === q.id);
      const text = demoAnswerFor(q.id, lang, level, v);
      res[lang] = gradeAnswer(qq, text, lang).score; n++;
      const [lo, hi] = expect[level];
      if (res[lang] < lo || res[lang] > hi) { bad++; console.log('OUT OF BAND', q.id, lang, level, v, res[lang], JSON.stringify(text)); }
    }
    if (res.en !== res.de) { bad++; console.log('EN/DE MISMATCH', q.id, level, v, res); }
  }
}
console.log('graded', n, 'answers; problems:', bad);
