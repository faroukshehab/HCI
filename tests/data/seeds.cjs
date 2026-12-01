const M = require(__dirname + '/../.out/assessmentData.js');
const data = M.createDemoData();
let problems = 0; const bad = (...a) => { problems++; console.log('PROBLEM', ...a); };
console.log('student | assessment | lang | status | score | gaps | flags | OCR slips');
for (const s of data.submissions) {
  const qs = M.getSubmissionQuestions(data, s);
  const slips = s.answers.filter(a => a.extractedText !== a.sourceText);
  console.log([s.studentId, s.assessmentId, s.language, s.status, M.getSubmissionProgress(data, s) + '%', s.learningGaps.join(',') || '-', s.flags.map(f => f.topicKey + ':' + f.decision).join(',') || '-', slips.length].join(' | '));
  for (const f of s.flags) if (!s.learningGaps.includes(f.topicKey)) bad('flag without gap', s.id, f.topicKey);
  for (const a of s.answers) {
    const q = qs.find(x => x.id === a.questionId);
    const clean = M.gradeAnswer(q, a.sourceText, s.language).score;
    if (s.status === 'published' && (a.extractedText !== a.sourceText || !a.verified)) bad('published but unverified/ocr', s.id);
    if (a.extractedText !== a.sourceText) console.log(`     slip: "${a.sourceText}" -> "${a.extractedText}" (conf ${a.ocrConfidence}%, unsure: ${a.ocrUncertain})  AI ${a.aiScore}/4, after correction ${clean}/4`);
    // model answers must never produce a gap
    if (M.gradeAnswer(q, q.sampleAnswer, s.language).score !== q.maxScore) bad('sample answer not full marks', q.id, s.language);
  }
  // recurring flags must be backed by earlier confirmed gaps
  for (const sig of M.getLearningSignals(data, s)) if (/recurring/i.test(s.flags.find(f => f.topicKey === sig.topicKey)?.title ?? '') && !sig.recurring) bad('recurring flag without history', s.id, sig.topicKey);
}
const omar = data.submissions.find(s => s.id === 'demo-omar-plants-review');
console.log('\nOmar review signals:', JSON.stringify(M.getLearningSignals(data, omar)));
// new upload analysis, both languages
for (const lang of ['en','de']) {
  const up = M.analyzeSubmission(data, { id: 'upload-test-' + lang, studentId: 'omar', assessmentId: 'plants', language: lang, fileName: 'x.pdf', uploadedAt: new Date().toISOString(), status: 'processing', answers: [], learningGaps: [], learningGapDecisions: {}, flags: [], notificationSeen: false, questionIds: ['plant-parts','pollination','seed-dispersal','plant-needs'], confidenceRatings: {} });
  console.log('\nupload', lang, M.getSubmissionProgress(data, up) + '%', 'gaps', up.learningGaps, 'flags', up.flags.map(f => f.title + ' :: ' + f.description));
  up.answers.forEach(a => console.log('   ', a.aiScore + '/4', a.ocrConfidence + '%', JSON.stringify(a.extractedText), a.extractedText !== a.sourceText ? '(orig: ' + a.sourceText + ')' : ''));
}
console.log('\nproblems:', problems);
