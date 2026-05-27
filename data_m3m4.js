const TOPICS_M3M4 = [
  {
    id: 26, moduleId: 3, moduleName: 'Data Visualization',
    title: 'Choosing the Right Chart',
    summary: 'Every chart type is optimized for a specific purpose — bar charts for comparison, histograms for distribution, scatter plots for relationships, line charts for trends over time.',
    whyMatters: '<p>Choosing the wrong chart type is like using a hammer when you need a screwdriver — the data is there but the insight is lost. Interviewers and stakeholders judge your data literacy by your chart choices. A histogram tells a different story than a bar chart even with the same data.</p>',
    explanation: '<h3>The Four Main Analysis Goals</h3><p>Before picking a chart, ask: what am I trying to show? Every visualization answers one of four questions: <strong>Distribution</strong> (how is this data spread?), <strong>Comparison</strong> (how do these groups differ?), <strong>Relationship</strong> (how do two variables relate?), or <strong>Trend/Change</strong> (how does this change over time?).</p><h3>Distribution</h3><ul><li><strong>Histogram</strong>: shows the frequency of values in bins — best for continuous numerical data. Use to check for normality, skewness, outliers.</li><li><strong>Box plot</strong>: shows Q1, Q3, median, IQR, and outliers — excellent for comparing distributions across groups.</li><li><strong>Violin plot</strong>: combines box plot with kernel density estimate — shows full distribution shape.</li></ul><h3>Comparison</h3><ul><li><strong>Bar chart</strong>: compare quantities across categories (monthly sales, scores per student). Use vertical bars.</li><li><strong>Grouped bar chart</strong>: compare multiple series side-by-side across categories.</li><li><strong>Radar/Spider chart</strong>: compare multiple dimensions across multiple categories.</li></ul><h3>Relationship</h3><ul><li><strong>Scatter plot</strong>: show relationship between two continuous variables. Add color/size for third variable.</li><li><strong>Heatmap</strong>: show correlation matrix or 2D frequency table.</li><li><strong>Bubble chart</strong>: scatter with bubble size as third variable.</li></ul><h3>Trend Over Time</h3><ul><li><strong>Line chart</strong>: best for time series — shows trends, seasonality, peaks/dips.</li><li><strong>Area chart</strong>: line chart with filled area — good for showing cumulative magnitude.</li></ul>',
    visual: '<table style="width:100%;border-collapse:collapse;font-size:13px">' +
      '<thead><tr style="background:#0f3460;color:white"><th style="padding:8px">Goal</th><th style="padding:8px">Best Chart</th><th style="padding:8px">Example Use Case</th></tr></thead>' +
      '<tbody>' +
      '<tr style="background:rgba(59,130,246,0.08)"><td style="padding:8px;border:1px solid #e2e8f0">Distribution</td><td style="padding:8px;border:1px solid #e2e8f0">Histogram, Box plot, Violin</td><td style="padding:8px;border:1px solid #e2e8f0">Salary distribution, Age spread</td></tr>' +
      '<tr style="background:rgba(16,185,129,0.08)"><td style="padding:8px;border:1px solid #e2e8f0">Comparison</td><td style="padding:8px;border:1px solid #e2e8f0">Bar chart, Grouped bar</td><td style="padding:8px;border:1px solid #e2e8f0">Sales by region, Score by student</td></tr>' +
      '<tr style="background:rgba(245,158,11,0.08)"><td style="padding:8px;border:1px solid #e2e8f0">Relationship</td><td style="padding:8px;border:1px solid #e2e8f0">Scatter plot, Heatmap</td><td style="padding:8px;border:1px solid #e2e8f0">Height vs weight, Correlation matrix</td></tr>' +
      '<tr style="background:rgba(233,69,96,0.08)"><td style="padding:8px;border:1px solid #e2e8f0">Trend/Time</td><td style="padding:8px;border:1px solid #e2e8f0">Line chart, Area chart</td><td style="padding:8px;border:1px solid #e2e8f0">Monthly revenue, Stock prices</td></tr>' +
      '<tr style="background:rgba(107,114,128,0.08)"><td style="padding:8px;border:1px solid #e2e8f0">Outliers</td><td style="padding:8px;border:1px solid #e2e8f0">Box plot, Scatter plot</td><td style="padding:8px;border:1px solid #e2e8f0">Detecting anomalous transactions</td></tr>' +
      '</tbody></table>',
    code: '# Choosing and creating the right chart in Python\nimport matplotlib.pyplot as plt\nimport seaborn as sns\nimport pandas as pd\nimport numpy as np\n\nnp.random.seed(42)\ndf = pd.DataFrame({\n    \'month\': pd.date_range(\'2024-01\', periods=12, freq=\'MS\'),\n    \'sales\': [120, 140, 110, 160, 180, 200, 190, 210, 175, 220, 250, 300],\n    \'category\': np.random.choice([\'A\',\'B\',\'C\'], 12),\n    \'score\': np.random.normal(75, 10, 12),\n    \'ad_spend\': np.random.uniform(5000, 20000, 12)\n})\n\nfig, axes = plt.subplots(2, 3, figsize=(15, 10))\n\n# 1. LINE CHART — trend over time\naxes[0,0].plot(df[\'month\'], df[\'sales\'], marker=\'o\', color=\'#3b82f6\')\naxes[0,0].set_title(\'Line: Sales Trend Over Time\')\n\n# 2. BAR CHART — comparison across categories\ncat_sales = df.groupby(\'category\')[\'sales\'].sum()\naxes[0,1].bar(cat_sales.index, cat_sales.values, color=[\'#3b82f6\',\'#10b981\',\'#e94560\'])\naxes[0,1].set_title(\'Bar: Sales by Category (Comparison)\')\n\n# 3. HISTOGRAM — distribution of a continuous variable\naxes[0,2].hist(df[\'score\'], bins=10, color=\'#9b59b6\', edgecolor=\'white\')\naxes[0,2].set_title(\'Histogram: Score Distribution\')\n\n# 4. SCATTER PLOT — relationship between two variables\naxes[1,0].scatter(df[\'ad_spend\'], df[\'sales\'], color=\'#f59e0b\', alpha=0.7, s=80)\naxes[1,0].set_title(\'Scatter: Ad Spend vs Sales (Relationship)\')\n\n# 5. BOX PLOT — distribution + outliers + comparison\ndf_box = pd.DataFrame({\'A\': np.random.normal(70,10,50),\n                        \'B\': np.random.normal(80,15,50),\n                        \'C\': np.random.normal(65,5,50)})\naxes[1,1].boxplot([df_box[\'A\'], df_box[\'B\'], df_box[\'C\']], labels=[\'A\',\'B\',\'C\'])\naxes[1,1].set_title(\'Box Plot: Distribution + Outliers\')\n\n# 6. HEATMAP — correlation / 2D relationships\ncorr = df[[\'sales\',\'score\',\'ad_spend\']].corr()\nsns.heatmap(corr, annot=True, fmt=\'.2f\', cmap=\'coolwarm\', ax=axes[1,2], center=0)\naxes[1,2].set_title(\'Heatmap: Correlation Matrix\')\n\nplt.tight_layout()\nplt.show()',
    codeLanguage: 'python',
    analogy: '<p>Choosing a chart type is like choosing the right tool for a job. A line chart is a ruler — it measures continuous change along a path. A bar chart is a measuring tape — it compares discrete lengths side by side. A scatter plot is a map — it shows where things are positioned relative to each other. A pie chart is a proportion tool — it shows parts of a whole (but is usually the worst choice since humans are poor at judging angles). Always ask: "what question am I answering?" before reaching for any chart type.</p>',
    commonMistake: 'Using the wrong method can cause silent data loss.', proTip: 'Always check the shape of your dataframe after operations.',
    commonMistake: 'Forgetting to reset the index after a groupby is a classic error.', proTip: 'Use as_index=False in groupby to avoid this.',
    interviewQA: [
      { q: 'When would you use a histogram vs a bar chart?', a: 'A histogram shows the distribution of a single continuous variable by grouping values into bins — used for understanding spread, skewness, and outliers. A bar chart compares discrete categories — used for comparing quantities across groups (sales by region, count by category). Key distinction: histogram bins are continuous ranges; bar chart bars represent separate categories with gaps between them.' },
      { q: 'Why is a scatter plot better than a line chart for showing relationships between two variables?', a: 'A line chart implies a sequential or temporal order — connecting points with lines suggests the data flows from one to the next, which is misleading for non-time data. A scatter plot shows the joint distribution of two variables without implying order, making it ideal for revealing correlations, clusters, and outlier pairs. For relationships, scatter plots are the standard choice.' },
      { q: 'When would you use a box plot over a histogram?', a: 'Box plots excel at comparing distributions across multiple groups simultaneously — you can show 10 group distributions in one clean chart. They also explicitly show quartiles, median, and outlier points. Histograms show the detailed shape of a single distribution better. Use box plots for multi-group comparison; use histograms for deep-diving into one distribution\'s shape.' }
    ],
    recap: ['Line chart = trends over time; Bar chart = comparison across categories', 'Histogram = distribution of one continuous variable (bins)', 'Scatter plot = relationship between two continuous variables', 'Box plot = distribution + outliers, great for comparing multiple groups', 'Heatmap = correlation matrix or 2D frequency — shows patterns in tables'],
    related: [27, 28, 29]
  },
  {
    id: 27, moduleId: 3, moduleName: 'Data Visualization',
    title: 'Matplotlib Subplots',
    summary: 'plt.subplots(rows, cols) creates a grid of axes for showing multiple related charts in one figure — essential for side-by-side comparison and publication-quality reports.',
    whyMatters: '<p>Real analysis almost always involves multiple related charts. Subplots let you present comparisons elegantly. Understanding the fig/axes object model is essential for customizing any matplotlib chart beyond default settings.</p>',
    explanation: '<h3>The Figure and Axes Model</h3><p>In Matplotlib, a <strong>Figure</strong> is the whole canvas — the window/image. An <strong>Axes</strong> is one individual plot within the figure (note: "Axes" ≠ "axis"). Every plot element (title, labels, lines, bars) belongs to an Axes object. You can have multiple Axes in one Figure.</p><h3>plt.subplots()</h3><p><code>fig, ax = plt.subplots()</code> creates one Figure with one Axes. <code>fig, axes = plt.subplots(2, 3)</code> creates a 2×3 grid of 6 Axes, returned as a 2D NumPy array. Access individual axes as <code>axes[0,0]</code>, <code>axes[1,2]</code>, etc.</p><h3>Sharing Axes</h3><p><code>sharex=True</code> links the x-axis of all subplots — zooming one zooms all. Useful for time series comparisons. <code>sharey=True</code> links the y-axis — useful for comparing magnitudes fairly.</p><h3>Layout Adjustments</h3><p><code>plt.tight_layout()</code> automatically adjusts spacing to prevent overlap. <code>fig.suptitle(\'Main Title\')</code> adds a super-title above all subplots. <code>figsize=(width, height)</code> sets the figure size in inches.</p>',
    visual: '<pre style="font-size:13px;line-height:1.8">  fig, axes = plt.subplots(2, 3, figsize=(15, 8))\n\n  ┌──────────────────────────────────────────────┐\n  │            Figure (whole canvas)             │\n  │  ┌────────┐  ┌────────┐  ┌────────┐         │\n  │  │axes[0,0]│  │axes[0,1]│  │axes[0,2]│        │\n  │  │  Plot 1 │  │  Plot 2 │  │  Plot 3 │        │\n  │  └────────┘  └────────┘  └────────┘         │\n  │  ┌────────┐  ┌────────┐  ┌────────┐         │\n  │  │axes[1,0]│  │axes[1,1]│  │axes[1,2]│        │\n  │  │  Plot 4 │  │  Plot 5 │  │  Plot 6 │        │\n  │  └────────┘  └────────┘  └────────┘         │\n  └──────────────────────────────────────────────┘</pre>',
    code: 'import matplotlib.pyplot as plt\nimport numpy as np\nimport pandas as pd\n\n# Sample data\nnp.random.seed(42)\nmonths = range(1, 13)\nsales_a = np.random.randint(100, 300, 12)\nsales_b = np.random.randint(80, 250, 12)\nscores = np.random.normal(75, 12, 200)\n\n# ─── BASIC 1-ROW, 2-COLUMN SUBPLOT ──────────────────\nfig, (ax1, ax2) = plt.subplots(1, 2, figsize=(12, 4))\n\nax1.plot(months, sales_a, \'b-o\', label=\'Product A\')\nax1.plot(months, sales_b, \'r--s\', label=\'Product B\')\nax1.set_title(\'Monthly Sales Comparison\')\nax1.set_xlabel(\'Month\')\nax1.set_ylabel(\'Units Sold\')\nax1.legend()\nax1.grid(True, alpha=0.3)  # Subtle grid\n\nax2.hist(scores, bins=20, color=\'#9b59b6\', edgecolor=\'white\')\nax2.set_title(\'Score Distribution\')\nax2.set_xlabel(\'Score\')\nax2.set_ylabel(\'Frequency\')\nax2.axvline(np.mean(scores), color=\'red\', linestyle=\'--\', label=f\'Mean: {np.mean(scores):.1f}\')\nax2.legend()\n\nplt.tight_layout()  # Prevents overlap between subplots\nplt.savefig(\'comparison.png\', dpi=150, bbox_inches=\'tight\')  # Save high-res\nplt.show()\n\n# ─── 2-ROW, 3-COLUMN GRID WITH SHARING ─────────────\nfig, axes = plt.subplots(2, 3, figsize=(15, 8),\n                          sharex=False,  # Independent x axes\n                          sharey=False)  # Independent y axes\n\nfig.suptitle(\'Comprehensive Data Analysis\', fontsize=16, fontweight=\'bold\')\n\n# Plot in each cell\naxes[0, 0].bar([\'A\',\'B\',\'C\'], [10,20,15], color=[\'#3b82f6\',\'#10b981\',\'#e94560\'])\naxes[0, 0].set_title(\'Category Sales\')\n\naxes[0, 1].scatter(np.random.randn(50), np.random.randn(50), alpha=0.6)\naxes[0, 1].set_title(\'Scatter Plot\')\n\naxes[0, 2].hist(scores, bins=15, color=\'purple\')\naxes[0, 2].set_title(\'Distribution\')\n\n# Flatten axes for easy iteration\nfor i, ax in enumerate(axes.flatten()):\n    ax.set_xlabel(\'X\')\n    ax.set_ylabel(\'Y\')\n\n# Hide unused subplot\naxes[1, 1].set_visible(False)\naxes[1, 2].set_visible(False)\n\nplt.tight_layout()\nplt.show()',
    codeLanguage: 'python',
    analogy: '<p>Think of a Figure as a sheet of poster board. Subplots are like sticking multiple printed charts onto that poster. plt.subplots(2,3) is like dividing the poster into a 2×3 grid and assigning a chart to each section. The fig object controls the poster itself (size, title, saving), while each axes object controls its individual chart section. tight_layout() is the automatic layout assistant that makes sure no chart overlaps its neighbors.</p>',
    interviewQA: [
      { q: 'What is the difference between a Figure and an Axes in Matplotlib?', a: 'A Figure is the entire canvas or window — the outermost container. An Axes is one individual plot area within the Figure containing the actual chart (lines, bars, labels, etc.). One Figure can contain multiple Axes arranged in a grid. When you call plt.subplots(2,3), you get one Figure and 6 Axes objects arranged in a 2×3 grid.' },
      { q: 'How do you add a shared x-axis to all subplots in a time series comparison?', a: 'Set sharex=True in plt.subplots(): fig, axes = plt.subplots(3, 1, sharex=True). This links the x-axis of all subplots — when you zoom or pan one, all subplots update together. This is ideal for time series where you want to align dates across multiple metrics on the same time scale.' },
      { q: 'How do you access individual axes in a 2D subplots grid?', a: 'plt.subplots(rows, cols) returns a 2D NumPy array of Axes objects. Access with axes[row, col] — e.g., axes[0,0] is top-left, axes[1,2] is second row third column. For single-row or single-column grids, you can unpack: fig, (ax1, ax2, ax3) = plt.subplots(1, 3). Use axes.flatten() to iterate all axes in a loop.' }
    ],
    recap: ['Figure = whole canvas; Axes = individual plot area within Figure', 'plt.subplots(r,c) returns (fig, 2D-array-of-axes)', 'Access axes with axes[row, col] indexing', 'sharex=True / sharey=True links axes for synchronized zoom', 'plt.tight_layout() prevents overlap; fig.suptitle() adds master title'],
    related: [26, 28, 29]
  },
  {
    id: 28, moduleId: 3, moduleName: 'Data Visualization',
    title: 'Seaborn Advanced Plots',
    summary: 'Seaborn\'s violin plots show full distribution shape, pairplot shows all pairwise relationships in one grid, and FacetGrid creates multi-panel plots by splitting data on categorical variables.',
    whyMatters: '<p>Seaborn extends Matplotlib with statistical visualization capabilities. Its high-level API produces publication-quality charts with far less code than raw Matplotlib. These advanced chart types are commonly asked about in data science interviews when discussing EDA (Exploratory Data Analysis).</p>',
    explanation: '<h3>Violin Plot</h3><p>Combines a box plot with a kernel density plot (KDE). Shows: median (white dot), IQR (thick bar), 1.5×IQR range (thin line), AND the full probability density of the distribution (width of the "violin"). Unlike a box plot, the violin reveals whether the distribution is bimodal, skewed, or has multiple clusters. Better than box plots for seeing full distribution shape.</p><h3>Pairplot</h3><p><code>sns.pairplot(df)</code> creates a grid of plots for every pair of numeric variables. Diagonal: histogram or KDE of that variable\'s distribution. Off-diagonal: scatter plots of each pair. Add <code>hue=\'category\'</code> to color points by a categorical variable — excellent for classification EDA. Can instantly reveal which feature pairs best separate classes.</p><h3>FacetGrid</h3><p>Creates a multi-panel figure by splitting data on one or more categorical variables. <code>FacetGrid(df, col=\'city\', row=\'gender\')</code> creates one subplot per city-gender combination. You then map any plot type to each panel. Essential for comparing distributions or trends across multiple subgroups simultaneously.</p>',
    visual: '<pre style="font-size:13px;line-height:1.7">  Violin Plot:              Pairplot grid (3 features):\n  ─────────────────         ──────────────────────────\n  ╔═══╗  wide=many           feat1  feat2  feat3\n  ║   ║  points here    feat1 [hist] [scat] [scat]\n  ║ ● ║  ← median       feat2 [scat] [hist] [scat]\n  ║   ║                 feat3 [scat] [scat] [hist]\n  ╚═══╝  narrow=few\n         points here    Off-diagonal = scatter plots\n                        Diagonal = histograms/KDE</pre>',
    code: 'import seaborn as sns\nimport matplotlib.pyplot as plt\nimport pandas as pd\nimport numpy as np\n\n# Load built-in dataset for demonstration\ntips = sns.load_dataset(\'tips\')\n# Has: total_bill, tip, sex, smoker, day, time, size\n\nsns.set_style(\'whitegrid\')  # Clean white background with grid\nsns.set_palette(\'husl\')    # Visually distinct color palette\n\n# ─── 1. VIOLIN PLOT ─────────────────────────────────\nfig, axes = plt.subplots(1, 2, figsize=(12, 5))\n\n# Compare tip distribution by day, split by sex\nsns.violinplot(\n    data=tips,\n    x=\'day\',         # x-axis categories\n    y=\'tip\',         # y-axis values\n    hue=\'sex\',       # Split each violin by sex\n    split=True,      # Show half-violin per hue on each side\n    ax=axes[0],\n    palette=\'Set2\'\n)\naxes[0].set_title(\'Tip Distribution by Day (Violin)\')\n# Reveals: are tips bimodal? Skewed? Different for M/F?\n\n# Compare with box plot on same data\nsns.boxplot(data=tips, x=\'day\', y=\'tip\', hue=\'sex\', ax=axes[1])\naxes[1].set_title(\'Same Data: Box Plot (less info)\')\nplt.tight_layout()\nplt.show()\n\n# ─── 2. PAIRPLOT ─────────────────────────────────────\nplt.figure()  # New figure\nsns.pairplot(\n    tips[[\'total_bill\', \'tip\', \'size\', \'sex\']],\n    hue=\'sex\',             # Color by sex — reveals group separation\n    diag_kind=\'kde\',       # KDE on diagonal instead of histogram\n    plot_kws={\'alpha\': 0.6} # Transparent scatter points\n)\nplt.suptitle(\'Pairplot: All Feature Relationships\', y=1.02)\nplt.show()\n\n# ─── 3. FACETGRID ─────────────────────────────────────\n# Create one scatter plot panel per time (Lunch/Dinner) × smoker combo\ng = sns.FacetGrid(\n    tips,\n    col=\'time\',       # Separate column per time value\n    row=\'smoker\',     # Separate row per smoker value\n    height=4,\n    aspect=1.2\n)\ng.map(sns.scatterplot, \'total_bill\', \'tip\', alpha=0.7)\ng.add_legend()\ng.set_axis_labels(\'Total Bill ($)\', \'Tip ($)\')\ng.set_titles(\'Time: {col_name} | Smoker: {row_name}\')\nplt.show()',
    codeLanguage: 'python',
    analogy: '<p>A violin plot is like a box plot that went to the gym — it shows everything a box plot shows (median, quartiles) but also reveals the full shape of the distribution by its width. Where the violin is wide, many data points cluster there; where it\'s narrow, few exist. A pairplot is like speed-dating for your features — every feature gets a brief "date" with every other feature in the form of a scatter plot, plus a solo portrait (histogram) on the diagonal. You can instantly see which pairs are correlated and which features separate different groups by color.</p>',
    interviewQA: [
      { q: 'What does a violin plot show that a box plot does not?', a: 'A violin plot shows the full probability density (distribution shape) of the data, not just summary statistics. The width of the violin at each value represents how many data points have that value. This reveals bimodal distributions (two humps), skewness direction, and where data is actually concentrated — information that is completely hidden in a box plot.' },
      { q: 'When would you use sns.pairplot() during EDA?', a: 'Pairplot is ideal at the start of EDA to quickly survey all pairwise feature relationships simultaneously. Setting hue to the target class variable reveals which feature pairs best separate classes — strong visual separation in a scatter panel suggests those features are informative for classification. It also shows distributions on the diagonal for quick skewness checks.' },
      { q: 'What is FacetGrid and when is it more useful than subplots?', a: 'FacetGrid automatically creates a grid of plots by splitting data on categorical variables — one subplot per unique category combination. It\'s more convenient than manually creating subplots because: it handles the data splitting automatically, applies the same mapping function to each panel, and aligns axes. Use it when comparing the same type of plot across multiple categorical groups (by city, by gender, by day).' }
    ],
    recap: ['Violin plot = box plot + distribution shape (width = density)', 'pairplot() = all pairwise scatter plots + diagonal distributions in one grid', 'Add hue to pairplot to see class separation visually', 'FacetGrid = split data by categories → same chart type applied to each group', 'sns.set_style() and sns.set_palette() instantly improve chart aesthetics'],
    related: [26, 27, 29]
  },
  {
    id: 29, moduleId: 3, moduleName: 'Data Visualization',
    title: 'Heatmap for Correlation Matrix',
    summary: 'A heatmap visualizes a correlation matrix as a color-coded grid — red for strong positive correlations, blue for strong negative, white/light for no correlation.',
    whyMatters: '<p>Correlation heatmaps are the first thing data scientists create after loading a dataset. They reveal which features are redundant (too correlated with each other), which features relate to the target, and where to focus feature engineering. It\'s a standard EDA step mentioned in almost every DS interview.</p>',
    explanation: '<h3>What a Correlation Heatmap Shows</h3><p>Each cell [i,j] shows the Pearson correlation coefficient between feature i and feature j. The diagonal is always 1.0 (perfect self-correlation). The matrix is symmetric: [i,j] = [j,i]. Dark red/warm = strong positive; Dark blue/cool = strong negative; Light/white = no linear relationship.</p><h3>Reading the Heatmap</h3><ul><li>Look at the last row/column if one feature is the target variable — shows which features best predict it</li><li>Look for off-diagonal dark cells — these are highly correlated feature pairs (potential multicollinearity)</li><li>The diagonal is always perfect 1.0 — ignore it when interpreting</li></ul><h3>Removing Redundant Features</h3><p>If two features have |r| > 0.9, they carry nearly identical information. Keeping both can cause multicollinearity in linear models. Use the heatmap to identify and drop one of the correlated pair.</p><h3>Upper Triangle Trick</h3><p>The heatmap is symmetric, so the upper triangle is redundant. Masking the upper triangle makes the chart cleaner and easier to read.</p>',
    visual: '<pre style="font-size:13px;line-height:1.8">  Heatmap — Correlation Matrix:\n\n         size  rooms  price  age\n  size  [1.00]  0.85   0.90  -0.30   ← size correlates with price\n  rooms [ 0.85][1.00]  0.78  -0.25   ← rooms correlates with size\n  price [ 0.90  0.78][1.00]  -0.40\n  age   [-0.30 -0.25  -0.40][1.00]  ← older homes cost less\n\n  Reading: Dark red = strong +, Dark blue = strong −\n  ► size & price (0.90): nearly redundant in a model\n  ► age & price (-0.40): moderate negative relationship</pre>',
    code: 'import seaborn as sns\nimport matplotlib.pyplot as plt\nimport pandas as pd\nimport numpy as np\n\n# Create a realistic housing dataset\nnp.random.seed(42)\nn = 200\ndf = pd.DataFrame({\n    \'size_sqft\':  np.random.normal(1500, 400, n),\n    \'num_rooms\':  np.random.randint(1, 6, n),\n    \'age_years\':  np.random.randint(0, 50, n),\n    \'distance_km\': np.random.uniform(1, 30, n),\n    \'price\': np.random.normal(300000, 80000, n)\n})\n# Make price correlated with size and rooms\ndf[\'price\'] = df[\'size_sqft\'] * 150 + df[\'num_rooms\'] * 10000 - df[\'age_years\'] * 2000 + np.random.normal(0, 20000, n)\n\n# Step 1: Compute correlation matrix\ncorr = df.corr(method=\'pearson\')  # Pairwise Pearson r for all numeric columns\nprint(corr.round(2))\n\n# Step 2: Basic heatmap\nplt.figure(figsize=(8, 6))\nsns.heatmap(\n    corr,\n    annot=True,       # Show numeric values in each cell\n    fmt=\'.2f\',        # 2 decimal places\n    cmap=\'coolwarm\',  # Red=positive, Blue=negative, White=zero\n    center=0,         # Center the color scale at 0\n    vmin=-1, vmax=1,  # Fix scale limits to full range\n    linewidths=0.5,   # Cell borders\n    square=True       # Square cells\n)\nplt.title(\'Correlation Heatmap — Housing Features\')\nplt.tight_layout()\nplt.show()\n\n# Step 3: Mask upper triangle (cleaner)\nmask = np.triu(np.ones_like(corr, dtype=bool))  # True = mask (hide)\n\nplt.figure(figsize=(8, 6))\nsns.heatmap(\n    corr,\n    mask=mask,         # Hide upper triangle (redundant)\n    annot=True, fmt=\'.2f\', cmap=\'coolwarm\', center=0,\n    vmin=-1, vmax=1, linewidths=0.5, square=True\n)\nplt.title(\'Correlation Heatmap (Lower Triangle Only)\')\nplt.show()\n\n# Step 4: Find features most correlated with price\ntarget_corr = corr[\'price\'].drop(\'price\').abs().sort_values(ascending=False)\nprint(\'Features ranked by correlation with price:\')\nprint(target_corr)',
    codeLanguage: 'python',
    analogy: '<p>A correlation heatmap is like a relationship status board for all your features. Each cell tells you how "in sync" two features are — red means they move together (when size goes up, price goes up), blue means they move opposite (when age goes up, price goes down), and white means they\'re independent. You\'re looking for: (1) Features strongly linked to your target (your best predictors), and (2) Features that are too linked to each other (redundant — like having both height in cm and height in inches in your data).</p>',
    interviewQA: [
      { q: 'What does annot=True do in sns.heatmap() and why is it useful?', a: 'annot=True displays the numeric correlation value inside each cell of the heatmap. Without it, you only see colors which can be ambiguous — is that light red 0.3 or 0.6? With annotation, you can read exact correlation coefficients. Use fmt=".2f" to limit to 2 decimal places for readability.' },
      { q: 'How do you use a correlation heatmap for feature selection?', a: 'First, look at the target variable\'s row/column — features with high absolute correlation to the target are good predictors. Second, look for pairs of features with |r| > 0.9 among themselves — these are multicollinear and in linear models you should drop one. Features with near-zero correlation to the target (|r| < 0.05) may be uninformative and can be dropped.' },
      { q: 'Why do we mask the upper triangle of a correlation heatmap?', a: 'The correlation matrix is symmetric — corr[A,B] always equals corr[B,A]. Showing both triangles duplicates information and makes the chart harder to read. Masking the upper triangle shows each pair exactly once, reducing visual clutter and making it easier to scan from top-left to bottom-right. The diagonal (always 1.0) can also be masked.' }
    ],
    recap: ['Correlation heatmap: each cell = Pearson r between two features', 'Red = strong positive correlation; Blue = strong negative; White = none', 'Diagonal is always 1.0 (self-correlation) — ignore it', 'High |r| to target → good predictor; High |r| between features → multicollinearity', 'Mask upper triangle for cleaner, non-redundant visualization'],
    related: [12, 26, 27]
  },
  {
    id: 30, moduleId: 3, moduleName: 'Data Visualization',
    title: 'Power BI Concepts',
    summary: 'Power BI is Microsoft\'s business intelligence tool for creating interactive dashboards from data sources — it uses DAX for calculated measures and is widely used in corporate analytics teams.',
    whyMatters: '<p>Power BI is the #1 BI tool in enterprise settings. Data Analyst job postings frequently list Power BI as required. Even if you mainly work in Python, knowing Power BI concepts shows you can collaborate with business teams who use it for reporting.</p>',
    explanation: '<h3>What is Power BI?</h3><p>Power BI is Microsoft\'s cloud-based business intelligence platform. It allows you to connect to dozens of data sources (Excel, SQL Server, SharePoint, APIs), transform data (Power Query), create data models with relationships, build interactive visual dashboards, and share them with stakeholders via the web browser. It\'s the bridge between raw data and business decision-makers.</p><h3>Core Components</h3><ul><li><strong>Power Query</strong>: ETL tool — connect, clean, and transform data without code. Uses M language internally.</li><li><strong>Data Model</strong>: define relationships between tables (like foreign keys in SQL). Star schema recommended.</li><li><strong>DAX (Data Analysis Expressions)</strong>: formula language for creating calculated columns and measures.</li><li><strong>Visuals</strong>: charts, tables, maps, cards — drag-and-drop creation.</li><li><strong>Reports vs Dashboards</strong>: Reports = multiple pages of visuals. Dashboards = single page pinning from reports.</li></ul><h3>DAX Basics</h3><p>DAX is similar to Excel formulas but works on tables. Common functions: <code>CALCULATE()</code> — evaluate with filters; <code>SUMX()</code> — row-by-row sum; <code>RELATED()</code> — lookup across tables; <code>DIVIDE()</code> — safe division avoiding divide-by-zero.</p><h3>Power BI vs Excel</h3><p>Excel: familiar, great for ad-hoc analysis, limited data size (1M rows). Power BI: handles millions of rows, interactive filtering, shareable dashboards, scheduled data refresh, mobile-friendly.</p>',
    visual: '<pre style="font-size:13px;line-height:1.7">  Power BI Architecture:\n\n  [Data Sources]    [Power Query]    [Data Model]    [Visuals]\n  Excel files    →  Clean &       →  Relationships → Charts\n  SQL Server        Transform        Star Schema     Tables\n  SharePoint        (ETL)            DAX Measures    Maps\n  APIs / CSV                         Calculated      Cards\n                                     Columns         KPIs\n\n  Users interact with visuals → filters update all linked visuals\n  Publish to Power BI Service → share via browser or Teams</pre>',
    code: '# DAX Examples (not Python — shown as reference)\n# DAX runs inside Power BI, not in Python\n\n# ─── CALCULATED MEASURE (aggregated) ────────────────\n# Total Revenue = SUM(Sales[Amount])\n# Calculated once per filter context\n\n# ─── CALCULATED COLUMN (row by row) ─────────────────\n# Profit Margin = Sales[Revenue] - Sales[Cost]\n# Computed for each row of the table\n\n# ─── CALCULATE with filter ───────────────────────────\n# Sales Q1 = CALCULATE(SUM(Sales[Amount]),\n#                      Sales[Quarter] = "Q1")\n\n# ─── DIVIDE (safe division) ──────────────────────────\n# Profit % = DIVIDE(Sales[Profit], Sales[Revenue], 0)\n# Third arg = value to return if division by zero\n\n# ─── TIME INTELLIGENCE ───────────────────────────────\n# YTD Sales = TOTALYTD(SUM(Sales[Amount]), Calendar[Date])\n# Sales vs PY = CALCULATE(SUM(Sales[Amount]),\n#                          SAMEPERIODLASTYEAR(Calendar[Date]))\n\n# ─── In Python: connect to Power BI datasets ─────────\n# Use powerbi-client library or direct REST API\nimport requests\n\n# Power BI REST API to get workspace info\nheaders = {"Authorization": "Bearer YOUR_TOKEN"}\nresponse = requests.get(\n    "https://api.powerbi.com/v1.0/myorg/datasets",\n    headers=headers\n)\nprint(response.json())',
    codeLanguage: 'python',
    analogy: '<p>Think of Power BI like a TV news control room. The data sources are the live camera feeds from different locations. Power Query is the editing room that cleans and combines those feeds. The data model is the story structure — how all the pieces relate. DAX is the teleprompter script with dynamic calculations. The final dashboard is what viewers see — an interactive broadcast where clicking a country on the map automatically updates all other charts to show data for that country.</p>',
    interviewQA: [
      { q: 'What is the difference between a Calculated Column and a Measure in Power BI DAX?', a: 'A Calculated Column is computed row by row and stored in the table — like adding a new column to a spreadsheet. It uses row context. A Measure is computed dynamically based on the current filter context (what\'s selected in slicers/visuals) — it exists only as a formula, not a stored column. Measures are more memory efficient and should be used for aggregations like Total Sales or Profit %.' },
      { q: 'What is the star schema in Power BI?', a: 'Star schema is the recommended data model design: one central fact table (e.g., Sales) containing numerical measures, connected to multiple dimension tables (e.g., Date, Customer, Product) containing descriptive attributes. This one-to-many relationship structure enables efficient filtering and aggregation. Power BI performs best with star schema rather than flat wide tables.' },
      { q: 'What does CALCULATE() do in DAX?', a: 'CALCULATE() evaluates an expression in a modified filter context. It takes an expression as the first argument and filter conditions as subsequent arguments: CALCULATE(SUM(Sales[Amount]), Region="North"). This overrides the current filter context with the new conditions, allowing you to compute measures for specific subsets regardless of what is selected in the report.' }
    ],
    recap: ['Power BI: connect data → Power Query (clean) → model (relationships) → visuals', 'DAX: formula language for measures (dynamic) and calculated columns (stored)', 'CALCULATE() = evaluate expression with modified filters — most powerful DAX function', 'Star schema: fact table + dimension tables = best model structure', 'Power BI vs Excel: handles millions of rows, interactive, shareable, auto-refresh'],
    related: [31, 32, 26]
  },
  {
    id: 31, moduleId: 3, moduleName: 'Data Visualization',
    title: 'Tableau Concepts',
    summary: 'Tableau is a drag-and-drop visualization tool known for its intuitive Marks Card and Filters Shelf — it excels at interactive, exploratory dashboards without requiring code.',
    whyMatters: '<p>Tableau is the other major BI tool alongside Power BI, especially popular in data-heavy industries (finance, healthcare, consulting). Many analyst roles require Tableau knowledge. Even if you code in Python, Tableau is expected for business-facing dashboards.</p>',
    explanation: '<h3>Core Tableau Concepts</h3><p>In Tableau, data fields are either <strong>Dimensions</strong> (categorical: city, product type, date parts) or <strong>Measures</strong> (numeric: sales amount, count, revenue). You drag fields onto shelves — rows, columns, marks card — to build visualizations. Tableau automatically suggests chart types based on the fields you use.</p><h3>The Marks Card</h3><p>The Marks Card controls the visual encoding of your data: Color, Size, Label, Detail, Tooltip. Dragging a dimension to "Color" colors data points by that category. Dragging a measure to "Size" scales marks by that value. This is where Tableau\'s drag-and-drop power comes from.</p><h3>Filters Shelf</h3><p>Drag dimensions or measures to the Filters shelf to filter the view. Right-click any dimension on the filters shelf → "Show Filter" to expose it to dashboard users as an interactive dropdown or slider.</p><h3>Calculated Fields</h3><p>Similar to DAX measures. Create expressions using Tableau\'s formula language: <code>[Revenue] - [Cost]</code>, <code>IF [Category] = "Electronics" THEN "Tech" ELSE "Other" END</code>.</p><h3>Tableau vs Power BI</h3><ul><li>Tableau: stronger for ad-hoc exploration, highly intuitive, no coding, excellent at complex custom visuals</li><li>Power BI: tighter Microsoft ecosystem integration, cheaper licensing, stronger DAX for complex logic</li><li>Both create interactive dashboards shared via browser</li></ul>',
    visual: '<pre style="font-size:13px;line-height:1.7">  Tableau Workspace Layout:\n  ┌────────────────────────────────────────────────┐\n  │ Columns: [Month]                               │\n  │ Rows:    [Sales]                               │\n  ├──────────┬─────────────────────────────────────┤\n  │ Marks    │         Canvas (Chart appears here) │\n  │ Card:    │                                     │\n  │ ● Color  │   ╭─╮    ╭───╮     ╭─╮             │\n  │ ● Size   │   │ │    │   │ ╭─╮ │ │             │\n  │ ● Label  │   │ │    │   │ │ │ │ │             │\n  │ ● Detail │   Jan    Feb   Mar  Apr             │\n  ├──────────┴─────────────────────────────────────┤\n  │ Filters: [Region: West, East] [Year: 2024]     │\n  └────────────────────────────────────────────────┘</pre>',
    code: '# Tableau uses its own formula language, not Python\n# But you can connect Tableau to Python analytics via TabPy\n\n# ─── TABLEAU CALCULATED FIELD EXAMPLES ─────────────\n# (Written in Tableau\'s formula syntax, not Python)\n\n# Profit Ratio:\n# [Profit] / [Sales]\n\n# Conditional segment:\n# IF [Profit Ratio] > 0.20 THEN "High Margin"\n# ELSEIF [Profit Ratio] > 0.10 THEN "Medium Margin"\n# ELSE "Low Margin"\n# END\n\n# Date truncation to month:\n# DATETRUNC(\'month\', [Order Date])\n\n# LOD (Level of Detail) expression:\n# Total sales regardless of filter:\n# { FIXED : SUM([Sales]) }\n# Per-customer total:\n# { FIXED [Customer Name] : SUM([Sales]) }\n\n# ─── PYTHON: Export data for Tableau from Python ────\nimport pandas as pd\nimport numpy as np\n\ndf = pd.DataFrame({\n    \'Order Date\': pd.date_range(\'2024-01-01\', periods=100, freq=\'D\'),\n    \'Category\': np.random.choice([\'Electronics\', \'Clothing\', \'Books\'], 100),\n    \'Sales\': np.random.uniform(10, 500, 100).round(2),\n    \'Profit\': np.random.uniform(-50, 150, 100).round(2),\n    \'Region\': np.random.choice([\'West\', \'East\', \'North\', \'South\'], 100)\n})\n\n# Save as CSV or Excel — Tableau connects to these directly\ndf.to_csv(\'sales_for_tableau.csv\', index=False)\ndf.to_excel(\'sales_for_tableau.xlsx\', index=False)\nprint(f\'Data prepared for Tableau: {df.shape[0]} rows, {df.shape[1]} columns\')',
    codeLanguage: 'python',
    analogy: '<p>Tableau is like LEGO for data visualization. Each data field is a LEGO brick. The Marks Card, Rows, Columns, and Filters are specific building spots on your baseplate. You drag bricks to spots and Tableau automatically builds the appropriate chart. When you put a date on Columns and a number on Rows, it makes a line chart. When you add a categorical field to Color on the Marks Card, it colors the lines differently. The magic is that rearranging bricks instantly rebuilds the visualization — perfect for exploration.</p>',
    interviewQA: [
      { q: 'What is the Marks Card in Tableau and what does it control?', a: 'The Marks Card controls the visual encoding of your visualization — how data is represented through visual channels: Color (color-code marks by dimension), Size (scale marks by measure), Label (show values on marks), Detail (add granularity without visual encoding), and Tooltip (what appears on hover). It\'s Tableau\'s most powerful tool for adding dimensionality to charts without adding more chart types.' },
      { q: 'What is a Level of Detail (LOD) expression in Tableau?', a: 'LOD expressions compute aggregations at a specified granularity, independent of the view\'s level of detail. For example, { FIXED [Customer Name] : SUM([Sales]) } computes total sales per customer even if the view is aggregated to the product level. FIXED ignores view filters; INCLUDE adds granularity; EXCLUDE removes granularity from the current view. LOD expressions are Tableau\'s answer to complex window functions.' },
      { q: 'What is the main difference between Tableau and Power BI?', a: 'Tableau excels at intuitive drag-and-drop exploration, handling complex joins and blends across multiple data sources, and creating highly custom visuals. Power BI integrates tightly with Microsoft products (Excel, Azure, Teams), has stronger DAX for complex business logic, and is generally less expensive. Power BI has been closing the gap; Tableau is more established in large enterprises with complex visualization needs.' }
    ],
    recap: ['Dimensions (categorical) vs Measures (numeric) — foundation of Tableau\'s model', 'Drag fields to Rows, Columns, Marks Card (Color, Size, Label, Detail) to build charts', 'Filters Shelf: filter view + "Show Filter" = interactive user control', 'LOD expressions: compute aggregations independent of view granularity', 'Tableau: stronger exploration; Power BI: stronger Microsoft integration + DAX'],
    related: [30, 32, 26]
  },
  {
    id: 32, moduleId: 3, moduleName: 'Data Visualization',
    title: 'What Makes a Good Dashboard',
    summary: 'A great dashboard is focused, clear, and actionable — it shows few key metrics with proper context, uses consistent design, and allows users to answer questions without reading a manual.',
    whyMatters: '<p>Building dashboards is a core responsibility for data analysts. A technically correct dashboard that confuses business users adds no value. Good dashboard design principles are tested in interviews and expected in data analyst portfolios.</p>',
    explanation: '<h3>Principle 1: One Question Per Dashboard</h3><p>Each dashboard should answer ONE business question or serve ONE audience. A CEO dashboard shows revenue, growth, and key KPIs. An operations dashboard shows daily volumes, SLAs, and errors. Mixing audiences and purposes creates clutter and confusion.</p><h3>Principle 2: Fewer Metrics, More Context</h3><p>5-7 KPIs maximum. More metrics dilute attention. Every metric needs context: "Revenue: $1.2M" is meaningless. "Revenue: $1.2M (+15% vs last month, ▲)" is actionable. Always show trend, comparison, and whether the metric is good or bad.</p><h3>Principle 3: Most Important = Top Left</h3><p>Users scan top-left to bottom-right (F-pattern reading). The most critical KPI goes top-left. Summary metrics go at the top; detail charts go below. Filters and controls go at the top or left.</p><h3>Principle 4: Consistent Visual Language</h3><p>Use the same color for the same concept throughout. If red = bad everywhere, never use red for a positive metric. Limit to 3-4 colors. Use white space generously. Align everything to a grid.</p><h3>Principle 5: Right Chart for Right Data</h3><p>Do not use pie charts for more than 3 categories. Never use 3D charts (distort perception). Default to tables when you have many numbers. Use color intensity not random colors for sequential data.</p><h3>Principle 6: Test with Users</h3><p>Show your dashboard to someone unfamiliar with the data. Can they answer the key business question in 30 seconds? If not, simplify.</p>',
    visual: '<pre style="font-size:12px;line-height:1.6">  ╔══════════════════════════════════════════════════╗\n  ║ SALES DASHBOARD — Q1 2024          🔍 Filter   ║\n  ╠═══════════╦══════════════╦═══════════════════════╣\n  ║ Revenue   ║ Orders       ║ Conversion Rate       ║\n  ║ $1.2M     ║ 4,532        ║ 3.2%                  ║\n  ║ ▲ +15%    ║ ▲ +8%        ║ ▼ -0.3% (watch this) ║\n  ╠═══════════╩══════════════╩═══════════════════════╣\n  ║  Monthly Revenue Trend  │  Revenue by Region     ║\n  ║  📈 Line chart          │  📊 Bar chart          ║\n  ╠═════════════════════════╧════════════════════════╣\n  ║  Top 10 Products Table  (sortable, with delta)   ║\n  ╚══════════════════════════════════════════════════╝\n  ✓ KPI cards top, charts middle, details bottom\n  ✓ Context: % change shown for every metric\n  ✓ Consistent colors, clean layout</pre>',
    code: '# Building dashboard principles in Python with matplotlib\nimport matplotlib.pyplot as plt\nimport matplotlib.gridspec as gridspec\nimport numpy as np\nimport pandas as pd\n\n# Sample KPI data\nkpis = {\n    \'Revenue\': (1200000, 15.3),    # (value, % change)\n    \'Orders\': (4532, 8.1),\n    \'Conversion\': (3.2, -0.3)\n}\n\nmonths = [\'Jan\', \'Feb\', \'Mar\', \'Apr\', \'May\', \'Jun\']\nrevenue = [800000, 950000, 1050000, 1100000, 1150000, 1200000]\nregions = {\'North\': 320000, \'South\': 280000, \'East\': 360000, \'West\': 240000}\n\n# Create dashboard layout with GridSpec\nfig = plt.figure(figsize=(15, 10))\nfig.patch.set_facecolor(\'#0d1117\')\ngs = gridspec.GridSpec(3, 3, figure=fig, hspace=0.4, wspace=0.3)\n\n# ─── KPI CARDS (Row 0) ───────────────────────────────\nfor i, (name, (value, change)) in enumerate(kpis.items()):\n    ax = fig.add_subplot(gs[0, i])\n    ax.set_facecolor(\'#161b22\')\n    color = \'#10b981\' if change > 0 else \'#ef4444\'\n    val_str = f\'${value:,.0f}\' if name == \'Revenue\' else f\'{value:,.0f}\' if name == \'Orders\' else f\'{value:.1f}%\'\n    ax.text(0.5, 0.6, val_str, transform=ax.transAxes,\n            ha=\'center\', va=\'center\', fontsize=22, fontweight=\'bold\', color=\'white\')\n    ax.text(0.5, 0.35, f\'{\"+\" if change > 0 else \"\"}{change:.1f}% vs last month\',\n            transform=ax.transAxes, ha=\'center\', fontsize=11, color=color)\n    ax.text(0.5, 0.85, name, transform=ax.transAxes,\n            ha=\'center\', fontsize=12, color=\'#94a3b8\', fontweight=\'500\')\n    ax.set_xticks([]); ax.set_yticks([])\n    for spine in ax.spines.values(): spine.set_color(\'#30363d\')\n\n# ─── LINE CHART (Row 1, Cols 0-1) ────────────────────\nax_line = fig.add_subplot(gs[1, :2])\nax_line.set_facecolor(\'#161b22\')\nax_line.plot(months, [r/1e6 for r in revenue], \'o-\', color=\'#3b82f6\', linewidth=2.5, markersize=6)\nax_line.fill_between(months, [r/1e6 for r in revenue], alpha=0.15, color=\'#3b82f6\')\nax_line.set_title(\'Monthly Revenue Trend\', color=\'white\', pad=10)\nax_line.set_ylabel(\'Revenue ($M)\', color=\'#94a3b8\')\nax_line.tick_params(colors=\'#94a3b8\')\nfor spine in ax_line.spines.values(): spine.set_color(\'#30363d\')\n\n# ─── BAR CHART (Row 1, Col 2) ────────────────────────\nax_bar = fig.add_subplot(gs[1, 2])\nax_bar.set_facecolor(\'#161b22\')\nax_bar.barh(list(regions.keys()), [v/1000 for v in regions.values()],\n            color=[\'#3b82f6\',\'#10b981\',\'#f59e0b\',\'#e94560\'])\nax_bar.set_title(\'Revenue by Region ($K)\', color=\'white\', pad=10)\nax_bar.tick_params(colors=\'#94a3b8\')\nfor spine in ax_bar.spines.values(): spine.set_color(\'#30363d\')\n\nplt.suptitle(\'Sales Dashboard — Q1 2024\', color=\'white\', fontsize=16, y=0.98, fontweight=\'bold\')\nplt.savefig(\'dashboard.png\', dpi=150, bbox_inches=\'tight\', facecolor=fig.get_facecolor())\nplt.show()',
    codeLanguage: 'python',
    analogy: '<p>A good dashboard is like a car dashboard — it shows only the most critical information the driver needs right now: speed, fuel level, engine warning. It does NOT show engine temperature history graphs or detailed maintenance logs while you\'re driving. Everything visible serves an immediate purpose and is instantly interpretable. A bad dashboard is like a cockpit with 200 blinking gauges — technically more information, but practically less useful because the important signals are buried in the noise.</p>',
    interviewQA: [
      { q: 'What are the key principles of a good data dashboard?', a: 'Focused purpose (one question per dashboard), few key metrics with context (show trend and comparison, not just current value), visual hierarchy (most important top-left), consistent visual language (same color = same concept), right chart for right data (no misleading 3D or pie charts with many slices), and user testing (can someone unfamiliar answer the key question in 30 seconds?).' },
      { q: 'Why should you always show context alongside a KPI value?', a: 'A metric value alone is meaningless without comparison. "Revenue: $1.2M" could be great or terrible depending on target and trend. Context includes: comparison to previous period (vs last month/year), comparison to target/budget, and directional indicator (up or down). This turns raw numbers into actionable insights — the difference between "interesting data" and "something we should act on."' },
      { q: 'When is a table better than a chart on a dashboard?', a: 'Tables are better when: users need to look up specific values (exact numbers matter), the data has many dimensions that would make a chart cluttered, users need to export data, or you want to show rankings with multiple attributes. Charts are better for showing trends, distributions, and comparisons at a glance. A key principle: if users will ask "what is the exact value of X?", use a table; if they ask "is the trend up or down?", use a chart.' }
    ],
    recap: ['Focus: one question per dashboard, one audience', 'Fewer KPIs (5-7 max) with context: current value + trend + vs target', 'Layout: top-left = most important; summary → detail, top to bottom', 'Consistent colors (red=bad, green=good) throughout, generous white space', 'Test with real users — can they answer the key question in 30 seconds?'],
    related: [26, 30, 31]
  },
  {
    id: 33, moduleId: 4, moduleName: 'SQL & Databases',
    title: 'SQL JOINs',
    summary: 'JOINs combine rows from two tables based on matching column values — INNER returns only matching rows; LEFT keeps all left rows; FULL OUTER keeps all rows from both.',
    whyMatters: '<p>SQL JOINs are tested in virtually every data analyst and data science interview. Real data is almost always in multiple related tables, and the ability to combine them correctly is fundamental to any SQL query beyond the trivial. A single wrong JOIN type can lose data or duplicate rows.</p>',
    explanation: '<h3>INNER JOIN</h3><p>Returns only rows where the join key exists in BOTH tables. Rows without a match in either table are excluded. Most restrictive — you lose data from both sides if the key doesn\'t match. Use when you only care about rows that have data in both tables.</p><h3>LEFT JOIN (LEFT OUTER JOIN)</h3><p>Returns ALL rows from the left (first) table, plus matching rows from the right table. If no match exists in the right table, right-side columns are NULL. Most commonly used JOIN — you typically want all your base records (customers, orders) even if some haven\'t done something yet (placed orders, made payments).</p><h3>RIGHT JOIN</h3><p>Mirror of LEFT JOIN — returns all rows from the right table. Rarely used in practice (you can always rewrite as a LEFT JOIN by swapping table order).</p><h3>FULL OUTER JOIN</h3><p>Returns ALL rows from BOTH tables. Where matches exist, columns are filled in; where no match, the other side\'s columns are NULL. Use when you need a complete picture of both tables regardless of matches.</p><h3>Common Mistakes</h3><ul><li>Joining on a non-unique key → row duplication (many-to-many explodes rows)</li><li>Using INNER when you wanted LEFT → silently losing data</li><li>Joining on NULL values → NULLs never match even NULL = NULL</li></ul>',
    visual: '<svg viewBox="0 0 480 200" width="100%">' +
      '<text x="10" y="15" font-size="11" fill="currentColor" font-weight="600">SQL JOIN Types</text>' +
      '<circle cx="60" cy="90" r="40" fill="rgba(59,130,246,0.3)" stroke="#3b82f6" stroke-width="2"/>' +
      '<circle cx="100" cy="90" r="40" fill="rgba(233,69,96,0.3)" stroke="#e94560" stroke-width="2"/>' +
      '<text x="50" y="158" font-size="10" fill="currentColor" text-anchor="middle">INNER</text>' +
      '<path d="M 80 90 a 20 20 0 0 1 0 0" fill="rgba(59,130,246,0.6)"/>' +
      '<text x="80" y="94" font-size="9" fill="white" text-anchor="middle" font-weight="700">✓</text>' +
      '<circle cx="190" cy="90" r="40" fill="rgba(59,130,246,0.5)" stroke="#3b82f6" stroke-width="2"/>' +
      '<circle cx="230" cy="90" r="40" fill="rgba(233,69,96,0.2)" stroke="#e94560" stroke-width="2"/>' +
      '<text x="200" y="158" font-size="10" fill="currentColor" text-anchor="middle">LEFT JOIN</text>' +
      '<text x="190" y="94" font-size="8" fill="white" text-anchor="middle">ALL rows</text>' +
      '<text x="238" y="94" font-size="7" fill="#94a3b8" text-anchor="middle">NULLs</text>' +
      '<circle cx="340" cy="90" r="40" fill="rgba(59,130,246,0.3)" stroke="#3b82f6" stroke-width="2"/>' +
      '<circle cx="380" cy="90" r="40" fill="rgba(233,69,96,0.3)" stroke="#e94560" stroke-width="2"/>' +
      '<text x="360" y="158" font-size="10" fill="currentColor" text-anchor="middle">FULL OUTER</text>' +
      '<text x="343" y="94" font-size="7" fill="currentColor" text-anchor="middle">NULLs</text>' +
      '<text x="375" y="94" font-size="7" fill="currentColor" text-anchor="middle">NULLs</text>' +
      '<text x="360" y="94" font-size="8" fill="white" text-anchor="middle">both</text>' +
      '</svg>',
    code: '-- SQL JOIN examples\n-- Tables: customers (id, name, city) and orders (id, customer_id, amount)\n\n-- ─── INNER JOIN: only customers who HAVE orders ─────\nSELECT c.name, o.amount\nFROM customers c\nINNER JOIN orders o ON c.id = o.customer_id;\n-- Customers with NO orders are EXCLUDED\n\n-- ─── LEFT JOIN: ALL customers, with their orders ─────\nSELECT c.name, o.amount\nFROM customers c\nLEFT JOIN orders o ON c.id = o.customer_id;\n-- Customers with no orders appear with NULL for amount\n\n-- ─── Find customers with NO orders (anti-join) ────────\nSELECT c.name\nFROM customers c\nLEFT JOIN orders o ON c.id = o.customer_id\nWHERE o.customer_id IS NULL;\n-- Only customers who appear in LEFT JOIN with NULLs = no orders\n\n-- ─── FULL OUTER JOIN (not in MySQL, use UNION) ────────\nSELECT c.name, o.amount\nFROM customers c\nFULL OUTER JOIN orders o ON c.id = o.customer_id;\n-- All customers AND all orders; NULLs where no match\n\n-- MySQL equivalent of FULL OUTER JOIN:\nSELECT c.name, o.amount FROM customers c LEFT JOIN orders o ON c.id = o.customer_id\nUNION\nSELECT c.name, o.amount FROM customers c RIGHT JOIN orders o ON c.id = o.customer_id;\n\n-- ─── MULTI-TABLE JOIN ────────────────────────────────\nSELECT c.name, p.product_name, o.amount, o.order_date\nFROM customers c\nJOIN orders o ON c.id = o.customer_id\nJOIN products p ON o.product_id = p.id\nWHERE o.order_date >= \'2024-01-01\'\nORDER BY o.amount DESC;',
    codeLanguage: 'sql',
    analogy: '<p>Imagine two lists: one of all students (List A) and one of all students who submitted homework (List B). INNER JOIN shows only students on BOTH lists — those who are enrolled AND submitted. LEFT JOIN shows ALL enrolled students, noting which ones submitted and which didn\'t (marked NULL). RIGHT JOIN shows all submitters, including mysterious submitters not on the enrollment list. FULL OUTER JOIN shows everyone from both lists, with NULLs where data is missing on either side.</p>',
    interviewQA: [
      { q: 'What is the difference between INNER JOIN and LEFT JOIN?', a: 'INNER JOIN returns only rows where the join key exists in BOTH tables — unmatched rows from either table are excluded. LEFT JOIN returns ALL rows from the left (first) table, plus matching rows from the right table; unmatched rows from the right side appear as NULL. Use LEFT JOIN when you want to keep all records from the primary table regardless of whether they have a match.' },
      { q: 'How do you find all customers who have never placed an order?', a: 'Use a LEFT JOIN and filter for NULL on the orders side: SELECT c.* FROM customers c LEFT JOIN orders o ON c.id = o.customer_id WHERE o.customer_id IS NULL. The LEFT JOIN keeps all customers; those without orders have NULL values in the orders columns. Filtering WHERE o.customer_id IS NULL isolates exactly those unmatched customers. This is called an anti-join pattern.' },
      { q: 'What happens when you JOIN on a non-unique key?', a: 'If the join key is not unique in one or both tables, the JOIN produces a Cartesian product for those keys — every matching row in table A is paired with every matching row in table B. For example, if customer 5 has 3 orders and you join a customer table on customer_id, you get 3 rows for customer 5, one per order. This is expected for one-to-many relationships but can cause accidental row explosion if you don\'t account for it.' }
    ],
    recap: ['INNER JOIN: only matching rows — data lost if no match on either side', 'LEFT JOIN: all left rows + matching right rows; most commonly used', 'FULL OUTER JOIN: all rows from both tables with NULLs where no match', 'Anti-join pattern: LEFT JOIN + WHERE right_key IS NULL → find unmatched rows', 'Many-to-many joins multiply rows — always check row counts after joining'],
    related: [34, 35, 36]
  },
  {
    id: 34, moduleId: 4, moduleName: 'SQL & Databases',
    title: 'Subqueries vs JOINs',
    summary: 'Subqueries nest one SELECT inside another for filtering or intermediate results; JOINs combine tables horizontally — JOINs are usually faster but subqueries are often more readable.',
    whyMatters: '<p>Many SQL problems can be solved with either a subquery or a JOIN. Knowing which to choose — and why — demonstrates advanced SQL thinking. Interviewers often ask "can you rewrite this subquery as a JOIN?" to test flexibility.</p>',
    explanation: '<h3>Subqueries</h3><p>A subquery is a SELECT statement nested inside another SQL statement. Types: <strong>Scalar subquery</strong> returns one value and can be used in SELECT or WHERE; <strong>Row subquery</strong> returns one row; <strong>Table subquery</strong> returns multiple rows (used with IN, EXISTS, or in FROM clause); <strong>Correlated subquery</strong> references the outer query — re-executed for each outer row.</p><h3>When to Use Subqueries</h3><ul><li>When the result of one query is used to filter another</li><li>When you need to compare each row to a group aggregate (e.g., find employees earning above average)</li><li>When you want to compute an intermediate result in the FROM clause (derived table)</li></ul><h3>When to Use JOINs</h3><ul><li>When you need columns from multiple tables</li><li>When performance matters — database optimizers handle JOINs better than correlated subqueries</li><li>When using an indexed key column for the join</li></ul><h3>Correlated Subqueries — Performance Warning</h3><p>A correlated subquery runs once per row in the outer query. For 1 million rows, this means 1 million separate subquery executions. Always consider whether a JOIN or a CTE can achieve the same result more efficiently.</p>',
    visual: '<pre style="font-size:13px;line-height:1.8">  SAME RESULT — two approaches:\n\n  Subquery approach:              JOIN approach:\n  ─────────────────               ────────────────\n  SELECT name FROM emp            SELECT e.name\n  WHERE dept_id IN (              FROM emp e\n    SELECT id FROM dept           JOIN dept d ON e.dept_id = d.id\n    WHERE city = \'Mumbai\'         WHERE d.city = \'Mumbai\';\n  );\n\n  Correlated subquery (SLOW for large data):\n  SELECT name,\n    (SELECT MAX(salary) FROM emp e2       ← runs for EACH row!\n     WHERE e2.dept = e1.dept) AS dept_max\n  FROM emp e1;</pre>',
    code: '-- Various subquery vs JOIN patterns\n\n-- ─── SUBQUERY IN WHERE (using IN) ────────────────────\n-- Find employees in departments located in Mumbai\nSELECT name, salary\nFROM employees\nWHERE department_id IN (\n    SELECT id FROM departments WHERE city = \'Mumbai\'\n);\n\n-- Equivalent JOIN (usually faster with index on department_id):\nSELECT e.name, e.salary\nFROM employees e\nJOIN departments d ON e.department_id = d.id\nWHERE d.city = \'Mumbai\';\n\n-- ─── SCALAR SUBQUERY (returns one value) ─────────────\n-- Employees earning above the company average\nSELECT name, salary\nFROM employees\nWHERE salary > (\n    SELECT AVG(salary) FROM employees  -- returns one number\n);\n\n-- ─── DERIVED TABLE (subquery in FROM) ────────────────\n-- Get departments with more than 5 employees\nSELECT dept_name, emp_count\nFROM (\n    -- This subquery produces an intermediate table\n    SELECT department_id,\n           COUNT(*) AS emp_count\n    FROM employees\n    GROUP BY department_id\n) AS dept_summary\nJOIN departments d ON dept_summary.department_id = d.id\nWHERE emp_count > 5;\n\n-- ─── EXISTS vs IN ─────────────────────────────────────\n-- EXISTS is faster when inner table is large (stops at first match)\nSELECT c.name FROM customers c\nWHERE EXISTS (\n    SELECT 1 FROM orders o WHERE o.customer_id = c.id\n);\n-- IN: loads all matching IDs first, then compares\nSELECT name FROM customers\nWHERE id IN (SELECT customer_id FROM orders);\n\n-- ─── CORRELATED SUBQUERY (re-runs per row) ───────────\n-- For each employee, find their department\'s average salary\n-- WARNING: runs once per employee row!\nSELECT e.name, e.salary,\n    (SELECT AVG(salary)\n     FROM employees e2\n     WHERE e2.department_id = e1.department_id) AS dept_avg\nFROM employees e1;\n-- Better solution: use window function AVG() OVER (PARTITION BY department_id)',
    codeLanguage: 'sql',
    analogy: '<p>Subqueries are like doing research in stages: first look up which departments are in Mumbai, write down their IDs, then go back to the employee table with that list. JOINs are like looking at both tables simultaneously — a more efficient parallel approach. Correlated subqueries are like a librarian who, for EACH of 10,000 book records, goes to look up the author\'s information separately — 10,000 individual trips. Rewriting as a JOIN is like bringing all author information to the table once and matching in bulk — the same result in one organized pass.</p>',
    interviewQA: [
      { q: 'When would a subquery be preferable to a JOIN?', a: 'Subqueries are clearer when the logic is "filter by the result of an aggregation" — such as finding rows above the average. They\'re also useful when you don\'t need columns from the inner table in your output. However, for performance-critical queries on large tables, JOINs are generally preferred as database query optimizers handle them better, especially when join keys are indexed.' },
      { q: 'What is a correlated subquery and why can it be slow?', a: 'A correlated subquery references columns from the outer query — it cannot run independently. The database executes it once for each row of the outer query. For 1 million rows, that\'s 1 million separate subquery executions. This can be orders of magnitude slower than a JOIN. Rewrite correlated subqueries as JOINs, CTEs, or window functions (like AVG() OVER PARTITION BY) for better performance.' },
      { q: 'What is the difference between IN and EXISTS?', a: 'IN evaluates the subquery, loads all results into memory, then checks each outer row against that list. EXISTS runs the subquery for each outer row but stops as soon as it finds one match. EXISTS is more efficient when: the inner table is large (due to short-circuit evaluation) or when checking for existence (you don\'t need the inner values). IN is simpler to read for small inner result sets.' }
    ],
    recap: ['Subquery in WHERE = filter based on result of inner SELECT', 'Scalar subquery returns one value; table subquery returns rows (used with IN)', 'Correlated subquery re-runs for each outer row — can be very slow on large tables', 'JOINs are typically faster and preferred when you need outer+inner columns', 'EXISTS stops at first match (efficient for large tables); IN loads all results first'],
    related: [33, 35, 36]
  },
  {
    id: 35, moduleId: 4, moduleName: 'SQL & Databases',
    title: 'Window Functions',
    summary: 'Window functions (ROW_NUMBER, RANK, LAG, LEAD) perform calculations across rows related to the current row without collapsing results into a single aggregate — like GROUP BY but keeping all rows.',
    whyMatters: '<p>Window functions are one of the most powerful and commonly tested SQL features. They enable complex ranking, running totals, period-over-period comparisons, and moving averages that are extremely difficult or impossible with basic GROUP BY. Almost every data analysis SQL interview includes a window function question.</p>',
    explanation: '<h3>How Window Functions Work</h3><p>A window function computes a result for each row based on a "window" of related rows defined by OVER(). Unlike GROUP BY which reduces rows to one per group, window functions keep all original rows and add the computed value as a new column.</p><h3>PARTITION BY and ORDER BY in OVER()</h3><p><code>OVER(PARTITION BY col)</code>: defines the group boundaries (like GROUP BY but doesn\'t collapse). <code>OVER(ORDER BY col)</code>: defines row order within the window. <code>OVER(PARTITION BY dept ORDER BY salary DESC)</code>: rank within each department by salary descending.</p><h3>Ranking Functions</h3><ul><li><code>ROW_NUMBER()</code>: unique sequential integer per row — no ties, always 1,2,3,4...</li><li><code>RANK()</code>: same rank for ties, then skips (1,1,3,4) — gaps after ties</li><li><code>DENSE_RANK()</code>: same rank for ties, no gaps (1,1,2,3) — no skipping</li><li><code>NTILE(n)</code>: divides rows into n equal buckets</li></ul><h3>Offset Functions</h3><ul><li><code>LAG(col, n)</code>: value from n rows BEFORE current row — compare current to previous</li><li><code>LEAD(col, n)</code>: value from n rows AFTER current row — look ahead</li></ul><h3>Aggregate Window Functions</h3><p><code>SUM(col) OVER (ORDER BY date)</code>: running total. <code>AVG(col) OVER (PARTITION BY dept)</code>: average per department but keeping all rows. <code>COUNT(*) OVER (PARTITION BY dept)</code>: department size on every row.</p>',
    visual: '<table style="width:100%;border-collapse:collapse;font-size:12px">' +
      '<thead><tr style="background:#0f3460;color:white"><th style="padding:7px">Name</th><th style="padding:7px">Salary</th><th style="padding:7px">Dept</th><th style="padding:7px">ROW_NUM</th><th style="padding:7px">RANK</th><th style="padding:7px">DENSE_RANK</th><th style="padding:7px">LAG(salary)</th></tr></thead>' +
      '<tbody>' +
      '<tr style="background:rgba(59,130,246,0.1)"><td style="padding:6px;border:1px solid #e2e8f0">Alice</td><td style="padding:6px;border:1px solid #e2e8f0">90000</td><td style="padding:6px;border:1px solid #e2e8f0">Eng</td><td style="padding:6px;border:1px solid #e2e8f0">1</td><td style="padding:6px;border:1px solid #e2e8f0">1</td><td style="padding:6px;border:1px solid #e2e8f0">1</td><td style="padding:6px;border:1px solid #e2e8f0">NULL</td></tr>' +
      '<tr><td style="padding:6px;border:1px solid #e2e8f0">Bob</td><td style="padding:6px;border:1px solid #e2e8f0">85000</td><td style="padding:6px;border:1px solid #e2e8f0">Eng</td><td style="padding:6px;border:1px solid #e2e8f0">2</td><td style="padding:6px;border:1px solid #e2e8f0">2</td><td style="padding:6px;border:1px solid #e2e8f0">2</td><td style="padding:6px;border:1px solid #e2e8f0">90000</td></tr>' +
      '<tr style="background:rgba(59,130,246,0.1)"><td style="padding:6px;border:1px solid #e2e8f0">Carol</td><td style="padding:6px;border:1px solid #e2e8f0">85000</td><td style="padding:6px;border:1px solid #e2e8f0">Eng</td><td style="padding:6px;border:1px solid #e2e8f0">3</td><td style="padding:6px;border:1px solid #e2e8f0">2</td><td style="padding:6px;border:1px solid #e2e8f0">2</td><td style="padding:6px;border:1px solid #e2e8f0">85000</td></tr>' +
      '<tr><td style="padding:6px;border:1px solid #e2e8f0">Dave</td><td style="padding:6px;border:1px solid #e2e8f0">70000</td><td style="padding:6px;border:1px solid #e2e8f0">Eng</td><td style="padding:6px;border:1px solid #e2e8f0">4</td><td style="padding:6px;border:1px solid #e2e8f0">4</td><td style="padding:6px;border:1px solid #e2e8f0">3</td><td style="padding:6px;border:1px solid #e2e8f0">85000</td></tr>' +
      '</tbody></table>',
    code: '-- Window function examples\n-- Table: employees(id, name, dept, salary, hire_date)\n\n-- ─── RANKING within each department ──────────────────\nSELECT\n    name,\n    dept,\n    salary,\n    ROW_NUMBER() OVER (PARTITION BY dept ORDER BY salary DESC) AS row_num,\n    -- Unique rank: 1,2,3,4 (no ties)\n\n    RANK() OVER (PARTITION BY dept ORDER BY salary DESC) AS rnk,\n    -- Ties share rank, next rank skipped: 1,2,2,4\n\n    DENSE_RANK() OVER (PARTITION BY dept ORDER BY salary DESC) AS dense_rnk\n    -- Ties share rank, no gaps: 1,2,2,3\nFROM employees;\n\n-- ─── Get top 2 earners per department ────────────────\n-- Classic interview pattern!\nSELECT * FROM (\n    SELECT\n        name, dept, salary,\n        DENSE_RANK() OVER (PARTITION BY dept ORDER BY salary DESC) AS dr\n    FROM employees\n) ranked\nWHERE dr <= 2;  -- Keep only top 2 per department\n\n-- ─── LAG and LEAD — compare to previous/next row ─────\nSELECT\n    name,\n    hire_date,\n    salary,\n    LAG(salary, 1, 0) OVER (ORDER BY hire_date) AS prev_salary,\n    -- Previous hire\'s salary (0 if first row)\n\n    salary - LAG(salary, 1, 0) OVER (ORDER BY hire_date) AS salary_change,\n    -- How much salary changed from previous hire\n\n    LEAD(hire_date, 1) OVER (ORDER BY hire_date) AS next_hire_date\n    -- When was the next person hired?\nFROM employees;\n\n-- ─── RUNNING TOTAL and MOVING AVERAGE ─────────────────\nSELECT\n    order_date,\n    daily_sales,\n    SUM(daily_sales) OVER (ORDER BY order_date) AS running_total,\n    AVG(daily_sales) OVER (\n        ORDER BY order_date\n        ROWS BETWEEN 6 PRECEDING AND CURRENT ROW  -- 7-day moving average\n    ) AS moving_avg_7d\nFROM daily_sales_table;',
    codeLanguage: 'sql',
    analogy: '<p>Imagine a class of students ranked by score. GROUP BY + COUNT would give you: "30 students total" — one number, all detail lost. ROW_NUMBER() is like a teacher who writes each student\'s rank on their paper while keeping all papers: every student still has their full record, plus a rank number. LAG is like each student looking at the person behind them in the sorted line and noting their score. LEAD is looking at the person in front. You compare across time or rank without losing any rows.</p>',
    interviewQA: [
      { q: 'What is the difference between ROW_NUMBER(), RANK(), and DENSE_RANK()?', a: 'ROW_NUMBER(): assigns unique sequential integers — no ties, always 1,2,3,4. RANK(): tied values get the same rank, but subsequent rank skips (1,2,2,4 — position 3 skipped). DENSE_RANK(): tied values get the same rank, next rank does not skip (1,2,2,3 — no gaps). Use DENSE_RANK() when you want "top N per group" without gap issues.' },
      { q: 'How would you find the top 3 salaries in each department?', a: 'Use DENSE_RANK() in a subquery, then filter in the outer query: SELECT * FROM (SELECT *, DENSE_RANK() OVER (PARTITION BY dept ORDER BY salary DESC) AS dr FROM employees) ranked WHERE dr <= 3. DENSE_RANK is preferred over RANK here so that ties don\'t cause position 4 to jump to position 3\'s slot.' },
      { q: 'What does LAG() do and give a real-world use case?', a: 'LAG(column, n) returns the value from n rows before the current row within the window defined by OVER(). A real-world use: calculate month-over-month revenue change: LAG(revenue, 1) OVER (ORDER BY month) gives last month\'s revenue; current_revenue - LAG(revenue,1) gives the change; dividing by LAG gives the % change. This is the standard SQL approach for period-over-period analysis.' }
    ],
    recap: ['Window functions keep all rows (unlike GROUP BY) and add computed column', 'ROW_NUMBER: unique 1,2,3; RANK: ties+gap (1,2,2,4); DENSE_RANK: ties+no gap (1,2,2,3)', 'PARTITION BY = group windows; ORDER BY = row order within window', 'LAG(col,1): previous row value; LEAD(col,1): next row value', 'Classic pattern: DENSE_RANK + outer WHERE dr<=N = top N per group'],
    related: [33, 34, 36]
  },
  {
    id: 36, moduleId: 4, moduleName: 'SQL & Databases',
    title: 'CTEs (Common Table Expressions)',
    summary: 'A CTE (WITH clause) names a temporary result set that can be referenced multiple times in the main query — making complex SQL readable and avoiding deeply nested subqueries.',
    whyMatters: '<p>CTEs are the professional way to write complex SQL. They break queries into readable, named steps — like variables in programming. Senior SQL engineers use CTEs constantly; nested subqueries are considered harder to read and maintain. Interviewers appreciate clean CTE-based solutions.</p>',
    explanation: '<h3>Syntax</h3><p><code>WITH cte_name AS (SELECT ...)</code> defines a named temporary result set. The CTE only exists for the duration of the query. Multiple CTEs can be chained: <code>WITH cte1 AS (...), cte2 AS (...)</code> — cte2 can even reference cte1.</p><h3>Advantages over Subqueries</h3><ul><li>Named, self-documenting — the name explains what the intermediate result represents</li><li>Can be referenced multiple times in the main query (subqueries can\'t)</li><li>Modular — each CTE is one logical step</li><li>Easier to debug — you can test each CTE independently</li></ul><h3>Recursive CTEs</h3><p>CTEs can be recursive — the CTE references itself. This is powerful for hierarchical data (org charts, file systems, bill of materials). The recursive CTE has two parts: base case (starting rows) and recursive step (join CTE to itself to get next level).</p><h3>CTE vs Temp Table vs Subquery</h3><ul><li>CTE: best for readable, single-query logic; not persisted</li><li>Temp Table: stores results physically; good for reuse across multiple queries or large intermediate results</li><li>Subquery: quick inline logic; harder to read for complex cases</li></ul>',
    visual: '<pre style="font-size:13px;line-height:1.8">  WITH dept_avg AS (                   ← Step 1: named CTE\n      SELECT dept_id, AVG(salary) AS avg_sal\n      FROM employees GROUP BY dept_id\n  ),\n  above_avg AS (                       ← Step 2: builds on CTE\n      SELECT e.*, d.avg_sal\n      FROM employees e\n      JOIN dept_avg d ON e.dept_id = d.dept_id\n      WHERE e.salary > d.avg_sal       ← uses Step 1 result\n  )\n  SELECT name, salary, avg_sal         ← Final query uses Step 2\n  FROM above_avg\n  ORDER BY salary DESC;\n\n  Reads like a story: "First find avg salary per dept,\n  then find employees above their dept average."</pre>',
    code: '-- CTE examples\n\n-- ─── BASIC CTE ────────────────────────────────────────\n-- Find employees earning above their department average\nWITH dept_avg AS (\n    -- Step 1: compute average salary per department\n    SELECT\n        department_id,\n        AVG(salary) AS avg_salary\n    FROM employees\n    GROUP BY department_id\n)\n-- Step 2: join back to employees and filter\nSELECT\n    e.name,\n    e.salary,\n    da.avg_salary AS dept_avg_salary,\n    e.salary - da.avg_salary AS above_avg_by\nFROM employees e\nJOIN dept_avg da ON e.department_id = da.department_id\nWHERE e.salary > da.avg_salary\nORDER BY above_avg_by DESC;\n\n-- ─── MULTIPLE CTEs ────────────────────────────────────\nWITH\n-- CTE 1: high-value customers (total orders > $10,000)\nhigh_value AS (\n    SELECT customer_id, SUM(amount) AS total_spent\n    FROM orders\n    GROUP BY customer_id\n    HAVING SUM(amount) > 10000\n),\n-- CTE 2: most recent order per high-value customer\nrecent_orders AS (\n    SELECT o.customer_id, MAX(o.order_date) AS last_order\n    FROM orders o\n    JOIN high_value hv ON o.customer_id = hv.customer_id\n    GROUP BY o.customer_id\n)\n-- Main query: bring it all together\nSELECT\n    c.name,\n    hv.total_spent,\n    ro.last_order,\n    DATEDIFF(CURDATE(), ro.last_order) AS days_since_last_order\nFROM customers c\nJOIN high_value hv ON c.id = hv.customer_id\nJOIN recent_orders ro ON c.id = ro.customer_id\nORDER BY hv.total_spent DESC;\n\n-- ─── RECURSIVE CTE — Org chart (manager → employees) ─\nWITH RECURSIVE org_tree AS (\n    -- Base case: start with CEO (no manager)\n    SELECT id, name, manager_id, 1 AS level\n    FROM employees\n    WHERE manager_id IS NULL\n\n    UNION ALL\n\n    -- Recursive step: find each manager\'s direct reports\n    SELECT e.id, e.name, e.manager_id, ot.level + 1\n    FROM employees e\n    JOIN org_tree ot ON e.manager_id = ot.id\n)\nSELECT * FROM org_tree ORDER BY level, name;',
    codeLanguage: 'sql',
    analogy: '<p>CTEs are like writing a story in chapters. Instead of one massive run-on paragraph (nested subquery), you write: "Chapter 1: Find all high-value customers. Chapter 2: Of those, find their recent orders. Final chapter: Combine and display." Each chapter has a clear name and purpose. A reader can understand each chapter independently, then follow how they connect. Nested subqueries are like that same story written as one giant sentence with no periods — technically the same content, but exhausting to parse.</p>',
    interviewQA: [
      { q: 'What is a CTE and how does it differ from a subquery?', a: 'A CTE (Common Table Expression) is a named temporary result set defined with the WITH clause before the main query. Unlike a subquery, a CTE has a name (making it self-documenting), can be referenced multiple times in the query, and can reference other CTEs defined before it. CTEs improve readability by breaking complex logic into named, sequential steps.' },
      { q: 'When would you use a Temp Table instead of a CTE?', a: 'Use a temp table when: you need to reuse the result across multiple separate queries, the intermediate result is very large and should be indexed for performance, or you need to run statistics on the intermediate result. CTEs are syntactic sugar — they exist only within one query. Temp tables persist for the session and can be indexed, making them better for complex multi-step workflows.' },
      { q: 'What is a recursive CTE?', a: 'A recursive CTE references itself to iteratively build results. It has two parts united with UNION ALL: a base case (non-recursive starting query) and a recursive step (joins the CTE to the base table). Commonly used for hierarchical data like org charts (find all subordinates of a manager), file systems, or bill-of-materials structures where you need to traverse parent-child relationships of unknown depth.' }
    ],
    recap: ['CTE syntax: WITH cte_name AS (SELECT ...) followed by main SELECT', 'CTEs improve readability — each step is named and sequential', 'Multiple CTEs: WITH cte1 AS (...), cte2 AS (...) — cte2 can use cte1', 'Recursive CTE: base case UNION ALL recursive step — for hierarchical data', 'CTE vs Temp Table: CTE = one query; Temp Table = persists across queries, indexable'],
    related: [33, 34, 35]
  },
  {
    id: 37, moduleId: 4, moduleName: 'SQL & Databases',
    title: 'SQL Indexes',
    summary: 'An index is a data structure that speeds up SELECT queries on indexed columns but slows INSERT/UPDATE — like a book index that lets you jump to a page instead of reading every page.',
    whyMatters: '<p>Slow queries are one of the most common production problems in data systems. Understanding indexes is fundamental to query performance optimization — a senior data engineer can speed up a 30-second query to 50ms just by adding the right index. Interviewers ask "why is this query slow?" and expect you to know about indexes.</p>',
    explanation: '<h3>What is an Index?</h3><p>An index is a separate data structure (usually a B-Tree) that the database maintains alongside your table. It stores a sorted copy of the indexed column\'s values, with pointers back to the actual row location on disk. When you query WHERE city = \'Mumbai\', without an index the database scans all rows (full table scan). With an index on city, it jumps directly to Mumbai rows — O(log n) instead of O(n).</p><h3>Types of Indexes</h3><ul><li><strong>Primary Key</strong>: automatically created; unique, non-null index on the primary key column</li><li><strong>Unique Index</strong>: enforces uniqueness + enables fast lookups</li><li><strong>Composite Index</strong>: index on multiple columns — order matters for query efficiency (leftmost prefix rule)</li><li><strong>Covering Index</strong>: index contains all columns needed by the query — no row lookup needed</li></ul><h3>Why Indexes Slow Writes</h3><p>Every INSERT, UPDATE, or DELETE must also update all relevant indexes — maintaining the sorted structure. A table with 10 indexes takes 10x more work to write to. This is why highly transactional tables should have fewer, carefully chosen indexes.</p><h3>When Indexes Don\'t Help</h3><ul><li>Queries with functions on the indexed column: WHERE YEAR(date) = 2024 — index on date not used</li><li>Very low selectivity: a boolean column with 50% true/false — index rarely helps</li><li>Small tables: full scan might be faster than index lookup overhead</li></ul>',
    visual: '<pre style="font-size:13px;line-height:1.8">  WITHOUT Index (Full Table Scan):    WITH Index on \'city\':\n  ──────────────────────────────      ──────────────────────────\n  Scan row 1: city=Delhi?  No         B-Tree index:\n  Scan row 2: city=Delhi?  No         [sorted city values]\n  Scan row 3: city=Mumbai? No         Mumbai → row 7, 42, 156...\n  Scan row 4: city=Delhi?  No         Jump directly → O(log n)\n  Scan row 5: city=Mumbai? No\n  ...10 million rows later...         ⚡ 50ms vs 30 seconds\n  O(n) — reads everything              for 10M row table</pre>',
    code: '-- Index management in SQL\n\n-- ─── CREATE INDEXES ──────────────────────────────────\n-- Basic index on single column\nCREATE INDEX idx_city ON customers(city);\n-- Now SELECT * FROM customers WHERE city = \'Mumbai\' is fast!\n\n-- Composite index (column order matters!)\nCREATE INDEX idx_city_age ON customers(city, age);\n-- Useful for: WHERE city = \'Mumbai\'            (leftmost prefix)\n-- Useful for: WHERE city = \'Mumbai\' AND age > 25  (both columns)\n-- NOT useful: WHERE age > 25                   (no leftmost prefix)\n\n-- Unique index (enforces uniqueness + performance)\nCREATE UNIQUE INDEX idx_email ON customers(email);\n-- Both prevents duplicate emails AND speeds up WHERE email = ...\n\n-- ─── CHECK EXISTING INDEXES ──────────────────────────\nSHOW INDEXES FROM customers;  -- MySQL\n-- PRAGMA index_list(customers);  -- SQLite\n-- SELECT * FROM pg_indexes WHERE tablename=\'customers\';  -- PostgreSQL\n\n-- ─── DROP INDEX ──────────────────────────────────────\nDROP INDEX idx_city ON customers;  -- MySQL syntax\n-- DROP INDEX idx_city;  -- PostgreSQL syntax\n\n-- ─── QUERY EXECUTION PLAN ─────────────────────────────\n-- Check if MySQL is using your index:\nEXPLAIN SELECT * FROM customers WHERE city = \'Mumbai\';\n-- Look for \'Using index\' or key=\'idx_city\' in the output\n-- If \'type = ALL\' = full table scan (index not used!)\n\n-- ─── INDEX PITFALL: Function on indexed column ────────\n-- This query does NOT use the index on \'created_date\':\nSELECT * FROM orders WHERE YEAR(created_date) = 2024;\n-- Fix: use range comparison instead\nSELECT * FROM orders\nWHERE created_date >= \'2024-01-01\' AND created_date < \'2025-01-01\';\n-- Now the index is used!',
    codeLanguage: 'sql',
    analogy: '<p>A database index is exactly like a book\'s back-index (the alphabetical list at the end). Without the index, to find all mentions of "Mumbai," you\'d read every page. With the index, you go to M → Mumbai → pages 23, 47, 156 → jump directly there. The tradeoff: maintaining the book index takes extra work when the book is updated (inserting a new mention of Mumbai requires updating the index too). The more indexes you have, the more work each write operation requires to keep them current.</p>',
    interviewQA: [
      { q: 'Why do indexes speed up SELECT but slow down INSERT/UPDATE?', a: 'Indexes are additional data structures (B-trees) maintained in sorted order. SELECT queries benefit because they can binary-search the index instead of scanning all rows. However, every INSERT adds a new entry to all relevant indexes; every UPDATE on an indexed column re-sorts the affected index entries; every DELETE removes index entries. With many indexes, each write touches many sorted structures — hence slower writes.' },
      { q: 'What is a composite index and what is the leftmost prefix rule?', a: 'A composite index on (city, age) stores sorted entries by city first, then age within each city. The leftmost prefix rule: the database can efficiently use this index for queries on (city) alone or (city AND age) — but NOT for queries on (age) alone, since age is not the first sorted key. Always put the most selective and most queried column first in a composite index.' },
      { q: 'Why might a query not use an index even if one exists?', a: 'Several reasons: (1) Function on the column: WHERE YEAR(date)=2024 prevents index use on date — use range comparison instead. (2) Low selectivity: a boolean column (only 2 values) — the optimizer prefers a full scan. (3) LIKE with leading wildcard: LIKE "%something" can\'t use an index. (4) Small table — the overhead of index lookup may exceed full scan cost. Use EXPLAIN to check if the index is being used.' }
    ],
    recap: ['Index = sorted data structure (B-Tree) that enables O(log n) vs O(n) lookup', 'CREATE INDEX speeds SELECT; slows INSERT/UPDATE (index must be maintained)', 'Composite index: column order matters — leftmost prefix must be in WHERE clause', 'Functions on indexed columns prevent index use — use range comparisons', 'Use EXPLAIN to check if queries are using indexes effectively'],
    related: [33, 38, 34]
  },
  {
    id: 38, moduleId: 4, moduleName: 'SQL & Databases',
    title: 'Transactions & ACID Properties',
    summary: 'A transaction groups SQL operations into one atomic unit — either ALL succeed or ALL fail. ACID (Atomicity, Consistency, Isolation, Durability) guarantees data integrity.',
    whyMatters: '<p>Transactions are the foundation of data integrity in any financial or critical business system. A bank transfer must be atomic — you can\'t subtract from one account without adding to another. Understanding ACID is expected in any interview involving databases, especially for data engineering roles.</p>',
    explanation: '<h3>What is a Transaction?</h3><p>A sequence of SQL operations treated as a single unit of work. Start with BEGIN (or START TRANSACTION); end with COMMIT (save changes) or ROLLBACK (undo all changes since BEGIN). If any step fails, ROLLBACK reverts everything to the state before BEGIN.</p><h3>ACID Properties</h3><ul><li><strong>Atomicity</strong>: "All or nothing" — every operation in the transaction either fully completes or fully reverts. No partial states. If you transfer money and the debit succeeds but the credit crashes, the entire transaction is rolled back.</li><li><strong>Consistency</strong>: Transaction takes the database from one valid state to another. All constraints (foreign keys, unique, check) must still be valid after the transaction. You can\'t end up with an account that\'s been debited but the matching credit is missing.</li><li><strong>Isolation</strong>: Concurrent transactions don\'t interfere with each other. A transaction in progress is invisible to others until committed. Isolation levels: READ UNCOMMITTED → READ COMMITTED → REPEATABLE READ → SERIALIZABLE (higher isolation = more locking = less concurrency).</li><li><strong>Durability</strong>: Once committed, changes are permanent — even if the server crashes immediately after. The database uses write-ahead logging (WAL) to ensure committed data survives failures.</li></ul>',
    visual: '<pre style="font-size:13px;line-height:1.8">  Bank Transfer: Alice sends $500 to Bob\n\n  BEGIN TRANSACTION;\n  ├─ Step 1: Debit Alice: $1000 → $500  ✓\n  ├─ Step 2: Credit Bob: $500 → $1000   ✓\n  └─ COMMIT;  ← Both steps saved permanently\n\n  If Step 2 FAILS:\n  BEGIN TRANSACTION;\n  ├─ Step 1: Debit Alice: $1000 → $500  ✓\n  ├─ Step 2: ERROR! Bob account locked   ✗\n  └─ ROLLBACK;  ← Alice\'s $500 RESTORED\n  → No money lost! Atomicity saves the day.</pre>',
    code: '-- Transaction examples\n\n-- ─── BASIC TRANSACTION ───────────────────────────────\nBEGIN TRANSACTION;  -- Start transaction (or just BEGIN)\n\n-- Debit Alice\nUPDATE accounts SET balance = balance - 500\nWHERE account_id = 1 AND balance >= 500;  -- Check sufficient funds\n\n-- If previous update affected 0 rows, Alice had insufficient funds\n-- We need to check and potentially rollback\n\n-- Credit Bob\nUPDATE accounts SET balance = balance + 500\nWHERE account_id = 2;\n\nCOMMIT;  -- Save changes permanently\n-- At this point: both accounts updated, changes durable\n\n-- ─── ROLLBACK ON ERROR ────────────────────────────────\nBEGIN TRANSACTION;\n\nUPDATE accounts SET balance = balance - 500 WHERE id = 1;\n\n-- Simulate an error check\n-- IF something went wrong:\nROLLBACK;  -- Undo ALL changes since BEGIN\n-- Balance restored to original\n\n-- ─── SAVEPOINTS (partial rollback) ──────────────────\nBEGIN TRANSACTION;\n\nINSERT INTO orders VALUES (101, 1, 250);\nSAVEPOINT after_order;  -- Set a checkpoint\n\nINSERT INTO payments VALUES (1, 101, 250, CURDATE());\n-- If payment fails:\nROLLBACK TO SAVEPOINT after_order;  -- Roll back only payment, keep order\n\nCOMMIT;  -- Commit order without payment\n\n-- ─── ISOLATION LEVELS ────────────────────────────────\n-- Default in most DBs is READ COMMITTED or REPEATABLE READ\nSET TRANSACTION ISOLATION LEVEL READ COMMITTED;\n-- READ UNCOMMITTED: dirty reads possible (see uncommitted data)\n-- READ COMMITTED: only see committed data\n-- REPEATABLE READ: same rows always returned within transaction\n-- SERIALIZABLE: no concurrency, full isolation (safest, slowest)',
    codeLanguage: 'sql',
    analogy: '<p>A transaction is like sending a letter with a certified, trackable method. Atomicity = the letter either fully arrives or is fully returned (never half-delivered). Consistency = the postal rules are followed — valid addresses, proper postage. Isolation = while your letter is in transit, it doesn\'t affect other mail being processed simultaneously. Durability = once the recipient signs (COMMIT), the delivery is recorded permanently and can\'t be "un-delivered" even if the post office\'s computer crashes. ROLLBACK is like recalling the letter before it\'s signed — reverting to the pre-send state.</p>',
    interviewQA: [
      { q: 'Explain the four ACID properties with examples.', a: 'Atomicity: bank transfer debit+credit happen together or not at all. Consistency: the database moves from one valid state (both accounts balanced) to another (new valid balances) — constraints are never violated. Isolation: two concurrent transfers don\'t overwrite each other\'s changes; each sees a consistent view. Durability: after COMMIT, changes survive server crashes via write-ahead logging — no data loss after successful commit.' },
      { q: 'What is the difference between COMMIT and ROLLBACK?', a: 'COMMIT permanently saves all changes made since BEGIN to the database — they become visible to other users and durable across crashes. ROLLBACK undoes ALL changes made since BEGIN, restoring the database to its state before the transaction started. If you get halfway through a multi-step operation and encounter an error, ROLLBACK prevents partial, inconsistent state.' },
      { q: 'What are SQL transaction isolation levels?', a: 'Isolation levels control how concurrent transactions see each other\'s uncommitted work. READ UNCOMMITTED (dirty reads possible), READ COMMITTED (only see committed data — default in PostgreSQL), REPEATABLE READ (same rows appear in repeated reads — default in MySQL), SERIALIZABLE (complete isolation, transactions fully ordered). Higher isolation prevents more concurrency issues but reduces throughput due to increased locking.' }
    ],
    recap: ['Transaction: BEGIN → operations → COMMIT (save) or ROLLBACK (undo)', 'Atomicity: all operations succeed or all are undone — no partial state', 'Consistency: database goes from one valid state to another — constraints maintained', 'Isolation: concurrent transactions don\'t see each other\'s uncommitted changes', 'Durability: committed data survives crashes via write-ahead logging (WAL)'],
    related: [37, 33, 39]
  },
  {
    id: 39, moduleId: 4, moduleName: 'SQL & Databases',
    title: 'MongoDB Basics',
    summary: 'MongoDB is a NoSQL document database that stores data as flexible JSON-like documents in collections — instead of rigid rows in tables, documents can have different fields.',
    whyMatters: '<p>MongoDB is the most popular NoSQL database and appears in many data engineering and full-stack roles. It\'s commonly used for semi-structured data (product catalogs, user profiles, logs) where the schema changes frequently or data is naturally document-shaped.</p>',
    explanation: '<h3>Document Model vs Relational Model</h3><p>In SQL: rows with fixed columns in rigid tables. In MongoDB: documents (JSON objects) in collections. A document can contain nested objects and arrays — an order document can embed its line items directly, no JOIN needed. Different documents in the same collection can have different fields (flexible schema).</p><h3>Key Concepts</h3><ul><li><strong>Collection</strong>: equivalent to a SQL table — a group of documents</li><li><strong>Document</strong>: a JSON-like record with key-value pairs (fields can be strings, numbers, arrays, nested documents)</li><li><strong>_id</strong>: automatically generated unique identifier for each document (like primary key)</li><li><strong>BSON</strong>: Binary JSON — MongoDB\'s internal format, supports more data types than JSON</li></ul><h3>Basic CRUD Operations</h3><ul><li><code>find()</code>: read documents — equivalent to SELECT</li><li><code>insertOne() / insertMany()</code>: create documents — equivalent to INSERT</li><li><code>updateOne() / updateMany()</code>: modify documents — equivalent to UPDATE</li><li><code>deleteOne() / deleteMany()</code>: remove documents — equivalent to DELETE</li></ul><h3>Query Operators</h3><p><code>$gt</code> (greater than), <code>$lt</code> (less than), <code>$gte</code>, <code>$lte</code>, <code>$ne</code> (not equal), <code>$in</code> (in array), <code>$and</code>, <code>$or</code>, <code>$not</code>, <code>$regex</code></p>',
    visual: '<pre style="font-size:13px;line-height:1.8">  SQL Table (Customers):          MongoDB Collection:\n  ──────────────────────          ────────────────────────────\n  id  name   city  age           {\n  1   Alice  Mumbai 22             "_id": ObjectId("..."),\n  2   Bob    Delhi  25             "name": "Alice",\n                                   "city": "Mumbai",\n  SQL Orders Table:                 "age": 22,\n  order_id cust_id product          "orders": [           ← embedded!\n  101      1       Laptop             {"product": "Laptop",\n  102      1       Mouse               "price": 50000},\n                                    {"product": "Mouse",\n  JOIN to combine...                  "price": 1500}\n                                   ]                      ← no join needed!\n                                 }</pre>',
    code: '# MongoDB queries using mongo shell syntax (JavaScript-like)\n# These commands run in mongosh (MongoDB Shell)\n\n# ─── CREATE ──────────────────────────────────────────\n# Insert one document\ndb.customers.insertOne({\n    "name": "Alice",\n    "city": "Mumbai",\n    "age": 22,\n    "orders": [\n        {"product": "Laptop", "price": 50000},\n        {"product": "Mouse", "price": 1500}\n    ]\n})\n\n# Insert multiple documents at once\ndb.customers.insertMany([\n    {"name": "Bob", "city": "Delhi", "age": 25},\n    {"name": "Carol", "city": "Mumbai", "age": 28}\n])\n\n# ─── READ ─────────────────────────────────────────────\n# Find all documents in collection\ndb.customers.find()\n\n# Find with a filter (equivalent to WHERE city = \'Mumbai\')\ndb.customers.find({"city": "Mumbai"})\n\n# Query operators\ndb.customers.find({"age": {"$gt": 21}})          # age > 21\ndb.customers.find({"age": {"$gte": 22, "$lt": 30}}) # 22 <= age < 30\ndb.customers.find({"city": {"$in": ["Mumbai", "Delhi"]}}) # city IN (...)\ndb.customers.find({"name": {"$regex": "^A"}})    # name starts with A\n\n# Projection: select specific fields (1=include, 0=exclude)\ndb.customers.find({}, {"name": 1, "city": 1, "_id": 0})\n# SELECT name, city FROM customers\n\n# ─── UPDATE ───────────────────────────────────────────\n# Update one document\ndb.customers.updateOne(\n    {"name": "Alice"},                            # Filter\n    {"$set": {"age": 23, "city": "Pune"}}         # Update\n)\n\n# Increment a field\ndb.customers.updateMany(\n    {"city": "Mumbai"},\n    {"$inc": {"age": 1}}  # Increment age by 1\n)\n\n# ─── DELETE ───────────────────────────────────────────\ndb.customers.deleteOne({"name": "Carol"})\ndb.customers.deleteMany({"city": "Delhi"})\n\n# ─── SORT, LIMIT, SKIP ────────────────────────────────\ndb.customers.find().sort({"age": -1}).limit(5)  # Top 5 by age desc\ndb.customers.find().skip(10).limit(5)            # Pagination',
    codeLanguage: 'python',
    analogy: '<p>SQL is like a filing cabinet with rigid file folders — every folder has the same labeled sections (name, address, age) in the same order. If you want to add a new field, you have to redesign all folders. MongoDB is like a collection of envelopes — each envelope can contain whatever you put inside. One envelope might have a photo, another might have a typed letter and 5 receipts, another just a business card. This flexibility is great for evolving data, but querying across different-shaped envelopes requires more care.</p>',
    interviewQA: [
      { q: 'What is the difference between a MongoDB collection and a SQL table?', a: 'A SQL table has a fixed schema — all rows have the same columns with defined data types. A MongoDB collection has a flexible schema — different documents can have different fields, nested objects, and arrays. MongoDB documents can embed related data (like orders inside a customer document) eliminating the need for JOINs, at the cost of potentially duplicating data.' },
      { q: 'What does $gt mean in a MongoDB query?', a: '$gt is the "greater than" comparison operator. db.collection.find({"age": {"$gt": 25}}) finds documents where age > 25. MongoDB uses $ prefix for operators to distinguish them from field names. Common operators: $gt, $gte, $lt, $lte, $ne (not equal), $in (matches any in array), $exists (field exists), $regex (pattern match).' },
      { q: 'When would you use MongoDB instead of a relational database?', a: 'MongoDB excels when: the data schema changes frequently (evolving product catalogs, user profiles), data is naturally document-shaped (hierarchical, nested objects), you need to store and query semi-structured data (JSON from APIs), or you need horizontal scaling across many servers. Use relational databases when data is highly structured, requires complex joins across many relationships, or strong ACID transactions are critical.' }
    ],
    recap: ['MongoDB: documents (JSON-like) in collections — flexible, schema-free', '_id: auto-generated unique identifier per document (like primary key)', 'find() = SELECT; insertOne() = INSERT; updateOne() = UPDATE; deleteOne() = DELETE', '$gt, $lt, $in, $regex: query operators for comparisons and pattern matching', 'Embedded documents replace JOINs — read performance better, write more complex'],
    related: [40, 41, 38]
  },
  {
    id: 40, moduleId: 4, moduleName: 'SQL & Databases',
    title: 'MongoDB Aggregation Pipeline',
    summary: 'The aggregation pipeline processes documents through sequential stages — $match (filter), $group (aggregate), $sort (order), $project (select fields) — equivalent to SQL GROUP BY + SELECT.',
    whyMatters: '<p>Raw find() queries can\'t perform aggregations. The aggregation pipeline is MongoDB\'s equivalent of SQL\'s GROUP BY, JOINs, and SELECT with computed expressions. It\'s heavily tested for MongoDB roles and shows deep NoSQL competency.</p>',
    explanation: '<h3>Pipeline Concept</h3><p>Documents flow through a series of stages, each transforming the documents before passing them to the next stage. Like a Unix pipe: collection → stage1 → stage2 → stage3 → result.</p><h3>Key Stages</h3><ul><li><code>$match</code>: filter documents (equivalent to WHERE). Put early to reduce data flowing through later stages.</li><li><code>$group</code>: group documents and apply accumulators (equivalent to GROUP BY). Uses _id for grouping key and $sum, $avg, $count, $max, $min, $push for aggregations.</li><li><code>$sort</code>: sort the result (equivalent to ORDER BY). Ascending: 1, descending: -1.</li><li><code>$project</code>: include/exclude/rename fields and add computed fields (equivalent to SELECT).</li><li><code>$limit</code> / <code>$skip</code>: pagination.</li><li><code>$unwind</code>: deconstructs array fields — one document per array element.</li><li><code>$lookup</code>: left join with another collection (equivalent to SQL LEFT JOIN).</li></ul>',
    visual: '<pre style="font-size:13px;line-height:1.8">  Collection                    SQL Equivalent\n  ─────────────                ───────────────────────────\n  $match: {city:"Mumbai"}   ↔  WHERE city = \'Mumbai\'\n     ↓\n  $group: {_id: "$category", ↔  GROUP BY category\n    total: {$sum: "$amount"}}    SUM(amount) AS total\n     ↓\n  $sort: {total: -1}         ↔  ORDER BY total DESC\n     ↓\n  $limit: 5                  ↔  LIMIT 5\n\n  Stages process documents sequentially — like assembly line</pre>',
    code: '// MongoDB Aggregation Pipeline examples\n// Run in mongosh or Python with PyMongo\n\n// Sample collection: orders\n// { city, category, amount, status, date }\n\n// ─── TOTAL REVENUE PER CITY ──────────────────────────\ndb.orders.aggregate([\n    // Stage 1: Filter only completed orders\n    { "$match": { "status": "completed" } },\n    \n    // Stage 2: Group by city, sum the amounts\n    { "$group": {\n        "_id": "$city",              // Group key\n        "total_revenue": { "$sum": "$amount" },\n        "order_count": { "$sum": 1 },\n        "avg_order": { "$avg": "$amount" }\n    }},\n    \n    // Stage 3: Sort by total revenue descending\n    { "$sort": { "total_revenue": -1 } },\n    \n    // Stage 4: Only top 5 cities\n    { "$limit": 5 },\n    \n    // Stage 5: Rename fields for cleaner output\n    { "$project": {\n        "_id": 0,                          // Hide _id\n        "city": "$_id",                    // Rename _id to city\n        "total_revenue": 1,\n        "order_count": 1,\n        "avg_order": { "$round": ["$avg_order", 2] }  // Round to 2dp\n    }}\n])\n\n// ─── $UNWIND — Flatten array field ──────────────────\n// Customer doc: { name: "Alice", orders: [{...}, {...}] }\n// $unwind creates one doc per order item\ndb.customers.aggregate([\n    { "$unwind": "$orders" },  // Split array into individual docs\n    { "$group": {\n        "_id": "$orders.product",\n        "total_sold": { "$sum": 1 }\n    }}\n])\n\n// ─── $LOOKUP — Join two collections ─────────────────\ndb.orders.aggregate([\n    { "$lookup": {\n        "from": "customers",          // Collection to join\n        "localField": "customer_id",  // Field in orders\n        "foreignField": "_id",        // Field in customers\n        "as": "customer_info"         // Name for joined array\n    }},\n    { "$unwind": "$customer_info" },  // Flatten the joined array\n    { "$project": {\n        "amount": 1,\n        "customer_name": "$customer_info.name",\n        "city": "$customer_info.city"\n    }}\n])',
    codeLanguage: 'python',
    analogy: '<p>The aggregation pipeline is like an assembly line in a car factory. Documents (car parts) enter at one end. Stage 1 ($match) is the quality control gate — only parts meeting spec go through. Stage 2 ($group) is the assembly station — parts are combined into subassemblies. Stage 3 ($sort) is the final inspection line — sorted by quality rating. Stage 4 ($limit) is the shipping dock — only the top 5 make today\'s shipment. $project is like the packaging station — repackaging the assembled car into the customer-facing format, hiding internal assembly details.</p>',
    interviewQA: [
      { q: 'What is the MongoDB aggregation pipeline?', a: 'The aggregation pipeline processes documents through sequential stages, each transforming the data before passing it to the next. Key stages: $match (filter, like WHERE), $group (aggregate, like GROUP BY with $sum/$avg), $sort (like ORDER BY), $project (select/reshape fields, like SELECT), $limit/$skip (pagination), $lookup (JOIN another collection). The pipeline is MongoDB\'s equivalent of SQL\'s analytic query capabilities.' },
      { q: 'What does $unwind do in MongoDB aggregation?', a: '$unwind deconstructs an array field — it creates one separate document for each element of the array. For example, if a customer document has "orders": [{...}, {...}], $unwind on "orders" produces two documents, each with a single order element. This is necessary before $group-ing on fields inside an array, similar to how you\'d normalize a SQL table before aggregating.' },
      { q: 'How does $lookup compare to a SQL JOIN?', a: '$lookup performs a left outer join between two MongoDB collections on specified fields. It adds a new array field containing all matching documents from the foreign collection. It\'s equivalent to SQL\'s LEFT JOIN. After $lookup, you typically $unwind the resulting array to work with individual matched documents. $lookup is less performant than SQL JOINs on indexed relational tables, which is why MongoDB is designed to embed related data to avoid it.' }
    ],
    recap: ['Pipeline: documents flow through stages, each transforms the data', '$match first: filter early to reduce data processed by later stages', '$group: group by _id + accumulate ($sum, $avg, $count, $max, $min, $push)', '$project: include/exclude/rename fields and add computed expressions', '$lookup: left join another collection; $unwind: flatten array fields'],
    related: [39, 41, 35]
  },
  {
    id: 41, moduleId: 4, moduleName: 'SQL & Databases',
    title: 'PyMongo — Python & MongoDB',
    summary: 'PyMongo is the official Python driver for MongoDB — it lets you connect, query, insert, and run aggregation pipelines from Python code using native Python dictionaries.',
    whyMatters: '<p>Data pipelines in Python commonly need to read from or write to MongoDB. PyMongo is the standard way to do this. Data science projects that collect data from APIs or scraping often store raw JSON in MongoDB before processing. Knowing PyMongo demonstrates full-stack data engineering capability.</p>',
    explanation: '<h3>Connecting to MongoDB</h3><p>Create a MongoClient with the connection string. For local development: <code>MongoClient("mongodb://localhost:27017/")</code>. For MongoDB Atlas (cloud): use the Atlas connection string with credentials. Access databases and collections with dot notation or dictionary syntax.</p><h3>CRUD in PyMongo</h3><p>All MongoDB operations translate directly: queries use Python dicts instead of JS objects. <code>find()</code> returns a cursor — iterate with for loop or convert to list. <code>find_one()</code> returns the first matching document as a dict (or None). Aggregation pipeline is a Python list of dicts.</p><h3>Working with Results</h3><p>Results are Python dictionaries. The _id field is a bson.ObjectId — convert to string with str() if needed. Convert to Pandas DataFrame with <code>pd.DataFrame(list(cursor))</code> for analysis.</p>',
    visual: '<pre style="font-size:13px;line-height:1.8">  Python Code → PyMongo → MongoDB\n\n  MongoClient     →   Connection\n  client[\'mydb\'] →   Database\n  db[\'customers\'] →  Collection\n\n  dict {\'name\': \'Alice\'} ←→ Document { name: "Alice" }\n  list [{...}, {...}]   ←→ insertMany() argument\n  cursor → iterate      ←→ find() result</pre>',
    code: '# PyMongo complete CRUD example\nfrom pymongo import MongoClient\nimport pandas as pd\nfrom datetime import datetime\n\n# ─── CONNECT ─────────────────────────────────────────\n# Local MongoDB\nclient = MongoClient("mongodb://localhost:27017/")\n\n# MongoDB Atlas (cloud) — replace with your connection string\n# client = MongoClient("mongodb+srv://user:pass@cluster.mongodb.net/")\n\n# Access database and collection\ndb = client["ecommerce"]           # database (created if not exists)\ncollection = db["customers"]       # collection (created if not exists)\n\nprint(f"Connected! Databases: {client.list_database_names()}")\n\n# ─── CREATE ──────────────────────────────────────────\n# Insert one document (Python dict)\ncustomer = {\n    "name": "Alice",\n    "city": "Mumbai",\n    "age": 22,\n    "email": "alice@example.com",\n    "created_at": datetime.now(),\n    "tags": ["premium", "active"]\n}\nresult = collection.insert_one(customer)\nprint(f"Inserted ID: {result.inserted_id}")\n\n# Insert many at once\ncustomers = [\n    {"name": "Bob", "city": "Delhi", "age": 25, "email": "bob@example.com"},\n    {"name": "Carol", "city": "Mumbai", "age": 28, "email": "carol@example.com"}\n]\nresult_many = collection.insert_many(customers)\nprint(f"Inserted {len(result_many.inserted_ids)} documents")\n\n# ─── READ ─────────────────────────────────────────────\n# Find one document\nalice = collection.find_one({"name": "Alice"})\nprint(alice)\nprint(str(alice["_id"]))  # Convert ObjectId to string\n\n# Find all in Mumbai, return cursor\ncursor = collection.find({"city": "Mumbai"}, {"name": 1, "age": 1, "_id": 0})\nfor doc in cursor:\n    print(doc)\n\n# Advanced query operators\nrich_young = collection.find({"age": {"$lt": 30}})\n\n# ─── UPDATE ───────────────────────────────────────────\n# Update one document\ncollection.update_one(\n    {"name": "Alice"},\n    {"$set": {"city": "Pune", "age": 23},\n     "$push": {"tags": "loyalty"}}  # Add to array\n)\n\n# Update many\ncollection.update_many(\n    {"city": "Delhi"},\n    {"$inc": {"age": 1}}  # Increment all Delhi customers age by 1\n)\n\n# ─── DELETE ───────────────────────────────────────────\ncollection.delete_one({"name": "Carol"})\ncollection.delete_many({"age": {"$gt": 60}})  # Delete all age > 60\n\n# ─── AGGREGATION ──────────────────────────────────────\npipeline = [\n    {"$match": {"city": "Mumbai"}},\n    {"$group": {"_id": "$city", "avg_age": {"$avg": "$age"},\n                "count": {"$sum": 1}}},\n    {"$sort": {"count": -1}}\n]\nresult = list(collection.aggregate(pipeline))\nprint(result)\n\n# ─── PANDAS INTEGRATION ───────────────────────────────\n# Convert MongoDB results to DataFrame for analysis\ndf = pd.DataFrame(list(collection.find({}, {"_id": 0})))\nprint(df.head())\n\nclient.close()  # Always close the connection',
    codeLanguage: 'python',
    analogy: '<p>PyMongo is like a translator who speaks both Python and MongoDB\'s language fluently. You write instructions in Python (using dictionaries and lists you already know), and PyMongo converts them into MongoDB\'s native query language. Getting data back is the same translation in reverse — MongoDB documents come back as Python dictionaries you can immediately use. It\'s like having a bilingual assistant: you think in Python, the assistant handles the MongoDB dialect automatically.</p>',
    interviewQA: [
      { q: 'How do you connect to MongoDB from Python and perform a basic query?', a: 'Install pymongo, then: from pymongo import MongoClient; client = MongoClient("mongodb://localhost:27017/"); db = client["dbname"]; collection = db["collectionname"]. Query with collection.find({"city": "Mumbai"}) which returns a cursor. Iterate with a for loop or convert to list. find_one() returns the first match as a Python dict or None.' },
      { q: 'How do you convert MongoDB query results to a Pandas DataFrame?', a: 'Convert the cursor to a list of dicts, then pass to pd.DataFrame(): df = pd.DataFrame(list(collection.find({}, {"_id": 0}))). The projection {"_id": 0} excludes the ObjectId field which can cause issues in DataFrames. If you need the _id, convert with str(): df["id"] = df["_id"].apply(str).' },
      { q: 'How do you run an aggregation pipeline from Python?', a: 'Pass the pipeline as a Python list of dicts to collection.aggregate(pipeline). The result is a cursor — convert to list for use. Example: pipeline = [{"$match": {...}}, {"$group": {...}}, {"$sort": {...}}]; result = list(collection.aggregate(pipeline)). Each stage is a Python dict using MongoDB operator keys (strings like "$match", "$group").' }
    ],
    recap: ['MongoClient("url") → db = client["name"] → col = db["name"]', 'find() returns cursor; find_one() returns dict; iterate cursor with for loop', 'insert_one(dict) / insert_many([list]) for creating documents', 'update_one(filter, {"$set": update_dict}) for modifying', 'pd.DataFrame(list(cursor)) converts MongoDB results to Pandas for analysis'],
    related: [39, 40, 38]
  },
  {
    id: 58, moduleId: 3, moduleName: 'Data Visualization',
    title: 'Plotly Interactive Charts',
    summary: 'Plotly creates web-ready, interactive charts (hover, zoom, pan, click) directly in Python — plotly.express provides a one-liner API similar to Seaborn but outputs interactive HTML instead of static images.',
    whyMatters: '<p>Static Matplotlib charts are fine for analysis notebooks, but stakeholders want interactive dashboards. Plotly is the industry standard for interactive data visualization in Python. It powers Dash (Python dashboard framework) and integrates directly with Jupyter. Interviewers in data scientist roles increasingly ask about interactive visualization.</p>',
    explanation: '<h3>Plotly Express vs Plotly Graph Objects</h3><p><code>plotly.express</code> (px) is the high-level API — one-liner chart creation similar to Seaborn. <code>plotly.graph_objects</code> (go) is the low-level API for full customization and complex multi-trace figures. Start with px; switch to go when you need fine-grained control.</p><h3>Key Interactivity Features</h3><ul><li><strong>Hover tooltips</strong>: hover over data points to see values, labels, and custom text</li><li><strong>Zoom &amp; Pan</strong>: click and drag to zoom into regions of interest</li><li><strong>Legends as filters</strong>: click legend items to show/hide specific series</li><li><strong>Animation frames</strong>: show how data evolves over time with a play button</li></ul><h3>Common Chart Types in px</h3><ul><li><code>px.bar()</code>, <code>px.line()</code>, <code>px.scatter()</code> — standard equivalents to Matplotlib</li><li><code>px.histogram()</code>, <code>px.box()</code>, <code>px.violin()</code> — distribution charts</li><li><code>px.choropleth()</code> — geographic maps</li><li><code>px.sunburst()</code>, <code>px.treemap()</code> — hierarchical data</li></ul><h3>Matplotlib vs Seaborn vs Plotly</h3><p><strong>Matplotlib</strong>: low-level, full control, static. <strong>Seaborn</strong>: statistical charts, beautiful defaults, static. <strong>Plotly</strong>: interactive HTML output, web-ready, powers dashboards. Use Plotly when the output will be shared with non-technical stakeholders or embedded in a web app.</p>',
    visual: '<pre style="font-size:13px;line-height:1.7">  Matplotlib / Seaborn:         Plotly:\n  ┌──────────────────────┐      ┌──────────────────────────────┐\n  │ Static PNG/SVG image │      │ Interactive HTML widget       │\n  │ Good for: papers,    │      │ Hover → shows values         │\n  │   reports, notebooks │      │ Click legend → filter series │\n  │ No interactivity     │      │ Scroll/drag → zoom &amp; pan     │\n  └──────────────────────┘      │ Export to PNG or save as HTML│\n                                └──────────────────────────────┘\n  Plotly Dash = Plotly charts + Flask web server = full dashboard app</pre>',
    code: '# pip install plotly\nimport plotly.express as px\nimport plotly.graph_objects as go\nimport pandas as pd\nimport numpy as np\n\nnp.random.seed(42)\ndf = pd.DataFrame({\n    \'month\': pd.date_range(\'2024-01\', periods=12, freq=\'MS\'),\n    \'sales\': [120, 140, 110, 160, 180, 200, 190, 210, 175, 220, 250, 300],\n    \'region\': [\'North\',\'North\',\'North\',\'South\',\'South\',\'South\',\n                \'East\',\'East\',\'East\',\'West\',\'West\',\'West\'],\n    \'profit\': np.random.uniform(10, 50, 12)\n})\n\n# --- LINE CHART (interactive, with hover tooltip) ---\nfig = px.line(\n    df, x=\'month\', y=\'sales\', color=\'region\',\n    title=\'Monthly Sales by Region (Interactive)\',\n    markers=True,\n    hover_data={\'profit\': \':.2f\'}\n)\nfig.update_layout(hovermode=\'x unified\')\nfig.show()\n\n# --- BAR CHART (grouped) ---\nfig3 = px.bar(\n    df, x=\'region\', y=\'sales\', color=\'month\',\n    barmode=\'group\', title=\'Sales by Region\'\n)\nfig3.show()\n\n# --- SCATTER with bubble size ---\nfig2 = px.scatter(\n    df, x=\'month\', y=\'sales\',\n    size=\'profit\', color=\'region\',\n    title=\'Sales vs Month (bubble = profit)\'\n)\nfig2.show()\n\n# --- LOW-LEVEL full control ---\nfig4 = go.Figure()\nfig4.add_trace(go.Scatter(\n    x=df[\'month\'], y=df[\'sales\'],\n    mode=\'lines+markers\',\n    line=dict(color=\'#e94560\', width=3)\n))\nfig4.update_layout(template=\'plotly_dark\', title=\'Dark Theme Chart\')\nfig4.show()\n\n# Save as shareable HTML (no Python needed to open!)\nfig.write_html(\'sales_chart.html\')',
    codeLanguage: 'python',
    analogy: '<p>Matplotlib is like a detailed pencil drawing — precise and reproducible, but static on paper. Seaborn adds pre-made artistic templates. Plotly is like converting that drawing into an interactive digital display — viewers can zoom into any region, click layers on and off, hover to reveal data values, and export specific views. For a business presentation, a Plotly chart is far more engaging and self-service for non-technical stakeholders than a static PNG.</p>',
    interviewQA: [
      { q: 'What is the difference between Plotly Express and Plotly Graph Objects?', a: 'Plotly Express (px) is a high-level wrapper that creates common chart types with one line of code — similar to how Seaborn wraps Matplotlib. It is ideal for rapid visualization. Plotly Graph Objects (go) is the low-level API that gives full control over every trace, layout, and annotation. Use px for quick EDA and standard charts; use go when you need custom multi-trace figures or precise control over chart elements.' },
      { q: 'When would you choose Plotly over Matplotlib/Seaborn?', a: 'Choose Plotly when: (1) The output will be shared with non-technical stakeholders who benefit from hover tooltips and zoom, (2) Building a dashboard (Plotly Dash), (3) Embedding charts in a web application, (4) Needing time-based animations or geographic maps. Use Matplotlib/Seaborn for static publication-ready plots, academic papers, or when PNG/SVG output is required.' },
      { q: 'How do you save a Plotly chart to share with someone without Python?', a: 'Use fig.write_html("chart.html") to save a self-contained HTML file. It embeds the full Plotly JavaScript library and data — opens in any modern web browser without Python or libraries. You can also export a static image with fig.write_image("chart.png") (requires kaleido package).' }
    ],
    recap: ['Plotly = interactive HTML charts (hover, zoom, pan, filter by legend)', 'plotly.express: one-liner API like Seaborn but interactive', 'plotly.graph_objects: low-level for full customization', 'fig.show() opens in browser; fig.write_html() saves shareable HTML', 'Plotly Dash = Plotly + Flask = full Python web dashboard application'],
    related: [26, 27, 28]
  },
  {
    id: 59, moduleId: 4, moduleName: 'SQL & Databases',
    title: 'EXPLAIN & Query Optimization',
    summary: 'EXPLAIN (or EXPLAIN ANALYZE) reveals the query execution plan — showing whether indexes are used, where sequential scans occur, and what each operation costs, enabling targeted optimization.',
    whyMatters: '<p>Writing correct SQL is one skill; writing <em>fast</em> SQL is another. In data engineering and analytics interviews, candidates are asked "Your query is slow on 100M rows — how do you diagnose it?" EXPLAIN is the answer. Understanding indexes, query plans, and optimization patterns is a senior-level SQL skill.</p>',
    explanation: '<h3>What is a Query Execution Plan?</h3><p>When you run SQL, the database engine generates a <strong>query execution plan</strong> showing how it will retrieve, filter, join, and aggregate data. EXPLAIN shows this plan before execution; EXPLAIN ANALYZE runs it and shows actual timings.</p><h3>Key Terms in the Plan</h3><ul><li><strong>Seq Scan</strong>: Sequential scan — reads every row in the table. Slow on large tables. Indicates a missing index.</li><li><strong>Index Scan</strong>: Uses an index to jump directly to relevant rows. Fast.</li><li><strong>Cost</strong>: Estimated cost in arbitrary units. <code>cost=0.00..10.00</code> means start-up cost 0, total cost 10.</li><li><strong>Rows</strong>: Estimated rows the operation processes.</li></ul><h3>Common Optimization Techniques</h3><ul><li>Add an <strong>index</strong> on columns used in WHERE, JOIN, or ORDER BY</li><li><strong>SELECT only needed columns</strong> — avoid SELECT *</li><li><strong>Filter early</strong> — move WHERE clauses to subqueries or CTEs before joining</li><li><strong>Avoid functions on indexed columns</strong> in WHERE — <code>WHERE YEAR(date) = 2024</code> defeats the index; use range conditions instead</li></ul>',
    visual: '<pre style="font-size:13px;line-height:1.7">  EXPLAIN SELECT * FROM orders WHERE customer_id = 42;\n\n  → Without index:          → With index on customer_id:\n  ┌─────────────────────┐   ┌──────────────────────────────┐\n  │ Seq Scan on orders  │   │ Index Scan on orders         │\n  │ Filter: cust_id=42  │   │ Index Cond: cust_id = 42     │\n  │ Rows: 10,000,000    │   │ Rows: 15                     │\n  │ Cost: 0..185432.00  │   │ Cost: 0..8.44                │\n  └─────────────────────┘   └──────────────────────────────┘\n  Reads ALL 10M rows! ❌      Reads only 15 rows ✅ (22,000x faster)</pre>',
    code: '-- PostgreSQL query optimization examples\n\n-- 1. EXPLAIN: show plan WITHOUT executing\nEXPLAIN\nSELECT o.order_id, c.name, o.amount\nFROM orders o\nJOIN customers c ON o.customer_id = c.id\nWHERE o.status = \'completed\'\nAND o.created_at >= \'2024-01-01\';\n-- Look for: Seq Scan on big tables, missing index\n\n-- 2. EXPLAIN ANALYZE: run and show ACTUAL timings\nEXPLAIN ANALYZE\nSELECT * FROM orders WHERE customer_id = 42;\n-- Shows: actual time=0.05ms rows=15 (with index)\n-- vs:    actual time=892ms rows=15  (seq scan)\n\n-- 3. Add indexes to fix Seq Scans\nCREATE INDEX idx_orders_customer ON orders(customer_id);\nCREATE INDEX idx_orders_status_date ON orders(status, created_at);\n\n-- 4. BAD: function on indexed column defeats the index\nSELECT * FROM orders WHERE EXTRACT(YEAR FROM created_at) = 2024;\n-- GOOD: use range condition — uses the index\nSELECT * FROM orders\nWHERE created_at >= \'2024-01-01\' AND created_at < \'2025-01-01\';\n\n-- 5. SELECT only needed columns\n-- BAD\nSELECT * FROM orders WHERE status = \'completed\';\n-- GOOD\nSELECT order_id, amount FROM orders WHERE status = \'completed\';\n\n-- 6. Filter BEFORE joining using CTEs\n-- GOOD: filter orders first, then join fewer rows\nWITH completed AS (\n    SELECT * FROM orders WHERE status = \'completed\'\n)\nSELECT co.order_id, c.name\nFROM completed co\nJOIN customers c ON co.customer_id = c.id;',
    codeLanguage: 'sql',
    analogy: '<p>EXPLAIN is like asking a GPS to show its planned route before you start driving. Without it, you only realize mid-journey that it routed through a traffic jam (sequential scan on 10 million rows). With EXPLAIN, you see the full plan, spot the bottleneck, and add an index ("highway bypass") before committing to the full trip. EXPLAIN ANALYZE adds real-time GPS tracking — it shows the planned route AND the actual elapsed time for every step.</p>',
    interviewQA: [
      { q: 'What is the difference between EXPLAIN and EXPLAIN ANALYZE?', a: 'EXPLAIN shows the query execution plan estimated by the planner (costs, rows, join methods) WITHOUT running the query. EXPLAIN ANALYZE actually executes the query and shows real timing data alongside the plan. Use EXPLAIN to check if indexes will be used; use EXPLAIN ANALYZE to measure actual performance bottlenecks. Note: EXPLAIN ANALYZE modifies data if the query has side effects — wrap in a transaction and ROLLBACK to be safe.' },
      { q: 'What does a Seq Scan in a query plan indicate?', a: 'Seq Scan (Sequential Scan) means the database reads every single row in the table to find matching rows. On large tables, this is very slow. A Seq Scan typically indicates a missing index on the columns in the WHERE clause. Fix: CREATE INDEX on the filtered columns. If a Seq Scan appears on a very small table (< few thousand rows), it may be faster than an index scan and is normal.' },
      { q: 'Why does using a function on a column in WHERE prevent index usage?', a: 'Indexes store the raw column values. When you apply a function like YEAR(created_at) in a WHERE clause, the database must compute the result for every row before filtering — it cannot use the pre-built index on raw values. Fix: rewrite the condition using range operators on the original column: WHERE created_at >= \'2024-01-01\' instead of WHERE YEAR(created_at) = 2024.' }
    ],
    recap: ['EXPLAIN shows estimated plan; EXPLAIN ANALYZE shows actual timings', 'Seq Scan = reading every row — bad on large tables, indicates missing index', 'Create indexes on columns in WHERE, JOIN ON, and ORDER BY clauses', 'Avoid functions on indexed columns in WHERE — defeats index lookup', 'Filter early using CTEs or subqueries before expensive JOINs'],
    related: [36, 37, 60]
  },
  {
    id: 60, moduleId: 4, moduleName: 'SQL & Databases',
    title: 'NULL Handling in SQL',
    summary: 'NULL in SQL means "unknown" — comparisons with NULL always return NULL; use IS NULL / IS NOT NULL to filter, COALESCE to provide fallback values, and NULLIF to prevent division-by-zero errors.',
    whyMatters: '<p>NULL handling is a constant source of SQL bugs. Comparisons like NULL = NULL return NULL (not TRUE), NULLs are excluded from aggregates silently, and JOINs behave unexpectedly with NULL keys. Almost every real-world dataset has missing values, making NULL handling a guaranteed interview topic.</p>',
    explanation: '<h3>NULL Semantics — Three-Valued Logic</h3><p>SQL uses three-valued logic: TRUE, FALSE, and NULL (unknown). The critical rule: <strong>any comparison with NULL returns NULL, not TRUE or FALSE</strong>. This means <code>NULL = NULL</code> is NULL (not TRUE), <code>NULL != 5</code> is NULL. Only <code>IS NULL</code> and <code>IS NOT NULL</code> correctly test for NULL.</p><h3>NULL in Aggregations</h3><p>Most aggregate functions (SUM, AVG, COUNT, MIN, MAX) silently ignore NULLs. <code>COUNT(*)</code> counts all rows; <code>COUNT(col)</code> counts only non-NULL values. <code>AVG(salary)</code> divides only by the count of non-NULL salaries.</p><h3>COALESCE — Fallback Values</h3><p><code>COALESCE(expr1, expr2, ...)</code> returns the first non-NULL value in the list. Use it to substitute defaults: <code>COALESCE(discount, 0)</code> returns 0 if discount is NULL.</p><h3>NULLIF — Creating NULLs Conditionally</h3><p><code>NULLIF(expr1, expr2)</code> returns NULL if expr1 = expr2, otherwise returns expr1. Classic use: prevent division-by-zero — <code>sales / NULLIF(units, 0)</code> returns NULL instead of crashing when units is 0.</p>',
    visual: '<pre style="font-size:13px;line-height:1.7">  NULL Comparison Pitfalls:\n  WHERE salary = NULL    → 0 rows! (NULL = NULL is NULL, not TRUE)\n  WHERE salary IS NULL   → correct ✅\n  WHERE salary != NULL   → 0 rows! Use IS NOT NULL ✅\n\n  Aggregation:\n  COUNT(*)        → counts ALL rows (including NULL salary)\n  COUNT(salary)   → counts only NON-NULL salary rows\n  AVG(salary)     → avg of non-NULL rows only (denominator shrinks!)\n\n  COALESCE: COALESCE(discount, 0)  → 0 if discount is NULL\n  NULLIF:   NULLIF(units, 0)       → NULL if units=0 (safe division)</pre>',
    code: '-- NULL Handling in SQL\n-- Setup\nCREATE TABLE sales (\n    id INT, rep VARCHAR(50), amount DECIMAL,\n    discount DECIMAL, units INT\n);\nINSERT INTO sales VALUES\n(1, \'Alice\', 500, 50, 10),\n(2, \'Bob\',   300, NULL, 5),\n(3, \'Carol\', 700, 70,  0),\n(4, \'Dave\',  NULL, NULL, 3);\n\n-- 1. IS NULL / IS NOT NULL\nSELECT * FROM sales WHERE discount IS NULL;      -- Bob, Dave\nSELECT * FROM sales WHERE discount IS NOT NULL;  -- Alice, Carol\n-- NEVER use: WHERE discount = NULL  (returns 0 rows!)\n\n-- 2. Aggregation with NULLs\nSELECT\n    COUNT(*)        AS total_rows,   -- 4\n    COUNT(amount)   AS non_null_amt, -- 3 (Dave NULL excluded)\n    SUM(discount)   AS total_disc,   -- 120 (NULLs ignored)\n    AVG(discount)   AS avg_disc      -- 60.00 (120/2, not /4!)\nFROM sales;\n\n-- 3. COALESCE — replace NULL with a default\nSELECT\n    rep,\n    COALESCE(discount, 0) AS discount_safe,\n    amount - COALESCE(discount, 0) AS net_sale\nFROM sales;\n\n-- Chain multiple fallbacks\nSELECT COALESCE(NULL, NULL, \'third\');  -- Returns \'third\'\n\n-- 4. NULLIF — prevent division by zero\nSELECT\n    rep,\n    amount / NULLIF(units, 0) AS revenue_per_unit  -- NULL for Carol\nFROM sales;\n\n-- 5. NULL in CASE WHEN\nSELECT rep,\n    CASE\n        WHEN discount IS NULL THEN \'No Discount\'\n        WHEN discount > 60   THEN \'High Discount\'\n        ELSE \'Low Discount\'\n    END AS category\nFROM sales;',
    codeLanguage: 'sql',
    analogy: '<p>NULL in SQL is like a box with a question mark on it. You cannot say "this mystery box equals another mystery box" — you don\'t know what\'s inside either. To check if a box is a mystery, ask "IS NULL?" COALESCE is a backup plan: "open this box, but if it\'s a mystery box, use this default item instead." NULLIF is a safety valve: "calculate this, but if the denominator is zero, return a mystery box instead of crashing."</p>',
    interviewQA: [
      { q: 'Why does WHERE column = NULL never return rows in SQL?', a: 'Because NULL represents "unknown," any comparison involving NULL evaluates to NULL (not TRUE or FALSE) in SQL\'s three-valued logic. The WHERE clause only keeps rows where the condition is TRUE. Since NULL = NULL evaluates to NULL, no rows pass. Use WHERE column IS NULL instead, which uses the SQL IS operator designed specifically to check for the NULL state.' },
      { q: 'What is the difference between COUNT(*) and COUNT(column)?', a: 'COUNT(*) counts all rows including those where the column is NULL. COUNT(column) counts only rows where that column is NOT NULL — it silently excludes NULLs. If 40% of rows have NULL in the salary column, COUNT(*) and COUNT(salary) return very different numbers.' },
      { q: 'How do you use COALESCE and NULLIF to safely calculate a percentage?', a: 'Use COALESCE to handle a NULL numerator and NULLIF to prevent division-by-zero: SELECT COALESCE(returned_orders, 0) * 100.0 / NULLIF(total_orders, 0) AS return_rate. COALESCE replaces NULL returned orders with 0. NULLIF converts total_orders=0 to NULL, turning the division into NULL (safe) instead of a division-by-zero error.' }
    ],
    recap: ['NULL = unknown; NULL = NULL is NULL (not TRUE); use IS NULL', 'COUNT(*) counts all rows; COUNT(col) excludes NULLs in that column', 'AVG/SUM ignore NULLs — AVG denominator = count of non-NULL rows only', 'COALESCE(col, default) returns first non-NULL value in list', 'NULLIF(expr, 0) returns NULL if expr=0 — prevents division-by-zero'],
    related: [36, 37, 59]
  }
,
  {
    id: 50, moduleId: 3, moduleName: 'Visualization & BI',
    title: 'Dashboard Design Principles',
    summary: 'Effective dashboards prioritize the most important metrics, use appropriate chart types, and avoid visual clutter to drive fast decision-making.',
    whyMatters: '<p>A perfect machine learning model is useless if stakeholders cannot understand its output. Dashboard design is heavily tested in product data science interviews to ensure you can communicate insights effectively.</p>',
    explanation: '<h3>The "Z-Pattern" of Reading</h3><p>Users scan screens in a Z-shape (top-left to bottom-right). Place your most critical, high-level KPIs (Key Performance Indicators) at the top left. Place detailed tables at the bottom.</p><h3>Data-to-Ink Ratio</h3><p>Edward Tufte\'s principle: remove any ink (pixels) that does not present data. Remove heavy gridlines, unnecessary borders, 3D effects, and redundant labels. Less is more.</p><h3>Choosing the Right Chart</h3><ul><li><strong>Trend over time:</strong> Line chart</li><li><strong>Comparison across categories:</strong> Bar chart (horizontal if many labels)</li><li><strong>Composition:</strong> Stacked bar or Treemap (avoid pie charts for >3 categories)</li><li><strong>Relationship:</strong> Scatter plot</li></ul>',
    visual: '<div class="mermaid">\ngraph TD;\n  A[KPI 1] --> B[KPI 2];\n  B --> C[KPI 3];\n  C --> D[Trend Chart];\n  D --> E[Bar Chart];\n  E --> F[Detail Table];\n</div>',
    code: '# No specific code for this principle, applies across all BI tools (Tableau, PowerBI, Plotly)',
    codeLanguage: 'text',
    analogy: '<p>A good dashboard is like a car dashboard. You immediately see the most critical info (speedometer, fuel) at a glance without reading text. Secondary info (radio station) is smaller. If a car dashboard was a spreadsheet of engine stats, you would crash.</p>',
    commonMistake: 'Putting too many charts on a single dashboard, leading to information overload.', proTip: 'If a chart doesn\'t directly answer a business question or prompt an action, remove it.',
    interviewQA: [
      { q: 'Why are pie charts generally discouraged by data visualization experts?', a: 'Humans are poor at comparing angles and areas, making it hard to discern slight differences in pie slices. Bar charts use length, which the human eye compares with high precision.' }
    ],
    recap: ['Use the Z-pattern: important KPIs top-left', 'Maximize data-to-ink ratio (remove clutter)', 'Avoid pie charts for complex comparisons', 'Every chart must drive an action or answer a specific question'],
    related: [24]
  }
];

const QUESTIONS_M3 = [
  {
    moduleId: 3, difficulty: "easy",
    question: "Which type of chart is best suited for showing trends over continuous intervals, such as time?",
    options: ["Bar chart", "Pie chart", "Line chart", "Scatter plot"],
    correct: 2,
    explanation: "Line charts are ideal for displaying trends and continuous developments over time, as they connect points sequentially."
  },
  {
    moduleId: 3, difficulty: "easy",
    question: "What is a box plot primarily used to visualize?",
    options: [
      "The linear relationship between two variables",
      "The summary statistics (median, quartiles, outliers) and distribution of a continuous variable",
      "The frequency count of categorical values",
      "The layout of a business dashboard"
    ],
    correct: 1,
    explanation: "A box plot (box-and-whisker plot) displays the distribution of data based on a five-number summary: minimum, Q1, median, Q3, and maximum, highlighting outliers."
  },
  {
    moduleId: 3, difficulty: "easy",
    question: "Which library is a high-level statistical data visualization library built on top of Matplotlib in Python?",
    options: ["Pandas", "Scipy", "Seaborn", "NumPy"],
    correct: 2,
    explanation: "Seaborn is built on top of Matplotlib and integrates closely with Pandas data structures, providing beautiful default styles and statistical charts."
  },
  {
    moduleId: 3, difficulty: "easy",
    question: "What does the diagonal of a correlation matrix heatmap always show?",
    options: [
      "Perfect negative correlations (-1.0)",
      "Perfect positive correlation (1.0) because each variable is correlated with itself",
      "Average outlier counts",
      "Missing value percentages"
    ],
    correct: 1,
    explanation: "The diagonal represents the correlation of each variable with itself (e.g. correlation between Age and Age), which is always 1.0."
  },
  {
    moduleId: 3, difficulty: "easy",
    question: "In Power BI, what is DAX used for?",
    options: [
      "To connect to database servers",
      "To write data cleaning scripts in Power Query",
      "To write formulas for calculated columns and dynamic measures",
      "To host reports in the cloud"
    ],
    correct: 2,
    explanation: "DAX (Data Analysis Expressions) is the formula language in Power BI used to define calculations, custom columns, and aggregated measures."
  },
  {
    moduleId: 3, difficulty: "easy",
    question: "In Tableau, what is the difference between Dimensions and Measures?",
    options: [
      "Dimensions are numeric values; Measures are categorical labels",
      "Dimensions are categorical or qualitative fields; Measures are quantitative, numerical values that can be aggregated",
      "Dimensions are only dates; Measures are all other fields",
      "There is no difference"
    ],
    correct: 1,
    explanation: "Dimensions represent qualitative/categorical details (like Region, Category), while Measures are quantitative variables (like Sales, Profit) that you can sum or average."
  },
  {
    moduleId: 3, difficulty: "easy",
    question: "According to dashboard design principles, what is the ideal maximum number of KPIs to display on a summary screen?",
    options: ["1-2 KPIs", "5-7 KPIs", "15-20 KPIs", "As many as possible"],
    correct: 1,
    explanation: "Displaying too many KPIs dilutes user attention. Best practice is to focus on 5-7 key metrics with clear context."
  },
  {
    moduleId: 3, difficulty: "medium",
    question: "What is the difference between a histogram and a bar chart?",
    options: [
      "Histograms compare categories; bar charts show distributions",
      "Histograms display continuous numerical data grouped into bins with no spaces between bars; bar charts compare discrete categories with spaces between bars",
      "Histograms only show positive values; bar charts show any values",
      "They are identical"
    ],
    correct: 1,
    explanation: "Histograms show distributions of continuous data (where the width of the bar represents the bin range). Bar charts compare discrete categorical values."
  },
  {
    moduleId: 3, difficulty: "medium",
    question: "In Matplotlib, what does the command plt.subplots(2, 3) return?",
    options: [
      "A single figure object only",
      "A tuple containing a Figure object and a 2D array of 6 Axes objects",
      "A list of 6 separate image files",
      "An array of coordinate points"
    ],
    correct: 1,
    explanation: "plt.subplots(rows, cols) returns a tuple (fig, ax) where ax is a NumPy array containing the Axes objects for each subplot in the grid."
  },
  {
    moduleId: 3, difficulty: "medium",
    question: "What is a major advantage of a violin plot over a box plot?",
    options: [
      "A violin plot is faster to generate",
      "A violin plot displays the probability density of the data, revealing bimodal or multimodal distributions that are hidden in a box plot",
      "A violin plot does not show outliers",
      "A violin plot uses fewer colors"
    ],
    correct: 1,
    explanation: "A box plot only shows summary statistics (like median/IQR), which can look identical for different distribution shapes. A violin plot adds a kernel density estimation, showing the full shape."
  },
  {
    moduleId: 3, difficulty: "medium",
    question: "What does setting sharex=True accomplish in Matplotlib subplots?",
    options: [
      "It makes all subplots share the same x-axis labels and scales, linking their zoom and pan movements",
      "It exports the subplots to a shared folder",
      "It displays the legend on the x-axis",
      "It rotates the subplots by 90 degrees"
    ],
    correct: 0,
    explanation: "sharex=True links the x-axis limits of all subplots in the figure, which is extremely useful for aligning time series on the same scale."
  },
  {
    moduleId: 3, difficulty: "medium",
    question: "What is the 'star schema' in data modeling for business intelligence?",
    options: [
      "A database model where tables are arranged in a circular shape",
      "A central fact table containing metrics/keys, connected to multiple radial dimension tables containing descriptions",
      "A model that only uses primary keys without foreign keys",
      "An unstructured data format"
    ],
    correct: 1,
    explanation: "The star schema is the standard model structure for BI, featuring a central fact table (e.g. Sales) joined to dimension tables (e.g. Customer, Date) in a one-to-many relationship."
  },
  {
    moduleId: 3, difficulty: "medium",
    question: "In Tableau, what does the 'Marks Card' control?",
    options: [
      "The query performance settings",
      "The visual encoding of data points (Color, Size, Label, Detail, Tooltip)",
      "The data source connections",
      "The dashboard sheets layout grid"
    ],
    correct: 1,
    explanation: "The Marks Card is Tableau's visual encoding hub, letting you map fields to visual properties like color, size, text labels, detail levels, and hover tooltips."
  },
  {
    moduleId: 3, difficulty: "medium",
    question: "What is a 'LOD (Level of Detail)' expression in Tableau used for?",
    options: [
      "To change the resolution of dashboard images",
      "To run aggregations at a specific granularity (FIXED, INCLUDE, EXCLUDE) independent of the view's current aggregation level",
      "To connect to cloud databases",
      "To sort a table automatically"
    ],
    correct: 1,
    explanation: "LOD expressions allow you to compute values at a different level of detail than what is currently shown on the canvas (e.g., calculating total sales per customer in a product-level view)."
  },
  {
    moduleId: 3, difficulty: "medium",
    question: "Why should pie charts generally be avoided for comparing more than 3-4 categories?",
    options: [
      "Pie charts do not support colors",
      "Humans are poor at judging and comparing angles and area sizes, making it difficult to distinguish differences between slices of similar sizes",
      "Pie charts cannot be exported to PDF",
      "Pie charts only work with integer values"
    ],
    correct: 1,
    explanation: "Humans easily compare lengths (bar charts) but struggle to compare angles or areas (pie charts). When many slices exist, a pie chart becomes unreadable."
  },
  {
    moduleId: 3, difficulty: "hard",
    question: "Which seaborn function creates a grid of pairwise scatter plots for all numerical variables in a DataFrame?",
    options: ["sns.heatmap()", "sns.pairplot()", "sns.jointplot()", "sns.catplot()"],
    correct: 1,
    explanation: "sns.pairplot() generates a matrix grid of scatter plots for every pair of numeric columns, along with histograms or KDE curves on the diagonal."
  },
  {
    moduleId: 3, difficulty: "hard",
    question: "What is the difference between a Calculated Column and a Measure in Power BI DAX?",
    options: [
      "Calculated columns are dynamic; measures are static",
      "Calculated columns are computed row-by-row and stored in the table (consuming RAM); measures are calculated dynamically based on user filters (consuming CPU on-the-fly)",
      "Calculated columns are written in SQL; measures are written in Python",
      "There is no difference"
    ],
    correct: 1,
    explanation: "Calculated columns are evaluated during data refresh and stored in memory. Measures are evaluated dynamically on-the-fly when visuals are rendered, depending on active report filters."
  },
  {
    moduleId: 3, difficulty: "hard",
    question: "What is the purpose of the CALCULATE() function in DAX?",
    options: [
      "To run basic arithmetic operations",
      "To evaluate an expression under a modified filter context, overriding visual filters",
      "To count the number of columns in a model",
      "To format date strings"
    ],
    correct: 1,
    explanation: "CALCULATE() is the central DAX function. It alters the filter context (e.g. forcing a query to only look at region 'East') and runs the aggregation."
  },
  {
    moduleId: 3, difficulty: "hard",
    question: "In data visualization, what is the 'F-Pattern' and how does it affect layout design?",
    options: [
      "A pattern showing how fast charts load on mobile screens",
      "A reading pattern where users scan screens from top-left to right, then down, then left-to-right, making the top-left the most valuable real estate for critical KPIs",
      "A pattern of plotting math functions",
      "An outline of a bar chart"
    ],
    correct: 1,
    explanation: "Eye-tracking studies show users read digital dashboards in an 'F' shape. Placing key summary cards top-left and details bottom-right matches this reading flow."
  },
  {
    moduleId: 3, difficulty: "hard",
    question: "Why do we mask the upper triangle of a correlation matrix heatmap?",
    options: [
      "The upper triangle contains mathematical errors",
      "The correlation matrix is symmetric, so showing both triangles displays redundant duplicate information, cluttering the visual",
      "Seaborn does not support the upper triangle",
      "To hide negative correlations"
    ],
    correct: 1,
    explanation: "Because corr(A,B) = corr(B,A), the matrix is mirrored across the diagonal. Masking the upper half creates a cleaner, less cluttered visual."
  },
  {
    moduleId: 3, difficulty: "hard",
    question: "What does the Seaborn parameter split=True do inside violinplot()?",
    options: [
      "It splits the chart into two separate image files",
      "It draws half-violins for each of the two hue categories on either side of the center line, allowing direct shape comparison within the same category space",
      "It splits the DataFrame into train and test sets",
      "It separates outliers into different colors"
    ],
    correct: 1,
    explanation: "When you have a binary hue variable (e.g., Male/Female), setting split=True merges the two distribution halves into one violin, saving space and making comparisons easier."
  },
  {
    moduleId: 3, difficulty: "hard",
    question: "What is the purpose of the FIXED Level of Detail (LOD) expression in Tableau?",
    options: [
      "It fixes the position of a chart on the dashboard",
      "It computes aggregations using only the specified dimensions, completely ignoring view-level dimensions and filters",
      "It locks the data source from edits",
      "It fixes a calculation to numeric types only"
    ],
    correct: 1,
    explanation: "A FIXED LOD expression calculates values using only the specified dimensions in the formula, regardless of what dimensions or filters are in the active worksheet view."
  },
  {
    moduleId: 3, difficulty: "hard",
    question: "What is a 'diverging color palette' and when should it be used?",
    options: [
      "A palette with random colors used for nominal values",
      "A palette that highlights a single category",
      "A palette with two contrasting colors at the extremes and a neutral color in the middle, used to highlight deviation from a central baseline (like profit/loss or temperature)",
      "A palette using only shades of gray"
    ],
    correct: 2,
    explanation: "Diverging palettes use dark/saturated colors at both ends (e.g., deep blue for cold, deep red for hot) and light/neutral colors in the center. Use them when values have a logical zero midpoint."
  },
  {
    moduleId: 3, difficulty: "hard",
    question: "In Excel/Power BI, what is the key difference between Power Query and DAX?",
    options: [
      "Power Query is for coding; DAX is drag-and-drop",
      "Power Query is the ETL tool used to clean and transform data during loading; DAX is the analytical modeling language used to write metrics once data is loaded",
      "Power Query only handles Excel files; DAX handles SQL",
      "There is no difference"
    ],
    correct: 1,
    explanation: "Power Query handles the 'Extract and Transform' phase of ETL (using M language), cleaning tables. DAX is used afterwards to model and query the loaded tables."
  },
  {
    moduleId: 3, difficulty: "hard",
    question: "Which chart type is best for showing the correlation between two continuous variables?",
    options: ["Histogram", "Line chart", "Scatter plot", "Box plot"],
    correct: 2,
    explanation: "A scatter plot plots coordinates (X, Y) for two continuous variables, making it the standard choice for visualizing joint distribution and correlation."
  }
];

const QUESTIONS_M4 = [
  {
    moduleId: 4, difficulty: "easy",
    question: "Which SQL JOIN returns only the rows where the join condition is met in BOTH tables?",
    options: ["LEFT JOIN", "RIGHT JOIN", "INNER JOIN", "FULL OUTER JOIN"],
    correct: 2,
    explanation: "INNER JOIN returns only matching rows. Non-matching rows from both tables are filtered out."
  },
  {
    moduleId: 4, difficulty: "easy",
    question: "What does a LEFT JOIN do?",
    options: [
      "Returns only non-matching rows from the left table",
      "Returns all rows from the left table, and the matched rows from the right table (with NULLs where there is no match)",
      "Keeps only rows that exist in the right table",
      "Performs a cross product of both tables"
    ],
    correct: 1,
    explanation: "LEFT JOIN preserves all records from the left table. If there is no match in the right table, right-side columns are filled with NULL."
  },
  {
    moduleId: 4, difficulty: "easy",
    question: "What is a subquery in SQL?",
    options: [
      "A query that runs in a background thread",
      "A SELECT statement nested inside another SQL query (in SELECT, FROM, or WHERE clauses)",
      "A database backup command",
      "An index creation query"
    ],
    correct: 1,
    explanation: "A subquery is a nested SELECT query inside an outer SELECT, INSERT, UPDATE, or DELETE query, providing intermediate values."
  },
  {
    moduleId: 4, difficulty: "easy",
    question: "Which clause is used to define a Common Table Expression (CTE) in SQL?",
    options: ["USING", "WITH", "AS", "DECLARE"],
    correct: 1,
    explanation: "CTEs are defined using the 'WITH' clause at the beginning of the SQL query: WITH cte_name AS (SELECT...)."
  },
  {
    moduleId: 4, difficulty: "easy",
    question: "What is the primary benefit of adding a database index to a column?",
    options: [
      "It automatically encrypts the data",
      "It speeds up SELECT queries by avoiding full table scans, allowing O(log n) lookups",
      "It reduces the physical file size of the database",
      "It speeds up INSERT and UPDATE statements"
    ],
    correct: 1,
    explanation: "Indexes speed up data retrieval (SELECT) by creating search trees. However, they slow down write operations (INSERT, UPDATE) since the index tree must be updated."
  },
  {
    moduleId: 4, difficulty: "easy",
    question: "What is MongoDB?",
    options: [
      "A relational database management system",
      "A NoSQL, document-oriented database that stores data as JSON-like documents",
      "A Python library for data cleaning",
      "A distributed file system"
    ],
    correct: 1,
    explanation: "MongoDB is a NoSQL database that stores data in collections of BSON (binary JSON) documents, rather than tables of rows and columns."
  },
  {
    moduleId: 4, difficulty: "easy",
    question: "In MongoDB, what is the equivalent of a SQL table?",
    options: ["Document", "Collection", "Database", "Index"],
    correct: 1,
    explanation: "In MongoDB, 'Collections' contain documents. A Collection is the NoSQL equivalent of a SQL table."
  },
  {
    moduleId: 4, difficulty: "easy",
    question: "Which PyMongo class is used to establish a connection to a MongoDB database?",
    options: ["PyConnection", "MongoClient", "MongoDatabase", "MongoCollection"],
    correct: 1,
    explanation: "MongoClient from the pymongo library is used to connect to local or cloud MongoDB instances (e.g. client = MongoClient('mongodb://...'))."
  },
  {
    moduleId: 4, difficulty: "medium",
    question: "What is the 'anti-join' pattern in SQL, and how is it written?",
    options: [
      "A JOIN that fails on purpose",
      "Using a LEFT JOIN combined with a WHERE clause filtering for NULL on the right table join key to find unmatched rows",
      "A CROSS JOIN that joins all rows",
      "A subquery using UNION"
    ],
    correct: 1,
    explanation: "An anti-join finds rows in the left table that have no matching rows in the right. It is written as: LEFT JOIN right ON left.id = right.id WHERE right.id IS NULL."
  },
  {
    moduleId: 4, difficulty: "medium",
    question: "What is the difference between GROUP BY and SQL Window Functions?",
    options: [
      "GROUP BY is faster than Window Functions",
      "GROUP BY collapses rows to return a single aggregated value per group; Window Functions perform calculations across related rows but preserve all individual rows in the output",
      "GROUP BY is only for numbers; Window Functions are for text",
      "Window functions can only be used in the WHERE clause"
    ],
    correct: 1,
    explanation: "While GROUP BY reduces row counts, Window Functions (OVER clause) add aggregate or ranking columns to each row without collapsing the dataset."
  },
  {
    moduleId: 4, difficulty: "medium",
    question: "What is a correlated subquery in SQL?",
    options: [
      "A subquery that is executed once for the entire query",
      "A subquery that references columns from the outer query, meaning it must be executed iteratively once for every row processed by the outer query",
      "A query that joins two tables on a correlation coefficient",
      "A CTE that references another CTE"
    ],
    correct: 1,
    explanation: "Correlated subqueries depend on the outer query's row values. Because they run row-by-row, they are often slow on large datasets and should be replaced with JOINs or window functions."
  },
  {
    moduleId: 4, difficulty: "medium",
    question: "In SQL window functions, what is the difference between RANK() and DENSE_RANK()?",
    options: [
      "RANK() skips numbers after a tie; DENSE_RANK() does not skip numbers after a tie",
      "DENSE_RANK() only works on integer values",
      "RANK() is discrete; DENSE_RANK() is continuous",
      "They are exactly the same"
    ],
    correct: 0,
    explanation: "RANK() leaves gaps: if two rows tie at rank 2, the next rank is 4. DENSE_RANK() leaves no gaps: the next rank is 3."
  },
  {
    moduleId: 4, difficulty: "medium",
    question: "What does the 'A' in ACID transaction properties stand for?",
    options: ["Association", "Atomicity", "Availability", "Allocation"],
    correct: 1,
    explanation: "Atomicity guarantees that a transaction is 'all or nothing' — either all database writes succeed and commit, or all fail and roll back completely."
  },
  {
    moduleId: 4, difficulty: "medium",
    question: "What does the 'I' in ACID properties stand for, and what does it guarantee?",
    options: [
      "Integrity: ensures all foreign keys are valid",
      "Isolation: guarantees that concurrent execution of transactions leaves the database in the same state as if they were executed sequentially",
      "Indexing: requires all tables to have indexes",
      "Idempotency: makes sure queries yield identical results"
    ],
    correct: 1,
    explanation: "Isolation ensures that transactions running concurrently do not see each other's uncommitted data, preventing dirty reads and write conflicts."
  },
  {
    moduleId: 4, difficulty: "medium",
    question: "Which MongoDB query operator matches values that are greater than a specified threshold?",
    options: ["$gt", "$gte", "$lt", "$match"],
    correct: 0,
    explanation: "MongoDB uses $gt for 'greater than' and $gte for 'greater than or equal to'. Comparison operators are nested inside field dictionaries."
  },
  {
    moduleId: 4, difficulty: "medium",
    question: "In MongoDB, what does the aggregation stage $unwind do?",
    options: [
      "Deletes empty documents from a collection",
      "Deconstructs an array field from the input documents to output a document for each element of the array",
      "Reverts the database to a previous backup",
      "Flattens nested objects into a single level"
    ],
    correct: 1,
    explanation: "$unwind duplicates a document containing an array field, outputting one document per array element. This is necessary for aggregating array contents."
  },
  {
    moduleId: 4, difficulty: "medium",
    question: "Which of the following describes the MongoDB aggregation stage $match?",
    options: [
      "It performs a LEFT JOIN with another collection",
      "It filters the documents to pass only those that match specified conditions (like SQL WHERE)",
      "It groups documents by a key",
      "It sorts documents in ascending order"
    ],
    correct: 1,
    explanation: "$match is the filtering stage. Placing $match at the start of an aggregation pipeline is a best practice to reduce the volume of documents processed downstream."
  },
  {
    moduleId: 4, difficulty: "hard",
    question: "Why does performing a function on an indexed column (e.g., WHERE YEAR(order_date) = 2024) slow down SQL queries?",
    options: [
      "Indexes do not support date columns",
      "The database must run the function on every single row to check the result, disabling the pre-built index B-Tree search (forcing a full table scan)",
      "Functions corrupt index files",
      "YEAR() is not a valid SQL function"
    ],
    correct: 1,
    explanation: "Applying functions to indexed columns makes the expression non-sargable (Search Argument Able). The engine cannot walk the index tree and must perform a full scan. Use: WHERE order_date >= '2024-01-01' AND order_date < '2025-01-01'."
  },
  {
    moduleId: 4, difficulty: "hard",
    question: "Which SQL window functions retrieve values from previous or subsequent rows without using self-joins?",
    options: ["FIRST_VALUE() and LAST_VALUE()", "LAG() and LEAD()", "PREV() and NEXT()", "ROW_NUMBER() and RANK()"],
    correct: 1,
    explanation: "LAG(col, n) gets the value from n rows before the current row; LEAD(col, n) gets the value from n rows after the current row."
  },
  {
    moduleId: 4, difficulty: "hard",
    question: "In SQL databases, what does the Durability property of ACID guarantee?",
    options: [
      "The database will run forever without crashing",
      "Once a transaction commits, its changes are permanently written to disk and will survive database crashes or power losses, typically guaranteed by Write-Ahead Logging (WAL)",
      "All columns contain non-null constraints",
      "Users cannot modify committed data"
    ],
    correct: 1,
    explanation: "Durability guarantees that committed data is saved to non-volatile storage. Even if the server loses power a millisecond later, the log files reconstruct the transactions."
  },
  {
    moduleId: 4, difficulty: "hard",
    question: "What is the purpose of the MongoDB aggregation stage $lookup?",
    options: [
      "To search for text patterns in a collection",
      "To perform a left outer join to an unsharded collection in the same database, embedding matched documents as an array field",
      "To find coordinate points in geospatial data",
      "To display index lists"
    ],
    correct: 1,
    explanation: "$lookup performs a left join. It takes: from (collection to join), localField, foreignField, and as (name for output array)."
  },
  {
    moduleId: 4, difficulty: "hard",
    question: "What is the difference between a CTE (WITH clause) and a Temporary Table in SQL?",
    options: [
      "CTEs are stored on disk; Temp Tables are in memory only",
      "CTEs exist only for the scope of a single query and cannot be indexed; Temp Tables persist for the database session, can be indexed, and can be reused across queries",
      "CTEs are only supported in MySQL; Temp Tables are in PostgreSQL only",
      "There is no difference"
    ],
    correct: 1,
    explanation: "CTEs are query-level syntactic variables. Temporary Tables are real physical tables that exist for the session duration and support indexing for massive datasets."
  },
  {
    moduleId: 4, difficulty: "hard",
    question: "What is a 'covering index' in database optimization?",
    options: [
      "An index that covers all tables in the database",
      "An index that contains all columns referenced by a query (both in WHERE and SELECT clauses), allowing the database to return results using ONLY the index tree without fetching rows from disk",
      "An index that covers missing null values",
      "An index that is updated automatically"
    ],
    correct: 1,
    explanation: "If a composite index contains all columns requested by a SELECT query, the engine reads the index tree directly (Index Only Scan) and skips the slower disk read step (Table Heap Lookup)."
  },
  {
    moduleId: 4, difficulty: "hard",
    question: "In PyMongo, what does collection.find() return?",
    options: [
      "A Python list containing all matching dictionaries",
      "A Cursor object that yields documents lazily as you iterate over it",
      "A Pandas DataFrame",
      "A raw JSON string"
    ],
    correct: 1,
    explanation: "collection.find() returns a Cursor object. It does not load all documents into RAM at once, allowing memory-efficient streaming. Convert to a list with list(cursor) if needed."
  },
  {
    moduleId: 4, difficulty: "hard",
    question: "What is the default isolation level in most relational databases like PostgreSQL?",
    options: ["READ UNCOMMITTED", "READ COMMITTED", "REPEATABLE READ", "SERIALIZABLE"],
    correct: 1,
    explanation: "READ COMMITTED is the default. It prevents dirty reads (seeing uncommitted changes of others) but allows non-repeatable reads (data can change between SELECTs in a transaction)."
  },
  /* ── NEW: Window Functions quiz questions ── */
  {
    id: "wf-q1", moduleId: 4, difficulty: "medium",
    question: "Which SQL window function assigns a unique sequential integer to each row within a partition, resetting for each partition?",
    options: ["RANK()", "DENSE_RANK()", "ROW_NUMBER()", "NTILE(4)"],
    correct: 2,
    explanation: "ROW_NUMBER() assigns a unique integer to every row within a partition, with no gaps or ties. RANK() gives the same number to ties but skips the next rank. DENSE_RANK() gives the same number to ties without skipping."
  },
  {
    id: "wf-q2", moduleId: 4, difficulty: "hard",
    question: "What does LAG(salary, 1) OVER (PARTITION BY dept ORDER BY hire_date) return?",
    options: ["The next row's salary in the same department", "The previous row's salary in the same department ordered by hire date", "The department's average salary", "NULL for all rows"],
    correct: 1,
    explanation: "LAG(col, n) looks n rows BACK within the window partition. So LAG(salary, 1) OVER (PARTITION BY dept ORDER BY hire_date) returns the salary of the employee hired just before the current employee in the same department. The first row in each partition returns NULL."
  }
];
