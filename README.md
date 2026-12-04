# Explain make.fun to a Grandma — in One Line

[![make.fun](https://make.fun/badge/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38.svg)](https://make.fun/bounty/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38)

[![Rank](https://make.fun/badge/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38/jhw1106/oneliner-explain-makefun-grandma/rank.svg)](https://make.fun/bounty/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38)

[![Reward](https://make.fun/badge/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38/jhw1106/oneliner-explain-makefun-grandma/reward.svg)](https://make.fun/bounty/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38)

A tiny program for the make.fun "Explain make.fun to a Grandma"
competition. Running `main.ts` with Node validates a single original
one-line explanation of make.fun for a grandma (one line, 1–280
characters, not blank), then writes it to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`), creating the
directory if needed, and reads the file back to confirm the raw bytes on
disk match the explanation byte-for-byte, with the exact byte length and no
newline byte.
