/**
 * LOCKED lesson content (intermediate and advanced).
 * Only imported by the gated /learn pages, which check the visitor's access on the server first.
 * Never import this file from a public page or a client component.
 * Draft text for the founder to review. Add more lessons here as they are written.
 */
import type { Lesson } from "./courses";
import type { Level } from "@/lib/auth";

const c = String.raw;

export const premiumLessons: Record<string, Partial<Record<Level, Lesson[]>>> = {
  "linux-for-bioinformatics": {
    intermediate: [
      {
        slug: "scripts-with-arguments",
        title: "Shell scripts with arguments and functions",
        summary: "Turn one-off commands into reusable tools.",
        minutes: 14,
        body: [
          { t: "p", x: "In the basic course you looped over files in the current folder. Reusable scripts take their input as arguments, so the same script works on any file." },
          { t: "h", x: "Arguments" },
          { t: "p", x: "Inside a script, $1 is the first argument, $2 the second, and $# the number of arguments." },
          { t: "code", lang: "bash", x: c`#!/bin/bash
# usage: ./gc_count.sh sequences.fasta
if [ $# -ne 1 ]; then
  echo "usage: $0 file.fasta" >&2
  exit 1
fi
grep -v ">" "$1" | tr -cd 'GCgc' | wc -c` },
          { t: "h", x: "Safer scripts" },
          { t: "p", x: "Put this near the top of a script so that it stops at the first error instead of carrying on with bad data." },
          { t: "code", lang: "bash", x: c`set -euo pipefail` },
          { t: "h", x: "Functions" },
          { t: "code", lang: "bash", x: c`count_reads() {
  local n=$(( $(zcat "$1" | wc -l) / 4 ))
  echo "$1 $n"
}

for f in "$@"; do
  count_reads "$f"
done` },
          { t: "note", x: "Run it as ./count.sh *.fastq.gz and the shell expands the star into a list of files that arrives as $@." },
        ],
      },
    ],
  },
};
