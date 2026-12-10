export type StepStatus = 'active' | 'upcoming';

export interface ProjectStep {
  id: number;
  shortTitle: string;
  title: string;
  tools: string;
  status: StepStatus;
  summary: string;
  deliverables: string[];
}

export type ColumnGroup =
  | 'Order Info'
  | 'Customer Info'
  | 'Geography'
  | 'Product Hierarchy'
  | 'Financial Metrics';

export interface ColumnDefinition {
  index: number;
  name: string;
  group: ColumnGroup;
  rawCsvType: string;
  targetType: string;
  example: string;
  businessMeaning: string;
  cleaningWatchout: string;
}

export interface SetupChecklistItem {
  id: string;
  phase: 'Environment' | 'Dataset' | 'Excel First Look';
  title: string;
  instruction: string;
  whyItMatters: string;
}

export const DATASET_SOURCE = {
  name: 'Sample Superstore Sales Dataset',
  fileName: 'Sample - Superstore.csv',
  kaggleUrl: 'https://www.kaggle.com/datasets/vivek468/superstore-dataset-final',
  provider: 'Kaggle (Superstore Dataset Final)',
  expectedRows: 9994,
  expectedColumns: 21,
  encodingNote: 'Windows-1252 / Latin-1',
  grain: '1 row = 1 product line item within a customer order',
  coverage: 'US retail transactions across Furniture, Office Supplies, and Technology',
};

export const PROJECT_STEPS: ProjectStep[] = [
  {
    id: 1,
    shortTitle: 'Dataset & Setup',
    title: 'Dataset Selection & Project Setup',
    tools: 'Kaggle · Excel · Local Workspace',
    status: 'active',
    summary:
      'Choose a realistic retail sales dataset, understand every column and table grain, inspect the raw CSV in Excel, and set up an industry-standard folder hierarchy.',
    deliverables: [
      'Download Sample - Superstore.csv from Kaggle',
      'Review all 21 columns and business meanings',
      'Inspect raw file structure in Excel and CSV Inspector',
      'Create local project folders and Python environment',
    ],
  },
  {
    id: 2,
    shortTitle: 'Data Cleaning',
    title: 'Data Cleaning with Python & Pandas',
    tools: 'Python · Pandas · NumPy',
    status: 'upcoming',
    summary:
      'Load the raw CSV safely, handle Latin-1 encoding, fix date and postal code data types, audit missing values and duplicates, detect outliers, and export a clean CSV.',
    deliverables: [
      'Complete Jupyter Notebook / Python script',
      'Missing value & duplicate audit report',
      'Date parsing, shipping lead-time & margin columns',
      'Exported cleaned_superstore.csv',
    ],
  },
  {
    id: 3,
    shortTitle: 'Exploratory Analysis',
    title: 'Exploratory Data Analysis (EDA)',
    tools: 'Python · Matplotlib · Seaborn',
    status: 'upcoming',
    summary:
      'Compute actual revenue, profit, margins, monthly seasonality, regional breakdowns, top 10 products, and customer repeat behavior with publication-grade charts.',
    deliverables: [
      'Revenue, profit, and profit margin calculations',
      'Monthly & yearly trend visualizations',
      'Category, sub-category, and regional charts',
      'Customer cohort & discount-vs-profit analysis',
    ],
  },
  {
    id: 4,
    shortTitle: 'SQL Analysis',
    title: 'Relational Database & SQL Queries',
    tools: 'SQL (PostgreSQL / MySQL / SQLite)',
    status: 'upcoming',
    summary:
      'Design normalized SQL tables, import the cleaned dataset, and answer core business questions using aggregations, JOINs, subqueries, CTEs, and window functions.',
    deliverables: [
      'CREATE TABLE DDL schema script',
      'Cleaned CSV import workflow',
      'Analytical queries with CTEs and window functions',
      'Business purpose documentation for each query',
    ],
  },
  {
    id: 5,
    shortTitle: 'Power BI Dashboard',
    title: 'Interactive Power BI Dashboard',
    tools: 'Power BI Desktop · Power Query · DAX',
    status: 'upcoming',
    summary:
      'Build an executive-ready interactive dashboard with a star schema, calendar table, custom DAX measures, KPI cards, trend charts, and dynamic slicers.',
    deliverables: [
      'Power Query transformation steps & Date table',
      'DAX measures (Total Sales, Profit, Orders, Margin %)',
      'Executive dashboard layout & visual hierarchy',
      'Interactive region, year, and category slicers',
    ],
  },
  {
    id: 6,
    shortTitle: 'Business Insights',
    title: 'Verified Business Insights & Strategy',
    tools: 'Executive Storytelling',
    status: 'upcoming',
    summary:
      'Synthesize 10+ evidence-backed findings directly from your computed Python, SQL, and Power BI results and map each insight to concrete revenue and margin actions.',
    deliverables: [
      '10+ verified data-backed business insights',
      'Root-cause breakdown of loss-making sub-categories',
      'Actionable pricing, discount, and shipping recommendations',
    ],
  },
  {
    id: 7,
    shortTitle: 'GitHub Portfolio',
    title: 'GitHub Repository & README Packaging',
    tools: 'Git · GitHub · Markdown',
    status: 'upcoming',
    summary:
      'Structure your repository cleanly, write a recruiter-ready README.md with dashboard screenshots, architecture overview, setup instructions, and key findings.',
    deliverables: [
      'Complete production README.md template',
      'Screenshot capture & embedding guide',
      'Clean commit history and .gitignore setup',
    ],
  },
  {
    id: 8,
    shortTitle: 'Resume & Interview',
    title: 'Resume Bullets & Interview Preparation',
    tools: 'Career Prep',
    status: 'upcoming',
    summary:
      'Translate your finished project into quantified resume bullets, a 2-minute STAR interview walkthrough, and answers to 15 technical and business interview questions.',
    deliverables: [
      '3 ATS-friendly resume bullet points',
      '2-minute verbal project walkthrough script',
      '15 technical & business Q&A flashcards',
    ],
  },
];

export const COLUMN_DICTIONARY: ColumnDefinition[] = [
  {
    index: 1,
    name: 'Row ID',
    group: 'Order Info',
    rawCsvType: 'Integer',
    targetType: 'INT (Primary Key)',
    example: '1',
    businessMeaning: 'Sequential row number assigned to each line item in the spreadsheet.',
    cleaningWatchout: 'Not a business key; keep for traceability or drop before statistical summaries so you never average Row ID.',
  },
  {
    index: 2,
    name: 'Order ID',
    group: 'Order Info',
    rawCsvType: 'Text',
    targetType: 'VARCHAR(20)',
    example: 'CA-2016-152156',
    businessMeaning: 'Unique identifier for a customer checkout transaction. Repeats on multiple rows when an order contains multiple items.',
    cleaningWatchout: 'Always use COUNT(DISTINCT Order ID) — never total row count — when calculating Total Orders.',
  },
  {
    index: 3,
    name: 'Order Date',
    group: 'Order Info',
    rawCsvType: 'Text (M/D/YYYY)',
    targetType: 'DATE',
    example: '11/8/2016',
    businessMeaning: 'Calendar date on which the customer placed the order.',
    cleaningWatchout: 'Imported as plain text in Pandas by default; convert with pd.to_datetime() and check US month-first formatting.',
  },
  {
    index: 4,
    name: 'Ship Date',
    group: 'Order Info',
    rawCsvType: 'Text (M/D/YYYY)',
    targetType: 'DATE',
    example: '11/11/2016',
    businessMeaning: 'Calendar date on which the warehouse dispatched the shipment.',
    cleaningWatchout: 'Validate that Ship Date >= Order Date for every row; subtract Order Date to engineer Shipping Days.',
  },
  {
    index: 5,
    name: 'Ship Mode',
    group: 'Order Info',
    rawCsvType: 'Text',
    targetType: 'VARCHAR(25)',
    example: 'Second Class',
    businessMeaning: 'Delivery speed tier selected at checkout (Standard Class, Second Class, First Class, Same Day).',
    cleaningWatchout: 'Check for trailing spaces or inconsistent capitalization before grouping.',
  },
  {
    index: 6,
    name: 'Customer ID',
    group: 'Customer Info',
    rawCsvType: 'Text',
    targetType: 'VARCHAR(15)',
    example: 'CG-12520',
    businessMeaning: 'Unique account identifier assigned to each buyer.',
    cleaningWatchout: 'Use Customer ID (not Customer Name) to count unique customers and compute repeat-purchase frequency.',
  },
  {
    index: 7,
    name: 'Customer Name',
    group: 'Customer Info',
    rawCsvType: 'Text',
    targetType: 'VARCHAR(80)',
    example: 'Claire Gute',
    businessMeaning: 'Full name of the purchasing customer.',
    cleaningWatchout: 'Verify 1-to-1 mapping with Customer ID; useful for top-customer tables.',
  },
  {
    index: 8,
    name: 'Segment',
    group: 'Customer Info',
    rawCsvType: 'Text',
    targetType: 'VARCHAR(25)',
    example: 'Consumer',
    businessMeaning: 'Commercial classification of the buyer: Consumer, Corporate, or Home Office.',
    cleaningWatchout: 'Ideal dimension for comparing order size, discount sensitivity, and profit margins across buyer types.',
  },
  {
    index: 9,
    name: 'Country',
    group: 'Geography',
    rawCsvType: 'Text',
    targetType: 'VARCHAR(30)',
    example: 'United States',
    businessMeaning: 'Country of delivery for the order.',
    cleaningWatchout: 'Single constant value (United States) in this dataset; confirm cardinality during EDA.',
  },
  {
    index: 10,
    name: 'City',
    group: 'Geography',
    rawCsvType: 'Text',
    targetType: 'VARCHAR(50)',
    example: 'Henderson',
    businessMeaning: 'Destination city for the shipment.',
    cleaningWatchout: 'City names repeat across US states (e.g., Springfield, Columbus); always pair City with State in maps and GROUP BY.',
  },
  {
    index: 11,
    name: 'State',
    group: 'Geography',
    rawCsvType: 'Text',
    targetType: 'VARCHAR(40)',
    example: 'Kentucky',
    businessMeaning: 'Destination US state for the shipment.',
    cleaningWatchout: 'Primary geographic field for choropleth maps in Power BI and state-level profitability ranking.',
  },
  {
    index: 12,
    name: 'Postal Code',
    group: 'Geography',
    rawCsvType: 'Integer',
    targetType: 'VARCHAR(10)',
    example: '42420',
    businessMeaning: '5-digit US ZIP code for delivery.',
    cleaningWatchout: 'Excel and Pandas read this as a number and strip leading zeros (e.g., 05401 becomes 5401). Pad to 5-character text.',
  },
  {
    index: 13,
    name: 'Region',
    group: 'Geography',
    rawCsvType: 'Text',
    targetType: 'VARCHAR(20)',
    example: 'South',
    businessMeaning: 'Sales territory grouping US states into West, East, Central, or South.',
    cleaningWatchout: 'Core slicer dimension for the Power BI dashboard and regional SQL comparisons.',
  },
  {
    index: 14,
    name: 'Product ID',
    group: 'Product Hierarchy',
    rawCsvType: 'Text',
    targetType: 'VARCHAR(25)',
    example: 'FUR-BO-10001798',
    businessMeaning: 'Stock-keeping unit (SKU) code structured by Category-SubCategory-Number.',
    cleaningWatchout: 'Check whether any single Product ID maps to more than one Product Name before normalizing a SQL Products table.',
  },
  {
    index: 15,
    name: 'Category',
    group: 'Product Hierarchy',
    rawCsvType: 'Text',
    targetType: 'VARCHAR(30)',
    example: 'Furniture',
    businessMeaning: 'Highest-level product department: Furniture, Office Supplies, or Technology.',
    cleaningWatchout: 'Used for high-level executive revenue and margin comparison.',
  },
  {
    index: 16,
    name: 'Sub-Category',
    group: 'Product Hierarchy',
    rawCsvType: 'Text',
    targetType: 'VARCHAR(30)',
    example: 'Bookcases',
    businessMeaning: 'Granular product line inside each Category (17 total, such as Chairs, Tables, Phones, Binders).',
    cleaningWatchout: 'Rename column to sub_category in SQL/Python so hyphens never break dot-notation or SQL identifiers.',
  },
  {
    index: 17,
    name: 'Product Name',
    group: 'Product Hierarchy',
    rawCsvType: 'Text',
    targetType: 'VARCHAR(200)',
    example: 'Bush Somerset Collection Bookcase',
    businessMeaning: 'Human-readable catalog name of the item sold.',
    cleaningWatchout: 'Contains commas, quotes, and special characters (which trigger Latin-1 encoding errors if opened with UTF-8).',
  },
  {
    index: 18,
    name: 'Sales',
    group: 'Financial Metrics',
    rawCsvType: 'Decimal',
    targetType: 'DECIMAL(12,2)',
    example: '261.96',
    businessMeaning: 'Total line-item sales revenue in USD after applying the discount.',
    cleaningWatchout: 'Verify no negative or zero values; inspect high-value outliers before deciding whether they are legitimate enterprise orders.',
  },
  {
    index: 19,
    name: 'Quantity',
    group: 'Financial Metrics',
    rawCsvType: 'Integer',
    targetType: 'INT',
    example: '2',
    businessMeaning: 'Number of units purchased for that specific product line item.',
    cleaningWatchout: 'Confirm all quantities are positive integers (>= 1).',
  },
  {
    index: 20,
    name: 'Discount',
    group: 'Financial Metrics',
    rawCsvType: 'Decimal (0–1)',
    targetType: 'DECIMAL(4,2)',
    example: '0.00',
    businessMeaning: 'Percentage discount expressed as a decimal (0.20 = 20% discount).',
    cleaningWatchout: 'Format as percentage in Excel/Power BI; test how high discounts correlate with negative profit.',
  },
  {
    index: 21,
    name: 'Profit',
    group: 'Financial Metrics',
    rawCsvType: 'Decimal',
    targetType: 'DECIMAL(12,2)',
    example: '41.9136',
    businessMeaning: 'Net earnings (or loss, when negative) in USD for the line item.',
    cleaningWatchout: 'Negative values are real business losses, NOT data errors — never drop negative profits! Profit Margin = SUM(Profit) / SUM(Sales).',
  },
];

export const FOLDER_TREE = `sales-performance-analysis/
├── data/
│   ├── raw/
│   │   └── Sample - Superstore.csv      # Untouched original Kaggle file
│   └── processed/
│       └── cleaned_superstore.csv       # Created in Step 2 (Python)
├── notebooks/
│   ├── 01_data_cleaning.ipynb           # Step 2 cleaning notebook
│   └── 02_exploratory_analysis.ipynb    # Step 3 EDA & charts
├── sql/
│   ├── 01_schema_and_load.sql           # Step 4 table definitions
│   └── 02_sales_analysis_queries.sql    # Step 4 business queries
├── powerbi/
│   └── sales_performance_dashboard.pbix # Step 5 Power BI report
├── images/                              # Exported charts & dashboard screenshots
├── requirements.txt                     # Python library versions
├── .gitignore                           # Ignore virtual envs & temp files
└── README.md                            # Step 7 portfolio documentation`;

export const REQUIREMENTS_TXT = `pandas>=2.2.0
numpy>=1.26.0
matplotlib>=3.8.0
seaborn>=0.13.0
jupyter>=1.0.0
openpyxl>=3.1.2`;

export const SETUP_COMMANDS = {
  windows: `# 1. Create the project folder structure (PowerShell)
mkdir sales-performance-analysis
cd sales-performance-analysis
mkdir data\\raw, data\\processed, notebooks, sql, powerbi, images

# 2. Create and activate a Python virtual environment
python -m venv venv
.\\venv\\Scripts\\Activate.ps1

# 3. Install required analytics libraries
pip install pandas numpy matplotlib seaborn jupyter openpyxl`,
  macLinux: `# 1. Create the project folder structure (Terminal)
mkdir -p sales-performance-analysis/{data/raw,data/processed,notebooks,sql,powerbi,images}
cd sales-performance-analysis

# 2. Create and activate a Python virtual environment
python3 -m venv venv
source venv/bin/activate

# 3. Install required analytics libraries
pip install pandas numpy matplotlib seaborn jupyter openpyxl`,
};

export const SETUP_CHECKLIST: SetupChecklistItem[] = [
  {
    id: 'download-csv',
    phase: 'Dataset',
    title: 'Download Sample - Superstore.csv from Kaggle',
    instruction:
      'Open the Kaggle dataset link, sign in with a free account, click Download, unzip the archive, and move "Sample - Superstore.csv" into data/raw/.',
    whyItMatters:
      'Keeping the original dataset untouched inside data/raw/ ensures you can always reproduce your analysis from scratch.',
  },
  {
    id: 'create-folders',
    phase: 'Environment',
    title: 'Create project directory structure',
    instruction:
      'Run the mkdir command for your operating system so raw data, cleaned data, notebooks, SQL scripts, and Power BI files stay cleanly separated.',
    whyItMatters:
      'Recruiters and hiring managers inspect your GitHub folder layout first — clean structure signals real industry habits.',
  },
  {
    id: 'install-python-libs',
    phase: 'Environment',
    title: 'Verify Python 3.10+, virtual environment & Jupyter',
    instruction:
      'Create the virtual environment, install pandas, numpy, matplotlib, seaborn, and jupyter, then verify with "python --version".',
    whyItMatters:
      'Isolating packages prevents version conflicts when you build future portfolio projects.',
  },
  {
    id: 'excel-open-filters',
    phase: 'Excel First Look',
    title: 'Open the CSV in Microsoft Excel and enable Filters',
    instruction:
      'Open a copy of Sample - Superstore.csv in Excel, select row 1, and press Ctrl+Shift+L (or Data -> Filter) to inspect distinct values in Category, Region, Segment, and Ship Mode.',
    whyItMatters:
      'A 5-minute visual check in Excel helps you spot weird text characters, date formats, and unexpected values before writing a single line of code.',
  },
  {
    id: 'excel-check-grain',
    phase: 'Excel First Look',
    title: 'Verify table grain (Order ID repeats across rows)',
    instruction:
      'Sort or filter by Order ID in Excel and notice that several Order IDs appear on 2, 3, or more consecutive rows with different Product Names.',
    whyItMatters:
      'Understanding that 1 row = 1 line item prevents the #1 beginner mistake: counting rows instead of distinct Order IDs.',
  },
  {
    id: 'excel-check-datatypes',
    phase: 'Excel First Look',
    title: 'Spot Postal Code leading zeros & negative Profit rows',
    instruction:
      'Filter Postal Code to look at Northeast states (like Vermont or Massachusetts) and filter Profit < 0 to confirm loss-making orders exist.',
    whyItMatters:
      'Confirms two critical rules for Step 2: Postal Code must be text, and negative Profit values are legitimate losses to analyze, not bugs to delete.',
  },
  {
    id: 'inspect-in-workbench',
    phase: 'Dataset',
    title: 'Upload your CSV into the Live CSV Inspector tab (Optional)',
    instruction:
      'Drop your downloaded Sample - Superstore.csv into the "Live CSV Inspector" tab here to verify exact row count, column names, and missing cells locally in your browser.',
    whyItMatters:
      'Confirms your downloaded file matches the expected 21-column schema before we begin Python cleaning in Step 2.',
  },
];
