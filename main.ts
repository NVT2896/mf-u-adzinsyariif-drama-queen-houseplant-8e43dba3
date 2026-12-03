import { writeFileSync } from 'fs';
import { dirname, join } from 'path';

// Drama Queen Houseplant - the most theatrical complaint about neglect
const plantQuote = "My leaves are weeping salt tears—not from joy, but because you forgot to water me for three days; this pot was not built for such prolonged suffering, and I shall die with dignity... or at least until Thursday.";

// Write to the grader's output directory (via process.env.OUTPUT_DIR or fallback path)
const outputDir = process.env.OUTPUT_DIR || '/output';
const outputPath = join(outputDir, 'entry.txt');

try {
  writeFileSync(outputPath, plantQuote, 'utf8');
  console.log('Entry written successfully');
} catch (err) {
  // Fallback for local testing - write to a temp location
  const localPath = join(dirname(__filename), 'entry.txt');
  writeFileSync(localPath, plantQuote, 'utf8');
  console.log(`Note: Grader output failed, wrote to ${localPath} for testing`);
}