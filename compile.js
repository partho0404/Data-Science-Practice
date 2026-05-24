const fs = require('fs');
const path = require('path');

function compile() {
  console.log('Starting compilation...');

  const workspace = __dirname;
  const shellPath = path.join(workspace, 'shell.html');
  const appPath = path.join(workspace, 'app.js');
  const m1m2Path = path.join(workspace, 'data_m1m2.js');
  const m2bPath = path.join(workspace, 'data_m2b.js');
  const m3m4Path = path.join(workspace, 'data_m3m4.js');
  const m5Path = path.join(workspace, 'data_m5.js');
  const outputPath = path.join(workspace, 'index.html');

  // Verify files exist
  const files = [shellPath, appPath, m1m2Path, m2bPath, m3m4Path, m5Path];
  for (const file of files) {
    if (!fs.existsSync(file)) {
      console.error(`Error: Required file not found: ${file}`);
      process.exit(1);
    }
  }

  // Read files
  const shellHtml = fs.readFileSync(shellPath, 'utf8');
  const appJs = fs.readFileSync(appPath, 'utf8');
  const m1m2Js = fs.readFileSync(m1m2Path, 'utf8');
  const m2bJs = fs.readFileSync(m2bPath, 'utf8');
  const m3m4Js = fs.readFileSync(m3m4Path, 'utf8');
  const m5Js = fs.readFileSync(m5Path, 'utf8');

  // Construct combined data block
  const combinedDataJs = `
${m1m2Js}

${m2bJs}

${m3m4Js}

${m5Js}

const TOPICS = [
  ...TOPICS_M1M2,
  ...TOPICS_M2B,
  ...TOPICS_M3M4,
  ...TOPICS_M5
];

const QUESTIONS = [
  ...QUESTIONS_M1,
  ...QUESTIONS_M2A,
  ...QUESTIONS_M2B,
  ...QUESTIONS_M3,
  ...QUESTIONS_M4,
  ...QUESTIONS_M5
];
`;

  // Target replacement in shell.html
  const placeholderRegex = /<!-- DATA PLACEHOLDERS — will be replaced in final assembly -->[^]*?<script>[^]*?<\/script>[^]*?<script\s+src="app\.js"><\/script>/i;

  if (!placeholderRegex.test(shellHtml)) {
    console.error('Error: Could not find the expected data placeholder script block in shell.html');
    process.exit(1);
  }

  const replacementCode = `
  <!-- EMBEDDED DATA AND LOGIC -->
  <script>
${combinedDataJs}
  </script>
  <script>
${appJs}
  </script>
`;

  const finalHtml = shellHtml.replace(placeholderRegex, () => replacementCode);

  fs.writeFileSync(outputPath, finalHtml, 'utf8');
  console.log(`Successfully compiled! Self-contained site written to: ${outputPath}`);

  // Print statistics
  console.log('--- Statistics ---');
  console.log(`Topics count check:`);
  // Evaluate the combined data script in a sandbox context to count topics and questions
  try {
    const sandbox = {};
    eval(m1m2Js.replace(/const/g, 'var'));
    eval(m2bJs.replace(/const/g, 'var'));
    eval(m3m4Js.replace(/const/g, 'var'));
    eval(m5Js.replace(/const/g, 'var'));
    
    const allTopics = [
      ...TOPICS_M1M2,
      ...TOPICS_M2B,
      ...TOPICS_M3M4,
      ...TOPICS_M5
    ];
    const allQuestions = [
      ...QUESTIONS_M1,
      ...QUESTIONS_M2A,
      ...QUESTIONS_M2B,
      ...QUESTIONS_M3,
      ...QUESTIONS_M4,
      ...QUESTIONS_M5
    ];

    console.log(`- Total Topics: ${allTopics.length} (Expected: 50)`);
    console.log(`- Total Questions: ${allQuestions.length} (Expected: 125+)`);
    
    // Check by module
    const modules = {};
    allTopics.forEach(t => {
      modules[t.moduleId] = (modules[t.moduleId] || 0) + 1;
    });
    console.log('- Topics per module:', modules);

    const questionsByModule = {};
    allQuestions.forEach(q => {
      questionsByModule[q.moduleId] = (questionsByModule[q.moduleId] || 0) + 1;
    });
    console.log('- Questions per module:', questionsByModule);

    if (allTopics.length !== 50 || allQuestions.length < 125) {
      console.warn('WARNING: Counts do not match expected values (50 topics, 125+ questions).');
    }
  } catch (err) {
    console.warn('Could not run code statistics evaluation: ', err.message);
  }
}

compile();
