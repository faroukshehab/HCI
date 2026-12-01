// Enhancement stage: the 10 new questions. Cases written before checking the results; reported as-is.
const M = require(__dirname + '/../.out/assessmentData.js'); const d = M.createDemoData();
const Q = (id, lang) => { for (const a of d.assessments) { const f = a.questions[lang].find(x => x.id === id); if (f) return f; } };
const full = s => s === 4, high = s => s >= 3, mid = s => s === 2, low = s => s <= 1, zero = s => s === 0;
let ok = 0, n = 0; const miss = [];
const run = (rows) => { for (const [id, lang, text, expect] of rows) { n++; const r = M.gradeAnswer(Q(id, lang), text, lang); if (expect(r.score)) ok++; else miss.push(`  MISS ${r.score}/4 [${lang}] ${id}: "${text}"\n       ${r.rationale}`); } };
console.log('Every question: 6 per assessment, EN+DE, difficulty set, sample answer gets full marks');
let structural = 0;
for (const a of d.assessments) {
  const counts = { easy: 0, medium: 0, difficult: 0 };
  // Built-in questions only (the demo fractions check adds one teacher-written question).
  if (a.questions.en.filter(q => !q.custom).length !== 6 || a.questions.de.filter(q => !q.custom).length !== 6) { structural++; console.log('  not 6 questions', a.id); }
  for (const q of a.questions.en.filter(q => !q.custom)) {
    counts[M.getQuestionDifficulty(q.id)]++;
    const de = a.questions.de.find(x => x.id === q.id);
    if (!de) { structural++; console.log('  missing German', q.id); continue; }
    if (de.maxScore !== q.maxScore || de.topicKey !== q.topicKey) { structural++; console.log('  EN/DE mismatch', q.id); }
    for (const [lang, qq] of [['en', q], ['de', de]]) if (M.gradeAnswer(qq, qq.sampleAnswer, lang).score !== qq.maxScore) { structural++; console.log('  sample not full', q.id, lang, M.gradeAnswer(qq, qq.sampleAnswer, lang).rationale); }
  }
  if (counts.easy !== 2 || counts.medium !== 2 || counts.difficult !== 2) { structural++; console.log('  mix', a.id, JSON.stringify(counts)); }
}
console.log('  structural problems:', structural);
run([
  // copying the prompt or listing words in the wrong order earns little
  ['life-cycle','en','flower, seed, adult plant, seedling', low],
  ['life-cycle','de','Blüte, Samen, ausgewachsene Pflanze, Keimling', low],
  ['life-cycle','en','It starts as a seed, a seedling grows, later it is an adult plant with a flower.', full],
  ['life-cycle','en','seedling, seed, adult plant, flower', mid],
  ['life-cycle','de','Erst Samen, dann Keimling, dann die große Pflanze mit einer Blüte.', full],
  // light and food; "no light" is the right idea, "doesn't need light" is not
  ['dark-cupboard','en','It is in a dark cupboard.', low],
  ['dark-cupboard','de','Sie steht in einem dunklen Schrank.', low],
  ['dark-cupboard','en','Plants do not need light, it died because of no water.', low],
  ['dark-cupboard','en','No sunlight gets in, so the leaves can not make food.', full],
  ['dark-cupboard','de','Es kommt kein Sonnenlicht rein, darum können die Blätter keine Nahrung bilden.', full],
  ['dark-cupboard','en','Leaves use light to make sugar for energy.', full],
  // fraction of an amount
  ['fraction-of-set','en','4', mid],
  ['fraction-of-set','en','3 red apples', low],
  ['fraction-of-set','de','3 rote Äpfel', low],
  ['fraction-of-set','en','4, I put the apples in 3 piles and each pile had 4.', full],
  ['fraction-of-set','de','4, weil 3 mal 4 gleich 12 ist.', full],
  ['fraction-of-set','en','12 divided by 3 is 6.', low],
  // adding fractions
  ['add-fractions','en','3/10 because 1+2=3 and 5+5=10', zero],
  ['add-fractions','de','3/10, weil 1+2=3 und 5+5=10', zero],
  ['add-fractions','en','3/5 because you add the numerators and the denominator stays 5.', full],
  ['add-fractions','de','3/5, weil man die Zähler addiert und der Nenner bleibt.', full],
  ['add-fractions','en','It is not 3/5.', low],
  // rain gauge
  ['rain-gauge','en','A thermometer collects the rain.', low],
  ['rain-gauge','de','Ein Thermometer sammelt den Regen.', low],
  ['rain-gauge','en','A rain gauge. The rain fills it up and you look at the numbers on the side.', full],
  ['rain-gauge','en','You put a cup outside.', low],
  // puddle and sun
  ['puddle-sun','en','On a sunny day.', low],
  ['puddle-sun','de','An einem sonnigen Tag.', low],
  ['puddle-sun','en','The sun is warm so the water turns into vapour faster.', full],
  ['puddle-sun','de','Die Sonne ist warm, deshalb verdampft das Wasser schneller.', full],
  ['puddle-sun','en','Because of the wind.', low],
  // thunder and lightning
  ['thunder-lightning','en','Light is faster than sound.', full],
  ['thunder-lightning','de','Licht ist schneller als Schall.', full],
  ['thunder-lightning','en','Sound is faster than light.', mid],
  ['thunder-lightning','en','Because thunder is louder.', low],
  // perimeter
  ['perimeter','en','15 cm because 5 times 3 is 15.', low],
  ['perimeter','de','15 cm, weil 5 mal 3 gleich 15 ist.', low],
  ['perimeter','en','16 cm, I went around the rectangle and added the sides.', full],
  ['perimeter','en','8 cm because 5 + 3 = 8', low],
  // grams
  ['grams-kilograms','en','200 g because 1 kg is 100 g.', low],
  ['grams-kilograms','de','200 g, weil 1 kg 100 g sind.', low],
  ['grams-kilograms','en','2000 g because 1000 x 2 = 2000', full],
  ['grams-kilograms','en','2 kg', low],
  // film length
  ['film-length','en','130 minutes because 445 - 315 = 130.', low],
  ['film-length','de','130 Minuten, weil 445 - 315 = 130 ist.', low],
  ['film-length','en','An hour and a half. From 3:15 to 4:15 is one hour and then 30 more minutes.', full],
  ['film-length','de','Eineinhalb Stunden. Von 3:15 bis 4:15 ist eine Stunde und dann noch 30 Minuten.', full],
  ['film-length','en','1 hour 30 minutes', mid],
]);
// same meaning, same mark
const pairs = [
  ['life-cycle','Seed, seedling, adult plant, flower.','Samen, Keimling, ausgewachsene Pflanze, Blüte.'],
  ['dark-cupboard','There is no light so it cannot make food.','Es gibt kein Licht, also kann sie keine Nahrung machen.'],
  ['fraction-of-set','4 apples, 12 shared into 3 groups.','4 Äpfel, 12 auf 3 Gruppen verteilt.'],
  ['add-fractions','3/5','3/5'],
  ['rain-gauge','A rain gauge.','Ein Regenmesser.'],
  ['puddle-sun','The sun heats it and it evaporates.','Die Sonne erhitzt sie und sie verdunstet.'],
  ['thunder-lightning','Because it is fast.','Weil es schnell ist.'],
  ['perimeter','16 cm','16 cm'],
  ['grams-kilograms','2000 g','2000 g'],
  ['film-length','90 minutes','90 Minuten'],
];
let pairOk = 0; for (const [id, en, de] of pairs) { n++; const a = M.gradeAnswer(Q(id, 'en'), en, 'en').score, b = M.gradeAnswer(Q(id, 'de'), de, 'de').score; if (a === b) { ok++; pairOk++; } else miss.push(`  EN/DE ${id}: ${a} vs ${b}`); }
miss.forEach(m => console.log(m));
console.log(`NEW QUESTIONS: ${ok}/${n} as expected; structural problems: ${structural}`);
