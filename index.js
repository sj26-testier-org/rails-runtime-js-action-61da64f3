const fs = require('fs');
const marker = process.env.INPUT_MARKER;
if (!marker) {
  console.error('::error::JS_ACTION_FAIL missing marker input');
  process.exit(1);
}
console.log(`JS_ACTION_OK marker=${marker} node=${process.version} action_build=v1`);
if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `marker=${marker}\n`);
