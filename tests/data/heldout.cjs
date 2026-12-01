// Held-out answers written after the grader was tuned. Results are reported as-is, not fixed to pass.
const after = require(__dirname + '/../.out/assessmentData.js'); const d = after.createDemoData();
const Q = (id, lang) => { for (const a of d.assessments) { const f = a.questions[lang].find(x => x.id === id); if (f) return f; } };
const full = s => s === 4, high = s => s >= 3, mid = s => s === 2, low = s => s <= 1, midhigh = s => s >= 2;
const rows = [
  ['plant-parts','en','My plant has a stem that keeps it standing and green leaves.', full],
  ['plant-parts','de','Die Wurzel hält die Pflanze fest im Boden. Oben ist eine Blüte.', full],
  ['plant-parts','en','Roots are not important, they do nothing.', low],
  ['pollination','en','Wind blows pollen to other flowers so they can make seeds.', full],
  ['pollination','de','Der Wind weht den Pollen zu anderen Blüten, dann gibt es Samen.', full],
  ['pollination','en','Pollination means the flower gets watered.', low],
  ['seed-dispersal','en','Birds eat berries and drop the seeds somewhere else.', full],
  ['seed-dispersal','de','Vögel fressen Beeren und lassen die Samen woanders fallen.', full],
  ['seed-dispersal','en','The seeds stay under the plant forever.', low],
  ['plant-needs','en','Light, water, and air. Also soil with nutrients.', full],
  ['plant-needs','de','Licht, Wasser und Luft. Und Erde mit Nährstoffen.', full],
  ['plant-needs','en','Only chocolate and music.', low],
  ['fraction-meaning','en','The whole is cut into 4 equal parts and we have 3.', full],
  ['fraction-meaning','de','Das Ganze ist in 4 gleiche Teile geteilt und wir haben 3.', full],
  ['fraction-meaning','en','It means 3 times 4.', low],
  ['compare-fractions','en','1/2 is greater. Halves are bigger pieces than quarters of the same cake.', full],
  ['compare-fractions','de','1/2 ist größer. Halbe sind größere Stücke als Viertel vom gleichen Kuchen.', full],
  ['compare-fractions','en','They are the same size because both have a 1 on top.', low],
  ['fraction-model','en','You ate 2/8, which is the same as 1/4 of the pizza.', full],
  ['fraction-model','en','I ate 6/8 of the pizza.', low],
  ['equivalent-fractions','en','5/10 because 5 is half of 10.', full],
  ['equivalent-fractions','de','5/10, weil 5 die Hälfte von 10 ist.', full],
  ['equivalent-fractions','en','2/3 because both have a 2.', low],
  ['water-cycle','en','Sun heats water, it turns to vapor and goes up, clouds form, then it rains down.', full],
  ['water-cycle','de','Die Sonne heizt das Wasser, es verdunstet, Wolken entstehen und dann regnet es.', full],
  ['water-cycle','en','The puddle sinks into the ground and stays there.', low],
  ['measure-weather','en','Put a thermometer in the shade, read it, and note the degrees in my weather diary.', full],
  ['measure-weather','en','I ask my mum if it is warm.', low],
  ['weather-patterns','en','Dark clouds are packed with water so they are heavy and it rains.', full],
  ['weather-patterns','de','Dunkle Wolken sind voll Wasser, darum sind sie schwer und es regnet.', full],
  ['weather-patterns','en','Dark clouds are made of smoke.', low],
  ['length-measure','en','1 m = 100 cm, so they are equal lengths.', full],
  ['length-measure','en','A meter is 50 centimeters.', low],
  ['data-graph','en','You can see which category is the biggest and compare them easily.', full],
  ['data-graph','de','Man sieht, welche Kategorie am größten ist, und kann sie vergleichen.', full],
  ['data-graph','en','Bar graphs are for drawing.', low],
  ['time-conversion','en','60 + 60 = 120 minutes.', full],
  ['time-conversion','en','Two hours is 30 minutes.', low],
  ['time-conversion','de','Zwei Stunden sind 30 Minuten.', low],
];
let ok = 0;
for (const [id, lang, text, expect] of rows) { const r = after.gradeAnswer(Q(id, lang), text, lang); const pass = expect(r.score); if (pass) ok++; else console.log(`  MISS ${r.score}/4 [${lang}] ${id}: "${text}"\n       ${r.rationale}`); }
console.log(`HELD-OUT: ${ok}/${rows.length} as expected`);
