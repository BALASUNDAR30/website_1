export type DivisionKey = "bio" | "ai" | "web";

export type Division = {
  key: DivisionKey;
  slug: string;
  href: string;
  title: string;
  short: string;
  headline: string;
  intro: string;
  cardDescription: string;
  cardServices: string[];
  cardCta: string;
  pageCta: string;
  groups: { title: string; items: string[]; note?: string }[];
  audience: string[];
  applications: string[];
  seoTitle: string;
  seoDescription: string;
};

export const divisions: Division[] = [
  {
    key: "bio",
    slug: "bioinformatics",
    href: "/services/bioinformatics",
    title: "Bioinformatics & Computational Research",
    short: "Bioinformatics",
    headline: "Turning Biological Data into Research Insights.",
    intro:
      "I provide computational research support for life-science professionals and research organizations working with genomic, transcriptomic and other biological datasets.",
    cardDescription:
      "Supporting scientific discovery through computational biology, genomic analysis and advanced biological data interpretation.",
    cardServices: [
      "Single-cell RNA-seq",
      "Spatial Transcriptomics",
      "Metagenomics & Microbiome",
      "Variant Calling (WGS/WES)",
      "Long-read Genome Assembly",
      "GWAS & Population Genomics",
      "Multi-omics Integration",
      "Pipeline Automation",
    ],
    cardCta: "Explore Bioinformatics",
    pageCta: "Request Bioinformatics Support",
    groups: [
      {
        title: "Transcriptomics",
        items: [
          "Bulk RNA-seq: differential expression and pathway enrichment",
          "Single-cell RNA-seq: clustering, cell-type annotation, trajectories",
          "Spatial transcriptomics analysis",
          "Co-expression networks (WGCNA) and hub genes",
          "Isoform, lncRNA and small RNA analysis",
        ],
      },
      {
        title: "Genomics and Variants",
        items: [
          "Whole-genome and exome variant calling",
          "GWAS, population structure and candidate genes",
          "Long-read (Nanopore, PacBio) genome assembly",
          "Genome annotation and functional annotation",
          "Pan-genome and comparative genomics",
        ],
      },
      {
        title: "Epigenomics and Metagenomics",
        items: [
          "ChIP-seq and ATAC-seq peak analysis",
          "DNA methylation (bisulfite-seq) analysis",
          "16S and shotgun metagenomics, microbiome profiling",
        ],
      },
      {
        title: "Multi-omics and AI-driven Biology",
        items: [
          "Multi-omics integration (transcriptome, metabolome, proteome)",
          "Protein structure prediction (AlphaFold) and molecular docking",
          "Machine-learning biomarker and trait prediction models",
        ],
      },
      {
        title: "Academic Project Guidance (BSc, MSc, PhD)",
        items: [
          "Choosing and scoping a project topic",
          "Study design and analysis planning",
          "Hands-on guidance on real or public datasets",
          "Learning Linux, Python, R and core bioinformatics tools",
          "Interpreting results and structuring reports, theses and papers",
          "One-to-one mentoring, training and workshops",
        ],
        note: "Guidance that helps you understand and own your work. I do not write theses or submit work on your behalf.",
      },
      {
        title: "Bioinformatics Automation",
        items: [
          "Reproducible Nextflow and Snakemake pipelines",
          "Containerised workflows (Docker, Singularity)",
          "Automated QC, batch processing and report generation",
          "Custom Python and R tools for repetitive analyses",
          "Scaling pipelines to HPC and cloud environments",
        ],
        note: "Automation is part of my bioinformatics work too: analyses you repeat are turned into pipelines that run the same way every time.",
      },
    ],
    audience: [
      "Universities",
      "Research laboratories",
      "BSc and MSc students",
      "PhD scholars",
      "Biotechnology companies",
      "Genomics researchers",
      "Life-science startups",
    ],
    applications: [
      "Cell-type discovery with single-cell and spatial data",
      "Genome assembly and annotation for new or improved references",
      "Association mapping and candidate gene discovery",
      "Automated, reproducible pipelines for research groups",
      "BSc, MSc and PhD project planning and analysis guidance",
    ],
    seoTitle: "Bioinformatics Services: RNA-seq, GWAS, Genomes",
    seoDescription:
      "Computational research support for life scientists: single-cell and spatial transcriptomics, variant calling, long-read assembly, metagenomics, GWAS, multi-omics integration and automated Nextflow/Snakemake pipelines.",
  },
  {
    key: "ai",
    slug: "ai-automation",
    href: "/services/ai-automation",
    title: "AI, Machine Learning & Automation",
    short: "AI & Automation",
    headline: "Any Industry. Any Workflow. Smarter by Design.",
    intro:
      "Automation is not limited to one field. I collaborate with AI and machine learning specialists to explore and develop solutions that improve processes, automate workflows and support data-driven decisions in any sector.",
    cardDescription:
      "Developing intelligent technology solutions that support automation, improve efficiency and enable data-driven decision-making.",
    cardServices: [
      "AI and ML Solutions",
      "Automation for Any Industry",
      "Workflow Automation",
      "Predictive Analytics",
      "Intelligent Data Systems",
    ],
    cardCta: "Explore AI Solutions",
    pageCta: "Discuss an AI/ML Project",
    groups: [
      {
        title: "Artificial Intelligence and Machine Learning",
        items: [
          "Custom AI/ML applications",
          "Data-driven prediction systems",
          "Machine learning workflows",
          "Intelligent decision-support tools",
        ],
      },
      {
        title: "Business Automation",
        items: [
          "Workflow automation",
          "Process optimization",
          "Data processing automation",
          "Integration of intelligent tools",
        ],
      },
      {
        title: "Automation for Any Industry",
        items: [
          "Industry-agnostic workflow automation",
          "Predictive analytics on your own data",
          "Reporting and document automation",
          "Decision support for operations",
          "Prototyping with domain datasets",
        ],
        note: "Not tied to one sector: healthcare and life sciences, agriculture, manufacturing, retail, finance, education and more. I start from your problem, not a fixed industry template.",
      },
    ],
    audience: [
      "Businesses in any industry looking to automate operations",
      "Startups exploring AI-driven products",
      "Research and life-science organizations",
      "AI/ML companies",
      "Teams with repetitive data-handling work",
      "Organizations interested in predictive analytics",
    ],
    applications: [
      "Forecasting and decision support from operational data, in any sector",
      "Automating repetitive data-handling and reporting workflows",
      "Prototyping machine learning models on domain datasets",
      "Connecting intelligent tools to existing business systems",
    ],
    seoTitle: "AI, ML & Automation for Any Industry",
    seoDescription:
      "AI and automation solutions delivered through specialist collaboration: machine learning workflows, predictive analytics, process automation for any industry.",
  },
  {
    key: "web",
    slug: "web-analytics",
    href: "/services/web-analytics",
    title: "Web Development & Business Analytics",
    short: "Web & Analytics",
    headline: "Building Digital Experiences and Data-Driven Business Solutions.",
    intro:
      "I work with development and analytics specialists to build digital platforms, database systems and analytical solutions that help organizations manage information and understand their business performance.",
    cardDescription:
      "Building digital platforms, database systems and analytical tools that help businesses operate more effectively.",
    cardServices: [
      "Website Development",
      "Database Development",
      "Business Dashboards",
      "Data Analytics",
      "Data Visualization",
      "Custom Applications",
    ],
    cardCta: "Explore Digital Solutions",
    pageCta: "Discuss a Digital Project",
    groups: [
      {
        title: "Website Development",
        items: [
          "Corporate websites",
          "Business websites",
          "Portfolio websites",
          "Responsive web applications",
          "Custom website interfaces",
        ],
      },
      {
        title: "Database Development",
        items: [
          "MySQL database architecture",
          "Database-driven applications",
          "Scientific database development",
          "Information management systems",
        ],
      },
      {
        title: "Business Analytics",
        items: [
          "Business dashboards",
          "Data visualization",
          "Data interpretation",
          "Performance reporting",
          "Analytical workflows",
        ],
      },
    ],
    audience: [
      "Startups",
      "Small and medium-sized businesses",
      "Entrepreneurs",
      "Research organizations",
      "Professional service providers",
    ],
    applications: [
      "A credible online presence for a new venture or research group",
      "Structured databases for scientific or operational records",
      "Dashboards that turn raw figures into readable performance views",
      "Internal tools that replace spreadsheets and manual reporting",
    ],
    seoTitle: "Web Development & Business Analytics",
    seoDescription:
      "Website development, MySQL database development, business dashboards and data visualization for startups, SMEs and research organizations.",
  },
];

export const getDivision = (slug: string) => divisions.find((d) => d.slug === slug);

export const whyChoose = [
  {
    title: "Interdisciplinary Expertise",
    text: "Life sciences, AI, software and analytics through one point of contact, so projects that cross disciplines do not get lost between suppliers.",
  },
  {
    title: "Collaborative Approach",
    text: "I bring in the right specialists for each project and am transparent about who does what.",
  },
  {
    title: "Client-Focused Solutions",
    text: "I start from your question or constraint, not from a fixed technology or package.",
  },
  {
    title: "Research-Driven Innovation",
    text: "A scientific habit of mind: clear assumptions, reproducible methods and honest interpretation of results.",
  },
];

export const approach = [
  {
    title: "Understand",
    text: "I listen first: the problem, the data, the people involved and what success looks like.",
  },
  {
    title: "Analyse",
    text: "I define technical requirements and identify the right expertise for the work.",
  },
  {
    title: "Develop",
    text: "I build the analysis, system or platform in clear, reviewable stages.",
  },
  {
    title: "Deliver",
    text: "I hand over results with documentation so you can understand and reuse them.",
  },
  {
    title: "Improve",
    text: "I evaluate the outcome with you and refine it as needs evolve.",
  },
];
