/**
 * Courses.
 *
 * - Basic level: free, readable lessons on this site (like a tutorial blog).
 * - Intermediate and advanced: LOCKED. Only the outline is shown; the lessons are not on the site at all,
 *   so there is nothing to bypass. Access is requested through the contact form.
 *
 * Statuses are honest: "open" = basic lessons are published, "planned" = being prepared.
 * No enrolment numbers, ratings, certificates or outcomes are claimed anywhere.
 * Lesson text is a draft written for the founder to review and edit before launch.
 */
export type Block =
  | { t: "p"; x: string }
  | { t: "h"; x: string }
  | { t: "code"; x: string; lang?: string }
  | { t: "ul"; items: string[] }
  | { t: "note"; x: string };

export type Lesson = { slug: string; title: string; summary: string; minutes: number; body: Block[] };

export type Course = {
  slug: string;
  title: string;
  summary: string;
  audience: string;
  status: "open" | "planned";
  basic: Lesson[];
  intermediate: string[];
  advanced: string[];
};

const c = String.raw;

export const courses: Course[] = [
  {
    slug: "linux-for-bioinformatics",
    title: "Linux & the Command Line for Bioinformatics",
    summary: "The terminal skills every bioinformatics analysis starts with.",
    audience: "Biologists and students who have never used a terminal.",
    status: "open",
    basic: [
      {
        slug: "first-commands",
        title: "Your first commands",
        summary: "Open a terminal, find where you are and move around.",
        minutes: 8,
        body: [
          { t: "p", x: "Most bioinformatics tools run in a terminal, not by clicking. Large sequencing files, remote servers and reproducible pipelines all assume you can work from the command line. The good news is that a small set of commands covers most daily work." },
          { t: "h", x: "Where am I?" },
          { t: "p", x: "A terminal always works inside one folder, called the working directory. Three commands tell you everything about it." },
          { t: "code", lang: "bash", x: c`pwd        # print working directory: where am I?
ls         # list files and folders here
ls -lh     # long format with human-readable sizes` },
          { t: "h", x: "Moving around" },
          { t: "code", lang: "bash", x: c`cd data         # go into the folder called data
cd ..           # go up one level
cd ~            # go to your home folder
mkdir results   # make a new folder
cd results` },
          { t: "note", x: "Press Tab to auto-complete file names and the Up arrow to repeat earlier commands. They save more time than anything else you will learn today." },
          { t: "h", x: "Getting help" },
          { t: "p", x: "Almost every command explains itself. Add --help, or use man to open the manual page, and press q to leave it." },
          { t: "code", lang: "bash", x: c`ls --help
man ls` },
          { t: "h", x: "Try it" },
          { t: "ul", items: ["Print your working directory.", "Create a folder called practice and move into it.", "Go back to your home folder and list its contents with sizes."] },
        ],
      },
      {
        slug: "working-with-files",
        title: "Working with files",
        summary: "Copy, move, view and safely delete files.",
        minutes: 10,
        body: [
          { t: "p", x: "Bioinformatics files are often huge, so you rarely open them in an editor. Instead you peek at them from the terminal." },
          { t: "h", x: "Copy, move and rename" },
          { t: "code", lang: "bash", x: c`cp sample.fasta backup.fasta    # copy
mv backup.fasta archive/         # move into the folder archive
mv sample.fasta sample_v1.fasta  # rename` },
          { t: "h", x: "Looking inside a file" },
          { t: "code", lang: "bash", x: c`head -n 8 reads.fastq    # first 8 lines
tail -n 4 reads.fastq    # last 4 lines
less reads.fastq         # scroll (q to quit)
wc -l reads.fastq        # count lines` },
          { t: "h", x: "Paths and wildcards" },
          { t: "p", x: "An absolute path starts from the root (/home/you/data/a.fasta). A relative path starts from where you are (data/a.fasta). The star * matches any characters, so you can act on many files at once." },
          { t: "code", lang: "bash", x: c`ls *.fastq          # every file ending in .fastq
ls sample_0?.txt    # sample_01.txt, sample_02.txt, ...` },
          { t: "note", x: "rm deletes permanently. There is no recycle bin. Run ls with the same pattern first to see exactly what rm would remove, and use rm -i to be asked before each deletion." },
        ],
      },
      {
        slug: "searching-and-pipes",
        title: "Searching text and chaining commands",
        summary: "grep, sort, uniq and the pipe that connects them.",
        minutes: 12,
        body: [
          { t: "p", x: "The real power of the terminal is combining small tools. The pipe symbol | sends the output of one command into the next. The symbols > and >> save output into a file." },
          { t: "h", x: "grep: find lines" },
          { t: "code", lang: "bash", x: c`grep ">" genes.fasta           # header lines of a FASTA file
grep -c ">" genes.fasta        # count how many sequences
grep -i "kinase" annotation.txt  # ignore upper/lower case` },
          { t: "h", x: "sort and uniq: count things" },
          { t: "p", x: "uniq only collapses neighbouring identical lines, so sort first. Adding -c prints how many times each value appeared." },
          { t: "code", lang: "bash", x: c`cut -f3 annotation.tsv | sort | uniq -c | sort -nr | head
# take column 3, count each value, show the top 10` },
          { t: "h", x: "Saving results" },
          { t: "code", lang: "bash", x: c`grep ">" genes.fasta > headers.txt     # overwrite file
echo "done" >> log.txt                    # append to file` },
          { t: "note", x: "Build pipelines one step at a time. Run the first command, check the output, then add the next | stage." },
        ],
      },
      {
        slug: "sequence-file-formats",
        title: "Sequence files you will meet: FASTA and FASTQ",
        summary: "What the formats look like and how to inspect them from the terminal.",
        minutes: 10,
        body: [
          { t: "h", x: "FASTA: sequences" },
          { t: "p", x: "A FASTA record is a header line starting with > followed by the sequence." },
          { t: "code", x: c`>gene1 example sequence
ATGGCGTACGTTAGC
>gene2
ATGAAACCCGGGTTT` },
          { t: "h", x: "FASTQ: reads with quality" },
          { t: "p", x: "Sequencers produce FASTQ. Each read takes four lines: an ID starting with @, the sequence, a + line, and one quality character per base." },
          { t: "code", x: c`@read1
GATTTGGGGTTCAAAGCAGT
+
IIIIIIIIIIIIIIIIIIII` },
          { t: "h", x: "Handy checks" },
          { t: "code", lang: "bash", x: c`grep -c ">" genes.fasta                 # number of sequences
echo $(( $(wc -l < reads.fastq) / 4 ))    # number of reads in a FASTQ` },
          { t: "h", x: "Compressed files" },
          { t: "p", x: "Large files are usually compressed with gzip and end in .gz. You rarely need to unpack them: zcat reads them directly." },
          { t: "code", lang: "bash", x: c`zcat reads.fastq.gz | head -n 8
zcat reads.fastq.gz | wc -l
gzip results.txt      # compress
gunzip results.txt.gz # decompress` },
        ],
      },
      {
        slug: "first-shell-script",
        title: "Your first shell script",
        summary: "Run the same command on many files with a loop.",
        minutes: 10,
        body: [
          { t: "p", x: "A shell script is just commands saved in a file. Scripts make your analysis repeatable, which matters for science: you or a colleague can run it again and get the same result." },
          { t: "h", x: "A loop over files" },
          { t: "code", lang: "bash", x: c`#!/bin/bash
# count reads in every FASTQ file in this folder
for f in *.fastq; do
  n=$(( $(wc -l < "$f") / 4 ))
  echo "$f has $n reads"
done` },
          { t: "p", x: "Save it as count_reads.sh, make it executable, and run it." },
          { t: "code", lang: "bash", x: c`chmod +x count_reads.sh
./count_reads.sh > read_counts.txt` },
          { t: "h", x: "Good habits" },
          { t: "ul", items: ["Quote variables like \"$f\" so file names with spaces do not break.", "Add comments to say what each step does.", "Keep raw data untouched; write results to a separate folder."] },
          { t: "note", x: "Next level: error handling, arguments, functions and cluster job scripts. These are part of the locked intermediate course." },
        ],
      },
    ],
    intermediate: ["Shell scripting with arguments and functions", "Text processing with awk and sed", "Working on remote servers and clusters (ssh, scp, job schedulers)", "Environments and package managers (conda)", "Version control with git for analysis projects"],
    advanced: ["Robust, reproducible pipelines with Make and Snakemake", "Containers (Docker, Singularity) for analyses", "Performance tuning and parallel processing", "Debugging failed jobs at scale"],
  },
  {
    slug: "rna-seq-fundamentals",
    title: "RNA-seq Fundamentals",
    summary: "From the biological question to a list of differentially expressed genes.",
    audience: "Biology students and researchers planning or receiving RNA-seq data.",
    status: "open",
    basic: [
      {
        slug: "what-rna-seq-measures",
        title: "What RNA-seq measures",
        summary: "The idea behind transcriptome sequencing and the questions it answers.",
        minutes: 8,
        body: [
          { t: "p", x: "Every cell carries the same genome, but different genes are active in different tissues, stages and conditions. RNA-seq sequences the RNA in a sample to estimate how active each gene is, by counting how many sequencing reads come from it." },
          { t: "h", x: "Typical questions" },
          { t: "ul", items: ["Which genes change between treated and control samples?", "Which genes are active in one tissue but not another?", "Are there new transcripts or alternative isoforms?"] },
          { t: "h", x: "Bulk and single-cell" },
          { t: "p", x: "Bulk RNA-seq measures the average across all cells in a sample. Single-cell RNA-seq measures individual cells, which reveals cell types and rare populations but needs different methods. This course covers bulk RNA-seq; single-cell is a later topic." },
          { t: "note", x: "RNA-seq measures relative abundance of transcripts, not protein levels, and it needs biological replicates to say anything reliable about change." },
        ],
      },
      {
        slug: "experimental-design",
        title: "Designing an RNA-seq experiment",
        summary: "Replicates, batches and library choices that decide whether the analysis can work.",
        minutes: 9,
        body: [
          { t: "p", x: "Most RNA-seq problems cannot be fixed in the analysis. They are decided before sequencing." },
          { t: "h", x: "Biological replicates" },
          { t: "p", x: "Replicates are independent biological samples per condition, not repeated sequencing of the same sample. Without them you cannot estimate natural variation. Three per condition is often cited as a practical minimum; more is better, especially when effects are small or variation is high." },
          { t: "h", x: "Batch effects" },
          { t: "p", x: "If all controls are processed on one day and all treated samples on another, you cannot separate the treatment from the day. Spread conditions across batches (extraction day, lane, operator) and record them in a metadata table." },
          { t: "h", x: "Library and sequencing choices" },
          { t: "ul", items: ["Poly-A selection enriches mature mRNA; rRNA depletion keeps more RNA types and suits degraded samples or bacteria.", "Paired-end reads help with alignment and isoforms; single-end can be enough for simple gene counting.", "Sequencing depth depends on organism, goal and budget. Ask your sequencing provider and check similar published studies."] },
          { t: "note", x: "Write the sample table now: sample name, condition, replicate, batch. You will need it for every later step." },
        ],
      },
      {
        slug: "fastq-to-counts",
        title: "From FASTQ to a count table",
        summary: "The standard workflow, step by step.",
        minutes: 12,
        body: [
          { t: "p", x: "The workflow turns raw reads into a table with one row per gene and one column per sample." },
          { t: "ul", items: ["1. Quality check the raw reads (FastQC).", "2. Trim adapters and poor-quality ends if needed (fastp or Trim Galore).", "3. Align reads to the reference genome (HISAT2 or STAR), or quantify directly against transcripts (Salmon).", "4. Count reads per gene (featureCounts or HTSeq).", "5. Summarise all QC reports together (MultiQC)."] },
          { t: "h", x: "An example run (command-line sketch)" },
          { t: "code", lang: "bash", x: c`fastqc sample_R1.fastq.gz sample_R2.fastq.gz
fastp -i sample_R1.fastq.gz -I sample_R2.fastq.gz \
      -o clean_R1.fastq.gz -O clean_R2.fastq.gz
hisat2 -x genome_index -1 clean_R1.fastq.gz -2 clean_R2.fastq.gz | \
      samtools sort -o sample.bam
featureCounts -p -a genes.gtf -o counts.txt sample.bam
multiqc .` },
          { t: "note", x: "Always use the reference genome and annotation that match each other (same version). Mismatched versions are a common cause of confusing results." },
        ],
      },
      {
        slug: "reading-qc-reports",
        title: "Reading a QC report",
        summary: "What the main FastQC panels tell you.",
        minutes: 8,
        body: [
          { t: "p", x: "A QC report is a health check, not a pass or fail exam. Learn what each panel means and what you would do about it." },
          { t: "h", x: "Per-base sequence quality" },
          { t: "p", x: "Quality scores (Phred) estimate base-call accuracy: Q20 is about 1 error in 100 bases, Q30 about 1 in 1000. Quality usually dips toward the end of reads; severe drops can be trimmed." },
          { t: "h", x: "Adapter content" },
          { t: "p", x: "Adapter sequences appear when fragments are shorter than the read length. Trimming removes them so they do not disturb alignment." },
          { t: "h", x: "Duplication and composition" },
          { t: "p", x: "High duplication is normal in RNA-seq because highly expressed genes produce many identical reads. Do not remove duplicates blindly in RNA-seq. Odd base composition at the start of reads is also common in some library preparations." },
          { t: "note", x: "Judge samples against each other. One sample that looks very different from its replicates is the one to investigate." },
        ],
      },
      {
        slug: "differential-expression-idea",
        title: "The idea behind differential expression",
        summary: "From counts to log fold changes and adjusted p-values.",
        minutes: 12,
        body: [
          { t: "p", x: "Differential expression asks whether a gene's counts differ between conditions by more than random variation would explain. Tools such as DESeq2 and edgeR model counts directly, so give them raw counts, not normalised values." },
          { t: "h", x: "What you get for each gene" },
          { t: "ul", items: ["log2 fold change: a value of 1 means roughly twice as much in one condition, -1 means half.", "p-value: how surprising the difference is if there were no real change.", "Adjusted p-value (FDR): the p-value corrected for testing thousands of genes at once. Use this one to call genes significant."] },
          { t: "h", x: "A minimal DESeq2 example" },
          { t: "code", lang: "r", x: c`library(DESeq2)
counts <- read.table("counts.txt", header = TRUE, row.names = 1)
meta   <- read.csv("samples.csv", row.names = 1)   # condition, batch...
dds <- DESeqDataSetFromMatrix(counts, meta, design = ~ condition)
dds <- DESeq(dds)
res <- results(dds)
head(res[order(res$padj), ])` },
          { t: "h", x: "Plots worth making first" },
          { t: "ul", items: ["PCA of samples: do replicates cluster together?", "Volcano plot: effect size against significance.", "Heatmap of the top genes."] },
          { t: "note", x: "Significance is not importance. Look at the size of the change, the biology and, where possible, validate key genes in the lab. Pathway enrichment and interpretation are covered in the locked intermediate course." },
        ],
      },
    ],
    intermediate: ["Normalisation, batch correction and model design in DESeq2 and edgeR", "Pathway and GO enrichment analysis", "Co-expression networks (WGCNA)", "Isoforms and alternative splicing", "Visualisation for publications"],
    advanced: ["Time-course and complex designs", "Single-cell RNA-seq workflows", "Spatial transcriptomics", "Integrating RNA-seq with other omics", "Building automated, reproducible RNA-seq pipelines"],
  },
  {
    slug: "python-for-biologists",
    title: "Python for Biologists",
    summary: "Learn Python through small biological problems instead of abstract exercises.",
    audience: "Biologists with no programming background.",
    status: "open",
    basic: [
      {
        slug: "python-basics",
        title: "Python basics with DNA strings",
        summary: "Variables, strings and printing, using sequences as examples.",
        minutes: 9,
        body: [
          { t: "p", x: "Python reads almost like plain English, which makes it a good first language. We will learn it with DNA sequences." },
          { t: "code", lang: "python", x: c`seq = "ATGGCGTACGTTAGC"
print(seq)
print(len(seq))          # length of the sequence
print(seq.lower())       # lowercase
print(seq[0:3])          # first three letters: ATG` },
          { t: "h", x: "Useful string tools" },
          { t: "code", lang: "python", x: c`print(seq.count("A"))          # how many A's
print(seq.replace("T", "U"))     # DNA to RNA letters
print("ATG" in seq)              # True if it contains ATG` },
          { t: "note", x: "Python counts positions from 0, and seq[0:3] stops before position 3. This trips up everybody at first." },
          { t: "h", x: "Try it" },
          { t: "ul", items: ["Print how many G and C bases are in your sequence.", "Find the position of the first ATG with seq.find(\"ATG\")."] },
        ],
      },
      {
        slug: "lists-dicts-loops",
        title: "Lists, dictionaries and loops",
        summary: "Count bases and calculate GC content.",
        minutes: 11,
        body: [
          { t: "h", x: "Loops" },
          { t: "code", lang: "python", x: c`seq = "ATGGCGTACGTTAGC"
for base in seq:
    print(base)` },
          { t: "h", x: "Dictionaries: counting things" },
          { t: "p", x: "A dictionary stores pairs of key and value. It is perfect for counts." },
          { t: "code", lang: "python", x: c`counts = {"A": 0, "T": 0, "G": 0, "C": 0}
for base in seq:
    counts[base] += 1
print(counts)` },
          { t: "h", x: "GC content" },
          { t: "code", lang: "python", x: c`gc = (counts["G"] + counts["C"]) / len(seq) * 100
print(f"GC content: {gc:.1f}%")` },
          { t: "p", x: "GC content matters in practice: it affects primer design, sequencing coverage and can differ between organisms." },
        ],
      },
      {
        slug: "functions-and-files",
        title: "Functions and reading a FASTA file",
        summary: "Package your code and read real sequence files.",
        minutes: 12,
        body: [
          { t: "h", x: "Functions" },
          { t: "code", lang: "python", x: c`def gc_content(seq):
    seq = seq.upper()
    return (seq.count("G") + seq.count("C")) / len(seq) * 100

print(gc_content("ATGGCGTACGTTAGC"))` },
          { t: "h", x: "Reading a FASTA file" },
          { t: "code", lang: "python", x: c`def read_fasta(path):
    seqs, name = {}, None
    with open(path) as f:
        for line in f:
            line = line.strip()
            if line.startswith(">"):
                name = line[1:].split()[0]
                seqs[name] = ""
            elif name:
                seqs[name] += line
    return seqs

for name, s in read_fasta("genes.fasta").items():
    print(name, len(s), round(gc_content(s), 1))` },
          { t: "note", x: "In real projects you will use a tested library such as Biopython for this. Writing it once yourself helps you understand what the library does." },
        ],
      },
      {
        slug: "biopython-and-pandas",
        title: "Meet Biopython and pandas",
        summary: "The two libraries you will use most.",
        minutes: 10,
        body: [
          { t: "p", x: "Install them once with pip, then import them in any script." },
          { t: "code", lang: "bash", x: c`pip install biopython pandas` },
          { t: "h", x: "Biopython: sequences" },
          { t: "code", lang: "python", x: c`from Bio import SeqIO
from Bio.Seq import Seq

for rec in SeqIO.parse("genes.fasta", "fasta"):
    print(rec.id, len(rec.seq))

dna = Seq("ATGGCGTACGTTAGC")
print(dna.reverse_complement())
print(dna.translate())` },
          { t: "h", x: "pandas: tables" },
          { t: "code", lang: "python", x: c`import pandas as pd

df = pd.read_csv("samples.csv")
print(df.head())
print(df["condition"].value_counts())
print(df[df["condition"] == "treated"])` },
          { t: "note", x: "Next level: plotting with matplotlib and seaborn, working with VCF and BAM files, and writing reusable scripts. These are in the locked intermediate course." },
        ],
      },
    ],
    intermediate: ["Data analysis and plotting with pandas, matplotlib and seaborn", "Parsing VCF, GFF and BAM files", "Writing command-line tools with argparse", "Testing and packaging your code", "Calling external tools from Python"],
    advanced: ["Machine learning for biological data with scikit-learn", "Working with large datasets efficiently", "Building reusable analysis packages", "Workflow integration with Snakemake and Nextflow"],
  },
  {
    slug: "gwas-and-population-genomics",
    title: "GWAS & Population Genomics",
    summary: "Linking genetic variation to traits.",
    audience: "Students and researchers working with genotype and trait data.",
    status: "planned",
    basic: [],
    intermediate: ["Population structure with PCA and admixture", "Association models (GLM, MLM)", "Multiple-testing and Manhattan/QQ plots", "Candidate gene identification"],
    advanced: ["Linkage disequilibrium and haplotype analysis", "Genomic prediction", "Fine mapping and functional follow-up", "End-to-end reproducible GWAS pipelines"],
  },
  {
    slug: "genome-assembly-and-annotation",
    title: "Genome Assembly & Annotation",
    summary: "From sequencing reads to an annotated genome.",
    audience: "Researchers working on new or improved reference genomes.",
    status: "planned",
    basic: [],
    intermediate: ["Short-read and long-read assembly strategies", "Assembly quality assessment (N50, BUSCO)", "Scaffolding and polishing", "Structural gene annotation"],
    advanced: ["Hybrid and haplotype-resolved assembly", "Repeat annotation and functional annotation", "Pan-genome construction", "Automating assembly pipelines"],
  },
  {
    slug: "metagenomics",
    title: "Metagenomics & Microbiome Analysis",
    summary: "Profiling microbial communities from sequencing data.",
    audience: "Researchers working with microbiome or environmental samples.",
    status: "planned",
    basic: [],
    intermediate: ["16S amplicon analysis", "Taxonomic profiling and diversity metrics", "Shotgun metagenomics workflows", "Differential abundance"],
    advanced: ["Assembly and binning of genomes from metagenomes", "Functional profiling", "Statistical modelling of microbiome data", "Pipeline automation"],
  },
  {
    slug: "pipeline-automation",
    title: "Pipeline Automation with Nextflow & Snakemake",
    summary: "Make analyses reproducible and repeatable.",
    audience: "Anyone who runs the same analysis more than once.",
    status: "planned",
    basic: [],
    intermediate: ["Writing your first Snakemake workflow", "Writing your first Nextflow pipeline", "Software environments and containers", "Configuration and parameters"],
    advanced: ["Scaling to clusters and cloud", "Testing and continuous integration for pipelines", "Resource management and error recovery", "Publishing and sharing pipelines"],
  },
];

export const getCourse = (slug: string) => courses.find((x) => x.slug === slug);
