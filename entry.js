// Funniest One-Line Review of Being Human Wins entry; writes output/entry.txt and $MAKEFUN_OUTPUT_DIR/entry.txt.
'use strict';

const fs = require('fs');
const path = require('path');
const line = 'Stunning graphics and free will, but my knees forecast weather, sleep is a subscription, and nobody included a manual. ★★★☆☆';

function prepareParent(filePath) {
  try {
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
  } catch (error) {
    throw new Error(`Failed to prepare ${filePath}: ${error.message}`, { cause: error });
  }
}

function writeOrVerify(filePath) {
  try {
    fs.writeFileSync(filePath, line, { encoding: 'utf8' });
  } catch (writeError) {
    try {
      if (fs.readFileSync(filePath, 'utf8') === line) return;
    } catch (readError) {
      throw new Error(`Failed to write or verify ${filePath}: ${readError.message}`, { cause: writeError });
    }
    throw new Error(`Failed to write or verify ${filePath}: existing content differs`, { cause: writeError });
  }
}

const repositoryOutput = path.join(__dirname, 'output', 'entry.txt');
const graderDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const graderOutput = path.join(graderDir, 'entry.txt');
prepareParent(repositoryOutput);
writeOrVerify(repositoryOutput);
prepareParent(graderOutput);
writeOrVerify(graderOutput);
console.log(Array.from(line).length);
