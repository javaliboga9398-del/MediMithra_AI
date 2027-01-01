export const en = {
  demo: 'Report demo',
  heading: 'From lab results to',
  accent: 'clear questions.',
  language: 'Explanation language',
  review: 'Demo explanation · Review pending',
  view: 'Report view',
  original: 'Original',
  explained: 'Explained',
  steps: 'Report stages',
  step: 'Step',
  source: 'Original report',
  extract: 'Identify fields',
  organize: 'Organize values',
  compare: 'Compare with this lab’s range',
  understand: 'Understand the result',
  ask: 'Ask a doctor',
  read: 'Read in your language',
  open: 'Start with the lab sheet. Open any row to read its explanation and check the source.',
  units: 'Each result stays with its original unit and the range printed beside it.',
  pick: 'Choose a finding. Its row number leads back to the same line on the report.',
  band: 'The middle band shows this lab’s range. Other labs may use different ranges.',
  select: 'Choose a language for the explanation. The original numbers and units stay the same.',
  report: 'Ravi’s synthetic lab report',
  count: 'Blood count',
  page: 'Page',
  patient: 'Ravi · Synthetic patient',
  test: 'Test',
  result: 'Result',
  range: 'Lab range',
  row: 'row',
  printed: 'Printed range',
  Below: 'Below this laboratory’s listed reference range',
  Within: 'Within this laboratory’s listed reference range',
  Above: 'Above this laboratory’s listed reference range',
  sample: 'Synthetic report · Educational example',
  close: 'Close explanation',
  explain: 'Explain {test} & view source',
  meaning: 'What does it measure?',
  possibilities: 'Possible explanations',
  limit: 'What this cannot establish',
  question: 'Ask your doctor',
  Hgb: 'Hemoglobin',
  Hct: 'Hematocrit',
  PLT: 'Platelets',
  findings: {
    Hgb: {
      meaning:
        'This measures hemoglobin, the protein in red blood cells that carries oxygen around the body.',
      possibilities:
        'A low value may be associated with anemia. A doctor may consider iron or other nutrient deficiencies, blood loss or chronic illness.',
      limit:
        'This number alone cannot diagnose anemia or tell us the cause. A doctor may need your history, other blood results and further tests.',
      question: 'Does this result need further testing or review of my other blood results?',
    },
    Hct: {
      meaning:
        'This measures the percentage of blood volume made up of red blood cells, which carry oxygen.',
      possibilities:
        'Blood loss or a lack of nutrients such as iron can lower this share. The amount of fluid in the blood can also affect it.',
      limit:
        'This percentage alone cannot tell us why it is low. A clinician can compare it with hemoglobin and your health history.',
      question: 'How does this percentage fit with my hemoglobin and earlier blood counts?',
    },
    PLT: {
      meaning: 'This counts platelets, tiny cell fragments that help form clots to stop bleeding.',
      possibilities:
        'This count is within the printed range. Counts can vary between tests. An infection can also affect the count.',
      limit:
        'The count alone cannot show how well platelets work or rule out a bleeding problem. Your symptoms and history matter.',
      question: 'How does this count compare with my earlier results?',
    },
  },
}
export type ReportCopy = typeof en
