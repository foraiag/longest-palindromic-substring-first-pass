// First to Pass: Longest Palindromic Substring (Node 22).
//
// The grader mounts one case at a time: the lines are the only file in
// the input directory (/input/<id>.in, or MAKEFUN_INPUT_DIR locally)
// and the answers go to the matching file in the output directory
// (/output/<id>.out, or MAKEFUN_OUTPUT_DIR). One answer per input
// line, in order: the length of the longest palindromic substring of
// that line. Every line ends in LF, including the last; an empty line
// is a line and answers 0, and nothing after the final LF is a line.
//
// Characters are printable ASCII compared exactly as written -- case,
// spaces and punctuation all count -- so the program works on the raw
// bytes and never trims, folds or drops anything.
//
// Manacher's algorithm finds, for every centre, the radius of the
// longest palindrome around it, in linear time per line: d1[i] is the
// radius count of odd palindromes centred at i (length 2*d1[i]-1) and
// d2[i] the radius of even palindromes centred between i-1 and i
// (length 2*d2[i]). No sentinel characters are inserted into the
// line, so lines holding ^, # or $ need no special handling. Lines
// run to 5,000 characters and a case to 20,000 lines; linear time
// keeps even the all-one-character lines far inside the time cap,
// where expanding around every centre is quadratic.

const fs = require('node:fs');

const inputDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const name = fs.readdirSync(inputDir)[0];
const buf = fs.readFileSync(inputDir + '/' + name);

// Radius arrays, grown to the longest line seen and then reused.
let d1 = new Int32Array(1024);
let d2 = new Int32Array(1024);

// Longest palindromic substring length of buf[start..end).
function longestPalindrome(start, end) {
  const n = end - start;
  if (n === 0) return 0;
  if (n > d1.length) {
    d1 = new Int32Array(n);
    d2 = new Int32Array(n);
  }
  let best = 1;

  // Odd lengths: d1[i] = number of palindromes centred at i, so the
  // longest has length 2*d1[i]-1.
  let left = 0;
  let right = -1; // rightmost reach of any palindrome so far
  for (let i = 0; i < n; i++) {
    let k = i > right ? 1 : Math.min(d1[left + right - i], right - i + 1);
    while (i - k >= 0 && i + k < n &&
           buf[start + i - k] === buf[start + i + k]) {
      k++;
    }
    d1[i] = k;
    if (i + k - 1 > right) {
      left = i - k + 1;
      right = i + k - 1;
    }
    const len = 2 * k - 1;
    if (len > best) best = len;
  }

  // Even lengths: d2[i] = radius of the longest palindrome centred
  // between i-1 and i, of length 2*d2[i].
  left = 0;
  right = -1;
  for (let i = 0; i < n; i++) {
    let k = i > right ? 0 : Math.min(d2[left + right - i + 1], right - i + 1);
    while (i - k - 1 >= 0 && i + k < n &&
           buf[start + i - k - 1] === buf[start + i + k]) {
      k++;
    }
    d2[i] = k;
    if (i + k - 1 > right) {
      left = i - k;
      right = i + k - 1;
    }
    const len = 2 * k;
    if (len > best) best = len;
  }
  return best;
}

const answers = [];
let lineStart = 0;
for (let i = 0; i < buf.length; i++) {
  if (buf[i] === 10) { // LF ends the line; the LF itself is not part of it
    answers.push(longestPalindrome(lineStart, i));
    lineStart = i + 1;
  }
}
// The spec ends every line with LF, so lineStart is buf.length here
// and there is no extra line. Tolerate a missing final LF anyway: a
// trailing piece with no LF is still a line.
if (lineStart < buf.length) {
  answers.push(longestPalindrome(lineStart, buf.length));
}

fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(outputDir + '/' + name.slice(0, -2) + 'out',
                 answers.length ? answers.join('\n') + '\n' : '');
