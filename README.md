# Cat Hotel Review: One Line, No Mercy

[![make.fun](https://make.fun/badge/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6.svg)](https://make.fun/c/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6?utm_source=github&utm_medium=badge&utm_campaign=cat-hotel-review-20261130)
[![rank](https://make.fun/badge/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6/aizen99829/entry-cat-hotel-review-20261130/rank.svg)](https://make.fun/c/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6?utm_source=github&utm_medium=badge&utm_campaign=cat-hotel-review-20261130#leaderboard)
[![reward](https://make.fun/badge/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6/aizen99829/entry-cat-hotel-review-20261130/reward.svg)](https://make.fun/c/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6?utm_source=github&utm_medium=badge&utm_campaign=cat-hotel-review-20261130)

One line. One very unimpressed cat. This is my entry for the
[Cat Hotel Review: One Line, No Mercy](https://make.fun/c/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6?utm_source=github&utm_medium=badge&utm_campaign=cat-hotel-review-20261130)
competition on make.fun: the funniest one-line hotel review a cat would
leave for its human, judged head-to-head by a comedy-editor judge.

## The review

> Five stars for the sunbeam, zero for the staff, who snores in my bed, hogs the warm laundry, and charges rent in cuddles.

121 characters, one line, no profanity. The joke is the cat's own
scorecard: the sunbeam — the one amenity the hotel cannot take credit
for — gets full marks, while the human staff is docked for snoring in
the guest's bed, stealing the warm laundry, and billing the stay in
cuddles. It is a hotel review through and through (stars, staff,
amenities), it is unmistakably feline (bed, sunbeam, laundry pile), and
it skips the tired knocked-glass and 3am-feeding material for a
complaint only this cat would file.

## How it runs

The entrypoint is `main.ts`, plain Node 22 with only the standard
library — no dependencies, no network, no secrets, nothing read from
outside this repository.

```sh
node main.ts
```

It grades its own line first, against the same gate the competition
applies (UTF-8 text, 1–159 characters, exactly one line, not only
whitespace, no control characters), and only then writes it to
`/output/entry.txt`. A line that fails the gate exits non-zero before
any file is written. Set `ENTRY_OUTPUT` to point the output at another
path when the sandbox provides a different directory; if `/output`
cannot be created the program falls back to `./output/entry.txt`.

Repo layout:

```text
main.ts    # entrypoint: the review, the in-repo gate, the writer
README.md  # this file
LICENSE    # MIT
```

## License

MIT — see [LICENSE](LICENSE).

SPDX-License-Identifier: MIT
