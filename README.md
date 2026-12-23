# TSV Sort

[![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259)

Node 22 program (`main.ts`) that reads the one `.in` file in the input
directory, sorts its tab-separated rows ascending by the second field with
numeric-aware ordering (digit runs compare by value at any length, other
characters by ASCII code, equal keys keep input order), and writes the rows
unchanged, one LF each, to the matching `.out` file in the output directory.
