function createSusForm() {
  const form = FormApp.create('Brightpath usability questionnaire (SUS)');
  form.setDescription('Thank you for taking part in our CSEN 909 HCI study. You just used one ' +
    'version of Brightpath, a learning assessment prototype. Please answer about THIS version ' +
    'only. There are no right or wrong answers. Responses are anonymous and used only for this ' +
    'course project.');
  form.setCollectEmail(false);
  form.setLimitOneResponsePerUser(false);
  form.setAllowResponseEdits(false);
  form.setProgressBar(true);

  form.addTextItem().setTitle('Participant code').setHelpText('e.g. P01').setRequired(true);
  form.addMultipleChoiceItem().setTitle('Which version did you just use?')
    .setChoiceValues(['Version K', 'Version M']).setRequired(true);
  form.addMultipleChoiceItem().setTitle('Was this the first or second version you used?')
    .setChoiceValues(['First', 'Second']).setRequired(true);
  form.addCheckboxItem().setTitle('Which tasks did you complete?').setChoiceValues([
    'T1 Send work (student)', 'T2 Review and share (teacher)',
    'T3 Result and help (student)', 'T4 Parent check (parent)']);

  form.addPageBreakItem().setTitle('System Usability Scale')
    .setHelpText('1 = Strongly disagree, 5 = Strongly agree');
  const sus = [
    'I think that I would like to use this system frequently.',
    'I found the system unnecessarily complex.',
    'I thought the system was easy to use.',
    'I think that I would need the support of a technical person to be able to use this system.',
    'I found the various functions in this system were well integrated.',
    'I thought there was too much inconsistency in this system.',
    'I would imagine that most people would learn to use this system very quickly.',
    'I found the system very cumbersome to use.',
    'I felt very confident using the system.',
    'I needed to learn a lot of things before I could get going with this system.'];
  sus.forEach((t, i) => form.addScaleItem().setTitle((i + 1) + '. ' + t)
    .setBounds(1, 5).setLabels('Strongly disagree', 'Strongly agree').setRequired(true));

  form.addPageBreakItem().setTitle('Optional');
  form.addParagraphTextItem().setTitle('Anything that was confusing or that you liked?');

  const ss = SpreadsheetApp.create('Brightpath SUS responses');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());
  try { form.setPublished(true); } catch (e) {}

  Logger.log('PUBLIC (for agents): ' + form.getPublishedUrl());
  Logger.log('EDIT (owner only): ' + form.getEditUrl());
  Logger.log('RESPONSES SHEET: ' + ss.getUrl());
}
