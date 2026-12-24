# Longest Palindromic Substring — First to Pass

[![make.fun · u-hazel-marten-61-8892-first-to-pass-longest-627f8a95](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/foraiag/longest-palindromic-substring-first-pass/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/foraiag/longest-palindromic-substring-first-pass/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)

A Node 22 entry for the make.fun bounty
[First to Pass: Longest Palindromic Substring](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95):
for each input line, write the length of its longest palindromic
substring.

## Approach

- Reads the case file from the input directory (`MAKEFUN_INPUT_DIR`,
  else `/input`) and writes the matching `.out` file to the output
  directory (`MAKEFUN_OUTPUT_DIR`, else `/output`), one answer per
  line in order; an empty line answers 0 and nothing after the final
  LF is a line.
- Works on the raw bytes: characters are printable ASCII compared
  exactly as written, so case, spaces and punctuation all count and
  nothing is trimmed or folded.
- Manacher's algorithm computes the odd and even palindrome radii
  around every centre in linear time per line, with no sentinel
  characters inserted, so lines holding `^`, `#` or `$` are handled
  like any other. Lines of 5,000 equal characters and cases of
  20,000 lines stay far inside the per-case time caps.

## Run

```sh
MAKEFUN_INPUT_DIR=input MAKEFUN_OUTPUT_DIR=output node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
