const TOPICS_M5 = [
  {
    id: 42, moduleId: 5, moduleName: 'ETL & Big Data Tools',
    title: 'ETL Concept',
    summary: 'ETL stands for Extract, Transform, Load — the three-step data engineering process of collecting raw data, cleaning/transforming it, and saving it to a database or data warehouse.',
    whyMatters: '<p>ETL is the foundation of data engineering. Before data scientists can analyze data or build models, the data must be collected and prepared. In interviews, you will be asked about the design of ETL pipelines, data scaling, and handling errors in production. Understanding ETL shows you can work with real-world, messy data flows.</p>',
    explanation: '<h3>The Three Steps of ETL</h3><p><strong>1. Extract</strong>: Pulling raw data from various sources (APIs, SQL databases, CSV files, log files, web scraping). The challenge is extracting data without overloading source systems.</p><p><strong>2. Transform</strong>: Cleaning, filtering, reshaping, and validating data. This includes handling nulls, formatting dates, removing duplicates, joining tables, and applying business logic. This is where 90% of the work happens.</p><p><strong>3. Load</strong>: Writing the cleaned data to its final destination (a database, a data warehouse like Snowflake or BigQuery, or a data lake). Loading can be in bulk (historical load) or incremental (only new records).</p><h3>ETL vs ELT</h3><p>With modern cloud data warehouses, the trend has shifted to <strong>ELT (Extract, Load, Transform)</strong>. In ELT, raw data is loaded directly into the destination database first, and transformations are done inside the database using SQL (with tools like dbt). This utilizes the massive compute power of modern cloud platforms.</p>',
    visual: '<pre style="font-size:13px;line-height:1.7">  [Sources]                  [ETL Engine]               [Warehouse]\n  ┌─────────┐                ┌────────────┐             ┌───────────┐\n  │ API     ├─(Extract)─────►│            │             │           │\n  ├─────────┤                │ Clean,     ├─(Load)─────►│ Snowflake │\n  │ SQL DB  ├─(Extract)─────►│ Transform, │             │   or      │\n  ├─────────┤                │ Format     │             │ BigQuery  │\n  │ CSV / S3├─(Extract)─────►│            │             │           │\n  └─────────┘                └────────────┘             └───────────┘\n                             (e.g., Python,             (BI & BI ML\n                              Spark, dbt)                ready!)</pre>',
    code: '# Python simple ETL pipeline example\nimport pandas as pd\nimport requests\nimport sqlite3\n\n# --- 1. EXTRACT ---\ndef extract():\n    # Extract from a public REST API (placeholder data)\n    response = requests.get("https://jsonplaceholder.typicode.com/users")\n    data = response.json()\n    return pd.DataFrame(data)\n\n# --- 2. TRANSFORM ---\ndef transform(df):\n    # Extract nested fields and clean\n    cleaned_df = pd.DataFrame({\n        "user_id": df["id"],\n        "name": df["name"].str.strip().str.title(),\n        "email": df["email"].str.lower(),\n        "city": df["address"].apply(lambda x: x["city"]),\n        "company": df["company"].apply(lambda x: x["name"])\n    })\n    # Filter out users from a specific city or empty records\n    return cleaned_df[cleaned_df["email"].str.contains("@")]\n\n# --- 3. LOAD ---\ndef load(df):\n    # Load into a local SQLite database\n    conn = sqlite3.connect("users_warehouse.db")\n    df.to_sql("dim_users", conn, if_exists="replace", index=False)\n    conn.close()\n    print("Data successfully loaded to SQLite!")\n\n# Run the ETL pipeline\nraw_data = extract()\nprocessed_data = transform(raw_data)\nload(processed_data)',
    codeLanguage: 'python',
    analogy: '<p>ETL is like running a restaurant. <strong>Extract</strong> is buying raw ingredients from local farms and markets. <strong>Transform</strong> is the kitchen prep work — washing the vegetables, peeling potatoes, trimming fat, and chopping ingredients into standardized sizes. <strong>Load</strong> is plating the prepared food and placing it on the buffet table ready for guests to eat. If you skip transform, guests get dirty potatoes; if you skip load, the food sits in the kitchen unused.</p>',
    commonMistake: 'Using the wrong method can cause silent data loss.', proTip: 'Always check the shape of your dataframe after operations.',
    commonMistake: 'Forgetting to reset the index after a groupby is a classic error.', proTip: 'Use as_index=False in groupby to avoid this.',
    interviewQA: [
      { q: 'What is the difference between ETL and ELT?', a: 'ETL transforms data on an external server before loading it into the database, making it ideal for on-premise systems with limited database compute. ELT loads raw data directly into a cloud data warehouse (like BigQuery or Snowflake) and performs transformations there using SQL. ELT leverages the massive distributed scaling power of modern cloud systems and is the standard for modern data stacks.' },
      { q: 'How do you handle schema changes (schema drift) in an ETL pipeline?', a: 'Schema drift happens when source columns change or new fields are added. To handle it: (1) Use schema validation layers (like Pydantic or Great Expectations) to detect changes, (2) Log warnings and route corrupted rows to a dead-letter queue, (3) Use flexible document storage (like MongoDB) or semi-structured columns (JSON in Snowflake) for highly dynamic sources, and (4) Alert developers to update mappings.' },
      { q: 'What are active vs passive transformations in ETL?', a: 'An active transformation changes the number of rows passing through it (e.g., filtering out rows, grouping/aggregation, deduplication). A passive transformation modifies values within rows but keeps the row count identical (e.g., formatting dates, converting text to uppercase, calculations).' }
    ],
    recap: ['ETL = Extract (collect), Transform (clean/reshape), Load (save)', 'ELT is modern cloud standard: load raw data first, transform using SQL', 'Transformations can be active (changes row count) or passive (modifies values)', 'Schema drift must be managed via validation and logging', 'Common tools: Apache Airflow (orchestration), PySpark (processing), dbt (transformation)'],
    related: [43, 44, 30]
  },
  {
    id: 43, moduleId: 5, moduleName: 'ETL & Big Data Tools',
    title: 'Data Pipeline',
    summary: 'A data pipeline is a series of automated data processing steps that move data from a source system to a destination, of which ETL is a specific subset.',
    whyMatters: '<p>Every data product, dashboard, and machine learning model relies on data pipelines. If your pipelines fail, your models stop making predictions and dashboards freeze. In interviews, candidates are often asked about the architecture of their projects. Being able to explain a pipeline shows you understand the complete end-to-end data lifecycle.</p>',
    explanation: '<h3>What is a Data Pipeline?</h3><p>A data pipeline is the plumbing of a data system. It automates the flow of data from point A to point B. While ETL pipelines specifically focus on database loading and warehousing, data pipelines can include API triggers, web scraping, sending notifications, running machine learning predictions, or syncing data between third-party apps.</p><h3>Batch vs Streaming Pipelines</h3><ul><li><strong>Batch Pipelines</strong>: Process data in large groups at scheduled intervals (e.g., every night at midnight, every hour). Best for reporting, historical analysis, and large volumes of non-time-sensitive data.</li><li><strong>Streaming (Real-Time) Pipelines</strong>: Process data continuously as it arrives (e.g., fraud detection, user clicks, sensor readings). Built with tools like Kafka or Spark Streaming.</li></ul><h3>Orchestration</h3><p>Data pipelines have many steps that must run in a specific order (e.g., don\'t run the model until the new data is loaded). <strong>Orchestration tools</strong> (like Apache Airflow, Prefect, or Dagster) manage these dependencies, handle retries on failure, send alerts, and schedule runs.</p>',
    visual: '<pre style="font-size:13px;line-height:1.7">  [Web Events] ──► [Kafka Stream] ──► [Spark Predict] ──► [Dashboard]\n                        │                    │\n                        ▼                    ▼\n                  [S3 raw data] ──► [Daily Batch ETL] ──► [Data Warehouse]\n\n  ► Streaming Pipeline: Immediate feedback (fraud alerts, real-time metrics)\n  ► Batch Pipeline: Hourly/Daily aggregates (financial reporting, ML training)</pre>',
    code: '# Python simple Pipeline orchestration concept\nimport time\n\ndef step_1_extract():\n    print("Extracting data from API...")\n    return {"status": "success", "raw_data_rows": 120}\n\ndef step_2_validate(data):\n    if data["status"] != "success":\n        raise ValueError("Extraction failed, stopping pipeline")\n    print("Data validated successfully.")\n    return True\n\ndef step_3_transform():\n    print("Transforming and scoring data...")\n    # Model prediction step could go here\n    return True\n\ndef step_4_notify():\n    print("Pipeline run completed. Notifying Slack team... ✅")\n\n# Pipeline runner (orchestrator simulation)\ndef run_pipeline():\n    print("--- Starting Pipeline Run ---")\n    try:\n        data = step_1_extract()\n        step_2_validate(data)\n        step_3_transform()\n        step_4_notify()\n    except Exception as e:\n        print(f"Pipeline Failed! ❌ Error: {e}")\n        # Retry logic / alert team\n\nrun_pipeline()',
    codeLanguage: 'python',
    analogy: '<p>A data pipeline is like an assembly line in a water bottling factory. Water is pumped from a source (extract), filtered and purified (transform), poured into bottles and capped (load). But it doesn\'t stop there: labels are printed and glued, bottles are packed into boxes, and boxes are shipped to warehouses (downstream tasks like ML modeling or reporting). The supervisor who schedules the factory shifts, handles machine failures, and ensures everything runs in order is the orchestrator (Airflow).</p>',
    interviewQA: [
      { q: 'What is the difference between a Data Pipeline and an ETL Pipeline?', a: 'A data pipeline is a broad term for any automated system that moves data from one system to another (e.g., syncing logs, triggering alerts, scraping). An ETL pipeline is a specific type of data pipeline that extracts data, transforms it, and loads it into a database or data warehouse for analytical purposes. All ETL pipelines are data pipelines, but not all data pipelines are ETL.' },
      { q: 'What is Apache Airflow and why is it used?', a: 'Apache Airflow is an open-source platform used to programmatically author, schedule, and monitor workflows. It represents pipelines as Directed Acyclic Graphs (DAGs), where tasks have clear dependency relationships. Airflow handles scheduling, retries on failure, dependency checking, logging, and alerts, making it the industry standard for pipeline orchestration.' },
      { q: 'What are the trade-offs between batch and streaming pipelines?', a: 'Batch pipelines process data in blocks at scheduled intervals, which is cost-effective and easier to implement, but introduces latency (data is only as fresh as the last run). Streaming pipelines process data element-by-element with sub-second latency, enabling real-time actions, but are much more complex to build, monitor, and cost significantly more in server infrastructure.' }
    ],
    recap: ['Data pipeline = general movement of data; ETL = specific data warehouse load', 'Batch = scheduled blocks (low cost, high latency); Streaming = continuous (real-time)', 'Orchestrators (Airflow) manage task dependencies, schedules, retries, and logs', 'Directed Acyclic Graphs (DAGs) represent pipelines without circular dependencies', 'Pipelines must include validation checks to prevent garbage in, garbage out'],
    related: [42, 44, 49]
  },
  {
    id: 44, moduleId: 5, moduleName: 'ETL & Big Data Tools',
    title: 'Data Quality Issues',
    summary: 'Data quality issues like duplicates, missing values (nulls), incorrect data types, and outliers must be programmatically detected and resolved to prevent corrupted analyses.',
    whyMatters: '<p>"Garbage in, garbage out" is the gold rule of data science. No machine learning model or analysis can rescue data that is fundamentally incorrect. In interviews, you will frequently be given messy data scenarios and asked, "How would you identify and clean duplicates or wrong formats?" Understanding data quality shows practical engineering capability.</p>',
    explanation: '<h3>Common Data Quality Problems</h3><p><strong>1. Duplicates</strong>: Caused by system glitches, double-clicks, or joining tables incorrectly. Can skew averages and counts. Identify with <code>df.duplicated()</code>; remove with <code>df.drop_duplicates()</code>.</p><p><strong>2. Null/Missing Values</strong>: Caused by form optional fields, sensor dropouts, or failed joins. Handle by dropping or imputing (filling with mean, median, mode, or placeholder).</p><p><strong>3. Incorrect Types</strong>: E.g., price column containing text ("$10.50") or zip codes stored as numbers (dropping leading zeros like 02138 → 2138). Convert using string cleaning and type casting.</p><p><strong>4. Outliers / Extreme Values</strong>: Caused by data entry errors (age = 999) or system bugs. Detect using box plots, z-scores, or IQR, and cap or remove them.</p><h3>Programmatic Validation</h3><p>Data teams use validation frameworks to assert quality rules before data goes downstream. Rules include: "ID column must be unique and non-null," "Price must be positive," "Dates must be in ISO format."</p>',
    visual: '<table style="width:100%;border-collapse:collapse;font-size:13px">' +
      '<thead><tr style="background:#0f3460;color:white"><th style="padding:8px">Issue</th><th style="padding:8px">Detection Method</th><th style="padding:8px">Common Solution</th></tr></thead>' +
      '<tbody>' +
      '<tr style="background:rgba(239,68,68,0.08)"><td style="padding:8px;border:1px solid #e2e8f0">Duplicates</td><td style="padding:8px;border:1px solid #e2e8f0"><code>df.duplicated().sum()</code></td><td style="padding:8px;border:1px solid #e2e8f0"><code>drop_duplicates(subset=[...])</code></td></tr>' +
      '<tr style="background:rgba(245,158,11,0.08)"><td style="padding:8px;border:1px solid #e2e8f0">Missing Nulls</td><td style="padding:8px;border:1px solid #e2e8f0"><code>df.isnull().sum()</code></td><td style="padding:8px;border:1px solid #e2e8f0">Imputation (median, mode) or drop</td></tr>' +
      '<tr style="background:rgba(59,130,246,0.08)"><td style="padding:8px;border:1px solid #e2e8f0">Wrong Types</td><td style="padding:8px;border:1px solid #e2e8f0"><code>df.dtypes</code> / parsing errors</td><td style="padding:8px;border:1px solid #e2e8f0">Regex strip + <code>astype()</code> casting</td></tr>' +
      '<tr style="background:rgba(16,185,129,0.08)"><td style="padding:8px;border:1px solid #e2e8f0">Outliers</td><td style="padding:8px;border:1px solid #e2e8f0">IQR / Z-Score / Box plots</td><td style="padding:8px;border:1px solid #e2e8f0">Cap at thresholds, or drop if errors</td></tr>' +
      '</tbody></table>',
    code: '# Python data cleaning pipeline\nimport pandas as pd\nimport numpy as np\n\ndata = {\n    "id": [1, 2, 2, 4, 5],\n    "name": ["Alice", "Bob", "Bob", "Carol", "Dave"],\n    "age": [25, 30, 30, 200, None],  # 200 is outlier; None is missing\n    "salary": ["$50,000", "$60,000", "$60,000", "$45,000", "$70,000"]  # string with $\n}\ndf = pd.DataFrame(data)\n\n# 1. Handle Duplicates\nprint("Duplicates count:", df.duplicated().sum()) # 1 duplicate row\ndf = df.drop_duplicates(keep="first")\n\n# 2. Clean Wrong Data Types (string to numeric)\ndf["salary"] = df["salary"].str.replace(r"[\\$,]", "", regex=True).astype(float)\n\n# 3. Handle Outliers (Age = 200 is unrealistic)\n# Cap age at a reasonable threshold (e.g., 100) or replace with median\nmedian_age = df[df["age"] < 100]["age"].median()\ndf.loc[df["age"] > 100, "age"] = median_age\n\n# 4. Handle Missing Values (Nulls)\n# Fill missing age with the median\ndf["age"] = df["age"].fillna(median_age)\n\nprint("Cleaned DataFrame:")\nprint(df)',
    codeLanguage: 'python',
    analogy: '<p>Data quality cleaning is like sorting apples in an orchard before shipping them to stores. Duplicates are double-packed apples (waste of space). Missing values are empty spots in the carton. Wrong data types are pears or stones that got mixed into the apple bin — they need to be sorted out or converted. Outliers are giant pumpkins that grew in the apple patch — they don\'t fit in the standardized apple boxes and must be handled separately. Cleaning ensures every box shipped is uniform and high quality.</p>',
    interviewQA: [
      { q: 'How do you detect duplicates in a subset of columns, not the whole row?', a: 'In Pandas, you pass the `subset` parameter to `duplicated()` or `drop_duplicates()`. For example, `df.duplicated(subset=["email"])` will flag any row where the email already exists, even if the rest of the row (like ID or timestamp) is different. This is essential for ensuring unique key integrity.' },
      { q: 'What is the risk of dropping all rows with null values?', a: 'Dropping all rows with null values (listwise deletion) can severely reduce your dataset size, leading to a loss of statistical power. More importantly, it can introduce selection bias if the missingness is not random (e.g., if lower-income respondents are less likely to report their salary, dropping nulls creates a biased high-income sample). Imputation or using indicator variables is usually safer.' },
      { q: 'What is data leakage and how does feature scaling link to it?', a: 'Data leakage happens when information from outside the training dataset is used to train the model. If you scale features using parameters (mean/min/max) calculated from the ENTIRE dataset instead of just the training split, information from the test set leaks into the training process, causing overly optimistic validation scores but poor real-world performance.' }
    ],
    recap: ['Garbage in = garbage out; data quality is mandatory before ML or analysis', 'Duplicates: remove with drop_duplicates(); handle columns specifically', 'Missing values: impute with median/mode, or flag with indicator columns', 'Type mismatch: clean strings (regex) before casting with astype()', 'Frameworks like Great Expectations automate data quality monitoring'],
    related: [6, 13, 42]
  },
  {
    id: 45, moduleId: 5, moduleName: 'ETL & Big Data Tools',
    title: 'Apache Spark',
    summary: 'Apache Spark is an open-source, distributed computing framework designed for fast processing of large-scale datasets using in-memory execution and lazy evaluation.',
    whyMatters: '<p>When data sizes grow into terabytes or petabytes, a single computer running Python/Pandas will run out of memory and crash. Apache Spark is the industry standard for big data processing. Interviewers will test your understanding of distributed computing, Resilient Distributed Datasets (RDDs), and lazy evaluation.</p>',
    explanation: '<h3>Why Spark is Fast: In-Memory Processing</h3><p>Older big data systems like MapReduce (Hadoop) read and wrote intermediate results to physical disks, which created a bottleneck. Spark performs computations <strong>in-memory (RAM)</strong>, making it up to 100x faster for iterative algorithms like machine learning.</p><h3>Distributed Architecture</h3><p>Spark operates on a **Master-Worker** architecture. The **Driver Program** (Master) plans the execution, while **Executors** (Workers) run the tasks across a cluster of multiple machines. Data is partitioned across these workers.</p><h3>Resilient Distributed Datasets (RDD)</h3><p>The core data abstraction in Spark. It represents a read-only collection of objects partitioned across cluster nodes. It is <strong>Resilient</strong> (recomputes lost data automatically using a lineage graph) and <strong>Distributed</strong> (stored across multiple machines).</p><h3>Lazy Evaluation</h3><p>Spark does not execute transformations immediately. Instead, it builds a **DAG (Directed Acyclic Graph)** of the operations you want to run. Spark only executes the computations when an **Action** is called. This allows Spark to optimize the execution plan (e.g., combining filters, skipping unnecessary steps).</p><h3>Transformations vs Actions</h3><ul><li><strong>Transformations</strong>: Return a new RDD/DataFrame (e.g., `filter()`, `map()`, `groupBy()`). They are lazy.</li><li><strong>Actions</strong>: Return a result to the driver or write data to disk (e.g., `count()`, `collect()`, `save()`). They trigger execution.</li></ul>',
    visual: '<pre style="font-size:13px;line-height:1.7">                ┌──────────────────────────────┐\n                │    Driver Program (Master)   │\n                │   [Creates Execution DAG]    │\n                └──────────────┬───────────────┘\n                               │ (Distributes tasks)\n        ┌──────────────────────┼──────────────────────┐\n        ▼                      ▼                      ▼\n  ┌───────────┐          ┌───────────┐          ┌───────────┐\n  │Worker Node│          │Worker Node│          │Worker Node│\n  │[Executor] │          │[Executor] │          │[Executor] │\n  │Partition 1│          │Partition 2│          │Partition 3│\n  └───────────┘          └───────────┘          └───────────┘\n  Workers process their partitions in parallel; Master coordinates</pre>',
    code: '# Spark conceptual Python code (using PySpark)\n# In practice, this runs on a cluster, not just local machine\nfrom pyspark.sql import SparkSession\n\n# Initialize Spark Session (Entry point)\nspark = SparkSession.builder \\\n    .appName("SparkIntroduction") \\\n    .getOrCreate()\n\n# Read a large CSV file (distributed partitioning)\n# Spark reads schema lazily\ndf = spark.read.csv("s3://my-big-data-bucket/sales.csv", header=True, inferSchema=True)\n\n# --- TRANSFORMATIONS (Lazy — no execution yet!) ---\n# Spark builds a lineage graph (DAG) on how to filter and group\nfiltered_df = df.filter(df["amount"] > 100)\ngrouped_df = filtered_df.groupBy("country").agg({"amount": "sum"})\n\n# --- ACTION (Triggers actual execution!) ---\n# Only now Spark reads the file, filters, aggregates, and returns count\ntotal_countries = grouped_df.count()\nprint(f"Number of countries: {total_countries}")\n\n# Collect results to driver program (warning: only for small final outputs)\nresults = grouped_df.collect()\nfor row in results:\n    print(row["country"], row["sum(amount)"])\n\nspark.stop()',
    codeLanguage: 'python',
    analogy: '<p>Imagine you have a giant library with 1,000,000 books and need to count books written by "Shakespeare". Doing it yourself is like Pandas — you run out of energy and time. Spark is like hiring 10 assistants (workers). You (the Driver) don\'t tell them to fetch books one by one. Instead, you write a plan: "Assistant 1, search shelf A; Assistant 2, search shelf B... write down matching counts, then add them up at the end." The assistants wait until you say "GO!" (Action) before moving a single book. This is lazy evaluation — planning everything first makes the actual work highly efficient.</p>',
    interviewQA: [
      { q: 'What is lazy evaluation in Apache Spark and what is its benefit?', a: 'Lazy evaluation means Spark does not run transformations (like filter or select) immediately. It records them in a Directed Acyclic Graph (DAG) representing the execution plan. The plan is only executed when an action (like count or collect) is called. This allows Spark to look at the entire sequence of operations and optimize them together — e.g., pushing filters down to avoid loading unnecessary data from disk.' },
      { q: 'What is the difference between transformations and actions in Spark?', a: 'Transformations build a new logical dataset from an existing one (e.g., map, filter, join, groupBy). They are lazy and return a new DataFrame. Actions trigger the actual computations and return values to the driver program or write data to disk (e.g., collect, count, show, save). Without an action, Spark will never execute your code.' },
      { q: 'Why is Apache Spark faster than MapReduce (Hadoop)?', a: 'Spark is faster because it performs processing in-memory (RAM) and caches intermediate results, whereas MapReduce writes intermediate data to physical disks after every step. In-memory execution reduces disk I/O bottlenecks, making Spark up to 100x faster, particularly for iterative workloads like machine learning and graph algorithms.' }
    ],
    recap: ['Spark = in-memory, distributed data processing framework for big data', 'Master-Worker architecture: Driver coordinates, Executors perform tasks', 'Lazy evaluation: DAG execution plan optimized before running', 'Transformations are lazy (returns DataFrame); Actions trigger run (returns values)', 'Caches intermediate results in RAM, avoiding disk write bottlenecks of Hadoop'],
    related: [46, 47, 42]
  },
  {
    id: 46, moduleId: 5, moduleName: 'ETL & Big Data Tools',
    title: 'PySpark Basics',
    summary: 'PySpark is the Python API for Apache Spark — it provides a familiar DataFrame API similar to Pandas but handles data partitioned across a cluster of machines.',
    whyMatters: '<p>As a data scientist, your local Pandas code won\'t work on 500GB files. PySpark lets you write Python code that runs on distributed clusters. Knowing when to use Pandas vs PySpark, and how to write PySpark SQL queries, is a frequent data science interview topic. It demonstrates you can scale your model pipelines.</p>',
    explanation: '<h3>Pandas vs PySpark</h3><p><strong>Pandas</strong> runs on a single machine, executes operations eagerly (immediately), and stores data entirely in RAM. Limit: ~10GB of data before crashing. <strong>PySpark</strong> runs on a cluster, executes lazily, and partitions data across nodes. It can process petabytes of data.</p><h3>Key PySpark DataFrame Operations</h3><p>PySpark DataFrames look similar to Pandas but have key syntax differences:</p><ul><li>Select columns: `df.select("col1", "col2")`</li><li>Filter rows: `df.filter(df["age"] > 25)`</li><li>Group by: `df.groupBy("city").count()`</li><li>Add/modify columns: `df.withColumn("new_col", df["old_col"] * 2)`</li><li>Missing values: `df.na.fill(0)` or `df.na.drop()`</li></ul><h3>PySpark SQL</h3><p>You can register a PySpark DataFrame as a temporary SQL view and write standard SQL queries directly against it: <code>df.createOrReplaceTempView("my_table")</code>, followed by <code>spark.sql("SELECT * FROM my_table")</code>.</p><h3>The collect() Danger</h3><p>Calling <code>df.collect()</code> pulls ALL distributed data from workers into the driver machine\'s memory. If the data is 500GB, this instantly crashes the driver. Use <code>df.take(n)</code>, <code>df.limit(n)</code>, or write straight to disk instead.</p>',
    visual: '<pre style="font-size:13px;line-height:1.7">  Pandas:                     PySpark:\n  ┌─────────────────────┐     ┌───────────────────────────────────────────────┐\n  │ Single Machine      │     │ Cluster (Multiple Machines)                   │\n  │ [ Entire Dataset ]  │     │ [Part 1: Worker1] [Part 2: Worker2] [Part 3]  │\n  │      in RAM         │     │         (Data distributed across nodes)       │\n  └─────────────────────┘     └───────────────────────────────────────────────┘\n  Eager (runs now)            Lazy (plans first, runs on action)\n  Limits: ~10 GB RAM          Limits: Petabytes (scales with cluster)</pre>',
    code: '# Complete PySpark DataFrame Example\nfrom pyspark.sql import SparkSession\nfrom pyspark.sql.functions import col, when, avg\n\n# 1. Initialize session\nspark = SparkSession.builder.appName("PySparkBasics").getOrCreate()\n\n# 2. Create DataFrame from list of tuples\ndata = [("Alice", "Sales", 3000), ("Bob", "Sales", 4600),\n        ("Carol", "IT", 4100), ("Dave", "IT", 3000)]\ncolumns = ["name", "dept", "salary"]\ndf = spark.createDataFrame(data, schema=columns)\n\n# 3. Transformations\n# Filter and add a computed column (withColumn)\nprocessed_df = df.filter(col("salary") >= 3000) \\\n    .withColumn("tax", col("salary") * 0.15) \\\n    .withColumn("salary_band", when(col("salary") > 4000, "High").otherwise("Medium"))\n\n# 4. GroupBy aggregation\nsummary_df = processed_df.groupBy("dept") \\\n    .agg(avg("salary").alias("avg_salary"))\n\n# 5. Actions\nprint("DataFrame Schema:")\nsummary_df.printSchema()\n\nprint("Aggregated Results:")\nsummary_df.show()  # Prints top 20 rows nicely to console\n\n# 6. SQL Query Option\ndf.createOrReplaceTempView("employees")\nsql_results = spark.sql("SELECT dept, SUM(salary) FROM employees GROUP BY dept")\nsql_results.show()\n\nspark.stop()',
    codeLanguage: 'python',
    analogy: '<p>Pandas is like a delivery van — perfect for moving a few boxes around town quickly and efficiently. PySpark is like a fleet of cargo container ships. You don\'t use container ships to move three boxes (too much overhead, slow start). But if you need to move 50,000 tons of goods across the ocean, the delivery van is impossible. You need the cargo ships, coordinate their paths, and distribute the load. PySpark handles the massive scale, but starting a Spark session has overhead that makes it slower than Pandas for tiny datasets.</p>',
    interviewQA: [
      { q: 'What is the danger of calling collect() in PySpark?', a: 'collect() pulls all data from executor nodes across the cluster and loads it into the driver node\'s memory. If you are working with big data (e.g., hundreds of gigabytes), the driver node will run out of memory (OOM error) and the Spark session will crash. Use take(n) or show() to inspect sample rows, or write results to a database/file system instead.' },
      { q: 'How does PySpark handle missing values?', a: 'PySpark handles nulls using the `na` sub-API. You can drop rows with nulls using `df.na.drop()`, fill nulls with specific values using `df.na.fill(value, subset=["col1"])`, or replace values using `df.na.replace()`. It behaves similarly to Pandas dropna/fillna but runs in a distributed manner.' },
      { q: 'When should you choose Pandas over PySpark?', a: 'Choose Pandas if the dataset fits comfortably in your computer\'s RAM (typically < 5-10 GB) and you need to perform quick, exploratory analysis, plotting, or run local ML models. Pandas has no cluster overhead, is faster for small datasets, and has a richer ecosystem of local charting libraries. Choose PySpark when data exceeds local RAM or is part of a large-scale enterprise data pipeline.' }
    ],
    recap: ['PySpark: Python wrapper for Spark, handles distributed DataFrames', 'Pandas = single machine (eager); PySpark = distributed cluster (lazy)', 'Use withColumn() to create/modify columns; select() and filter() for subsets', 'createOrReplaceTempView() lets you run raw SQL queries on DataFrames', 'NEVER call collect() on large datasets — use show() or write to disk instead'],
    related: [45, 47, 3]
  },
  {
    id: 47, moduleId: 5, moduleName: 'ETL & Big Data Tools',
    title: 'Hadoop',
    summary: 'Hadoop is an open-source framework for storing and processing massive datasets across clusters of computers using HDFS (for storage) and MapReduce (for processing).',
    whyMatters: '<p>Hadoop was the original pioneer of the Big Data era. While Apache Spark has largely replaced MapReduce for data processing due to speed, Hadoop HDFS remains a widely used storage layer. Interviewers often ask about Hadoop to test your knowledge of historical big data architecture and MapReduce concepts.</p>',
    explanation: '<h3>The Two Core Pillars of Hadoop</h3><p>Hadoop solved the big data problem by dividing it into two halves: Storage (HDFS) and Computation (MapReduce).</p><h3>1. HDFS (Hadoop Distributed File System)</h3><p>A distributed file system that breaks large files (e.g., 1TB) into smaller **blocks** (typically 128MB) and distributes them across a cluster of commodity hardware. To prevent data loss when machines fail, HDFS replicates each block 3 times across different nodes. It has a **NameNode** (keeps directory metadata/block map) and **DataNodes** (store actual blocks).</p><h3>2. MapReduce (The Processing Engine)</h3><p>A programming model that processes data in parallel using two stages:<ul><li><strong>Map</strong>: Read data blocks, extract, and format key-value pairs (e.g., filter logs, tag words).</li><li><strong>Reduce</strong>: Aggregate and summarize the mapped key-value pairs (e.g., sum up counts by word).</li></ul></p><h3>Why Spark Replaced MapReduce</h3><p>MapReduce writes all intermediate results to disks, leading to massive disk write and network bottlenecks. Spark does processing in RAM (memory), which is up to 100 times faster. Today, Hadoop is often used as a cheap storage layer (HDFS) with Spark running on top of it as the query engine.</p>',
    visual: '<pre style="font-size:13px;line-height:1.7">  1 TB File  ──►  HDFS splits file into 128MB blocks:\n  ┌────────────────────────────────────────────────────────┐\n  │ Block 1  →  Stored on DataNode A (Replica on B, C)    │\n  │ Block 2  →  Stored on DataNode B (Replica on A, D)    │\n  │ Block 3  →  Stored on DataNode C (Replica on B, D)    │\n  └────────────────────────────────────────────────────────┘\n  NameNode (Master) manages the block index metadata.\n  DataNodes (Workers) store the actual blocks and report health.</pre>',
    code: '# MapReduce WordCount conceptual python code\n# In Hadoop, this runs on Java, but Python uses streaming\n\n# --- MAPPER (reads lines, outputs key-value pairs) ---\ndef mapper(line):\n    # Split line into words\n    words = line.strip().split()\n    for word in words:\n        # Output: (word, 1)\n        yield (word.lower(), 1)\n\n# --- REDUCER (receives sorted key-values, aggregates) ---\ndef reducer(word, counts):\n    # Sum up the list of 1s\n    total = sum(counts)\n    yield (word, total)\n\n# Example simulation\nsentence = "Spark is faster than Hadoop Spark is in memory"\n\n# Map phase\nmapped = []\nfor word, count in mapper(sentence):\n    mapped.append((word, count))\n# Sorted by key internally: [("hadoop", 1), ("is", 1), ("is", 1), ("spark", 1)...]\n\n# Reduce phase\nresults = {}\nfor word, count in mapped:\n    if word not in results:\n        results[word] = []\n    results[word].append(count)\n\nfor word, counts in results.items():\n    print(f"Word: {word:8} | Count: {sum(counts)}")',
    codeLanguage: 'python',
    analogy: '<p>Hadoop HDFS is like a bank vault containing a giant printed ledger book that is too heavy for one shelf. The bank tears the ledger into chapters (blocks) and distributes them to 10 teller desks (DataNodes). To ensure safety, each chapter is copied three times. MapReduce is like asking tellers to count transactions: each teller maps their chapter, counting occurrences. They then pass lists to a coordinator teller (reduce) who sums them up. If teller 3 gets sick, another teller has a copy of that chapter and takes over (resilience).</p>',
    interviewQA: [
      { q: 'What is HDFS and how does it ensure fault tolerance?', a: 'HDFS (Hadoop Distributed File System) is the storage layer of Hadoop. It splits large files into blocks (128MB by default) and distributes them across a cluster. It ensures fault tolerance by replicating each block 3 times across different servers. If a machine crashes, the NameNode detects the failure and commands other nodes to copy the missing block from existing replicas, preventing data loss.' },
      { q: 'How does MapReduce work?', a: 'MapReduce is a two-step parallel processing model. The Map step reads data and splits it into key-value pairs (e.g., word and count of 1). The framework then shuffles and sorts these keys. The Reduce step takes these sorted groups and aggregates their values (e.g., sums the counts) to output the final summary statistics.' },
      { q: 'Why do data teams run Spark on top of Hadoop instead of MapReduce?', a: 'MapReduce writes intermediate results to disk after every map and reduce phase, causing heavy disk write and network overhead. Spark processes data in-memory (RAM) and only writes to disk when necessary. This in-memory execution makes Spark up to 100x faster, so teams use HDFS for cheap big data storage but use Spark as the computation engine.' }
    ],
    recap: ['Hadoop = distributed storage (HDFS) + parallel processing (MapReduce)', 'HDFS: NameNode coordinates metadata; DataNodes store duplicated blocks', 'Default block replication factor is 3, ensuring resilience on hardware failure', 'MapReduce: Map (split to keys) → Shuffle/Sort → Reduce (aggregate)', 'Modern stacks use HDFS/S3 for storage and Spark for fast in-memory queries'],
    related: [45, 46, 42]
  },
  {
    id: 48, moduleId: 5, moduleName: 'ETL & Big Data Tools',
    title: 'Jupyter Best Practices',
    summary: 'Jupyter Notebooks are interactive environments for code and visualization — best practices include keeping notebooks modular, using markdown for documentation, and clearing outputs before committing to Git.',
    whyMatters: '<p>Jupyter Notebooks are the default workspace for data scientists. However, messy notebooks with out-of-order execution, raw logs, and giant outputs are hard to read and break version control. In interviews, you will be evaluated on your code hygiene. Knowing notebook best practices shows you can write professional, collaborative code.</p>',
    explanation: '<h3>The Out-of-Order Execution Trap</h3><p>In Jupyter, you can run cells in any order. If you run cell 5, modify a variable, and then run cell 3, your notebook state depends on execution history, not file order. If someone else runs it top-to-bottom, it will fail. <strong>Rule: Always Restart & Run All before sharing or committing.</strong></p><h3>Jupyter Git Problem</h3><p>Jupyter files (`.ipynb`) are JSON documents containing code, markdown, but also raw **output images and logs**. If you commit outputs: (1) Git diffs become unreadable because images are base64-encoded text, and (2) file sizes balloon. Use git filters or clear cell outputs before committing.</p><h3>Structuring a Professional Notebook</h3><ul><li><strong>Section 1: Imports & Config</strong>: Keep all imports, API keys, and settings in cell 1.</li><li><strong>Section 2: Data Extraction</strong>: Fetch datasets and document sources.</li><li><strong>Section 3: EDA & Cleaning</strong>: Log shapes, missing values, and cleaning choices.</li><li><strong>Section 4: Modeling/Analysis</strong>: Train and evaluate.</li><li><strong>Section 5: Summary</strong>: Conclude findings clearly using Markdown cells.</li></ul>',
    visual: '<pre style="font-size:13px;line-height:1.7">  Messy Notebook:                    Professional Notebook:\n  ┌─────────────────────────────┐    ┌─────────────────────────────┐\n  │ [In 3]: x = 5               │    │ # Markdown Header           │\n  │ [In 1]: print(x)            │    │ [In 1]: import pandas as... │\n  │ [In 2]: x = 10              │    │ [In 2]: df = load_data()    │\n  │ (Output depends on order!)  │    │ [In 3]: clean_data(df)      │\n  └─────────────────────────────┘    └─────────────────────────────┘\n  Out of order; raw logs;            Top-to-bottom order; clear docs;\n  encoded images in git.             Outputs cleared before git push.</pre>',
    code: '# Example of a structured, production-ready Notebook template\n# (Represented as a script, but mirrors cell organization)\n\n# --- CELL 1: SYSTEM IMPORTS & PARAMETERS ---\nimport os\nimport pandas as pd\nimport numpy as np\nimport matplotlib.pyplot as plt\nimport seaborn as sns\n\n# Matplotlib config for dark/light themes\nsns.set_theme(style="whitegrid")\nplt.rcParams[\"figure.figsize\"] = (8, 5)\n\n# --- CELL 2: GLOBAL VARIABLES & PATHS ---\nDATA_PATH = "./data/processed_orders.csv"\nRANDOM_STATE = 42\n\n# --- CELL 3: DATA EXTRACTION ---\ndef load_dataset(path):\n    if not os.path.exists(path):\n        raise FileNotFoundError(f"Missing data file at {path}")\n    return pd.read_csv(path)\n\n# df = load_dataset(DATA_PATH)  # Executed cell\n\n# --- CELL 4: CLEARING OUTPUTS FOR GIT (Command Line) ---\n# To strip outputs from command line before committing to git:\n# pip install nbstripout\n# nbstripout my_notebook.ipynb',
    codeLanguage: 'python',
    analogy: '<p>Jupyter is like a digital whiteboard. It is excellent for sketching diagrams, writing down quick ideas, and exploring equations in real time. However, you wouldn\'t invite a client to read the scribbled notes on a messy whiteboard directly. You would organize the drawings into a polished slideshow (clean notebook) and erase temporary math scribble (clearing outputs) before presenting. Restarting and running top-to-bottom is like verifying that your presentation slides make sense in order.</p>',
    interviewQA: [
      { q: 'Why is out-of-order execution dangerous in Jupyter Notebooks?', a: 'Because Jupyter keeps variables in an active memory state, you can run cells in any order. If you define a variable, delete it, and run a cell that referenced it, it may still execute if it is in memory. This leads to code that works on your screen but crashes when rerun from scratch. Always run "Kernel -> Restart & Run All" to guarantee reproducibility.' },
      { q: 'How do you handle Jupyter notebooks in Git version control?', a: 'Because .ipynb files are JSON files that save outputs (including binary image encodings), committing them creates massive, unreadable Git diffs. Best practices include: (1) Erase outputs before saving (Cell -> All Output -> Clear), (2) Use tool `nbstripout` via git hooks to automatically strip outputs on commit, or (3) Convert notebooks to standard `.py` scripts for deployment.' },
      { q: 'When should you move code out of Jupyter and into Python (.py) scripts?', a: 'Move code to Python scripts once the exploratory phase (EDA, prototyping) is complete and you need to move to production. Python scripts are easier to unit-test, schedule (cron/Airflow), import helper functions from, and version control. Keep notebooks for analysis, plots, and research; use scripts for ETL and production model training.' }
    ],
    recap: ['Always verify reproducibility by running "Restart & Run All"', 'Erase output cells or use `nbstripout` before committing to Git', 'Use Markdown cells to explain "why" choices were made, not just "what"', 'Keep all imports in the first cell; do not scatter them throughout', 'Convert notebooks to `.py` files for scheduling and production deployment'],
    related: [49, 44, 43]
  },
  {
    id: 49, moduleId: 5, moduleName: 'ETL & Big Data Tools',
    title: 'Git for Data Science',
    summary: 'Git is a version control system used to track code changes — data science best practices require ignoring large datasets using .gitignore, committing clean notebooks, and writing detailed project READMEs.',
    whyMatters: '<p>Collaboration is key in data teams. If you don\'t understand Git, you can\'t work with other developers. A common beginner mistake is committing a 1GB dataset to GitHub, which locks up the repository. Interviewers will check your GitHub and look for clean commits, proper structure, and professional project documentation.</p>',
    explanation: '<h3>Version Control for Code, Not Data</h3><p>Git is designed for tracking lightweight text files (code), not massive binary files (data). Committing large datasets slows down cloning and violates GitHub limits (100MB limit). Use a **.gitignore** file to prevent tracking data files.</p><h3>Writing a .gitignore for Data Science</h3><p>Every DS repo should have a `.gitignore` containing rules like:<ul><li><code>data/</code> or <code>*.csv</code> / <code>*.parquet</code> / <code>*.xlsx</code> — ignore datasets</li><li><code>.ipynb_checkpoints/</code> — ignore Jupyter autosave folders</li><li><code>venv/</code> or <code>.env/</code> — ignore local virtual environments</li><li><code>.env</code> — ignore keys and passwords</li></ul></p><h3>Project structure</h3><p>Maintain a clean folder structure: `/data` (ignored datasets), `/notebooks` (research), `/src` (production scripts), `requirements.txt` (dependencies), and `README.md` (project overview).</p><h3>The README.md: Your Portfolio</h3><p>A professional README should contain: (1) Project Goal, (2) Dataset summary, (3) Methodology, (4) Setup instructions (how to run code), and (5) Key results/metrics (accuracy, ROI).</p>',
    visual: '<pre style="font-size:13px;line-height:1.7">  Data Science Repo Structure:\n  ├── data/                 ◄── (Ignored by .gitignore: NO raw CSVs in Git!)\n  ├── notebooks/            ◄── Exploratory notebooks (outputs cleared)\n  ├── src/                  ◄── Production Python scripts\n  ├── .gitignore            ◄── Tells Git to ignore data, venv, keys\n  ├── requirements.txt      ◄── List of library versions (pandas==2.1)\n  └── README.md             ◄── Project summary, setup guide, results</pre>',
    code: '# Example .gitignore file for a Data Science project\n# Place this file in the root directory named \".gitignore\"\n\n# Ignore all data directories\ndata/\ntmp/\n\n# Ignore specific data formats\n*.csv\n*.parquet\n*.xlsx\n*.pkl\n*.db\n\n# Ignore python compiled files\n__pycache__/\n*.pyc\n\n# Ignore Jupyter temporary checkpoint files\n.ipynb_checkpoints/\n\n# Ignore virtual environments\nvenv/\n.venv/\nenv/\n\n# Ignore system configuration and credentials\n.env\n.DS_Store\ncredentials.json',
    codeLanguage: 'python',
    analogy: '<p>Git is like the "Track Changes" feature in Microsoft Word but for a whole project folder. It takes snapshots (commits) of your work. Committing code is like saving the text edits. Committing datasets is like pasting a 500-page photo album into the middle of the document — it makes the Word file lag and crash. The `.gitignore` file is like a filter: it tells Git, "write down the text edits, but ignore the photo album." This keeps your repository lightweight and fast.</p>',
    interviewQA: [
      { q: 'What happens if you accidentally commit a large data file to Git and how do you fix it?', a: 'If you commit a file over 100MB, GitHub will reject your push. Simply deleting the file and committing again doesn\'t work because the file remains in Git\'s history. You must remove it from the historical cache using `git rm --cached path/to/file` followed by committing, or use a tool like BFG Repo-Cleaner/`git-filter-repo` to rewrite Git history and purge the file entirely.' },
      { q: 'Why is it important to list library versions in requirements.txt?', a: 'Python libraries update frequently, and updates can introduce breaking changes (e.g., syntax modifications in Pandas). Listing specific versions (e.g., `pandas==2.0.3`) guarantees that anyone who clones the project can recreate the identical environment using `pip install -r requirements.txt`, ensuring reproducibility across machines.' },
      { q: 'What is the purpose of a .gitignore file?', a: 'A .gitignore file specifies which files and directories Git should ignore. In data science, this prevents heavy datasets, local logs, credentials (.env keys), local virtual environments, and temporary autosave files (.ipynb_checkpoints) from being uploaded to repositories, keeping code secure and lightweight.' }
    ],
    recap: ['Git is for code version control; do not use it to store datasets', 'Use .gitignore to block CSV, Parquet, pickle, db files, and virtual envs', 'Always generate a requirements.txt for project reproducibility', 'Clear Jupyter notebooks or use git filters before committing', 'A detailed README.md is essential for project handoff and portfolio showcase'],
    related: [48, 43, 44]
  },
  {
    id: 50, moduleId: 5, moduleName: 'ETL & Big Data Tools',
    title: 'Excel for Data',
    summary: 'Excel remains a vital analytical tool — key capabilities include VLOOKUP/XLOOKUP (lookups), Pivot Tables (aggregation), and conditional formatting (quick visual audits).',
    whyMatters: '<p>While coding is powerful, Excel is still the most widely used business analytics tool. Executive stakeholders often request reports in Excel formats. In interviews, candidates are often asked "when would you use Excel vs Python?" and tested on Excel calculations. Understanding Excel ensures you can communicate with non-technical business partners.</p>',
    explanation: '<h3>Key Analytical Functions</h3><ul><li><strong>XLOOKUP / VLOOKUP</strong>: Look up values across sheets. XLOOKUP is the modern replacement for VLOOKUP — it is faster, looks both left and right, and defaults to exact matches.</li><li><strong>INDEX + MATCH</strong>: Classic, flexible lookup alternative to VLOOKUP.</li><li><strong>Pivot Tables</strong>: The Excel equivalent of SQL`s GROUP BY. You can drag fields to rows, columns, and values to instantly aggregate and summarize millions of data points.</li><li><strong>Conditional Formatting</strong>: Color-coding cells based on rules (e.g., red if negative, green if top 10%). Used for quick visual data quality checks and pattern detection.</li></ul><h3>When to Use Excel vs Python/SQL</h3><p>Use SQL/Python for: large datasets (>1 million rows), automation, complex machine learning, reproducibility, and version control. Use Excel for: quick ad-hoc analysis, sharing simple charts with business managers, financial modeling, and formatting tables for executive presentations.</p>',
    visual: '<pre style="font-size:12px;line-height:1.6">  Pivot Table builder (SQL GroupBy equivalent):\n  ┌────────────────────────────────────────────────────────┐\n  │ Columns: [Year]  (e.g., 2023, 2024)                    │\n  │ Rows:    [Region] (e.g., North, South)                 │\n  │ Values:  [Sum of Sales]                                │\n  ├────────────────────────────────────────────────────────┤\n  │ Result Grid:                                           │\n  │ Region  │ 2023     │ 2024     │ Grand Total            │\n  │ North   │ $150,000 │ $180,000 │ $330,000               │\n  │ South   │ $120,000 │ $140,000 │ $260,000               │\n  │ Total   │ $270,000 │ $320,000 │ $590,000               │\n  └────────────────────────────────────────────────────────┘</pre>',
    code: '# Python pandas equivalent to Excel operations\nimport pandas as pd\n\ndf_sales = pd.DataFrame({\n    \'customer_id\': [1, 2, 3, 4],\n    \'sales\': [150, 200, 300, 100],\n    \'region\': [\'North\', \'South\', \'North\', \'South\']\n})\ndf_cust = pd.DataFrame({\n    \'id\': [1, 2, 3, 5],\n    \'name\': [\'Alice\', \'Bob\', \'Carol\', \'Eve\']\n})\n\n# 1. XLOOKUP equivalent (Left Join lookup)\n# Look up customer name from df_cust and add to df_sales\ndf_lookup = pd.merge(df_sales, df_cust, left_on=\'customer_id\', right_on=\'id\', how=\'left\')\nprint(df_lookup[[\'customer_id\', \'name\', \'sales\']])\n\n# 2. PIVOT TABLE equivalent (groupby / pivot_table)\n# Excel Pivot Table: Rows=region, Values=Sum of sales\npivot = df_sales.groupby(\'region\')[\'sales\'].sum().reset_index()\nprint("\\nGroupby Sum:")\nprint(pivot)\n\n# Excel Pivot Table: Rows=region, Columns=customer_id, Values=Sum of sales\npivot_complex = df_sales.pivot_table(index=\'region\', columns=\'customer_id\', values=\'sales\', aggfunc=\'sum\', fill_value=0)\nprint("\\nPivot Table Matrix:")\nprint(pivot_complex)',
    codeLanguage: 'python',
    analogy: '<p>Excel is like a bicycle — excellent for running quick errands, going down the street, and highly responsive to your steering. It requires no setup time. Python is like a cargo train — it requires tracks (coding setup, libraries), and takes longer to start, but it can carry 10,000 times more cargo (rows) and automate complex routes. You wouldn\'t use a cargo train to buy bread, and you can\'t use a bicycle to move tons of steel across state lines. Choose the tool that fits the payload scale.</p>',
    interviewQA: [
      { q: 'Why is XLOOKUP preferred over VLOOKUP in Excel?', a: 'XLOOKUP is preferred because: (1) It can look up values to the left of the key column (VLOOKUP only looks right), (2) It defaults to an exact match (VLOOKUP defaults to approximate, which causes errors if omitted), (3) It doesn\'t require index numbers (avoiding errors when inserting columns), and (4) It is more computationally efficient on large datasets.' },
      { q: 'How does a Pivot Table relate to SQL?', a: 'A Pivot Table is a visual drag-and-drop tool that performs SQL operations. Dragging a field to Rows corresponds to GROUP BY. Dragging a field to Values and choosing Sum/Average corresponds to aggregate functions (SUM, AVG) in the SELECT clause. Dragging a field to Columns creates a matrix view, which is equivalent to a SQL pivot aggregation.' },
      { q: 'What is the maximum row limit in Excel and what do you do when data exceeds it?', a: 'The maximum row limit in Excel is 1,048,576 rows. If your dataset exceeds this, Excel cannot load it and will truncate the data. To handle this, you should import the data using Power Pivot (which uses the xVelocity engine to store millions of rows in memory), write a SQL query to aggregate the data beforehand, or use Python/Pandas to process the dataset.' }
    ],
    recap: ['XLOOKUP is the modern, safer lookup function; replaces VLOOKUP', 'Pivot Tables = visual SQL GROUP BY + aggregate calculations', 'Conditional formatting helps audit quality and visualize patterns on grids', 'Excel row limit is 1,048,576 rows — use Power Pivot or Python for more', 'Excel: perfect for reporting and ad-hoc analysis; Python: automation and scale'],
    related: [3, 4, 30]
  },
  {
    id: 51, moduleId: 5, moduleName: 'ETL & Big Data Tools',
    title: 'Data Lineage',
    summary: 'Data lineage tracks the full journey of data — its origin, every transformation applied, and where it was used — enabling debugging, auditing, regulatory compliance, and root-cause analysis of data quality issues.',
    whyMatters: '<p>In enterprise data environments, a single wrong transformation in a pipeline can corrupt dashboards and ML predictions across an organization. Without lineage, tracing the source of incorrect data is like finding a single incorrect fact in a 1000-page report with no table of contents. Interviewers at data engineering and analytics engineering roles ask about lineage when discussing data governance and production pipeline design.</p>',
    explanation: '<h3>What is Data Lineage?</h3><p>Data lineage is a record of where data came from (its <strong>source</strong>), how it was transformed at each step (<strong>transformations</strong>), and where it ultimately ended up (<strong>destination</strong>). It answers: "This column in my BI report — where did it originate? What formula derived it? Which upstream dataset changed yesterday and caused this number to change?"</p><h3>Why It Matters</h3><ul><li><strong>Debugging</strong>: When a metric changes unexpectedly, lineage lets you trace back through every transformation to find the root cause.</li><li><strong>Impact Analysis</strong>: Before modifying an upstream table, lineage shows all downstream dashboards, reports, and models that will be affected.</li><li><strong>Compliance (GDPR, SOX)</strong>: Regulators require proof of where sensitive data (like PII) came from, who touched it, and where it was used.</li><li><strong>Trust</strong>: Data consumers trust metrics more when they can see their full provenance.</li></ul><h3>Column-Level vs Table-Level Lineage</h3><p><strong>Table-level lineage</strong>: shows which tables feed which other tables. <strong>Column-level lineage</strong>: shows exactly which source columns derived each output column — much more granular and powerful for impact analysis.</p><h3>Tools for Lineage</h3><ul><li><strong>dbt</strong>: automatically generates table-level lineage DAGs from SQL models. Visible in dbt Docs and dbt Cloud.</li><li><strong>Apache Atlas</strong>: enterprise metadata and lineage for Hadoop ecosystems.</li><li><strong>OpenLineage / Marquez</strong>: open standard for emitting lineage events from Spark, Airflow, dbt.</li><li><strong>DataHub / Amundsen</strong>: data discovery portals with built-in lineage graphs.</li></ul>',
    visual: '<pre style="font-size:13px;line-height:1.7">  Data Lineage Graph (Table-Level):\n\n  [raw.events]  [raw.users]    [raw.products]\n       │              │                │\n       ▼              ▼                │\n  [stg.events]  [stg.users]           │\n       │              │                │\n       └──────────────┴────────────────┘\n                      │\n                      ▼\n              [fct.orders]   ← Joins events + users + products\n             /       \\       ↑ dbt generates this DAG automatically\n            ▼         ▼\n    [rpt.revenue]  [ml.churn_features]\n    (BI Dashboard) (ML Model Input)\n\n  Column-level: event.user_id → stg.events.user_id → fct.orders.customer_id</pre>',
    code: '# Data Lineage concept demonstrated with dbt-style SQL and metadata tracking\n\n# === dbt model: stg_orders.sql ===\n# ref() creates table-level lineage automatically in dbt\n"""\nSELECT\n    o.id           AS order_id,\n    o.created_at   AS order_date,\n    u.name         AS customer_name,   -- Column from raw.users\n    p.name         AS product_name,    -- Column from raw.products\n    o.amount\nFROM {{ ref(\'raw_orders\') }} o         -- Lineage: stg_orders ← raw_orders\nJOIN {{ ref(\'stg_users\') }} u ON o.user_id = u.id   -- ← stg_users\nJOIN {{ ref(\'stg_products\') }} p ON o.user_id = p.id  -- ← stg_products\n"""\n\n# === Python: manual lineage logging in a pipeline ===\nimport datetime\n\nclass LineageTracker:\n    """Simple lineage tracker for a Python ETL pipeline."""\n    def __init__(self):\n        self.log = []\n\n    def record(self, source, transformation, destination, columns_used):\n        self.log.append({\n            "timestamp": datetime.datetime.utcnow().isoformat(),\n            "source": source,\n            "transformation": transformation,\n            "destination": destination,\n            "columns": columns_used\n        })\n\n    def show_lineage(self):\n        for entry in self.log:\n            print(f"{entry[\'source\']} --[{entry[\'transformation\']}]--> {entry[\'destination\']}")\n            print(f"  Columns: {entry[\'columns\']}")\n\n# Use in a pipeline\ntracker = LineageTracker()\n\n# Step 1: Extract\ntracker.record(\n    source="PostgreSQL: raw.orders",\n    transformation="extract_to_dataframe",\n    destination="memory: df_raw_orders",\n    columns_used=["id", "user_id", "amount", "created_at"]\n)\n\n# Step 2: Transform\ntracker.record(\n    source="memory: df_raw_orders",\n    transformation="filter status=completed, add tax column",\n    destination="memory: df_clean_orders",\n    columns_used=["id", "amount", "status"]\n)\n\n# Step 3: Load\ntracker.record(\n    source="memory: df_clean_orders",\n    transformation="write_to_warehouse",\n    destination="BigQuery: analytics.orders",\n    columns_used=["all"]\n)\n\ntracker.show_lineage()',
    codeLanguage: 'python',
    analogy: '<p>Data lineage is like a food safety traceability label. When a restaurant reports a salmonella outbreak, health inspectors don\'t just remove the dish from the menu — they trace the ingredient back through the supply chain: which plate? which batch? which farm? which date? For data: when a metric is wrong, lineage lets you trace the "dish" (dashboard number) back through every "kitchen step" (transformation) to the original "raw ingredient" (source table), and identify exactly where the contamination happened.</p>',
    interviewQA: [
      { q: 'What is data lineage and why is it important in production data systems?', a: 'Data lineage tracks the complete journey of data — its origin sources, every transformation applied, and all downstream systems that consume it. It is important because: (1) Debugging: trace root cause when metrics are wrong; (2) Impact analysis: understand what breaks when you change an upstream table; (3) Compliance: prove data provenance for GDPR/SOX audits; (4) Trust: data consumers can verify where numbers come from.' },
      { q: 'What is the difference between table-level and column-level lineage?', a: 'Table-level lineage shows which tables feed which other tables — e.g., "fct.orders depends on stg.users and raw.events." Column-level lineage is more granular — it shows exactly which source column contributed to each output column, e.g., "fct.orders.customer_name came from stg.users.full_name which came from raw.users.first_name + raw.users.last_name." Column-level lineage is critical for impact analysis and GDPR right-to-erasure compliance.' },
      { q: 'Which tool automatically generates data lineage from SQL models?', a: 'dbt (data build tool) automatically generates table-level lineage DAGs from SQL models. When you use {{ ref("model_name") }} in a dbt model, dbt tracks the dependency and builds a visual lineage graph showing which models depend on which. dbt Docs provides this lineage visualization. OpenLineage (used with Airflow and Spark) provides a standard protocol for emitting lineage events from any pipeline, which tools like DataHub and Marquez can then visualize.' }
    ],
    recap: ['Data lineage = origin → transformations → destination for every dataset', 'Enables: debugging, impact analysis, compliance audits, data trust', 'Table-level: which tables feed which; Column-level: which columns derived from which', 'dbt automatically generates lineage from ref() dependencies in SQL models', 'OpenLineage/DataHub/Apache Atlas are enterprise-grade lineage platforms'],
    related: [42, 43, 44]
  },
  {
    id: 52, moduleId: 5, moduleName: 'ETL & Big Data Tools',
    title: 'Schema-on-Read vs Schema-on-Write',
    summary: 'Schema-on-write (data warehouses) enforces structure when data is loaded; schema-on-read (data lakes) stores raw data and applies structure only at query time — each has distinct trade-offs for flexibility vs governance.',
    whyMatters: '<p>This is a foundational data architecture concept. Interviewers ask "What is the difference between a data lake and a data warehouse?" — and the core technical answer is schema-on-read vs schema-on-write. Understanding this distinction shows you can design appropriate storage architectures for different analytical needs.</p>',
    explanation: '<h3>Schema-on-Write (Data Warehouses)</h3><p>In traditional data warehouses (e.g., Snowflake, BigQuery, Redshift), the schema is defined and enforced <strong>before data is loaded</strong>. Every row must match the predefined column types and constraints. Loading invalid data fails immediately. This ensures high data quality at the cost of flexibility — changing the schema requires a migration.</p><h3>Schema-on-Read (Data Lakes)</h3><p>Data lakes (e.g., HDFS, AWS S3, Azure Data Lake) store raw data in its native format (CSV, JSON, Parquet, images, audio) without enforcing a schema at write time. The schema is <strong>only applied when you query the data</strong> (e.g., using Spark, Hive, or Athena). Different queries can interpret the same data with different schemas.</p><h3>Trade-Offs Side by Side</h3><ul><li><strong>Flexibility</strong>: Schema-on-read wins — store anything first, decide structure later.</li><li><strong>Data Quality</strong>: Schema-on-write wins — invalid data is rejected at the gate.</li><li><strong>Query Speed</strong>: Schema-on-write wins — data is pre-organized and indexed.</li><li><strong>Cost</strong>: Schema-on-read wins — object storage (S3, HDFS) is cheap; warehouses charge per query/storage.</li><li><strong>Governance</strong>: Schema-on-write wins — strict types and constraints enable better auditing.</li></ul><h3>The Modern Data Lakehouse</h3><p>Modern architectures (Delta Lake, Apache Iceberg, Apache Hudi) combine both: raw data is stored in a data lake, but table formats add ACID transactions, schema enforcement, and time-travel — giving flexibility of a lake with governance of a warehouse. This is the "Lakehouse" architecture.</p>',
    visual: '<table style="width:100%;border-collapse:collapse;font-size:12.5px"><thead><tr style="background:#0f3460;color:white"><th style="padding:8px">Aspect</th><th style="padding:8px">Schema-on-Write (Warehouse)</th><th style="padding:8px">Schema-on-Read (Data Lake)</th></tr></thead><tbody><tr style="background:rgba(59,130,246,0.08)"><td style="padding:8px;border:1px solid #e2e8f0">When schema applied</td><td style="padding:8px;border:1px solid #e2e8f0">At write/load time</td><td style="padding:8px;border:1px solid #e2e8f0">At query time</td></tr><tr style="background:rgba(16,185,129,0.08)"><td style="padding:8px;border:1px solid #e2e8f0">Data formats</td><td style="padding:8px;border:1px solid #e2e8f0">Structured tables only</td><td style="padding:8px;border:1px solid #e2e8f0">CSV, JSON, Parquet, images, logs</td></tr><tr style="background:rgba(245,158,11,0.08)"><td style="padding:8px;border:1px solid #e2e8f0">Data quality</td><td style="padding:8px;border:1px solid #e2e8f0">Enforced on load (high)</td><td style="padding:8px;border:1px solid #e2e8f0">Applied at query (flexible)</td></tr><tr style="background:rgba(233,69,96,0.08)"><td style="padding:8px;border:1px solid #e2e8f0">Storage cost</td><td style="padding:8px;border:1px solid #e2e8f0">Higher (compute + storage)</td><td style="padding:8px;border:1px solid #e2e8f0">Very cheap (S3/HDFS)</td></tr><tr style="background:rgba(107,114,128,0.08)"><td style="padding:8px;border:1px solid #e2e8f0">Query speed</td><td style="padding:8px;border:1px solid #e2e8f0">Fast (indexed, optimized)</td><td style="padding:8px;border:1px solid #e2e8f0">Slower (scan raw files)</td></tr><tr style="background:rgba(59,130,246,0.06)"><td style="padding:8px;border:1px solid #e2e8f0">Examples</td><td style="padding:8px;border:1px solid #e2e8f0">Snowflake, BigQuery, Redshift</td><td style="padding:8px;border:1px solid #e2e8f0">HDFS, S3, Azure Data Lake</td></tr></tbody></table>',
    code: '# Schema-on-Write vs Schema-on-Read illustrated in Python/SQL\n\n# === SCHEMA-ON-WRITE (Warehouse approach) ===\n# Schema must be defined before any data is inserted\n# SQL example:\nschema_on_write_sql = """\nCREATE TABLE orders (\n    order_id   INT PRIMARY KEY,           -- Type enforced\n    customer   VARCHAR(100) NOT NULL,     -- NOT NULL enforced\n    amount     DECIMAL(10,2) CHECK (amount > 0),  -- Constraint\n    created_at TIMESTAMP DEFAULT NOW()\n);\n\n-- This INSERT fails immediately — schema violation caught at write:\nINSERT INTO orders VALUES (1, \'Alice\', \'hello\', NOW());\n-- ERROR: invalid input syntax for type decimal: "hello"\n-- Data quality enforced at the gate! ✅\n"""\n\n# === SCHEMA-ON-READ (Data Lake approach) ===\n# Raw files are stored as-is. Schema applied at query time.\nimport pandas as pd\n\n# Raw JSON stored in S3/HDFS — no validation at write time\nraw_json = \'\'\'[\n  {"id": 1, "amount": "500.00", "date": "2024-01-15"},\n  {"id": 2, "amount": null, "date": "not-a-date"},\n  {"id": 3, "amount": 300, "extra_field": "X"}  \n]\'\'\'\n# Note: all data is accepted — even invalid types and extra fields!\n\nimport json\nraw_data = json.loads(raw_json)\ndf = pd.read_json(raw_json)       # Schema applied at READ time\nprint(df.dtypes)                  # Types inferred from data\n\n# The data landed in the lake, but we must handle quality ourselves:\ndf[\'amount\'] = pd.to_numeric(df[\'amount\'], errors=\'coerce\')  # Cast now\ndf[\'date\'] = pd.to_datetime(df[\'date\'], errors=\'coerce\')     # Parse now\ndf = df.dropna(subset=[\'amount\'])  # Handle NULLs ourselves\nprint(df)\n\n# === LAKEHOUSE (Delta Lake — best of both) ===\n# Raw lake storage + schema enforcement + ACID transactions\nlakehouse_sql = """\n-- Delta Lake table on S3 with schema enforcement\nCREATE TABLE delta_orders (\n    order_id INT, amount DECIMAL\n) USING DELTA LOCATION \'s3://my-lake/orders/\';\n-- ACID transactions + time travel + schema validation on lake storage\n"""',
    codeLanguage: 'python',
    analogy: '<p>Schema-on-write is like a strict border checkpoint — every traveler must present a valid passport (structured, validated data) before entering. No passport, no entry. Schema-on-read is like an open airport lounge — anyone can walk in and sit down. Only when it\'s time to board your specific flight (run a specific query) does the airline check what documents you have and decide how to process you. The lounge is more flexible but requires more work at boarding time. The Lakehouse is like adding e-gates at passport control — combining the lounge\'s flexibility with automated validation.</p>',
    interviewQA: [
      { q: 'What is the core difference between schema-on-write and schema-on-read?', a: 'Schema-on-write enforces the data structure (column types, constraints, NOT NULL rules) when data is loaded into the system — invalid data is rejected immediately. Used in traditional data warehouses (Snowflake, BigQuery). Schema-on-read stores data in raw format without enforcing a schema; the structure is applied at query time when the data is read. Used in data lakes (S3, HDFS). Trade-off: schema-on-write gives higher data quality and faster queries; schema-on-read gives storage flexibility and lower cost.' },
      { q: 'When would you choose a data lake (schema-on-read) over a data warehouse (schema-on-write)?', a: 'Choose a data lake when: (1) you need to store unstructured or semi-structured data (images, logs, JSON, video), (2) the data schema is evolving rapidly and you cannot define it upfront, (3) you want very cheap long-term storage of raw historical data for future unknown use cases, (4) you use big data tools like Spark that process files directly. Choose a data warehouse when: data is structured, stakeholders need fast BI queries, and data quality governance is critical.' },
      { q: 'What is the Lakehouse architecture and what problem does it solve?', a: 'Lakehouse combines the low-cost raw storage of a data lake (files on S3/HDFS) with the ACID transactions, schema enforcement, and query optimization of a data warehouse. Technologies like Delta Lake (Databricks), Apache Iceberg (Netflix), and Apache Hudi (Uber) add a table format layer on top of Parquet files that provides: ACID guarantees, schema evolution, time-travel queries (read historical versions), and efficient query planning. This eliminates the need to maintain separate lake + warehouse systems.' }
    ],
    recap: ['Schema-on-write: schema enforced AT LOAD — high quality, fast queries', 'Schema-on-read: raw data stored, schema applied AT QUERY — flexible, cheap', 'Warehouses: Snowflake, BigQuery, Redshift = schema-on-write', 'Lakes: S3, HDFS, Azure ADLS = schema-on-read (any format)', 'Lakehouse (Delta Lake, Iceberg): lake storage + warehouse governance = best of both'],
    related: [42, 44, 51]
  }
,
  {
    id: 48, moduleId: 5, moduleName: 'ETL & Big Data Tools',
    title: 'Airflow Orchestration',
    summary: 'Apache Airflow is a platform to programmatically author, schedule, and monitor workflows using Directed Acyclic Graphs (DAGs).',
    whyMatters: '<p>Data pipelines have complex dependencies. You cannot train a model until the data is loaded. Airflow manages these dependencies, schedules jobs, and alerts on failure, making it the industry standard orchestrator.</p>',
    explanation: '<h3>What is Airflow?</h3><p>Airflow lets you write data pipelines as Python code. A pipeline is defined as a <strong>DAG (Directed Acyclic Graph)</strong>. Each node in the graph is a <strong>Task</strong> (e.g., download data, run SQL, send email), and edges define dependencies.</p><h3>Key Concepts</h3><ul><li><strong>Operator:</strong> Defines what a task actually does (BashOperator, PythonOperator, PostgresOperator).</li><li><strong>Sensor:</strong> A special operator that waits for a certain condition (e.g., wait for a file to appear in S3).</li><li><strong>Task Instance:</strong> A specific run of a task at a point in time.</li></ul>',
    visual: '<div class="mermaid">\ngraph TD;\n  A[Extract Data] --> B[Transform];\n  B --> C[Load to DW];\n  C --> D[Trigger Model Training];\n</div>',
    code: 'from airflow import DAG\nfrom airflow.operators.python_operator import PythonOperator\nfrom datetime import datetime\n\ndef my_task():\n    print("Running task!")\n\ndag = DAG("my_dag", start_date=datetime(2023, 1, 1), schedule_interval="@daily")\n\nt1 = PythonOperator(task_id="task_1", python_callable=my_task, dag=dag)\nt2 = PythonOperator(task_id="task_2", python_callable=my_task, dag=dag)\n\nt1 >> t2  # t1 must run before t2',
    codeLanguage: 'python',
    analogy: '<p>Airflow is like the conductor of an orchestra. The conductor doesn\'t play the instruments (process the data), but signals exactly when the violins should start and ensures the cellos don\'t play until the percussion finishes.</p>',
    commonMistake: 'Writing data processing logic directly inside the DAG file.', proTip: 'DAGs should only define the workflow. Keep the heavy lifting in separate scripts or SQL.',
    interviewQA: [
      { q: 'What is a DAG in Airflow?', a: 'A Directed Acyclic Graph. It represents a workflow where tasks are directed (have a defined execution order) and acyclic (no loops, preventing infinite runs).' }
    ],
    recap: ['Airflow orchestrates workflows', 'Workflows are DAGs', 'Operators define tasks', 'Sensors wait for conditions'],
    related: [42, 43]
  },
  {
    id: 49, moduleId: 5, moduleName: 'ETL & Big Data Tools',
    title: 'dbt (Data Build Tool)',
    summary: 'dbt allows data analysts and engineers to transform data in their warehouse by writing simple SELECT statements.',
    whyMatters: '<p>dbt revolutionized the T in ELT by bringing software engineering best practices (version control, testing, CI/CD) to SQL-based data transformations.</p>',
    explanation: '<h3>What is dbt?</h3><p>dbt connects to your data warehouse (Snowflake, BigQuery) and compiles SQL templates into tables/views. Instead of writing DDL (CREATE TABLE...), you just write a <code>SELECT</code> statement, and dbt handles the materialization.</p><h3>Key Features</h3><ul><li><strong>Modularity:</strong> You can reference other models using <code>{{ ref(\'model_name\') }}</code>, creating a dependency tree.</li><li><strong>Testing:</strong> Easily add tests (unique, not_null, accepted_values) in YAML files.</li><li><strong>Documentation:</strong> Auto-generates dependency graphs and documentation sites.</li></ul>',
    visual: '<div class="mermaid">\ngraph TD;\n  A[Raw Data] --> B[Staging Models];\n  B --> C[Core Models];\n  C --> D[Data Marts];\n</div>',
    code: '-- models/staging/stg_customers.sql\n\nwith source as (\n    select * from {{ source(\'raw_system\', \'customers\') }}\n),\n\nrenamed as (\n    select\n        id as customer_id,\n        first_name || \' \' || last_name as full_name,\n        email\n    from source\n)\n\nselect * from renamed',
    codeLanguage: 'sql',
    analogy: '<p>If your data warehouse is a massive kitchen, dbt is a standardized recipe book combined with an automated sous-chef. It tells the kitchen exactly how to combine raw ingredients into finished dishes using only SQL, and automatically tests if the food is cooked correctly.</p>',
    commonMistake: 'Creating complex, monolithic SQL models.', proTip: 'Break transformations into staging, intermediate, and mart layers for reusability.',
    interviewQA: [
      { q: 'How does dbt handle dependencies between models?', a: 'By using the {{ ref() }} macro. When you reference another model, dbt automatically builds a DAG to ensure models are executed in the correct order.' }
    ],
    recap: ['dbt transforms data in the warehouse using SQL', 'Handles materialization (views/tables) automatically', 'Supports testing and version control', 'Uses Jinja for templating (macros, refs)'],
    related: [42]
  }
];

const QUESTIONS_M5 = [
  {
    moduleId: 5, difficulty: "easy",
    question: "What does ETL stand for in data engineering?",
    options: [
      "Enterprise Transfer Limits",
      "Extract, Transform, Load",
      "Evaluate, Train, Launch",
      "Extraction Terminal License"
    ],
    correct: 1,
    explanation: "ETL stands for Extract (collecting raw data from sources), Transform (cleaning, filtering, and structuring), and Load (writing the data to a warehouse or database)."
  },
  {
    moduleId: 5, difficulty: "easy",
    question: "Which of the following is an orchestration tool used to schedule and monitor data pipelines?",
    options: [
      "Apache Airflow",
      "Pandas",
      "MongoDB",
      "Jupyter Notebook"
    ],
    correct: 0,
    explanation: "Apache Airflow is a popular open-source workflow orchestration platform used to schedule, monitor, and manage dependencies in data pipelines."
  },
  {
    moduleId: 5, difficulty: "easy",
    question: "What is the maximum row limit of an Excel spreadsheet?",
    options: [
      "65,536 rows",
      "500,000 rows",
      "1,048,576 rows",
      "Unlimited rows"
    ],
    correct: 2,
    explanation: "A standard Excel sheet is limited to exactly 1,048,576 rows. If data exceeds this, it must be loaded using Power Pivot, SQL, or Python."
  },
  {
    moduleId: 5, difficulty: "easy",
    question: "In git, which file specifies which files or folders Git should ignore?",
    options: [
      "README.md",
      "requirements.txt",
      ".gitignore",
      "config.json"
    ],
    correct: 2,
    explanation: "A .gitignore file tells Git which files or directories to exclude from version tracking, such as large datasets, security keys, or local environments."
  },
  {
    moduleId: 5, difficulty: "easy",
    question: "Why was XLOOKUP introduced to replace VLOOKUP in Excel?",
    options: [
      "It only supports approximate matching",
      "It requires columns to be sorted ascending",
      "It can look left, defaults to exact match, and is less error-prone",
      "It is only available in Python"
    ],
    correct: 2,
    explanation: "XLOOKUP solves VLOOKUP limits by defaulting to exact match, looking up columns to the left of the search key, and not requiring column index numbers."
  },
  {
    moduleId: 5, difficulty: "medium",
    question: "How does Apache Spark process data faster than traditional Hadoop MapReduce?",
    options: [
      "Spark is written in assembly code",
      "Spark performs processing in-memory (RAM) and caches intermediate states",
      "Spark does not support SQL operations",
      "Spark runs on single-node computers only"
    ],
    correct: 1,
    explanation: "Spark is faster because it performs processing in-memory (RAM) and builds execution graphs, avoiding Hadoop MapReduce's bottleneck of writing intermediate results to physical disks."
  },
  {
    moduleId: 5, difficulty: "medium",
    question: "What is lazy evaluation in Apache Spark?",
    options: [
      "Spark waits for user input before executing every line of code",
      "Spark does not execute transformations until an action is called",
      "Spark workers do not process data unless they are idle",
      "Spark slows down computations to save electricity"
    ],
    correct: 1,
    explanation: "Lazy evaluation means Spark does not compute transformations (like filter or select) immediately. It constructs a DAG (Directed Acyclic Graph) of operations and only executes them when an action (like show, count, or save) is called."
  },
  {
    moduleId: 5, difficulty: "medium",
    question: "What is the danger of calling collect() on a large PySpark DataFrame?",
    options: [
      "It deletes the DataFrame from the worker nodes",
      "It triggers an automatic SQL syntax check that fails",
      "It pulls all distributed data into the driver node, potentially causing an Out of Memory (OOM) crash",
      "It converts the data into an Excel spreadsheet format"
    ],
    correct: 2,
    explanation: "Calling collect() brings all distributed partitions from worker nodes into the single driver node's RAM. If the dataset is large, this will overwhelm the driver's memory and trigger an Out of Memory (OOM) error."
  },
  {
    moduleId: 5, difficulty: "medium",
    question: "Which of the following is a passive transformation in an ETL pipeline?",
    options: [
      "Filtering out rows where age is null",
      "Grouping data by city and summing sales",
      "Converting a column of names to Title Case",
      "Removing duplicate entries"
    ],
    correct: 2,
    explanation: "A passive transformation modifies values within rows but keeps the total row count identical. Active transformations (filtering, grouping, deduplication) alter the number of rows passing through the stage."
  },
  {
    moduleId: 5, difficulty: "medium",
    question: "In Jupyter Notebooks, what is the best practice before sharing or committing a notebook to Git?",
    options: [
      "Run only the last cell of the notebook",
      "Restart the kernel and run all cells in order to verify reproducibility",
      "Convert the notebook to a PDF format",
      "Double file size by adding high-resolution images"
    ],
    correct: 1,
    explanation: "Restarting the kernel and running all cells from top to bottom (Restart & Run All) guarantees that the notebook executes in a linear, reproducible order without relying on out-of-order execution history."
  },
  {
    moduleId: 5, difficulty: "medium",
    question: "How does HDFS ensure fault tolerance in a Hadoop cluster?",
    options: [
      "By storing all data in a single centralized SSD",
      "By replicating each data block across multiple nodes (typically 3 times)",
      "By converting files to compressed ZIP files",
      "By preventing the database from executing write commands"
    ],
    correct: 1,
    explanation: "HDFS (Hadoop Distributed File System) ensures fault tolerance by breaking files into blocks and replicating each block across multiple distinct physical nodes (default replication factor is 3)."
  },
  {
    moduleId: 5, difficulty: "medium",
    question: "What is the main purpose of a 'dead-letter queue' (DLQ) in an ETL pipeline?",
    options: [
      "To store deleted files that are no longer needed",
      "To route corrupted or schema-drifted rows for manual audit without stopping the pipeline",
      "To speed up database write speeds by caching queries",
      "To encrypt data fields before loading them to a warehouse"
    ],
    correct: 1,
    explanation: "A dead-letter queue (DLQ) isolates records that fail validation, parsing, or schema checks. This prevents single bad rows from crashing the entire pipeline while allowing analysts to inspect errors later."
  },
  {
    moduleId: 5, difficulty: "medium",
    question: "When should you use Pandas instead of PySpark for data analysis?",
    options: [
      "When the dataset is larger than 1 Terabyte",
      "When you need to run operations across a distributed cluster",
      "When the dataset fits comfortably in your computer's RAM (<5-10 GB) and you need to perform quick, local analysis",
      "Never, Spark is always preferred for all data sizes"
    ],
    correct: 2,
    explanation: "Pandas is ideal for small to medium datasets that fit in local RAM. It has lower overhead than PySpark, doesn't require cluster configuration, and offers faster execution speeds for small datasets."
  },
  {
    moduleId: 5, difficulty: "medium",
    question: "Which git command is used to remove an accidentally committed large data file from the Git index without deleting it locally?",
    options: [
      "git rm -f",
      "git rm --cached",
      "git reset --hard",
      "git clean"
    ],
    correct: 1,
    explanation: "Running `git rm --cached <filename>` untracks the file and removes it from the Git index/history while leaving the actual file intact on your local drive. You can then add it to your .gitignore."
  },
  {
    moduleId: 5, difficulty: "medium",
    question: "What is the purpose of the INDEX and MATCH combination in Excel?",
    options: [
      "To create a pivot table chart",
      "To perform flexible lookups, looking up columns to the left or right of a search key",
      "To sort a table alphabetical and numerical",
      "To merge multiple sheets into a single text document"
    ],
    correct: 1,
    explanation: "INDEX + MATCH is a powerful lookup combination in Excel. MATCH finds the row/column position of a search key, and INDEX returns the value at that position. It is more flexible than VLOOKUP because it doesn't require the search key to be in the first column."
  },
  {
    moduleId: 5, difficulty: "hard",
    question: "Explain the difference between a Directed Acyclic Graph (DAG) in Spark vs Apache Airflow.",
    options: [
      "Spark DAGs are execution plans for logical data processing steps; Airflow DAGs represent orchestration workflows and task dependencies.",
      "Spark DAGs are written in JSON; Airflow DAGs are written in SQL.",
      "Airflow DAGs allow circular dependencies; Spark DAGs do not.",
      "There is no difference; they are exactly the same."
    ],
    correct: 0,
    explanation: "In Spark, a DAG is a low-level execution plan of physical transformations (like map, filter) optimized by the Catalyst optimizer. In Airflow, a DAG is a high-level orchestration workflow defining task dependencies (e.g., Run ETL Script -> Run Model -> Refresh Dashboard) and execution schedules."
  },
  {
    moduleId: 5, difficulty: "hard",
    question: "What occurs during a 'shuffle' phase in Apache Spark or MapReduce?",
    options: [
      "Data blocks are randomly deleted to test server resilience",
      "Data is re-partitioned and transferred across worker nodes over the network to group identical keys together",
      "Spark randomizes row order to split data for train-test validation",
      "The driver node randomly assigns executors to workers"
    ],
    correct: 1,
    explanation: "A shuffle is the process of redistributing data across partitions, often transferring it across worker nodes over the network. This is triggered by operations like groupBy, join, or reduceByKey, where identical keys must be brought to the same physical executor."
  },
  {
    moduleId: 5, difficulty: "hard",
    question: "How does the 'Star Schema' improve query performance in data warehousing?",
    options: [
      "It completely denormalizes all data into a single wide table",
      "It separates numerical metrics into a central Fact table and descriptive attributes into Dimension tables, reducing redundant joins",
      "It encrypts columns using hash functions",
      "It removes the need for indexes in tables"
    ],
    correct: 1,
    explanation: "Star schema models data by placing business metrics in a central fact table and attributes in dimension tables connected via foreign keys. This structure simplifies queries, minimizes table scan sizes, and optimizes join paths in analytical databases."
  },
  {
    moduleId: 5, difficulty: "hard",
    question: "What is the primary difference between Hadoop HDFS and Amazon S3?",
    options: [
      "HDFS is an object store; Amazon S3 is a relational database",
      "HDFS is a block-based file system running on active cluster servers; Amazon S3 is serverless, cloud-based object storage",
      "HDFS is much cheaper than S3 for small datasets",
      "Amazon S3 requires MapReduce to read any file"
    ],
    correct: 1,
    explanation: "HDFS is a distributed, block-based file system that runs on dedicated, active cluster nodes (which must be maintained and paid for). Amazon S3 is a serverless, cloud object storage service that scales storage and compute independently, offering lower overhead and maintenance costs."
  },
  {
    moduleId: 5, difficulty: "hard",
    question: "In data pipelines, what is 'Idempotency' and why is it critical?",
    options: [
      "Idempotency means the pipeline generates random outputs every run.",
      "Idempotency guarantees that running the pipeline multiple times with the same input yields the same result without duplicating or corrupting data.",
      "Idempotency is the ability of a pipeline to process multiple data streams concurrently.",
      "Idempotency is a security standard that encrypts database passwords."
    ],
    correct: 1,
    explanation: "An idempotent pipeline can run multiple times (e.g., after a failure retry) without side effects like duplicating rows in the warehouse. For example, using 'UPSERT' (update or insert) instead of simple 'INSERT' ensures that reprocessing a day's logs doesn't double-count sales."
  },
  {
    moduleId: 5, difficulty: "hard",
    question: "Which of the following describes the 'Catalyst Optimizer' in Apache Spark?",
    options: [
      "A tool that checks python syntax before compilation",
      "An extensible query optimizer for Spark SQL that optimizes execution plans by reordering operations and pruning data",
      "A hardware accelerator that speeds up CPU speeds",
      "A tool that automatically deletes empty columns in dataframes"
    ],
    correct: 1,
    explanation: "The Catalyst Optimizer is Spark SQL's internal engine that analyzes logical queries and optimizes them into efficient physical plans (e.g., combining multiple filters, pushing operations closer to data sources) to minimize data shuffles."
  },
  {
    moduleId: 5, difficulty: "hard",
    question: "In Excel, how does the CALCULATE function behave in Power Pivot (DAX)?",
    options: [
      "It acts as a simple SUM formula",
      "It evaluates an expression under a modified filter context, overriding visual slicers or parameters",
      "It deletes duplicate records in the model",
      "It checks for syntax errors in cells"
    ],
    correct: 1,
    explanation: "CALCULATE is the most powerful function in DAX. It evaluates a measure under a customized filter context specified by its arguments, allowing you to ignore, override, or supplement filters from report slicers."
  },
  {
    moduleId: 5, difficulty: "hard",
    question: "Which of the following is an example of an 'active transformation' in an ETL pipeline?",
    options: [
      "Formatting phone numbers with dashes",
      "Filtering out rows with null values",
      "Replacing 'M' with 'Male' in a gender column",
      "Multiplying a salary column by a tax rate"
    ],
    correct: 1,
    explanation: "Active transformations change the number of rows passing through them. Filtering rows, deduplicating, and grouping/aggregating are active. Modifying cell values without changing row counts (formatting, basic arithmetic) is passive."
  },
  {
    moduleId: 5, difficulty: "hard",
    question: "In big data, what does the term 'Data Lake' mean compared to 'Data Warehouse'?",
    options: [
      "A data lake stores structured data in tables; a data warehouse stores raw, unstructured files",
      "A data lake stores raw data of all formats (structured, semi-structured, unstructured); a data warehouse stores highly structured, processed data in a schema-on-write model",
      "A data lake does not allow SQL queries; a data warehouse only allows python",
      "There is no difference; they are interchangeable terms"
    ],
    correct: 1,
    explanation: "Data Lakes store vast amounts of raw data (CSV, JSON, PDFs, logs) in its native format (schema-on-read). Data Warehouses store cleaned, structured data modeled for business analytics (schema-on-write). Lakes offer flexibility and low cost; Warehouses offer high query speeds and schema governance."
  },
  {
    moduleId: 5, difficulty: "hard",
    question: "What is the role of a NameNode in Hadoop HDFS?",
    options: [
      "It stores the actual data blocks of files",
      "It manages the file system namespace, directories, metadata, and maps blocks to DataNodes",
      "It executes MapReduce jobs",
      "It monitors CPU usage of worker nodes"
    ],
    correct: 1,
    explanation: "The NameNode is the master server in HDFS. It maintains the directory tree, tracks metadata (permissions, file names), and knows exactly which DataNodes are storing which blocks of a file. It does not store actual data blocks itself."
  }
];
