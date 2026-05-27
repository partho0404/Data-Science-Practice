const TOPICS_M1M2 = [
  {
    id: 1, moduleId: 1, moduleName: 'Python & Pandas',
    title: 'df.loc[] vs df.iloc[]',
    summary: 'loc uses row/column labels to select data; iloc uses integer positions — like street addresses vs house numbers.',
    whyMatters: '<p>Almost every data manipulation task starts with selecting the right rows and columns. In interviews, candidates are asked to filter, slice, and extract specific data subsets. Confusing <code>loc</code> and <code>iloc</code> is one of the most common beginner mistakes — knowing the difference demonstrates you truly understand how Pandas indexes work.</p>',
    explanation: '<h3>What is an Index?</h3><p>A Pandas DataFrame has a row index (like a label for each row) and column names. By default, rows are labeled 0, 1, 2... but you can set any column as the index (e.g., student names, dates).</p><h3>df.loc[] — Label-Based Selection</h3><p><code>df.loc[row_label, col_label]</code> selects data by the <strong>actual label</strong> of the row or column. If your index is [\'Alice\', \'Bob\', \'Carol\'], then <code>df.loc[\'Alice\']</code> gets Alice\'s row. Slicing with loc is <strong>inclusive on both ends</strong>: <code>df.loc[0:3]</code> returns rows 0, 1, 2, AND 3.</p><h3>df.iloc[] — Integer Position-Based Selection</h3><p><code>df.iloc[row_position, col_position]</code> selects by <strong>integer position</strong> (0-indexed), just like Python list indexing. <code>df.iloc[0]</code> always gets the first row regardless of its label. Slicing is <strong>exclusive on the end</strong>: <code>df.iloc[0:3]</code> returns rows at positions 0, 1, 2 only.</p><h3>Key Difference — The Gotcha</h3><p>If you reset an index after filtering, positions shift but labels don\'t change immediately. For example, after filtering a DataFrame to only keep rows where age > 30, the remaining row labels might be [2, 5, 8]. Using <code>df.iloc[0]</code> gives you the first remaining row (labeled 2), while <code>df.loc[0]</code> would raise a KeyError because label 0 no longer exists.</p><ul><li>Use <strong>loc</strong> when you know the label name (column name, date, name)</li><li>Use <strong>iloc</strong> when you know the position (first row, last 3 rows)</li><li>Both accept slices, lists, and boolean arrays</li></ul>',
    visual: '<pre style="font-size:13px;line-height:1.7">  DataFrame df:\n  Index  Name    Age  Score\n  ─────────────────────────\n    0    Alice    22    88\n    1    Bob      25    92\n    2    Carol    21    75\n    3    Dave     28    81\n\n  df.loc[1:2, [\'Name\',\'Score\']]     df.iloc[1:3, [0,2]]\n  ┌──────────────────────┐           ┌──────────────────────┐\n  │ Index  Name   Score  │           │ Index  Name   Score  │\n  │   1    Bob     92    │           │   1    Bob     92    │\n  │   2    Carol   75    │           │   2    Carol   75    │\n  └──────────────────────┘           └──────────────────────┘\n  Rows 1 AND 2 (inclusive)           Rows at pos 1,2 (exclusive end)\n\n  ⚠  loc[1:2] = rows labeled 1 AND 2\n  ⚠  iloc[1:3] = rows at position 1 AND 2 (not 3!)</pre>',
    code: '# Create a sample DataFrame\nimport pandas as pd\n\ndf = pd.DataFrame({\n    \'Name\': [\'Alice\', \'Bob\', \'Carol\', \'Dave\'],\n    \'Age\': [22, 25, 21, 28],\n    \'Score\': [88, 92, 75, 81]\n})\n# Default index is 0,1,2,3\n\n# --- LOC: label-based ---\nprint(df.loc[0])            # Row with label 0 → Alice\nprint(df.loc[1:2])          # Rows labeled 1 AND 2 (inclusive!)\nprint(df.loc[0, \'Name\'])    # Row 0, column \'Name\' → Alice\nprint(df.loc[:, \'Score\'])   # All rows, just Score column\n\n# --- ILOC: position-based ---\nprint(df.iloc[0])           # First row by position → Alice\nprint(df.iloc[1:3])         # Positions 1 and 2 (NOT 3 — exclusive!)\nprint(df.iloc[0, 0])        # Row 0 col 0 → Alice\nprint(df.iloc[:, -1])       # All rows, last column → Score\n\n# --- GOTCHA: after filtering, iloc still works, loc uses original labels ---\nfiltered = df[df[\'Age\'] > 22]  # Keeps Bob(1) and Dave(3)\nprint(filtered.iloc[0])         # → Bob (first remaining row)\n# print(filtered.loc[0])        # KeyError! Label 0 (Alice) was dropped',
    codeLanguage: 'python',
    analogy: '<p>Think of <strong>loc</strong> as looking up a person by name in a guest list — you say "show me Alice\'s entry." Think of <strong>iloc</strong> as looking up a seat by number — "show me seat 3." If someone leaves the party (you filter rows), seat numbers reassign but names stay the same. That\'s why after filtering, <code>loc[0]</code> fails if row 0 was removed — Alice left — but <code>iloc[0]</code> still works, it just now points to whoever is sitting in the first remaining seat.</p>',
    commonMistake: 'Using the wrong method can cause silent data loss.', proTip: 'Always check the shape of your dataframe after operations.',
    commonMistake: 'Forgetting to reset the index after a groupby is a classic error.', proTip: 'Use as_index=False in groupby to avoid this.',
    interviewQA: [
      { q: 'What is the difference between loc and iloc in Pandas?', a: 'loc selects data using row and column labels (inclusive slicing), while iloc selects using integer positions (exclusive end slicing). Use loc when you know the label name; use iloc when you know the positional index.' },
      { q: 'After filtering a DataFrame, which would you use to get the first remaining row — loc[0] or iloc[0]?', a: 'iloc[0] is safer after filtering. If you filter out row 0, loc[0] raises a KeyError because that label no longer exists. iloc[0] always returns the first physically remaining row regardless of its label.' },
      { q: 'How does slicing differ between loc and iloc?', a: 'loc slicing is inclusive on both ends — df.loc[1:3] returns rows 1, 2, AND 3. iloc slicing is exclusive on the end — df.iloc[1:3] returns rows at positions 1 and 2 only, like standard Python list slicing.' }
    ],
    recap: ['loc = label-based; iloc = position-based', 'loc slicing is inclusive on both ends; iloc is exclusive at the end', 'After filtering rows, iloc[0] is safe; loc[original_label] may raise KeyError', 'Both accept: single values, slices, lists, and boolean arrays', 'Use df.loc[:, \'col\'] or df[\'col\'] for column selection by name'],
    related: [2, 3, 6]
  },
  {
    id: 2, moduleId: 1, moduleName: 'Python & Pandas',
    title: 'Boolean Masks & Chaining Conditions',
    summary: 'A Boolean mask is a True/False array used to filter rows; chaining combines multiple conditions using & (and), | (or), ~ (not).',
    whyMatters: '<p>Filtering data based on conditions is the most fundamental data analysis operation. Every real dataset requires you to answer questions like "show me all customers who spent over $500 AND are from Mumbai." Boolean masking is how Pandas does this efficiently without loops.</p>',
    explanation: '<h3>What is a Boolean Mask?</h3><p>When you write <code>df[\'Age\'] > 25</code>, Pandas doesn\'t immediately filter — it creates a <strong>Series of True/False values</strong> for every row. This is the "mask." True = this row passes the condition; False = skip it. When you pass this mask into <code>df[mask]</code>, Pandas returns only the True rows.</p><h3>Chaining Multiple Conditions</h3><p>In Python, <code>and</code>/<code>or</code>/<code>not</code> keywords don\'t work element-wise on arrays. You must use <strong>bitwise operators</strong>: <code>&</code> for AND, <code>|</code> for OR, <code>~</code> for NOT. You <strong>must wrap each condition in parentheses</strong> because of Python operator precedence.</p><h3>Common Mistake</h3><p><code>df[df[\'Age\'] > 25 and df[\'Score\'] > 80]</code> raises a ValueError. Always use: <code>df[(df[\'Age\'] > 25) & (df[\'Score\'] > 80)]</code></p><h3>Other Methods</h3><ul><li><code>df.query("Age > 25 and Score > 80")</code> — cleaner string syntax</li><li><code>df[df[\'City\'].isin([\'Mumbai\', \'Delhi\'])]</code> — membership test</li><li><code>df[df[\'Name\'].str.contains(\'Ali\')]</code> — string pattern</li></ul>',
    visual: '<pre style="font-size:13px;line-height:1.8">  df[\'Age\'] > 25  →  [False, False, True, True]  (Boolean mask)\n  df[\'Score\'] > 80 → [True,  True,  False, True]  (Boolean mask)\n\n  Combined with &  → [False, False, False, True]  ← only Dave passes both\n\n  Name   Age  Score   mask1   mask2   mask1 & mask2\n  ─────────────────────────────────────────────────\n  Alice   22    88    False    True    False\n  Bob     25    92    False    True    False\n  Carol   21    75    False   False    False\n  Dave    28    81    True     True    True  ← ✅ selected\n</pre>',
    code: 'import pandas as pd\n\ndf = pd.DataFrame({\n    \'Name\': [\'Alice\', \'Bob\', \'Carol\', \'Dave\'],\n    \'Age\': [22, 25, 21, 28],\n    \'Score\': [88, 92, 75, 81],\n    \'City\': [\'Mumbai\', \'Delhi\', \'Mumbai\', \'Chennai\']\n})\n\n# Single condition mask — returns True/False Series\nmask_age = df[\'Age\'] > 25\nprint(mask_age)  # False, False, False, True\n\n# Apply the mask to filter\nprint(df[mask_age])  # Only Dave\n\n# AND condition — parentheses around EACH condition are REQUIRED\nresult = df[(df[\'Age\'] > 22) & (df[\'Score\'] > 80)]\nprint(result)  # Bob and Dave\n\n# OR condition\nresult = df[(df[\'City\'] == \'Mumbai\') | (df[\'Age\'] > 26)]\nprint(result)  # Alice, Carol, Dave\n\n# NOT condition — tilde inverts the mask\nresult = df[~(df[\'City\'] == \'Mumbai\')]\nprint(result)  # Everyone NOT from Mumbai\n\n# Multiple conditions — readable style\ncond1 = df[\'Age\'] > 22\ncond2 = df[\'Score\'] > 80\ncond3 = df[\'City\'].isin([\'Mumbai\', \'Delhi\'])\nresult = df[cond1 & cond2 & cond3]\nprint(result)  # Bob only\n\n# Clean query() alternative\nresult = df.query("Age > 22 and Score > 80 and City in [\'Mumbai\', \'Delhi\']")\nprint(result)',
    codeLanguage: 'python',
    analogy: '<p>Imagine you have a spreadsheet with 1000 rows and you highlight each row green (True) or red (False) based on a rule. That highlight sheet is the Boolean mask. Then you say "keep only the green rows" — that\'s applying the mask. Chaining conditions is like using multiple highlighters: a row must be green in ALL highlight layers (AND), or green in AT LEAST ONE layer (OR), to survive the final filter.</p>',
    interviewQA: [
      { q: 'Why do you need parentheses around each condition when chaining in Pandas?', a: 'Because of Python\'s operator precedence, & and | bind more tightly than comparison operators like > and ==. Without parentheses, df[\'Age\'] > 25 & df[\'Score\'] > 80 is parsed as df[\'Age\'] > (25 & df[\'Score\']) > 80, causing a ValueError. Parentheses force each condition to evaluate first.' },
      { q: 'What operator do you use for NOT in a boolean mask?', a: 'The tilde (~) operator inverts the mask: df[~mask]. You cannot use Python\'s not keyword on a Pandas Series.' },
      { q: 'What is df.query() and when would you use it over boolean masking?', a: 'df.query() accepts a string expression like "Age > 25 and Score > 80" and is more readable for complex conditions. It\'s especially useful when column names are stored in variables. However, boolean masking is more flexible for programmatically constructed conditions.' }
    ],
    recap: ['Boolean mask = a True/False Series; pass it to df[mask] to filter rows', 'Use & (AND), | (OR), ~ (NOT) — NOT and/or/not', 'Always wrap each condition in parentheses: (cond1) & (cond2)', 'df.query("...") is a readable string alternative', 'isin([...]) and str.contains() are powerful mask helpers'],
    related: [1, 3, 6]
  },
  {
    id: 3, moduleId: 1, moduleName: 'Python & Pandas',
    title: 'GroupBy + agg()',
    summary: 'GroupBy splits a DataFrame into groups based on column values, then you apply aggregation functions (sum, mean, count) to each group.',
    whyMatters: '<p>Aggregation is the backbone of data analysis — "What is the average salary by department?" "How many orders per city?" These business questions are answered with GroupBy. It appears in virtually every data science interview and is equivalent to SQL\'s GROUP BY clause.</p>',
    explanation: '<h3>The Split-Apply-Combine Pattern</h3><p>GroupBy works in three steps: <strong>Split</strong> the DataFrame into groups (e.g., all rows where City = "Mumbai"), <strong>Apply</strong> a function to each group (e.g., compute the mean of Score), then <strong>Combine</strong> the results back into a new DataFrame.</p><h3>Basic GroupBy</h3><p><code>df.groupby(\'City\')[\'Score\'].mean()</code> — groups rows by City, then computes the average Score for each city.</p><h3>Multiple Columns</h3><p>You can group by multiple columns: <code>df.groupby([\'City\', \'Gender\'])[\'Score\'].mean()</code> gives the average score per city-gender combination.</p><h3>agg() — Apply Multiple Functions at Once</h3><p><code>agg()</code> lets you compute multiple aggregations in one pass. You can also rename the output columns. This is the professional approach.</p><h3>Common Aggregation Functions</h3><ul><li><code>mean()</code>, <code>sum()</code>, <code>count()</code>, <code>min()</code>, <code>max()</code></li><li><code>std()</code> — standard deviation, <code>var()</code> — variance</li><li><code>nunique()</code> — number of unique values</li><li><code>first()</code>, <code>last()</code> — first/last value in group</li></ul><h3>reset_index()</h3><p>After groupby, the group columns become the index. Use <code>.reset_index()</code> to turn them back into regular columns — essential before merging or displaying results.</p>',
    visual: '<pre style="font-size:13px;line-height:1.8">  Original DataFrame:             After groupby(\'City\').mean():\n  ────────────────────           ──────────────────────────────\n  Name    City    Score          City      Score\n  Alice   Mumbai   88           ─────────────────\n  Bob     Delhi    92           Delhi      86.5\n  Carol   Mumbai   75           Mumbai     81.5\n  Dave    Delhi    81           ──────────────────\n  Eve     Mumbai   81           (88+75+81)/3=81.3, (92+81)/2=86.5\n\n  Split → [Mumbai group, Delhi group] → Apply mean() → Combine</pre>',
    code: 'import pandas as pd\n\ndf = pd.DataFrame({\n    \'Name\': [\'Alice\', \'Bob\', \'Carol\', \'Dave\', \'Eve\'],\n    \'City\': [\'Mumbai\', \'Delhi\', \'Mumbai\', \'Delhi\', \'Mumbai\'],\n    \'Score\': [88, 92, 75, 81, 81],\n    \'Sales\': [200, 350, 180, 400, 210]\n})\n\n# Basic groupby — average score per city\nresult = df.groupby(\'City\')[\'Score\'].mean()\nprint(result)\n# Delhi    86.5\n# Mumbai   81.3\n\n# Multiple aggregation functions with agg()\nresult = df.groupby(\'City\')[\'Score\'].agg([\'mean\', \'min\', \'max\', \'count\'])\nprint(result)\n\n# agg on multiple columns with custom names\nresult = df.groupby(\'City\').agg(\n    avg_score=(\'Score\', \'mean\'),    # mean of Score, renamed avg_score\n    total_sales=(\'Sales\', \'sum\'),   # sum of Sales, renamed total_sales\n    num_people=(\'Name\', \'count\')    # count of Name, renamed num_people\n)\nprint(result)\n\n# reset_index() makes City a regular column again\nresult = result.reset_index()\nprint(result.columns)  # [\'City\', \'avg_score\', \'total_sales\', \'num_people\']\n\n# Group by multiple columns\ndf[\'Gender\'] = [\'F\', \'M\', \'F\', \'M\', \'F\']\nresult = df.groupby([\'City\', \'Gender\'])[\'Score\'].mean()\nprint(result)',
    codeLanguage: 'python',
    analogy: '<p>GroupBy is like sorting a stack of student answer sheets by class section, then handing each pile to a grader who computes the class average. The sorting is the "group," the grader computing averages is the "apply," and combining all class averages into one report sheet is the "combine." <code>agg()</code> is like asking the grader to compute multiple statistics (average, highest, lowest) all at once instead of separate passes.</p>',
    interviewQA: [
      { q: 'What is the split-apply-combine pattern in Pandas GroupBy?', a: 'GroupBy splits the DataFrame into sub-groups based on a column value, applies an aggregation function (mean, sum, etc.) to each group independently, then combines the results into a new DataFrame. This mirrors SQL\'s GROUP BY clause.' },
      { q: 'How do you compute multiple aggregations on multiple columns in one GroupBy call?', a: 'Use the agg() method with a dictionary or named aggregation syntax: df.groupby("col").agg(avg_score=("Score","mean"), total_sales=("Sales","sum")). This computes all aggregations in one pass and lets you rename the output columns.' },
      { q: 'Why do you often call reset_index() after a GroupBy?', a: 'After groupby, the group-by column becomes the DataFrame\'s index, which makes further operations awkward. reset_index() converts it back to a regular column, making the result easier to merge, display, or write to a file.' }
    ],
    recap: ['GroupBy = split by column values → apply aggregation → combine results', 'Use agg() for multiple functions and custom output column names', 'Common functions: mean, sum, count, min, max, nunique, std', 'reset_index() converts the group column back from index to a regular column', 'Equivalent to SQL GROUP BY with aggregate functions'],
    related: [1, 2, 4]
  },
  {
    id: 4, moduleId: 1, moduleName: 'Python & Pandas',
    title: 'merge() vs concat() vs join()',
    summary: 'merge() combines DataFrames on shared column values (like SQL JOIN); concat() stacks DataFrames row-wise or column-wise; join() merges on the index.',
    whyMatters: '<p>Real datasets are almost never in one table. You\'ll constantly combine sales data with customer data, product data with inventory data. Knowing which function to use and when is a core data engineering skill tested heavily in interviews.</p>',
    explanation: '<h3>pd.concat() — Stacking DataFrames</h3><p>Use concat when you have DataFrames with the <strong>same structure</strong> (same columns) that you want to stack vertically (axis=0, default) — like combining January and February sales data. Or stack side-by-side (axis=1) — like adding a new column block. It does NOT match on values; it just glues.</p><h3>pd.merge() — Joining on Column Values</h3><p>Use merge when DataFrames share a <strong>common key column</strong> (like customer_id) and you want to combine their information. This is equivalent to SQL JOIN. Specify <code>on=\'key\'</code>, <code>how=\'inner\'</code>/<code>left\'</code>/<code>right\'</code>/<code>outer\'</code>.</p><h3>df.join() — Joining on Index</h3><p>join() is a shortcut for merge where the key is the DataFrame\'s index. Less common but faster when the index is already set correctly.</p><h3>How parameter in merge</h3><ul><li><strong>inner</strong> (default): only rows where key exists in BOTH DataFrames</li><li><strong>left</strong>: all rows from left, matching rows from right (NaN if no match)</li><li><strong>right</strong>: all rows from right, matching rows from left</li><li><strong>outer</strong>: all rows from both, NaN where no match</li></ul>',
    visual: '<pre style="font-size:13px;line-height:1.7">  df1 (Customers)          df2 (Orders)\n  ─────────────           ─────────────\n  id   name               id   product\n   1   Alice               1   Laptop\n   2   Bob                 1   Mouse\n   3   Carol               4   Keyboard  ← id 4 not in df1!\n\n  merge(how=\'inner\'): id 1,2 only  (common ids)\n  merge(how=\'left\'):  id 1,2,3     (all of df1, Carol gets NaN)\n  merge(how=\'outer\'): id 1,2,3,4   (all rows, NaN where missing)\n\n  concat([df1, df2], axis=0):  Stacks rows — needs same columns\n  concat([df1, df2], axis=1):  Adds columns side by side</pre>',
    code: 'import pandas as pd\n\n# Two DataFrames to combine\ncustomers = pd.DataFrame({\n    \'id\': [1, 2, 3],\n    \'name\': [\'Alice\', \'Bob\', \'Carol\']\n})\n\norders = pd.DataFrame({\n    \'id\': [1, 1, 4],\n    \'product\': [\'Laptop\', \'Mouse\', \'Keyboard\']\n})\n\n# --- MERGE (SQL-style JOIN on column \'id\') ---\ninner = pd.merge(customers, orders, on=\'id\', how=\'inner\')\n# Only id=1 (Alice) — Carol(3) and Keyboard(4) excluded\n\nleft = pd.merge(customers, orders, on=\'id\', how=\'left\')\n# All customers; Carol has NaN for product\n\nouter = pd.merge(customers, orders, on=\'id\', how=\'outer\')\n# Everyone — id 3(Carol) and id 4(Keyboard) both kept with NaN fills\n\n# Different column names in each df\npd.merge(customers, orders, left_on=\'id\', right_on=\'customer_id\')\n\n# --- CONCAT (stacking) ---\njan = pd.DataFrame({\'month\':[\'Jan\'], \'sales\':[100]})\nfeb = pd.DataFrame({\'month\':[\'Feb\'], \'sales\':[150]})\n\n# Stack vertically (append rows)\ncombined = pd.concat([jan, feb], axis=0, ignore_index=True)\nprint(combined)\n\n# Stack horizontally (add columns)\ndf_wide = pd.concat([customers, orders], axis=1)\nprint(df_wide)\n\n# --- JOIN (merge on index) ---\ncustomers2 = customers.set_index(\'id\')\norders2 = orders.set_index(\'id\')\njoined = customers2.join(orders2, how=\'left\')',
    codeLanguage: 'python',
    analogy: '<p>Think of three scenarios: <strong>merge()</strong> is like stapling two spreadsheets together where both have a "Customer ID" column — you match rows that share the same ID. <strong>concat()</strong> is like piling one spreadsheet on top of another (same columns, more rows) or placing two spreadsheets side by side. <strong>join()</strong> is like merge() but the matching column is the row number (index) rather than a named column.</p>',
    interviewQA: [
      { q: 'What is the difference between merge() and concat() in Pandas?', a: 'merge() combines DataFrames based on matching values in a key column — like SQL JOIN. concat() simply stacks DataFrames by rows (axis=0) or columns (axis=1) without matching on any column. Use merge when you need to align on shared values; use concat when you have data with the same structure to combine.' },
      { q: 'What does how=\'left\' mean in a merge?', a: 'A left merge keeps all rows from the left DataFrame and only the matching rows from the right. Where no match exists in the right DataFrame, the merged columns are filled with NaN. This ensures no data from the left table is lost.' },
      { q: 'When would you use join() instead of merge()?', a: 'join() is a convenience method that merges on the DataFrame\'s index rather than a column. It\'s useful when your key is already set as the index using set_index(). For column-based joining, merge() is more explicit and flexible.' }
    ],
    recap: ['merge() = SQL JOIN — combine on shared column values', 'concat() = stack rows (axis=0) or columns (axis=1) — no value matching', 'join() = merge on index instead of column', 'how=inner/left/right/outer controls which rows are kept', 'Use ignore_index=True with concat to reset the row index'],
    related: [1, 3, 6]
  },
  {
    id: 5, moduleId: 1, moduleName: 'Python & Pandas',
    title: 'apply() and map()',
    summary: 'apply() runs a custom function across rows or columns of a DataFrame; map() applies a function element-by-element to a Series.',
    whyMatters: '<p>When built-in Pandas operations aren\'t enough, you need to apply custom logic. apply() and map() let you run any Python function across your data without writing explicit for-loops, keeping code clean and Pandas-idiomatic.</p>',
    explanation: '<h3>Series.map() — Element-wise on a Single Column</h3><p><code>df[\'col\'].map(func)</code> applies <code>func</code> to every single element in the Series. It can also accept a dictionary (for value replacement) or another Series. Use it for simple transformations of one column.</p><h3>DataFrame.apply() — Along an Axis</h3><p><code>df.apply(func, axis=0)</code> applies func to each <strong>column</strong> (default). <code>df.apply(func, axis=1)</code> applies func to each <strong>row</strong> (passing the entire row as a Series). This is extremely powerful for row-level custom logic.</p><h3>When to Use Which</h3><ul><li>Transforming a single column element-by-element → <code>Series.map()</code></li><li>Custom aggregation per column or per row → <code>DataFrame.apply()</code></li><li>Multiple columns with vectorized logic → use pandas/numpy operations directly (fastest)</li></ul><h3>Performance Warning</h3><p>Both apply and map use Python-level loops internally and are slower than vectorized Pandas operations. For large DataFrames, prefer NumPy or built-in Pandas methods. apply/map are best for complex logic that can\'t be vectorized.</p>',
    visual: '<pre style="font-size:13px;line-height:1.8">  map() on a Series (column-by-column):       apply() on axis=1 (row-by-row):\n  Series: [22, 25, 21]                         Row 0: {Name:Alice, Age:22, Score:88}\n  map(lambda x: x*2)                           Row 1: {Name:Bob,   Age:25, Score:92}\n  Result: [44, 50, 42]                         apply(lambda row: row[\'Score\']-row[\'Age\'])\n  ↓ each element processed independently       Result: [66, 67, 54]\n</pre>',
    code: 'import pandas as pd\n\ndf = pd.DataFrame({\n    \'Name\': [\'Alice\', \'Bob\', \'Carol\'],\n    \'Age\': [22, 25, 21],\n    \'Score\': [88, 92, 75]\n})\n\n# --- MAP: element-wise on a Series ---\n# Apply a lambda to each element\ndf[\'Age_doubled\'] = df[\'Age\'].map(lambda x: x * 2)\n\n# Use a dictionary to replace values (like a lookup table)\ngender_map = {\'Alice\': \'F\', \'Bob\': \'M\', \'Carol\': \'F\'}\ndf[\'Gender\'] = df[\'Name\'].map(gender_map)\n\n# --- APPLY on DataFrame ---\n# axis=0 (default): function receives each COLUMN as a Series\ncol_max = df[[\'Age\', \'Score\']].apply(lambda col: col.max(), axis=0)\nprint(col_max)  # Age: 25, Score: 92\n\n# axis=1: function receives each ROW as a Series\n# Custom rule: score is \'Pass\' if >= 80 else \'Fail\'\ndef pass_fail(row):\n    return \'Pass\' if row[\'Score\'] >= 80 else \'Fail\'  # Uses multiple columns\n\ndf[\'Result\'] = df.apply(pass_fail, axis=1)\nprint(df[\'Result\'])  # Alice: Pass, Bob: Pass, Carol: Fail\n\n# applymap() / map() on entire DataFrame (element-wise)\n# In pandas >= 2.1, use df.map(); in older versions, df.applymap()\ndf[[\'Age\', \'Score\']].map(lambda x: round(x, 2))',
    codeLanguage: 'python',
    analogy: '<p>map() is like a conveyor belt in a factory: each item (element) passes through the same machine individually. apply() with axis=1 is like a quality control inspector who looks at the entire product record (all columns of a row) and makes a decision. The inspector can combine information from multiple columns — that\'s what makes apply(axis=1) powerful when you need cross-column logic.</p>',
    interviewQA: [
      { q: 'What is the difference between map() and apply() in Pandas?', a: 'map() works on a single Series and applies a function element-by-element. apply() works on a DataFrame or Series, applying a function along an axis — axis=0 processes each column, axis=1 processes each row. apply(axis=1) is most useful when your logic needs multiple columns from the same row.' },
      { q: 'When should you avoid apply() for performance?', a: 'apply() uses a Python-level loop internally, which is much slower than vectorized operations. For simple transformations (multiply all values by 2), use df["col"] * 2 instead. Use apply only for complex custom logic that cannot be expressed with built-in pandas/numpy operations.' },
      { q: 'What does axis=1 mean in df.apply()?', a: 'axis=1 means the function is applied across columns for each row — i.e., the function receives one entire row (as a Series) at a time. axis=0 (default) applies the function to each column. A helpful mnemonic: axis=1 "goes across" columns, axis=0 "goes down" rows.' }
    ],
    recap: ['map() = element-wise on a single Series (also accepts dicts)', 'apply(axis=0) = function applied to each column; apply(axis=1) = each row', 'apply(axis=1) is best for cross-column custom logic per row', 'Both are slower than vectorized operations — avoid for simple math', 'applymap()/df.map() applies element-wise across an entire DataFrame'],
    related: [1, 2, 3]
  },
  {
    id: 6, moduleId: 1, moduleName: 'Python & Pandas',
    title: 'Handling Missing Data',
    summary: 'Missing data appears as NaN in Pandas; you can drop it with dropna() or fill it with fillna() using strategies like mean, median, mode, or forward-fill.',
    whyMatters: '<p>Real-world data is almost always incomplete. Every data science project starts with cleaning missing values. Choosing the wrong strategy introduces bias into your analysis. Interviewers specifically ask "how do you handle missing data and why?" — the answer shows your understanding of data quality and statistical implications.</p>',
    explanation: '<h3>Detecting Missing Data</h3><p><code>df.isnull()</code> returns a Boolean DataFrame of True/False. <code>df.isnull().sum()</code> counts missing values per column — your first step in any exploratory analysis.</p><h3>dropna() — Remove Missing Rows/Columns</h3><p><code>df.dropna()</code> removes any row with at least one NaN. Use <code>subset=[\'col\']</code> to only drop rows where a specific column is missing. Use when missing data is a small % and appears random (MCAR — Missing Completely At Random).</p><h3>fillna() Strategies</h3><ul><li><strong>Mean fill</strong>: <code>df[\'col\'].fillna(df[\'col\'].mean())</code> — good for symmetric numeric distributions, but sensitive to outliers</li><li><strong>Median fill</strong>: <code>df[\'col\'].fillna(df[\'col\'].median())</code> — robust to outliers; preferred for skewed data</li><li><strong>Mode fill</strong>: <code>df[\'col\'].fillna(df[\'col\'].mode()[0])</code> — for categorical columns (most frequent value)</li><li><strong>Forward fill (ffill)</strong>: <code>df.ffill()</code> — fills with the previous non-null value; ideal for time series (e.g., fill missing stock price with last known price)</li><li><strong>Backward fill (bfill)</strong>: fills with the next non-null value</li><li><strong>Constant</strong>: <code>df.fillna(0)</code> or <code>df.fillna(\'Unknown\')</code></li></ul><h3>When NOT to Fill</h3><p>Sometimes missingness is informative — e.g., in a medical dataset, missing test results might indicate the test wasn\'t performed, which is itself a signal. In that case, create a binary indicator column: <code>df[\'col_missing\'] = df[\'col\'].isnull().astype(int)</code></p>',
    visual: '<pre style="font-size:13px;line-height:1.8">  Strategy      Best for                        Why\n  ─────────────────────────────────────────────────────\n  dropna()      Small % missing, random         Simplest; preserves data integrity\n  mean fill     Symmetric numeric (no outliers) Keeps column mean unchanged\n  median fill   Skewed numeric data             Robust to extreme values\n  mode fill     Categorical / ordinal data      Most common value is best guess\n  ffill()       Time series data               Last known value is best estimate\n  0 / constant  Binary flags, counts            Logical default for sparse data\n</pre>',
    code: 'import pandas as pd\nimport numpy as np\n\ndf = pd.DataFrame({\n    \'Name\': [\'Alice\', \'Bob\', None, \'Dave\'],\n    \'Age\': [22, None, 21, 28],\n    \'Score\': [88, 92, None, 81],\n    \'City\': [\'Mumbai\', \'Delhi\', None, \'Delhi\']\n})\n\n# Step 1: Detect missing data\nprint(df.isnull().sum())  # Count NaNs per column\nprint(df.isnull().mean() * 100)  # Percentage missing per column\n\n# Step 2: Drop rows with any NaN\nclean = df.dropna()  # Keeps only rows with no NaN at all\n\n# Drop only if \'Age\' is missing (keep others)\nclean = df.dropna(subset=[\'Age\'])\n\n# Step 3: Fill numeric column — use median (robust to outliers)\ndf[\'Age\'] = df[\'Age\'].fillna(df[\'Age\'].median())\ndf[\'Score\'] = df[\'Score\'].fillna(df[\'Score\'].mean())\n\n# Step 4: Fill categorical column — use mode (most frequent)\ndf[\'City\'] = df[\'City\'].fillna(df[\'City\'].mode()[0])\n\n# Step 5: Forward fill for time series\nts = pd.Series([1.0, None, None, 4.0, None])\nts_filled = ts.ffill()  # [1, 1, 1, 4, 4]\nts_bfilled = ts.bfill()  # [1, 4, 4, 4, NaN]\n\n# Step 6: Create missingness indicator (sometimes informative)\ndf[\'score_was_missing\'] = df[\'Score\'].isnull().astype(int)',
    codeLanguage: 'python',
    analogy: '<p>Handling missing data is like filling gaps in a recipe. If a recipe step is missing (dropna = skip the dish entirely), that\'s extreme. Mean fill is like using the average amount of salt from all your other dishes — safe but wrong if one dish had 10x the salt. Median is the "middle recipe" — more stable. Mode fill is using the most popular ingredient. Forward fill is like saying "I\'ll use the same amount as last time" — perfect for ongoing measurements like temperature readings. The key is: the strategy must fit the data\'s nature.</p>',
    interviewQA: [
      { q: 'What is the difference between mean imputation and median imputation?', a: 'Mean imputation fills missing values with the column average, but it is sensitive to outliers — one extreme value skews the mean. Median imputation uses the middle value, making it robust to outliers. For skewed distributions or data with extreme values, always prefer median.' },
      { q: 'When would you use forward fill (ffill) for missing data?', a: 'Forward fill is ideal for time series data where each measurement is expected to remain stable until changed — like stock prices, sensor readings, or weather data. It propagates the last known value forward to fill gaps, which is more logical than replacing with a global statistic.' },
      { q: 'What is the risk of always filling missing values instead of dropping them?', a: 'Filling can introduce bias and reduce variance in the column, especially if many values are missing. If 40% of a column is NaN, filling with mean makes 40% of values identical, distorting the distribution. You should consider dropping the column or using model-based imputation (like KNN or MICE) for high missingness rates.' }
    ],
    recap: ['Detect: df.isnull().sum() — always check % missing first', 'dropna() for small random missingness; fillna() to preserve rows', 'Mean for symmetric distributions; Median for skewed/outlier-prone data', 'Mode for categorical columns; ffill/bfill for time series', 'High missingness (>30%) may warrant model-based imputation or dropping column'],
    related: [1, 2, 7]
  },
  {
    id: 7, moduleId: 1, moduleName: 'Python & Pandas',
    title: 'String Operations',
    summary: 'Pandas str accessor provides vectorized string methods like lower(), contains(), split(), replace() that work on entire columns without loops.',
    whyMatters: '<p>Text data is everywhere — customer names, email addresses, product descriptions, log messages. String operations are used in data cleaning (standardizing formats) and feature engineering (extracting info from text columns). A common interview task is to clean a messy text column.</p>',
    explanation: '<h3>The str Accessor</h3><p>Pandas provides a special <code>.str</code> accessor on string columns (dtype object or StringDtype). It lets you call string methods on the entire column at once — no loop needed. Any NaN values are automatically preserved (method returns NaN for those elements).</p><h3>Common Methods</h3><ul><li><code>str.lower()</code> / <code>str.upper()</code> — standardize case</li><li><code>str.strip()</code> — remove leading/trailing whitespace</li><li><code>str.contains(\'pattern\')</code> — returns Boolean mask (regex supported)</li><li><code>str.startswith(\'A\')</code> / <code>str.endswith(\'.com\')</code></li><li><code>str.replace(\'old\', \'new\')</code> — substitute text</li><li><code>str.split(\'delimiter\')</code> — split into list; use <code>expand=True</code> to get DataFrame</li><li><code>str.extract(\'regex\')</code> — extract pattern matches</li><li><code>str.len()</code> — length of each string</li><li><code>str.count(\'pattern\')</code> — how many times pattern appears</li></ul><h3>Regex in Pandas str methods</h3><p>Most str methods support regular expressions, allowing powerful pattern matching. Use <code>regex=True</code> (default in contains) or raw strings like <code>r\'\\d+\'</code>.</p>',
    visual: '<pre style="font-size:13px;line-height:1.8">  Original Email Column:        After Cleaning:\n  ──────────────────────        ────────────────────────\n  \'  Alice@Gmail.COM  \'         \'alice@gmail.com\'     ← strip + lower\n  \'bob@Yahoo.com\'               \'bob@yahoo.com\'       ← lower\n  None                          None                  ← NaN preserved\n  \'CAROL@HOTMAIL.COM\'            \'carol@hotmail.com\'   ← lower\n\n  str.contains(\'gmail\')  → [True, False, NaN, False]\n  str.split(\'@\')         → [[\'alice\',\'gmail.com\'], [\'bob\',\'yahoo.com\']...]</pre>',
    code: 'import pandas as pd\n\ndf = pd.DataFrame({\n    \'name\': [\'  Alice Smith  \', \'bob jones\', \'CAROL WANG\', None],\n    \'email\': [\'Alice@Gmail.COM\', \'bob@yahoo.com\', \'carol@HOTMAIL.com\', \'dave@gmail.com\'],\n    \'city\': [\'Mumbai-India\', \'Delhi-India\', \'Chennai-India\', \'Pune-India\']\n})\n\n# Clean name column: strip whitespace, title case\ndf[\'name\'] = df[\'name\'].str.strip().str.title()\nprint(df[\'name\'])  # Alice Smith, Bob Jones, Carol Wang, NaN\n\n# Lowercase all emails\ndf[\'email\'] = df[\'email\'].str.lower()\n\n# Check if email is Gmail\ndf[\'is_gmail\'] = df[\'email\'].str.contains(\'gmail\', na=False)\n\n# Extract domain from email (split on @, take second part)\ndf[\'domain\'] = df[\'email\'].str.split(\'@\').str[1]  # .str[1] gets 2nd element\nprint(df[\'domain\'])  # gmail.com, yahoo.com, hotmail.com, gmail.com\n\n# Replace -India with empty string\ndf[\'city\'] = df[\'city\'].str.replace(\'-India\', \'\', regex=False)\n\n# Extract numbers from a string\ndf[\'order_id\'] = pd.Series([\'ORD123\', \'ORD456\', \'ORD789\', \'ORD000\'])\ndf[\'order_num\'] = df[\'order_id\'].str.extract(r\'(\\d+)\')  # Extract digits\n\n# Check string length\ndf[\'name_length\'] = df[\'name\'].str.len()\n\n# Filter rows using str.contains (creates boolean mask)\ngmail_users = df[df[\'email\'].str.contains(\'gmail\', na=False)]',
    codeLanguage: 'python',
    analogy: '<p>The <code>.str</code> accessor is like hiring a team of identical workers, each assigned to one cell of your text column. You give the instruction once — "lowercase everything" — and all workers do it simultaneously. Without <code>.str</code>, you\'d be writing a for-loop, which is like walking down the column cell by cell yourself. The team approach (vectorized) is both faster and more readable.</p>',
    interviewQA: [
      { q: 'How do you extract the domain from an email column in Pandas?', a: 'Use str.split("@") to split on @ which returns a list per row, then use .str[1] to get the second element (domain). For example: df["email"].str.split("@").str[1]. You can also use str.extract(r"@(.+)") with a regex capture group.' },
      { q: 'What does na=False do in str.contains()?', a: 'By default, str.contains() returns NaN for NaN input values, which can cause issues in boolean filtering. Setting na=False makes it return False for NaN values instead, so they are excluded rather than raising an error or propagating NaN into your mask.' },
      { q: 'How do you split a column into multiple columns?', a: 'Use str.split("delimiter", expand=True). The expand=True parameter converts the list result into a DataFrame with separate columns for each part. For example: df["name"].str.split(" ", expand=True) gives first name in column 0 and last name in column 1.' }
    ],
    recap: ['Use .str accessor for vectorized string operations on columns', 'NaN values are automatically preserved (return NaN) in str methods', 'str.contains() creates a Boolean mask — add na=False for safety', 'str.split("delim").str[n] extracts the nth part after splitting', 'Most methods support regex patterns for powerful pattern matching'],
    related: [2, 6, 8]
  },
  {
    id: 8, moduleId: 1, moduleName: 'Python & Pandas',
    title: 'DateTime Operations',
    summary: 'Pandas provides pd.to_datetime() to parse date strings and a .dt accessor for extracting components like month, weekday, and for resampling time series.',
    whyMatters: '<p>Most business datasets involve time — sales dates, transaction timestamps, user activity logs. Time-based analysis like "total sales per month" or "which day of week has highest orders" requires proper datetime parsing. Data scientists who can\'t handle dates are severely limited in their analysis capabilities.</p>',
    explanation: '<h3>Parsing Dates: pd.to_datetime()</h3><p>Raw data usually stores dates as strings ("2024-01-15", "Jan 15 2024", "15/01/2024"). <code>pd.to_datetime(col)</code> parses these into Pandas Timestamp objects, enabling time-based operations. Use <code>format=</code> for faster parsing of known formats.</p><h3>The .dt Accessor</h3><p>Similar to .str for strings, <code>.dt</code> gives access to date/time components on a datetime Series. Common properties: <code>.dt.year</code>, <code>.dt.month</code>, <code>.dt.day</code>, <code>.dt.hour</code>, <code>.dt.minute</code>, <code>.dt.dayofweek</code> (0=Monday, 6=Sunday), <code>.dt.day_name()</code>, <code>.dt.quarter</code>.</p><h3>Timedelta — Date Arithmetic</h3><p>Subtracting two datetime columns gives a Timedelta. <code>(df[\'end\'] - df[\'start\']).dt.days</code> gives the number of days between them — useful for calculating customer tenure or response time.</p><h3>resample() — Time Series Aggregation</h3><p>After setting a datetime column as the index, <code>df.resample(\'M\').sum()</code> aggregates data by month (M), week (W), day (D), hour (H), etc. This is the primary tool for time series analysis.</p>',
    visual: '<pre style="font-size:13px;line-height:1.8">  String column \'date\':        After pd.to_datetime():\n  \'2024-01-15\'                 Timestamp(\'2024-01-15\')\n  \'2024-02-20\'                 Timestamp(\'2024-02-20\')\n  \'2024-03-10\'                 Timestamp(\'2024-03-10\')\n\n  .dt.month  →  [1, 2, 3]       .dt.dayofweek → [0=Mon, 1=Tue...]\n  .dt.year   →  [2024, 2024, 2024]    .dt.day_name() → [\'Monday\'...]\n\n  resample(\'M\').sum():\n  2024-01  →  sum of all sales in January\n  2024-02  →  sum of all sales in February</pre>',
    code: 'import pandas as pd\n\ndf = pd.DataFrame({\n    \'date_str\': [\'2024-01-15\', \'2024-02-20\', \'2024-03-10\', \'2024-01-25\'],\n    \'sales\': [200, 350, 180, 400]\n})\n\n# Step 1: Convert string to datetime\ndf[\'date\'] = pd.to_datetime(df[\'date_str\'])  # Pandas auto-detects format\n# Or specify format for speed: pd.to_datetime(df[\'date_str\'], format=\'%Y-%m-%d\')\n\n# Step 2: Extract components with .dt accessor\ndf[\'year\'] = df[\'date\'].dt.year           # 2024, 2024, 2024, 2024\ndf[\'month\'] = df[\'date\'].dt.month         # 1, 2, 3, 1\ndf[\'day\'] = df[\'date\'].dt.day             # 15, 20, 10, 25\ndf[\'weekday\'] = df[\'date\'].dt.dayofweek   # 0=Mon, 6=Sun\ndf[\'day_name\'] = df[\'date\'].dt.day_name() # \'Monday\', \'Tuesday\'...\ndf[\'quarter\'] = df[\'date\'].dt.quarter     # 1, 1, 1, 1\n\n# Step 3: Date arithmetic — time between dates\ndf[\'signup\'] = pd.to_datetime(\'2023-01-01\')\ndf[\'days_since_signup\'] = (df[\'date\'] - df[\'signup\']).dt.days\n\n# Step 4: Filter by date\njan_sales = df[df[\'date\'].dt.month == 1]      # January only\nrecent = df[df[\'date\'] >= \'2024-02-01\']       # From Feb onwards\n\n# Step 5: resample() — aggregate by time period\ndf_ts = df.set_index(\'date\')               # Date must be index for resample\nmonthly = df_ts[\'sales\'].resample(\'M\').sum()   # Monthly totals\nweekly = df_ts[\'sales\'].resample(\'W\').mean()   # Weekly averages\nprint(monthly)',
    codeLanguage: 'python',
    analogy: '<p>Parsing dates with <code>pd.to_datetime()</code> is like converting handwritten dates on envelopes ("Jan 15, 2024") into a standardized computer-readable format. Once standardized, the <code>.dt</code> accessor is like a date calculator built into each cell — you can instantly ask "what day of the week was this?" or "what month does this fall in?" without any manual calculation. <code>resample()</code> is like sorting those envelopes into monthly folders and counting/summing what\'s in each folder.</p>',
    interviewQA: [
      { q: 'How do you convert a string column of dates to datetime in Pandas?', a: 'Use pd.to_datetime(df["date_col"]). Pandas auto-detects common formats. For non-standard formats, specify the format parameter like format="%d/%m/%Y" for faster and more reliable parsing. Always check for parse errors using errors="coerce" which converts unparseable values to NaT (Not a Time).' },
      { q: 'What does dayofweek return and what does 0 represent?', a: 'dt.dayofweek returns an integer 0–6, where 0 = Monday and 6 = Sunday (following the ISO standard). Use dt.day_name() if you want the string name like "Monday". This is useful for finding which days of the week have the most activity.' },
      { q: 'How would you get total monthly sales from a daily sales DataFrame?', a: 'Set the date column as the DataFrame index with set_index(), then use df["sales"].resample("M").sum(). The "M" frequency code aggregates to month-end. The result is a new Series indexed by month with the sum of all daily sales in that month.' }
    ],
    recap: ['pd.to_datetime() converts strings to Timestamps — use format= for speed', '.dt accessor extracts year, month, day, dayofweek, hour, etc.', 'Date arithmetic: subtract two datetime columns to get Timedelta', '.dt.days extracts the integer number of days from a Timedelta', 'resample("M"/"W"/"D") aggregates time series — requires datetime index'],
    related: [3, 6, 9]
  },
  {
    id: 9, moduleId: 1, moduleName: 'Python & Pandas',
    title: 'NumPy Arrays',
    summary: 'NumPy arrays are the fast, memory-efficient foundation of all numerical Python — operations run in compiled C code, making them 10-100x faster than Python loops.',
    whyMatters: '<p>Pandas is built on top of NumPy. Understanding NumPy arrays — shape, reshape, broadcasting, and vectorized operations — is essential because many Pandas operations expose raw NumPy arrays. Machine learning libraries (scikit-learn, TensorFlow, PyTorch) all use NumPy-compatible arrays as their fundamental data structure.</p>',
    explanation: '<h3>What Makes NumPy Fast</h3><p>A Python list can hold any type of object and is stored as pointers in memory. A NumPy array is a contiguous block of memory with a fixed type (e.g., float64). This homogeneous layout enables CPU-level SIMD (vectorized) operations, making NumPy 10-100x faster for numerical computation.</p><h3>Shape and Reshape</h3><p><code>arr.shape</code> returns a tuple: (rows, columns) for 2D arrays. <code>arr.reshape(rows, cols)</code> changes the shape without copying data. The total number of elements must stay the same. Use -1 as a dimension to let NumPy calculate it: <code>arr.reshape(-1, 1)</code> converts a 1D array to a 2D column vector.</p><h3>Broadcasting</h3><p>Broadcasting is NumPy\'s powerful rule for operating on arrays of different shapes. When you do <code>arr + 5</code>, NumPy "broadcasts" the scalar 5 to match the array shape, adding it to every element. For 2D arrays, a (3,4) array + a (1,4) array broadcasts the second array across all 3 rows.</p><h3>Vectorized Operations vs Loops</h3><p>Instead of looping to square each element, use <code>arr ** 2</code>. Instead of looping to sum arrays, use <code>arr1 + arr2</code>. Vectorized operations run in C, not Python — always prefer them over explicit loops in data science code.</p>',
    visual: '<pre style="font-size:13px;line-height:1.8">  arr = np.array([[1,2,3],[4,5,6]])   arr.shape = (2, 3)\n  arr.reshape(3, 2) = [[1,2],[3,4],[5,6]]\n  arr.reshape(6) = [1,2,3,4,5,6]  (flatten)\n  arr.reshape(-1,1) = [[1],[2],[3],[4],[5],[6]]  (column vector)\n\n  Broadcasting: arr + 10           arr * [1,2,3] (broadcasts across rows)\n  [[1,2,3]    [[11,12,13]          [[1,4,9]\n   [4,5,6]] +  [14,15,16]]          [4,10,18]]\n        ↑ 10 broadcast to every element</pre>',
    code: 'import numpy as np\n\n# Create arrays\narr1d = np.array([1, 2, 3, 4, 5, 6])         # 1D array, shape (6,)\narr2d = np.array([[1,2,3],[4,5,6]])             # 2D array, shape (2,3)\narr_zeros = np.zeros((3, 4))                    # 3x4 of zeros\narr_ones = np.ones((2, 2))                      # 2x2 of ones\narr_range = np.arange(0, 10, 2)                 # [0,2,4,6,8]\narr_rand = np.random.randn(3, 4)                # 3x4 random normal\n\n# Shape and reshape\nprint(arr2d.shape)         # (2, 3)\nreshaped = arr1d.reshape(2, 3)   # [[1,2,3],[4,5,6]]\nreshaped2 = arr1d.reshape(-1, 1) # Column vector: [[1],[2],[3],[4],[5],[6]]\nflat = arr2d.flatten()           # [1,2,3,4,5,6] — 1D copy\n\n# Vectorized operations (NO LOOP NEEDED)\nsquared = arr1d ** 2             # [1, 4, 9, 16, 25, 36] — much faster than loop\ndoubled = arr2d * 2              # Multiplies every element by 2\nlog_arr = np.log(arr1d)          # Element-wise natural log\nexp_arr = np.exp(arr1d)          # Element-wise e^x\n\n# Broadcasting\nrow_bias = np.array([1, 2, 3])   # Shape (3,)\nresult = arr2d + row_bias         # (2,3) + (3,) — broadcasts across rows\nprint(result)  # [[2,4,6],[5,7,9]]\n\n# Aggregations\nprint(arr2d.sum())          # Total sum of all elements\nprint(arr2d.sum(axis=0))    # Sum of each column → [5, 7, 9]\nprint(arr2d.sum(axis=1))    # Sum of each row → [6, 15]\nprint(arr2d.mean())         # Mean of all elements\nprint(arr2d.max(axis=0))    # Max per column\n\n# Boolean indexing (same as Pandas)\nmask = arr1d > 3\nprint(arr1d[mask])  # [4, 5, 6]\n\n# Speed comparison: NumPy vs loop\nimport time\nn = 1_000_000\npython_list = list(range(n))\nnp_arr = np.arange(n, dtype=float)\n\nstart = time.time()\n_ = [x**2 for x in python_list]  # Python loop\nprint(f\'Loop: {time.time()-start:.3f}s\')\n\nstart = time.time()\n_ = np_arr ** 2                   # NumPy vectorized\nprint(f\'NumPy: {time.time()-start:.3f}s\')  # ~10-50x faster',
    codeLanguage: 'python',
    analogy: '<p>A Python list is like a collection of boxes, each potentially a different size and type — flexible but slow to process because you must handle each box individually. A NumPy array is like a military-grade shelf of identical uniform slots — highly regimented, but this uniformity lets a forklift (the CPU) process an entire row simultaneously rather than one item at a time. Broadcasting is like telling the forklift "add 5 to every slot" — it scales up automatically without you having to specify every cell.</p>',
    interviewQA: [
      { q: 'What is broadcasting in NumPy?', a: 'Broadcasting is NumPy\'s mechanism to perform arithmetic on arrays of different shapes without explicitly copying data. When you add a (3,4) array and a (1,4) array, NumPy automatically "broadcasts" the smaller array along the missing dimension to match shapes. This saves memory and code complexity.' },
      { q: 'What is the difference between reshape(-1, 1) and flatten()?', a: 'reshape(-1, 1) converts an array to a 2D column vector where -1 tells NumPy to infer that dimension. The result is shape (n, 1) — a 2D array. flatten() converts any array to a 1D copy. Machine learning APIs often require 2D input, so reshape(-1, 1) is commonly used to prepare 1D feature arrays.' },
      { q: 'Why are NumPy operations faster than Python loops?', a: 'NumPy operations execute in pre-compiled C code on contiguous memory blocks of uniform type. Python loops have interpreter overhead for each iteration. NumPy also uses CPU SIMD (Single Instruction Multiple Data) instructions that process multiple values simultaneously. For 1 million elements, NumPy is typically 10-100x faster.' }
    ],
    recap: ['NumPy arrays are homogeneous (fixed type) — stored in contiguous memory for speed', 'shape returns (rows, cols); reshape changes dimensions without copying data', 'Use reshape(-1, 1) to convert 1D to column vector for ML libraries', 'Broadcasting lets arrays of different shapes operate together efficiently', 'Always prefer vectorized operations (arr ** 2) over Python loops'],
    related: [5, 10, 14]
  },
  {
    id: 10, moduleId: 1, moduleName: 'Python & Pandas',
    title: 'Memory Optimization',
    summary: 'Reduce Pandas DataFrame memory usage by casting columns to efficient dtypes — especially using category dtype for low-cardinality strings, which can cut memory by 80%+.',
    whyMatters: '<p>When working with large datasets (millions of rows), memory errors and slow performance are common bottlenecks. Knowing how to profile and optimize memory usage is a signal of production-readiness — interviewers for data engineering roles specifically ask this.</p>',
    explanation: '<h3>Why Default Dtypes Are Wasteful</h3><p>Pandas assigns generic dtypes by default: int64 (8 bytes/value), float64 (8 bytes/value), object for strings. For a column with only values 0-100, int8 (1 byte) is sufficient. A column with only "Yes"/"No" stored as object uses 70+ bytes per value — category dtype can reduce this to ~1 byte.</p><h3>Checking Memory Usage</h3><p><code>df.info(memory_usage=\'deep\')</code> shows the true memory footprint of each column including string objects. <code>df.memory_usage(deep=True).sum()</code> gives total bytes.</p><h3>Numeric Downcasting</h3><p>Use <code>pd.to_numeric(df[\'col\'], downcast=\'integer\')</code> to auto-select the smallest integer type that fits the data range. Or explicitly cast: <code>df[\'age\'].astype(np.int8)</code> for ages 0-100.</p><h3>Category Dtype — The Biggest Win</h3><p>For string/object columns with few unique values (like "gender", "city", "product_category"), use <code>astype(\'category\')</code>. Pandas stores the unique values once and uses integer codes internally. A column with 1M rows but only 10 unique cities uses 10 strings + 1M integers instead of 1M strings.</p><h3>When NOT to Use Category</h3><p>High cardinality columns (like unique user IDs, emails) have too many unique values — category doesn\'t help and may use more memory than object dtype.</p>',
    visual: '<pre style="font-size:13px;line-height:1.8">  Column: \'City\' (1 million rows, 5 unique cities)\n  ──────────────────────────────────────────────────\n  dtype=object:    ~1 million × 70 bytes ≈ 70 MB\n  dtype=category:  5 × 70 bytes + 1 million × 1 byte ≈ 1.4 MB\n  ──────────────────────────────────────────────────\n  Memory saved: ~98%!\n\n  Integer downcasting:\n  int64 (default) → 8 bytes per value\n  int32           → 4 bytes per value (saves 50%)\n  int16           → 2 bytes per value (saves 75%)\n  int8            → 1 byte  per value (saves 87.5%, range -128 to 127)</pre>',
    code: 'import pandas as pd\nimport numpy as np\n\n# Simulate a large DataFrame\ndf = pd.DataFrame({\n    \'user_id\':  range(1_000_000),\n    \'age\':      np.random.randint(18, 80, 1_000_000),  # int64 by default\n    \'score\':    np.random.uniform(0, 100, 1_000_000),  # float64 by default\n    \'city\':     np.random.choice([\'Mumbai\',\'Delhi\',\'Pune\',\'Chennai\',\'Kolkata\'], 1_000_000),  # object\n    \'gender\':   np.random.choice([\'M\', \'F\'], 1_000_000)  # object\n})\n\n# Step 1: Check memory usage before optimization\nprint(df.info(memory_usage=\'deep\'))\nprint(f\'Before: {df.memory_usage(deep=True).sum() / 1024**2:.1f} MB\')\n\n# Step 2: Downcast numeric columns\ndf[\'age\'] = df[\'age\'].astype(np.int8)       # Ages fit in int8 (range -128 to 127)\ndf[\'score\'] = df[\'score\'].astype(np.float32) # float32 saves 50% vs float64\n\n# Or use pd.to_numeric for automatic downcasting\ndf[\'user_id\'] = pd.to_numeric(df[\'user_id\'], downcast=\'integer\')\n\n# Step 3: Convert low-cardinality string columns to category\ndf[\'city\'] = df[\'city\'].astype(\'category\')    # 5 unique values → huge savings\ndf[\'gender\'] = df[\'gender\'].astype(\'category\') # 2 unique values → massive savings\n\n# Step 4: Check memory after optimization\nprint(f\'After: {df.memory_usage(deep=True).sum() / 1024**2:.1f} MB\')\n# Typically 80-90% reduction!\n\n# Category dtype — see the categories and codes\nprint(df[\'city\'].cat.categories)  # Index([\'Chennai\', \'Delhi\', \'Kolkata\', \'Mumbai\', \'Pune\'])\nprint(df[\'city\'].cat.codes.head())  # Shows integer codes: 0,1,2,3,4\n\n# Pro tip: specify dtypes when reading CSV to save memory from the start\ndf_optimized = pd.read_csv(\'data.csv\', dtype={\n    \'age\': np.int8,\n    \'city\': \'category\',\n    \'gender\': \'category\'\n})',
    codeLanguage: 'python',
    analogy: '<p>Imagine storing 1 million copies of the word "Mumbai" in a spreadsheet. The object dtype approach is like writing "Mumbai" in full on 1 million sticky notes. The category dtype approach is like creating one master index card that says "City Code 1 = Mumbai", then putting just the number "1" on each of the million rows. You save the space of writing "Mumbai" 999,999 extra times. Downcasting integers is like using a small storage bin (int8) instead of an oversized warehouse (int64) when you only need to store numbers up to 127.</p>',
    interviewQA: [
      { q: 'What is category dtype in Pandas and when should you use it?', a: 'Category dtype stores a column\'s unique values once in a lookup table and uses small integer codes for each row. It is most beneficial for columns with low cardinality (few unique values relative to total rows) — like gender, city, product_category. It can reduce memory by 80-95% for such columns compared to object dtype.' },
      { q: 'What is the difference between int8 and int64, and when would you downcast?', a: 'int64 uses 8 bytes per value (range ±9.2 quintillion); int8 uses 1 byte (range -128 to 127). Downcasting to int8 saves 87.5% memory. Downcast when the actual data range fits within the smaller type — for example, ages (0-120) fit in int8. Always check the actual min/max before downcasting to avoid overflow.' },
      { q: 'How do you profile memory usage of a Pandas DataFrame?', a: 'Use df.info(memory_usage="deep") which shows per-column memory including the actual string sizes (deep=True accounts for string object overhead). df.memory_usage(deep=True).sum() gives total bytes. Divide by 1024**2 to convert to MB. The deep parameter is critical for object columns because without it, Pandas underestimates string memory.' }
    ],
    recap: ['Default dtypes (int64, float64, object) are often wasteful for real data', 'category dtype is the biggest win for low-cardinality string columns (few unique values)', 'Downcast integers: int8 (1 byte), int16 (2 bytes), int32 (4 bytes) vs int64 (8 bytes)', 'float32 halves float64 memory with minimal precision loss for ML features', 'Specify dtypes at pd.read_csv() time to avoid loading large files into memory first'],
    related: [9, 6, 1]
  },
  {
    id: 11, moduleId: 2, moduleName: 'Statistics & Machine Learning',
    title: 'Probability Distributions',
    summary: 'A probability distribution describes how likely each value is — normal distributions are bell-shaped; skewed ones have long tails to the left or right.',
    whyMatters: '<p>Understanding distributions is the foundation of all statistics and machine learning. Knowing if your data is normally distributed affects which statistical tests you can use, how to handle outliers, and whether your model assumptions hold. Interviewers ask "how do you identify the distribution of a feature?" in almost every data science role.</p>',
    explanation: '<h3>Normal Distribution (Gaussian)</h3><p>The classic bell curve. Mean = Median = Mode (all at the center). Most values cluster around the mean, and they fall off symmetrically in both directions. Characterized by mean (μ) and standard deviation (σ). The 68-95-99.7 rule: 68% of data falls within 1σ, 95% within 2σ, 99.7% within 3σ of the mean. Examples: heights, measurement errors, test scores.</p><h3>Right-Skewed (Positive Skew)</h3><p>The tail extends to the RIGHT. Most values are on the left (low values), but a few extreme high values pull the mean upward. Mean > Median. Examples: income distributions (most people earn little, a few earn millions), house prices, number of social media followers.</p><h3>Left-Skewed (Negative Skew)</h3><p>The tail extends to the LEFT. Most values are high, but a few extreme low values pull the mean downward. Mean < Median. Examples: exam scores when the test is easy (most score high, few fail).</p><h3>Uniform Distribution</h3><p>Every value is equally likely. A flat histogram. Example: rolling a fair die.</p><h3>How to Identify from a Histogram</h3><ul><li>Look at the shape: symmetric bell = normal, asymmetric = skewed</li><li>Check skewness value: 0 = symmetric, positive = right-skewed, negative = left-skewed</li><li>Mean vs Median: if mean > median → right-skewed; if mean < median → left-skewed</li></ul>',
    visual: '<svg viewBox="0 0 500 180" width="100%" style="font-family:monospace">' +
      '<text x="10" y="20" font-size="12" fill="currentColor">Normal</text>' +
      '<path d="M 10 150 Q 60 150 80 80 Q 100 20 120 80 Q 140 150 200 150" fill="none" stroke="#3b82f6" stroke-width="2.5"/>' +
      '<text x="170" y="20" font-size="12" fill="currentColor">Right-Skewed</text>' +
      '<path d="M 180 150 Q 200 100 210 60 Q 220 30 230 60 Q 250 100 350 148" fill="none" stroke="#ef4444" stroke-width="2.5"/>' +
      '<text x="360" y="20" font-size="12" fill="currentColor">Left-Skewed</text>' +
      '<path d="M 360 148 Q 430 100 450 60 Q 460 30 470 60 Q 480 100 495 150" fill="none" stroke="#10b981" stroke-width="2.5"/>' +
      '<text x="80" y="170" font-size="10" fill="#64748b">Mean=Median=Mode</text>' +
      '<text x="230" y="170" font-size="10" fill="#64748b">Mean &gt; Median</text>' +
      '<text x="400" y="170" font-size="10" fill="#64748b">Mean &lt; Median</text>' +
      '</svg>',
    code: 'import pandas as pd\nimport numpy as np\n\n# Generate sample data with known distributions\nnormal_data = np.random.normal(loc=50, scale=10, size=1000)  # mean=50, std=10\nskewed_data = np.random.exponential(scale=2, size=1000)       # right-skewed\n\n# Create a Series to analyze\ns = pd.Series(normal_data)\n\n# Descriptive statistics — KEY metrics to check\nprint(s.describe())\n# count, mean, std, min, 25%, 50% (median), 75%, max\n\n# Check mean vs median (quick skewness indicator)\nprint(f\'Mean:   {s.mean():.2f}\')\nprint(f\'Median: {s.median():.2f}\')\n# If Mean ≈ Median → likely normal\n# If Mean > Median → right-skewed (positive)\n# If Mean < Median → left-skewed (negative)\n\n# Skewness value\nprint(f\'Skewness: {s.skew():.3f}\')\n# Close to 0 → normal; positive → right-skewed; negative → left-skewed\n\n# Kurtosis — measure of tail heaviness\nprint(f\'Kurtosis: {s.kurtosis():.3f}\')\n# Normal ≈ 0; positive (leptokurtic) → heavy tails; negative → flat\n\n# Plot histogram to visually check\nimport matplotlib.pyplot as plt\nplt.figure(figsize=(12, 4))\n\nplt.subplot(1, 2, 1)\nplt.hist(normal_data, bins=30, color=\'#3b82f6\', edgecolor=\'white\')\nplt.title(\'Normal Distribution\')   # Should look like bell curve\nplt.axvline(np.mean(normal_data), color=\'red\', label=\'Mean\')\nplt.axvline(np.median(normal_data), color=\'green\', label=\'Median\')\n\nplt.subplot(1, 2, 2)\nplt.hist(skewed_data, bins=30, color=\'#ef4444\', edgecolor=\'white\')\nplt.title(\'Right-Skewed Distribution\')  # Tail on right\nplt.tight_layout()\nplt.show()',
    codeLanguage: 'python',
    analogy: '<p>Imagine measuring the daily commute time of 1000 people. Most cluster around 30 minutes — that\'s the normal bell curve. Now measure the net worth of 1000 people: most have modest savings (left side of histogram), but a handful of billionaires create a very long right tail — that\'s right-skewed. If you measured the percentage of a 100-question test that students got right when the test was very easy, most students would score 90-100% with a few failing — that long tail on the left is left-skewed.</p>',
    interviewQA: [
      { q: 'How do you identify if data is normally distributed from a histogram?', a: 'Look for a symmetric bell shape with a single peak (mode) centered at the mean. Also check: mean ≈ median (both should be close to the center), skewness close to 0, and most data falling within 2 standard deviations of the mean. You can also use statistical tests like Shapiro-Wilk for formal verification.' },
      { q: 'What does positive skewness indicate about mean vs median?', a: 'Positive (right) skewness means the tail extends to the right. A few very large values pull the mean upward above the median. So mean > median for right-skewed data. Income data is a classic example — the median income is much lower than the mean income because a few very high earners inflate the mean.' },
      { q: 'Why does it matter if data is normally distributed for machine learning?', a: 'Many ML algorithms and statistical tests assume normality — linear regression residuals should be normally distributed, logistic regression benefits from normally distributed features, and parametric tests like t-tests require it. Non-normal data can violate model assumptions, leading to biased estimates. Log transformation can normalize right-skewed data.' }
    ],
    recap: ['Normal: bell-shaped, mean=median=mode, symmetric', 'Right-skewed: tail on right, mean > median (income, prices)', 'Left-skewed: tail on left, mean < median (easy exam scores)', 'Skewness ≈ 0 → normal; positive → right-skewed; negative → left-skewed', '68-95-99.7 rule: 68% within 1σ, 95% within 2σ, 99.7% within 3σ'],
    related: [12, 13, 15]
  },
  {
    id: 12, moduleId: 2, moduleName: 'Statistics & Machine Learning',
    title: 'Correlation',
    summary: 'Correlation measures the linear relationship between two variables — Pearson r ranges from -1 (perfect inverse) to +1 (perfect direct relationship), with 0 meaning no linear relationship.',
    whyMatters: '<p>Correlation analysis is the first step in understanding relationships between features. Interviewers ask "how do you find which features relate to your target variable?" and "what is correlation vs causation?" — these are foundational statistical thinking questions.</p>',
    explanation: '<h3>Pearson Correlation Coefficient (r)</h3><p>Measures the <strong>linear</strong> relationship between two numeric variables. Values range from -1 to +1: r = +1 means perfect positive linear relationship (as X increases, Y increases proportionally); r = -1 means perfect negative linear relationship; r = 0 means no linear relationship (though a non-linear one may exist).</p><h3>Interpreting Strength</h3><ul><li>|r| ≥ 0.7: Strong relationship</li><li>0.4 ≤ |r| < 0.7: Moderate relationship</li><li>0.1 ≤ |r| < 0.4: Weak relationship</li><li>|r| < 0.1: Negligible relationship</li></ul><h3>Correlation Heatmap</h3><p>A correlation matrix shows pairwise correlations for all numeric columns. A heatmap makes it visual: dark red = strong positive, dark blue = strong negative, light = weak/no correlation. The diagonal is always 1 (a variable is perfectly correlated with itself).</p><h3>Correlation vs Causation — Critical Concept</h3><p>High correlation does NOT mean one variable causes the other. Classic example: ice cream sales and drowning rates are highly correlated (both peak in summer) — but ice cream doesn\'t cause drowning. The hidden variable (summer / heat) drives both. Always look for confounding variables.</p><h3>Spearman Correlation</h3><p>Use when data is ordinal or not normally distributed. Measures rank correlation (monotonic relationship) rather than linear relationship. More robust to outliers.</p>',
    visual: '<pre style="font-size:13px;line-height:1.8">  Correlation Heatmap (example 4 features):\n  ─────────────────────────────────────────\n          Age   Income  Score  Hours\n  Age    [1.00]  0.72   -0.15   0.08\n  Income  0.72  [1.00]  -0.20   0.45\n  Score  -0.15  -0.20  [1.00]  -0.60\n  Hours   0.08   0.45  -0.60  [1.00]\n  ─────────────────────────────────────────\n  ► Age & Income: strong positive (0.72) — older → higher income\n  ► Score & Hours: moderate negative (-0.60) — more hours → lower score\n  ► Diagonal always = 1.0 (feature vs itself)</pre>',
    code: 'import pandas as pd\nimport numpy as np\n\ndf = pd.DataFrame({\n    \'age\':    [22, 25, 30, 35, 40, 45, 50],\n    \'income\': [30, 35, 50, 60, 70, 80, 90],   # Positive correlation with age\n    \'score\':  [90, 85, 75, 70, 65, 60, 55],   # Negative correlation with age\n    \'random\': np.random.randn(7)               # No correlation\n})\n\n# Pearson correlation between two columns\nr = df[\'age\'].corr(df[\'income\'])\nprint(f\'Age vs Income: r = {r:.3f}\')  # Should be close to 1\n\n# Full correlation matrix (pairwise for all numeric columns)\ncorr_matrix = df.corr(method=\'pearson\')  # default is pearson\nprint(corr_matrix)\n\n# Spearman correlation (rank-based, robust to outliers)\ncorr_spearman = df.corr(method=\'spearman\')\n\n# Find features most correlated with \'score\'\ntarget_corr = corr_matrix[\'score\'].drop(\'score\').abs().sort_values(ascending=False)\nprint(target_corr)  # Shows which features best predict score\n\n# Heatmap visualization\nimport seaborn as sns\nimport matplotlib.pyplot as plt\n\nplt.figure(figsize=(8, 6))\nsns.heatmap(\n    corr_matrix,\n    annot=True,      # Show correlation values\n    fmt=\'.2f\',       # 2 decimal places\n    cmap=\'coolwarm\', # Red=positive, Blue=negative\n    center=0,        # Center color at 0\n    square=True,     # Square cells\n    vmin=-1, vmax=1  # Fix scale\n)\nplt.title(\'Correlation Heatmap\')\nplt.show()\n\n# Check correlation vs causation\n# These might correlate but no causation:\ndf[\'ice_cream_sales\'] = [100, 120, 200, 250, 300, 280, 150]\ndf[\'drowning_rate\'] = [2, 3, 5, 6, 7, 6, 3]\nprint(df[\'ice_cream_sales\'].corr(df[\'drowning_rate\']))  # High! But no causation',
    codeLanguage: 'python',
    analogy: '<p>Correlation is like measuring how synchronized two dancers are. If both always step left together and step right together — that\'s +1 correlation (perfectly synchronized). If one steps left every time the other steps right — that\'s -1 (perfectly anti-synchronized). If they dance completely independently — that\'s 0. The key insight is: two dancers can be perfectly synchronized without one CONTROLLING the other — maybe they\'re both just following the same music (confounding variable). That\'s correlation without causation.</p>',
    interviewQA: [
      { q: 'What is the difference between correlation and causation?', a: 'Correlation means two variables change together (statistically linked). Causation means one directly causes the other. A high correlation does not imply causation — there may be a confounding variable driving both, or it may be coincidental. To establish causation, you need controlled experiments or causal inference methods.' },
      { q: 'When would you use Spearman correlation instead of Pearson?', a: 'Spearman correlation is preferred when data is ordinal (rankings), not normally distributed, or contains significant outliers. Spearman measures monotonic relationships (consistently increasing/decreasing) rather than linear ones. Since it works on ranks rather than raw values, it is robust to extreme values that would distort Pearson r.' },
      { q: 'What does a correlation of -0.85 between two features tell you?', a: 'A correlation of -0.85 indicates a strong negative linear relationship — when one variable increases, the other tends to decrease proportionally. The magnitude 0.85 is close to 1, indicating a strong relationship. In ML feature selection, highly correlated features (|r| > 0.9) can cause multicollinearity problems in linear models — you may want to drop one.' }
    ],
    recap: ['Pearson r ranges from -1 to +1; 0 = no linear relationship', 'Strong: |r| ≥ 0.7; Moderate: 0.4-0.7; Weak: 0.1-0.4', 'Correlation does NOT imply causation — always look for confounders', 'Correlation matrix + heatmap shows all pairwise relationships at once', 'Use Spearman for ordinal or non-normal data; use Pearson for continuous normal data'],
    related: [11, 13, 19]
  },
  {
    id: 13, moduleId: 2, moduleName: 'Statistics & Machine Learning',
    title: 'Outlier Detection',
    summary: 'Outliers are extreme data points that differ significantly from the rest — detected using IQR (1.5× rule) or Z-scores (±3 standard deviations).',
    whyMatters: '<p>Outliers can severely distort model performance, skew statistical measures, and represent either data errors or genuine extreme events. Knowing when to remove them vs keep them is a key data quality decision. Interviewers ask: "How do you handle outliers?" — and expect you to know multiple methods and their tradeoffs.</p>',
    explanation: '<h3>IQR Method (Interquartile Range)</h3><p>The IQR is the range between Q1 (25th percentile) and Q3 (75th percentile). The "fence" method flags values below <strong>Q1 − 1.5×IQR</strong> or above <strong>Q3 + 1.5×IQR</strong> as outliers. This is the method used by boxplots and is robust because it doesn\'t depend on the mean (which outliers distort).</p><h3>Z-Score Method</h3><p>Calculates how many standard deviations a point is from the mean: Z = (x - mean) / std. Values with |Z| > 3 are typically flagged as outliers. This method assumes a normal distribution and is sensitive to the very outliers you\'re trying to detect (since they inflate the mean and std).</p><h3>Visualizing Outliers</h3><ul><li><strong>Boxplot</strong>: whiskers extend to 1.5×IQR; dots beyond are outliers</li><li><strong>Scatter plot</strong>: extreme points far from the cluster</li><li><strong>Histogram</strong>: bars at the extreme ends of the distribution</li></ul><h3>What to Do with Outliers</h3><ul><li><strong>Remove</strong>: if they\'re data entry errors or impossible values</li><li><strong>Cap (Winsorize)</strong>: replace with the fence value — preserves sample size</li><li><strong>Keep</strong>: if they represent genuine extreme events (fraud detection — outliers ARE the target!)</li><li><strong>Transform</strong>: log transform reduces the impact of outliers in skewed data</li></ul>',
    visual: '<table style="width:100%;border-collapse:collapse;font-size:13px">' +
      '<thead><tr style="background:#e94560;color:white"><th style="padding:8px">Method</th><th style="padding:8px">Lower Bound</th><th style="padding:8px">Upper Bound</th><th style="padding:8px">Assumption</th></tr></thead>' +
      '<tbody>' +
      '<tr style="background:rgba(59,130,246,0.1)"><td style="padding:8px;border:1px solid #e2e8f0"><strong>IQR (1.5×)</strong></td><td style="padding:8px;border:1px solid #e2e8f0">Q1 − 1.5 × IQR</td><td style="padding:8px;border:1px solid #e2e8f0">Q3 + 1.5 × IQR</td><td style="padding:8px;border:1px solid #e2e8f0">None (non-parametric)</td></tr>' +
      '<tr style="background:rgba(239,68,68,0.1)"><td style="padding:8px;border:1px solid #e2e8f0"><strong>Z-Score (±3)</strong></td><td style="padding:8px;border:1px solid #e2e8f0">Mean − 3×Std</td><td style="padding:8px;border:1px solid #e2e8f0">Mean + 3×Std</td><td style="padding:8px;border:1px solid #e2e8f0">Normal distribution</td></tr>' +
      '<tr style="background:rgba(16,185,129,0.1)"><td style="padding:8px;border:1px solid #e2e8f0"><strong>Modified Z-Score</strong></td><td style="padding:8px;border:1px solid #e2e8f0">Median-based |Z|>3.5</td><td style="padding:8px;border:1px solid #e2e8f0">Median-based |Z|>3.5</td><td style="padding:8px;border:1px solid #e2e8f0">Robust to outliers</td></tr>' +
      '</tbody></table>',
    code: 'import pandas as pd\nimport numpy as np\n\ndata = pd.Series([10, 12, 11, 14, 13, 100, 11, 12, 9, 11, 10, 200])\n# 100 and 200 are obvious outliers\n\n# ─── METHOD 1: IQR METHOD ───────────────────────\nQ1 = data.quantile(0.25)  # 25th percentile\nQ3 = data.quantile(0.75)  # 75th percentile\nIQR = Q3 - Q1             # Interquartile range\n\nlower_fence = Q1 - 1.5 * IQR  # Below this = outlier\nupper_fence = Q3 + 1.5 * IQR  # Above this = outlier\n\noutlier_mask = (data < lower_fence) | (data > upper_fence)\noutliers_iqr = data[outlier_mask]\nclean_iqr = data[~outlier_mask]\nprint(f\'IQR: lower={lower_fence:.1f}, upper={upper_fence:.1f}\')\nprint(f\'Outliers: {outliers_iqr.tolist()}\')\n\n# ─── METHOD 2: Z-SCORE METHOD ──────────────────\nfrom scipy import stats\n\nz_scores = np.abs(stats.zscore(data))\noutlier_mask_z = z_scores > 3\noutliers_z = data[outlier_mask_z]\nclean_z = data[~outlier_mask_z]\nprint(f\'Z-score outliers: {outliers_z.tolist()}\')\n\n# ─── HANDLING OUTLIERS ─────────────────────────\n\n# Option 1: Remove outliers\nclean_data = data[~outlier_mask]\nprint(f\'Original size: {len(data)}, Cleaned: {len(clean_data)}\')\n\n# Option 2: Winsorize (cap at fence values)\ncapped = data.clip(lower=lower_fence, upper=upper_fence)\nprint(f\'Capped: {capped.tolist()}\')\n\n# Option 3: Log transform to reduce skewness\n# Only for positive values\nlog_data = np.log1p(data)  # log(1+x) handles zeros safely\nprint(f\'Log transformed max: {log_data.max():.2f} vs original: {data.max()}\')',
    codeLanguage: 'python',
    analogy: '<p>Think of a classroom where 30 students score between 60-90 on an exam, but one student scores 3 (maybe they were sick) and one scores 200 (data entry error — max is 100). These outliers are like that one person in a group photo who stands 10 feet away from everyone else — they\'re technically in the photo but don\'t represent the group. The IQR method is like drawing a box around the middle 50% of students and flagging anyone more than 1.5 box-lengths outside as suspicious. The Z-score method asks "how many standard deviations away from the average is this person?"</p>',
    interviewQA: [
      { q: 'What is the IQR method for outlier detection?', a: 'IQR (Interquartile Range) = Q3 - Q1. Values below Q1 - 1.5×IQR or above Q3 + 1.5×IQR are flagged as outliers. This method is non-parametric — it doesn\'t assume a distribution — and is robust because it\'s based on quantiles, not the mean which outliers can distort.' },
      { q: 'When would you keep outliers instead of removing them?', a: 'When outliers represent genuine rare events rather than errors. In fraud detection, the fraudulent transactions ARE the outliers — removing them defeats the purpose. In manufacturing, defective products are the interesting cases. You keep outliers when the goal is to detect or predict these extreme cases.' },
      { q: 'What is Winsorization and why use it over removal?', a: 'Winsorization caps outliers at the fence values (e.g., replace anything above Q3+1.5*IQR with that exact fence value) rather than removing those rows entirely. This preserves sample size and maintains the distribution shape while eliminating the distorting effect of extreme values. It\'s preferred when data is limited and you can\'t afford to lose rows.' }
    ],
    recap: ['IQR method: flag below Q1-1.5*IQR or above Q3+1.5*IQR — non-parametric, robust', 'Z-score method: |Z| > 3 flags outliers — assumes normal distribution', 'Options: remove, cap (winsorize), keep, or transform (log)', 'KEEP outliers when they ARE the signal (fraud, defects, anomalies)', 'Visualize with boxplot — dots beyond whiskers are IQR outliers'],
    related: [11, 12, 15]
  },
  {
    id: 14, moduleId: 2, moduleName: 'Statistics & Machine Learning',
    title: 'Supervised vs Unsupervised Learning',
    summary: 'Supervised learning trains on labeled data (known answers) to predict outputs; unsupervised learning finds hidden patterns in unlabeled data.',
    whyMatters: '<p>This is often the first ML question in any interview — "classify this problem as supervised or unsupervised." Getting this right demonstrates fundamental ML literacy and guides every subsequent modeling decision.</p>',
    explanation: '<h3>Supervised Learning</h3><p>You have a dataset where each row has an input (features X) AND a known output (label y). The model learns the mapping X → y during training, then predicts y for new X values it hasn\'t seen.</p><ul><li><strong>Classification</strong>: output is a category (spam/not spam, disease/healthy, cat/dog). Algorithms: Logistic Regression, Decision Trees, Random Forest, SVM, Neural Networks.</li><li><strong>Regression</strong>: output is a continuous number (house price, temperature, sales). Algorithms: Linear Regression, Ridge, Lasso, Gradient Boosting.</li></ul><h3>Unsupervised Learning</h3><p>You have features X but NO labels y. The algorithm finds patterns, structure, or groupings on its own — there\'s no "right answer" to compare against.</p><ul><li><strong>Clustering</strong>: group similar data points — K-Means, DBSCAN, Hierarchical Clustering. Use case: customer segmentation.</li><li><strong>Dimensionality Reduction</strong>: reduce features while preserving information — PCA, t-SNE, UMAP. Use case: visualization, removing noise.</li><li><strong>Anomaly Detection</strong>: find unusual data points — Isolation Forest, Autoencoders.</li></ul><h3>Semi-supervised and Reinforcement Learning</h3><p>Semi-supervised: small labeled + large unlabeled data. Reinforcement: agent learns by trial and error with reward signals (games, robotics).</p>',
    visual: '<pre style="font-size:13px;line-height:1.8">  SUPERVISED LEARNING                  UNSUPERVISED LEARNING\n  ────────────────────────────         ──────────────────────────────\n  Data:  X (features) + y (label)      Data:  X only (no labels)\n  Train: model learns X → y            Finds: hidden patterns in X\n\n  Example: Email spam detection         Example: Customer segmentation\n  Emails labeled spam/not spam    →    Group customers by behavior\n  Model learns features of spam   →    without knowing groups upfront\n\n  Classification: y = category         Clustering: K-Means, DBSCAN\n  Regression:     y = number           Dim. Reduction: PCA, t-SNE\n\n  Score: accuracy, RMSE, F1           Score: silhouette, inertia</pre>',
    code: 'import numpy as np\nfrom sklearn.datasets import make_classification, make_blobs\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.cluster import KMeans\nfrom sklearn.metrics import accuracy_score\n\n# ─── SUPERVISED: Classification example ────────\n# Labeled data: X=features, y=class (0 or 1)\nX, y = make_classification(n_samples=500, n_features=5, random_state=42)\nprint(f\'Supervised: X shape={X.shape}, y unique values={np.unique(y)}\')\n# y looks like: [0, 1, 0, 0, 1, 1, ...] — we know the answer\n\n# Split into train/test (80/20)\nX_train, X_test, y_train, y_test = train_test_split(\n    X, y, test_size=0.2, random_state=42\n)\n\n# Train model on labeled data\nmodel = LogisticRegression()\nmodel.fit(X_train, y_train)  # Learns X→y mapping\n\n# Predict on new data and measure accuracy\ny_pred = model.predict(X_test)\nprint(f\'Accuracy: {accuracy_score(y_test, y_pred):.2%}\')\n\n# ─── UNSUPERVISED: Clustering example ──────────\n# Unlabeled data: X only — no y column\nX_unlabeled, _ = make_blobs(n_samples=300, centers=3, random_state=42)\nprint(f\'Unsupervised: X shape={X_unlabeled.shape}, no labels!\')\n\n# K-Means discovers 3 natural groups in the data\nkmeans = KMeans(n_clusters=3, random_state=42, n_init=10)\ncluster_labels = kmeans.fit_predict(X_unlabeled)  # Returns group assignments\nprint(f\'Discovered groups: {np.unique(cluster_labels)}\')  # [0, 1, 2]\nprint(f\'Cluster centers:\\n{kmeans.cluster_centers_}\')',
    codeLanguage: 'python',
    analogy: '<p>Supervised learning is like studying with an answer key. For every question (data point), you know the correct answer (label). You learn the patterns that lead to each answer, then apply that knowledge to new questions. Unsupervised learning is like sorting a pile of mixed coins without knowing what the categories are in advance. You examine each coin and naturally group them by size, color, and design — discovering the "categories" (penny, nickel, dime, quarter) from the data itself without anyone telling you upfront how many types there are.</p>',
    interviewQA: [
      { q: 'What is the key difference between supervised and unsupervised learning?', a: 'Supervised learning requires labeled training data — you know the correct output for each input and train the model to reproduce that mapping. Unsupervised learning has no labels; the algorithm discovers structure (clusters, patterns, reduced representations) in the data on its own. The evaluation metrics also differ: supervised uses accuracy/RMSE; unsupervised uses silhouette score/inertia.' },
      { q: 'Give two real-world examples each of supervised and unsupervised learning.', a: 'Supervised: (1) Email spam detection — emails labeled spam/not spam; model learns to classify. (2) House price prediction — historical sales with known prices; model learns to predict new prices. Unsupervised: (1) Customer segmentation — group customers by purchase behavior without predefined categories. (2) Anomaly detection in network traffic — find unusual patterns without labeled attack examples.' },
      { q: 'Can unsupervised learning results be evaluated? How?', a: 'Yes, but evaluation is harder since there are no ground truth labels. Internal metrics include silhouette score (how well clusters are separated), inertia (sum of distances from points to cluster centers), and Davies-Bouldin index. If ground truth labels are available for comparison, external metrics like Adjusted Rand Index can be used. Domain expert validation is also essential.' }
    ],
    recap: ['Supervised: labeled data (X+y), learns X→y mapping, measurable accuracy', 'Unsupervised: unlabeled data (X only), discovers hidden patterns', 'Supervised types: Classification (categories) and Regression (numbers)', 'Unsupervised types: Clustering, Dimensionality Reduction, Anomaly Detection', 'Semi-supervised = small labeled + large unlabeled; RL = reward-based learning'],
    related: [15, 16, 19]
  },
  {
    id: 15, moduleId: 2, moduleName: 'Statistics & Machine Learning',
    title: 'Train/Test Split & Data Leakage',
    summary: 'Splitting data into training and test sets evaluates model generalization; data leakage occurs when information from the test set contaminates training, giving falsely optimistic results.',
    whyMatters: '<p>Every ML project starts with a train/test split. Data leakage is the most insidious ML mistake — it makes your model look great in development but fail completely in production. Understanding and preventing leakage is a senior-level skill that interviewers probe deeply.</p>',
    explanation: '<h3>Why Split Data?</h3><p>A model trained on ALL data and then evaluated on the SAME data will appear perfect — it just memorized the answers. The test set simulates "new, never-seen data" — how the model would actually perform in production. The train set is used to fit the model; the test set is used ONLY for final evaluation.</p><h3>The 80/20 Split</h3><p>By convention, 80% for training, 20% for testing. With less data (few thousand rows), use 70/30 or consider cross-validation. The exact ratio matters less than ensuring the test set is representative and unseen during development.</p><h3>Stratified Split</h3><p>For classification with imbalanced classes, use <code>stratify=y</code> to ensure both train and test sets maintain the same class proportions. Without stratification, by chance, all examples of a rare class could end up in one split.</p><h3>Data Leakage — The Silent Killer</h3><p>Leakage occurs when your model sees future information during training that wouldn\'t be available at prediction time. Types:</p><ul><li><strong>Target leakage</strong>: a feature is derived from the target variable (e.g., using "outcome_test_result" to predict "has_disease" — the test is only done after the diagnosis)</li><li><strong>Train-test contamination</strong>: you scale the data using statistics from the ENTIRE dataset (including test set) before splitting. The scaler learns the test set\'s distribution — that\'s leakage!</li><li><strong>Temporal leakage</strong>: using future data to predict past events in time series</li></ul><h3>Preventing Leakage</h3><p>Always split data FIRST, then fit any preprocessing (scalers, imputers, encoders) ONLY on the training data. Apply the fitted transformer to the test set. This is why scikit-learn Pipelines are best practice.</p>',
    visual: '<svg viewBox="0 0 500 120" width="100%" style="font-family:sans-serif;font-size:12px">' +
      '<rect x="10" y="30" width="380" height="40" rx="6" fill="#3b82f6" opacity="0.8"/>' +
      '<text x="200" y="55" text-anchor="middle" fill="white" font-weight="600">Training Set (80%)</text>' +
      '<rect x="395" y="30" width="95" height="40" rx="6" fill="#e94560" opacity="0.9"/>' +
      '<text x="443" y="55" text-anchor="middle" fill="white" font-weight="600">Test (20%)</text>' +
      '<text x="10" y="20" fill="#64748b">Total Dataset: 1000 rows</text>' +
      '<text x="10" y="95" fill="#64748b">Train on 800 rows → fit model → evaluate ONLY on 200 test rows</text>' +
      '<text x="10" y="112" fill="#e94560">⚠ Never touch test set during training or preprocessing!</text>' +
      '</svg>',
    code: 'import pandas as pd\nimport numpy as np\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.pipeline import Pipeline\n\nX = np.random.randn(1000, 5)  # 1000 samples, 5 features\ny = (X[:, 0] + X[:, 1] > 0).astype(int)  # Binary target\n\n# ─── CORRECT SPLIT ──────────────────────────────\n# Split FIRST, before any preprocessing\nX_train, X_test, y_train, y_test = train_test_split(\n    X, y,\n    test_size=0.2,      # 20% test\n    random_state=42,    # For reproducibility\n    stratify=y          # Maintain class proportions in both splits\n)\nprint(f\'Train size: {len(X_train)}, Test size: {len(X_test)}\')\nprint(f\'Train class balance: {y_train.mean():.2%} positive\')\nprint(f\'Test class balance: {y_test.mean():.2%} positive\')  # Should match\n\n# ─── LEAKAGE EXAMPLE (WRONG) ────────────────────\n# ❌ WRONG: Fit scaler on ALL data before splitting\nscaler_bad = StandardScaler()\nX_scaled_all = scaler_bad.fit_transform(X)  # Uses test set statistics!\nX_train_bad, X_test_bad = train_test_split(X_scaled_all, test_size=0.2)\n# Test set info leaked into training! Model sees test distribution\n\n# ─── CORRECT: Fit scaler ONLY on training data ──\nscaler = StandardScaler()\nX_train_scaled = scaler.fit_transform(X_train)  # ONLY fit on train\nX_test_scaled = scaler.transform(X_test)        # Apply same transform to test\n# Test set never influenced the scaler — no leakage!\n\n# ─── BEST PRACTICE: Use a Pipeline ─────────────\n# Pipeline automatically prevents leakage by chaining steps\npipeline = Pipeline([\n    (\'scaler\', StandardScaler()),            # Step 1: scale\n    (\'model\', LogisticRegression())          # Step 2: model\n])\n# Pipeline\'s fit() only sees training data — scaler fits on train\npipeline.fit(X_train, y_train)\nprint(f\'Accuracy: {pipeline.score(X_test, y_test):.2%}\')',
    codeLanguage: 'python',
    analogy: '<p>Imagine studying for an exam where the teacher gives you practice problems AND the actual exam questions to study. You\'d score 100%! But when a different exam is given, you\'d fail because you just memorized specific questions rather than learning the concepts. That\'s data leakage — the model "studies" the exam. A proper train/test split is like studying with practice problems (train set) and taking the actual exam (test set) blind, without having seen those specific questions before. The exam result reflects TRUE learning ability.</p>',
    interviewQA: [
      { q: 'What is data leakage and why is it dangerous?', a: 'Data leakage occurs when information from the test set (or future data) inadvertently influences the training process, making the model appear better than it actually is. It\'s dangerous because the model passes validation metrics but fails in production where that "leaked" information isn\'t available. The most common form is fitting preprocessing (scalers, imputers) on the full dataset before splitting.' },
      { q: 'How does using StandardScaler on the full dataset before splitting cause leakage?', a: 'StandardScaler computes mean and std from the data it sees. If you fit it on the full dataset, it incorporates test set statistics into the scaling parameters. The model then indirectly "knows" the test set\'s distribution during training. Correct practice: split first, then fit StandardScaler ONLY on X_train, and apply transform() (not fit_transform) to X_test.' },
      { q: 'What is stratified splitting and when is it essential?', a: 'Stratified splitting ensures the class proportions in the training and test sets match the original dataset. It\'s essential for imbalanced classification problems — e.g., if 5% of rows are positive class, without stratification, by chance the test set might get 0% or 10% positives, making evaluation unreliable. Set stratify=y in train_test_split to enable it.' }
    ],
    recap: ['Always split train/test BEFORE any preprocessing (scaling, imputing)', 'Test set is a simulation of production — never touch it until final evaluation', 'Leakage types: target leakage, preprocessing leakage, temporal leakage', 'Use stratify=y for imbalanced classification problems', 'scikit-learn Pipeline is the gold standard for leak-free preprocessing'],
    related: [14, 16, 24]
  },
  {
    id: 53, moduleId: 1, moduleName: 'Python & Pandas',
    title: 'Vectorized Ops vs Loops',
    summary: 'Vectorized NumPy/Pandas operations run compiled C code across entire arrays at once — they are 10–100x faster than Python for-loops or .apply() for numerical work.',
    whyMatters: '<p>A common interview question is: "How would you speed up slow data processing?" If your answer involves .apply() on a million-row DataFrame, you will lose marks. Knowing when and why vectorized ops are faster shows you understand how Pandas and NumPy work under the hood.</p>',
    explanation: '<h3>Why Python Loops Are Slow</h3><p>Python is an interpreted language with significant overhead per operation — each iteration of a for-loop goes through Python\'s interpreter engine. For 1,000,000 rows, that is 1,000,000 round trips through the interpreter.</p><h3>Why Vectorized Ops Are Fast</h3><p>NumPy (and by extension Pandas) stores data in contiguous memory blocks and delegates computation to pre-compiled C/Fortran routines. These operate on the <strong>entire array in one compiled call</strong> with minimal Python overhead. Operations like <code>df["col"] * 2</code> or <code>np.sqrt(arr)</code> are vectorized.</p><h3>The .apply() Trap</h3><p><code>df["col"].apply(my_function)</code> is a convenience wrapper that loops over each element in Python. It is cleaner than a for-loop but has similar speed. For numeric math, always prefer direct column arithmetic.</p><h3>When .apply() Is Acceptable</h3><ul><li>Complex custom logic that cannot be expressed as vectorized ops</li><li>Working on string columns (str accessor is already vectorized)</li><li>Non-numeric transformations with control flow (if/else per row)</li></ul>',
    visual: '<pre style="font-size:13px;line-height:1.8">  Method              Time for 1M rows   Relative Speed\n  ──────────────────────────────────────────────────────\n  for loop             ~8,000 ms            1x (baseline)\n  .apply(lambda)       ~2,000 ms            4x faster\n  np.vectorize()         ~600 ms           13x faster\n  Vectorized ops          ~20 ms          400x faster  ✅\n\n  Rule: col * 2  ≫  col.apply(lambda x: x * 2)</pre>',
    code: 'import pandas as pd\nimport numpy as np\nimport time\n\nnp.random.seed(42)\ndf = pd.DataFrame({"price": np.random.uniform(10, 1000, 1_000_000)})\n\n# ❌ SLOW — Python for-loop\nstart = time.time()\nresults = []\nfor price in df["price"]:\n    results.append(price * 1.18)  # Apply 18% tax\ndf["tax_loop"] = results\nprint(f"Loop: {time.time() - start:.3f}s")\n\n# ⚠️  BETTER but still slow — .apply()\nstart = time.time()\ndf["tax_apply"] = df["price"].apply(lambda x: x * 1.18)\nprint(f"Apply: {time.time() - start:.3f}s")\n\n# ✅ FAST — vectorized (direct column operation)\nstart = time.time()\ndf["tax_vec"] = df["price"] * 1.18\nprint(f"Vectorized: {time.time() - start:.3f}s")\n\n# ✅ FAST — NumPy ufunc\nstart = time.time()\ndf["log_price"] = np.log(df["price"])      # element-wise log\ndf["sqrt_price"] = np.sqrt(df["price"])    # element-wise sqrt\ndf["clip_price"] = df["price"].clip(50, 500)  # clip to range\nprint(f"NumPy ufuncs: {time.time() - start:.3f}s")\n\n# ✅ Vectorized conditional (replaces if/else loop)\ndf["category"] = np.where(df["price"] > 500, "Premium", "Standard")\n\n# ✅ Vectorized string (str accessor is already vectorized)\ndf2 = pd.DataFrame({"name": ["alice", "bob", "carol"] * 333_333})\ndf2["name_upper"] = df2["name"].str.upper()  # vectorized — NOT a loop',
    codeLanguage: 'python',
    analogy: '<p>A Python for-loop is like asking 1,000,000 workers to walk to a factory one by one, perform one task, walk back, and report. Each worker trip has overhead. Vectorized operations are like loading all 1,000,000 items onto a single assembly line conveyor belt that runs in one continuous, high-speed machine pass. The machine (C-compiled NumPy) has no per-item Python overhead — it blasts through the entire array in a single coordinated operation.</p>',
    interviewQA: [
      { q: 'Why is a Pandas .apply() much slower than a vectorized operation?', a: '.apply() iterates over elements in Python, which incurs the Python interpreter overhead on every single row. Vectorized operations (like df["col"] * 2 or np.sqrt(arr)) delegate computation to NumPy\'s C-compiled routines that operate on the entire array in one native call. For numeric math on large DataFrames, vectorized ops are 10–100x faster than .apply().' },
      { q: 'When is .apply() acceptable in Pandas?', a: '.apply() is acceptable for: (1) complex custom logic with branching (if/else) that cannot be expressed as a vectorized operation, (2) transformations across multiple columns at once (axis=1), or (3) small datasets where speed is not a concern. Always prefer direct column arithmetic, NumPy ufuncs, and str/dt accessors for numeric and text operations respectively.' },
      { q: 'How would you vectorize a conditional "if price > 500 then Premium else Standard"?', a: 'Use np.where(): df["category"] = np.where(df["price"] > 500, "Premium", "Standard"). For multi-condition logic, use np.select() with a list of conditions and corresponding choices. Both are fully vectorized and orders of magnitude faster than a row-by-row apply with an if/else.' }
    ],
    recap: ['Python loops: ~1 ms/row overhead; vectorized: ~0.00002 ms/row overhead', '.apply(lambda) is a Python loop in disguise — avoid for numeric ops', 'Use direct column math (df["col"] * 2) or NumPy ufuncs (np.sqrt, np.log)', 'np.where() for element-wise conditions; np.select() for multi-condition', 'str accessor and dt accessor are already vectorized — use them freely'],
    related: [9, 3, 4]
  },
  {
    id: 54, moduleId: 1, moduleName: 'Python & Pandas',
    title: 'SettingWithCopyWarning',
    summary: 'SettingWithCopyWarning fires when Pandas cannot tell if you are modifying the original DataFrame or a temporary copy — the fix is to always use .loc[] for assignment on filtered DataFrames.',
    whyMatters: '<p>This is one of the most confusing Pandas bugs for beginners. Code that <em>looks</em> correct silently fails to update the original DataFrame — your data stays unchanged and you get a warning. Interviewers ask "what does SettingWithCopyWarning mean?" to probe deep Pandas understanding.</p>',
    explanation: '<h3>What is Chained Indexing?</h3><p>Chained indexing means applying two bracket operations in sequence: <code>df[condition]["col"] = value</code>. This is a chain of two lookups: the first returns a filtered view or copy; the second tries to write to it.</p><h3>Why This Is Dangerous</h3><p>Whether the first operation returns a <strong>view</strong> (pointing to the same memory as the original) or a <strong>copy</strong> (a new detached object) depends on internal Pandas/NumPy memory layout and is not predictable. If it is a copy, your assignment modifies the copy and the original DataFrame is <strong>unchanged</strong>. You get a SettingWithCopyWarning because Pandas detects this ambiguity.</p><h3>The Safe Pattern: .loc[]</h3><p>Use <code>df.loc[condition, "col"] = value</code> — this is a single operation on the original DataFrame, unambiguous, and never raises the warning. It directly modifies the original.</p>',
    visual: '<pre style="font-size:13px;line-height:1.8">  ❌ CHAINED INDEXING (unreliable / may not update original)\n  df[df["age"] > 25]["score"] = 100   ← May write to a copy!\n\n  ✅ SINGLE .loc[] OPERATION (always reliable)\n  df.loc[df["age"] > 25, "score"] = 100  ← Directly modifies df\n\n  Also unsafe:\n  filtered = df[df["age"] > 25]       ← filtered may be a copy\n  filtered["score"] = 100             ← SettingWithCopyWarning!\n\n  Safe alternative:\n  filtered = df[df["age"] > 25].copy()  ← Explicitly make a copy\n  filtered["score"] = 100              ← Now modifying the copy is fine</pre>',
    code: 'import pandas as pd\n\ndf = pd.DataFrame({\n    "name": ["Alice", "Bob", "Carol", "Dave"],\n    "age": [22, 30, 21, 28],\n    "score": [88, 92, 75, 81]\n})\n\n# ❌ CHAINED INDEXING — May raise SettingWithCopyWarning\n# and may NOT update the original df!\ndf[df["age"] > 25]["score"] = 100\nprint(df["score"])  # Scores may be unchanged! Bug silently failed.\n\n# ✅ CORRECT — Use .loc[] for conditional assignment\ndf.loc[df["age"] > 25, "score"] = 100\nprint(df["score"])  # 88, 100, 75, 100 — Bob and Dave updated correctly\n\n# ❌ Also dangerous — assignment to a slice\nfiltered = df[df["age"] > 25]  # May be a view OR copy\nfiltered["score"] = 999        # Raises SettingWithCopyWarning\n\n# ✅ If you WANT a separate copy to modify safely\nfiltered_copy = df[df["age"] > 25].copy()  # Explicitly copy\nfiltered_copy["score"] = 999  # No warning — we know it\'s a copy\nprint(filtered_copy)          # Only this new DF has 999\nprint(df)                     # Original df is unchanged\n\n# ✅ Correct way to add a new column derived from a condition\ndf.loc[df["score"] >= 90, "grade"] = "A"\ndf.loc[df["score"] < 90, "grade"] = "B"\nprint(df)',
    codeLanguage: 'python',
    analogy: '<p>Imagine you are editing a shared document. Chained indexing is like printing a copy of page 5, writing on the print-out, and expecting the original digital document to update. It might if the printer magically connects, or it might not. Using .loc[] is like editing the digital document directly through a tracked change — no ambiguity, no surprise. The .copy() method is like deliberately printing a copy to mark up, knowing the original is untouched.</p>',
    interviewQA: [
      { q: 'What does SettingWithCopyWarning mean in Pandas?', a: 'It means Pandas detected chained indexing — two sequential bracket operations like df[condition]["col"] = value. Pandas cannot guarantee whether the first operation returned a view (same memory as original) or a copy (detached object). If it is a copy, the assignment silently fails on the original. Fix: use df.loc[condition, "col"] = value — a single unambiguous operation that always modifies the original DataFrame.' },
      { q: 'What is the difference between a Pandas view and a copy?', a: 'A view is a reference to the same underlying NumPy memory as the original DataFrame — modifying it modifies the original. A copy is a new, independent DataFrame with its own memory — modifying it does not affect the original. Slicing operations may return either, depending on memory layout. Use .copy() explicitly when you intend to work with a separate copy and modify it safely.' },
      { q: 'How do you safely add a column based on a condition to a filtered DataFrame?', a: 'Use df.loc[condition, "new_col"] = value. This is a single-step write directly on the original DataFrame. If you need a separate filtered DataFrame to modify, create it explicitly with .copy(): filtered = df[mask].copy(), then filtered["new_col"] = value. This makes your intent clear and avoids the SettingWithCopyWarning entirely.' }
    ],
    recap: ['Chained indexing = df[filter]["col"] = val — avoid! Unreliable.', 'Use df.loc[filter, "col"] = val for conditional assignment — always safe', 'SettingWithCopyWarning = Pandas can\'t tell view vs copy in chained ops', '.copy() creates an explicit, independent DataFrame — modifying it is safe', 'pd.options.mode.copy_on_write = True (Pandas 2.0+) eliminates this issue'],
    related: [1, 2, 53]
  }
];

const QUESTIONS_M1 = [
  {
    moduleId: 1, difficulty: "easy",
    question: "Which Pandas method is used to select rows and columns by their labels?",
    options: ["df.iloc[]", "df.loc[]", "df.select()", "df.filter()"],
    correct: 1,
    explanation: "df.loc[] is label-based selection, whereas df.iloc[] is integer-position based selection."
  },
  {
    moduleId: 1, difficulty: "easy",
    question: "In Python list and Pandas iloc slicing, is the end index inclusive or exclusive?",
    options: ["Inclusive", "Exclusive", "Both", "Depends on data type"],
    correct: 1,
    explanation: "Like Python lists, df.iloc[] slicing is exclusive on the end boundary. Slicing with df.loc[] is inclusive on both ends."
  },
  {
    moduleId: 1, difficulty: "easy",
    question: "Which operator is used for the logical AND condition when chaining multiple filters in Pandas?",
    options: ["and", "&&", "&", "AND"],
    correct: 2,
    explanation: "Pandas uses bitwise operators for element-wise comparisons: & for AND, | for OR, and ~ for NOT. Python's built-in 'and' raises a ValueError."
  },
  {
    moduleId: 1, difficulty: "easy",
    question: "Which function stacks two DataFrames on top of each other (row-wise concatenation) without matching column values?",
    options: ["pd.merge()", "pd.concat()", "df.join()", "df.append()"],
    correct: 1,
    explanation: "pd.concat() is used to stack DataFrames vertically (axis=0) or horizontally (axis=1) without SQL-style value matching."
  },
  {
    moduleId: 1, difficulty: "easy",
    question: "Which Pandas Series method would you use to map a dictionary of keys to new values?",
    options: ["df.apply()", "df.map()", "df.transform()", "df.query()"],
    correct: 1,
    explanation: "Series.map() is optimized for element-wise mapping on a single column, accepting a function or a dictionary lookup table."
  },
  {
    moduleId: 1, difficulty: "easy",
    question: "What does the method df.isnull().sum() do?",
    options: [
      "Counts the number of unique non-null elements in each row",
      "Checks for duplicate rows in the DataFrame",
      "Counts the number of missing (NaN) values in each column",
      "Deletes all rows containing null values"
    ],
    correct: 2,
    explanation: "df.isnull() returns a Boolean DataFrame (True for null), and calling .sum() aggregates these counts column-by-column."
  },
  {
    moduleId: 1, difficulty: "easy",
    question: "Which string accessor method verifies if a column values contain a specific substring?",
    options: ["df['col'].str.find()", "df['col'].str.contains()", "df['col'].str.has()", "df['col'].str.match()"],
    correct: 1,
    explanation: "df.str.contains() checks if a substring pattern (or regex) is present in each element of a string series, returning a Boolean mask."
  },
  {
    moduleId: 1, difficulty: "easy",
    question: "What datetime property extracts the name of the day (e.g., 'Monday') from a Pandas Timestamp?",
    options: ["dt.weekday", "dt.day_name()", "dt.dayofweek", "dt.day"],
    correct: 1,
    explanation: "dt.day_name() is a method that returns the text name of the day (e.g. 'Monday'). dt.dayofweek returns the integer index (0=Monday, 6=Sunday)."
  },
  {
    moduleId: 1, difficulty: "medium",
    question: "If you want to filter a DataFrame and then extract the first physical row, why is filtered.iloc[0] safer than filtered.loc[0]?",
    options: [
      "loc is slower than iloc",
      "Slicing with loc is exclusive of the end index",
      "If the first row was not originally indexed as 0, filtered.loc[0] will raise a KeyError",
      "iloc automatically resets the index"
    ],
    correct: 2,
    explanation: "filtered.loc[0] searches for a row explicitly labeled with index 0. If filtering removed the original row 0, this raises a KeyError. filtered.iloc[0] always returns the first physically remaining row."
  },
  {
    moduleId: 1, difficulty: "medium",
    question: "What is the correct syntax to chain multiple conditions in a Pandas filter?",
    options: [
      "df[df['A'] > 5 and df['B'] < 3]",
      "df[(df['A'] > 5) & (df['B'] < 3)]",
      "df[df['A'] > 5 & df['B'] < 3]",
      "df[(df['A'] > 5) && (df['B'] < 3)]"
    ],
    correct: 1,
    explanation: "You must use bitwise & (not Python 'and' or C-style '&&') and wrap each individual condition in parentheses due to operator precedence."
  },
  {
    moduleId: 1, difficulty: "medium",
    question: "How do you perform multiple aggregations (like mean and sum) on different columns during a GroupBy in Pandas?",
    options: [
      "Use df.groupby().mean().sum()",
      "Use df.groupby().agg() passing a dictionary of columns and their corresponding functions",
      "Use df.groupby().apply([mean, sum])",
      "It is not possible to do different aggregations in a single GroupBy call"
    ],
    correct: 1,
    explanation: "Passing a dictionary to df.groupby().agg({'col1': 'mean', 'col2': 'sum'}) aggregates different columns using different functions in a single pass."
  },
  {
    moduleId: 1, difficulty: "medium",
    question: "What is the key difference between pd.merge() and df.join()?",
    options: [
      "merge joins on matching column values; join merges on index labels by default",
      "merge is row-wise; join is column-wise",
      "merge only supports inner join; join only supports left join",
      "join is a NumPy function; merge is a Pandas function"
    ],
    correct: 0,
    explanation: "pd.merge() matches tables on columns specified with 'on', 'left_on', or 'right_on'. df.join() is a shortcut that merges on index values by default."
  },
  {
    moduleId: 1, difficulty: "medium",
    question: "When should you use df.apply(axis=1) instead of vectorization in Pandas?",
    options: [
      "Always, because apply is faster than vectorized mathematical operators",
      "Only when performing complex custom row-wise operations that depend on values in multiple columns and cannot be vectorized",
      "Only when processing columns containing numeric float values",
      "To transpose the rows and columns of a DataFrame"
    ],
    correct: 1,
    explanation: "df.apply(axis=1) loops through rows in Python, which is much slower than vectorized NumPy/Pandas operations. Use it only when vectorized operations are not possible."
  },
  {
    moduleId: 1, difficulty: "medium",
    question: "If a column has skewed numeric values with severe outliers, which imputation method is best to fill missing data?",
    options: ["Mean imputation", "Median imputation", "Zero fill", "Mode imputation"],
    correct: 1,
    explanation: "Median is robust to outliers, making it a better imputation choice for skewed distributions. Mean imputation is heavily pulled by extreme values."
  },
  {
    moduleId: 1, difficulty: "medium",
    question: "In Pandas, how do you split a single string column (like 'first_last') into two separate columns in the DataFrame?",
    options: [
      "df['first_last'].split(' ')",
      "df['first_last'].str.split(' ', expand=True)",
      "df['first_last'].str.extract(' ')",
      "pd.concat(df['first_last'].split(' '))"
    ],
    correct: 1,
    explanation: "Using str.split(' ', expand=True) splits the text and returns a DataFrame with separate columns instead of lists, which can be easily assigned back."
  },
  {
    moduleId: 1, difficulty: "medium",
    question: "What is NumPy broadcasting?",
    options: [
      "Streaming array values to external databases",
      "Automatically stretching or replicating array shapes of different dimensions to perform element-wise arithmetic operations",
      "Reshaping a 2D array into a 1D vector",
      "Using multiple processes to copy array segments in parallel"
    ],
    correct: 1,
    explanation: "Broadcasting is the set of rules that allows arithmetic operations to be performed on arrays of different shapes (e.g. adding a scalar to a 2D matrix)."
  },
  {
    moduleId: 1, difficulty: "medium",
    question: "What Pandas category technique optimizes memory usage for columns with highly repetitive text values?",
    options: [
      "Casting the column to StringDtype",
      "Converting the column to Category type using .astype('category')",
      "Using df.dropna() to remove redundant rows",
      "Splitting the column using str.split()"
    ],
    correct: 1,
    explanation: "Converting text columns with low cardinality (like 'state' or 'gender') to the 'category' type stores text as integer pointers internally, reducing memory usage up to 90%."
  },
  {
    moduleId: 1, difficulty: "hard",
    question: "What does the parameter errors='coerce' do inside pd.to_datetime()?",
    options: [
      "Raises an explicit ValueError if any date string is unparseable",
      "Fills unparseable dates with the current system time",
      "Converts invalid or unparseable date strings into NaT (Not a Time) missing values",
      "Ignores errors and returns the original string unchanged"
    ],
    correct: 2,
    explanation: "errors='coerce' parses valid dates normally and converts any unparseable strings into NaT, allowing the script to run without crashing."
  },
  {
    moduleId: 1, difficulty: "hard",
    question: "What is the temporal aggregation frequency code 'M' in df.resample('M').sum()?",
    options: ["Monday", "Minute", "Month-end", "Midnight"],
    correct: 2,
    explanation: "'M' is the frequency code for calendar month-end aggregation. Weekly is 'W', daily is 'D', hourly is 'H'."
  },
  {
    moduleId: 1, difficulty: "hard",
    question: "Why does NumPy perform operations much faster than native Python loops?",
    options: [
      "NumPy uses multithreading for all additions",
      "NumPy stores data in contiguous blocks of homogeneous memory, running operations in compiled C code using vectorization",
      "NumPy arrays can store different datatypes in the same list",
      "NumPy compiles Python code to JavaScript"
    ],
    correct: 1,
    explanation: "NumPy arrays are homogeneous, contiguous blocks of memory. This allows mathematical operations to be executed in pre-compiled C-code using CPU vectorization (SIMD) instead of slow Python type-checking loops."
  },
  {
    moduleId: 1, difficulty: "hard",
    question: "Which of the following describes a memory-efficient way to read a massive 20GB CSV file in Pandas without crashing local RAM?",
    options: [
      "Use df.read_csv() on a high-performance computer",
      "Set chunksize in pd.read_csv() to yield an iterator that reads the file in smaller, manageable blocks",
      "Convert the CSV to an Excel file first",
      "Use df.iloc[] to read parts of the file from disk"
    ],
    correct: 1,
    explanation: "Passing chunksize (e.g. chunksize=100000) makes pd.read_csv() return an iterable TextFileReader object, letting you process the file in batches without loading all 20GB at once."
  },
  {
    moduleId: 1, difficulty: "hard",
    question: "What does how='outer' accomplish in pd.merge()?",
    options: [
      "Keeps only rows that do not match in either DataFrame",
      "Keeps all rows from both DataFrames, filling missing columns with NaN where keys do not match",
      "Discards all rows containing NaN values",
      "Converts the join columns to string datatypes"
    ],
    correct: 1,
    explanation: "An outer join merges all records from both Left and Right DataFrames, filling empty values with NaN when keys exist in one table but not the other."
  },
  {
    moduleId: 1, difficulty: "hard",
    question: "If you call df.reset_index(drop=True), what happens to the original index?",
    options: [
      "It is kept as a regular column named 'index'",
      "It is permanently discarded, and replaced with a standard sequential integer index",
      "It is sorted in descending order",
      "It raises an error if the index is not integer-based"
    ],
    correct: 1,
    explanation: "Setting drop=True tells Pandas to replace the current index with standard 0, 1, 2... integers and completely discard the original index labels, rather than saving them as a column."
  },
  {
    moduleId: 1, difficulty: "hard",
    question: "In Pandas, what is a Boolean Mask?",
    options: [
      "A security tool that hides sensitive data values",
      "A Series of True/False values matching the index of the DataFrame, used to filter rows",
      "A column datatype that only allows binary values",
      "A method to rename columns using Boolean logic"
    ],
    correct: 1,
    explanation: "A Boolean mask is a True/False series generated by conditional comparisons (e.g. df['age'] > 30). Passing this mask to df[mask] returns only the rows where the mask is True."
  },
  {
    moduleId: 1, difficulty: "hard",
    question: "What does the na=False parameter inside str.contains('pattern', na=False) do?",
    options: [
      "Ensures columns containing nulls are dropped from the dataset",
      "Forces any missing (NaN) values in the column to return False in the resulting boolean mask",
      "Raises an error if there are missing strings in the column",
      "Splits strings on missing values"
    ],
    correct: 1,
    explanation: "By default, str.contains() returns NaN for null cells, which raises an error when filtering. na=False converts these NaNs to False, ensuring they are cleanly skipped."
  }
];

const QUESTIONS_M2A = [
  {
    moduleId: 2, difficulty: "easy",
    question: "Which of the following is a classic example of unsupervised learning?",
    options: ["Linear Regression", "Logistic Regression", "K-Means Clustering", "Random Forest"],
    correct: 2,
    explanation: "K-Means Clustering is unsupervised because it groups unlabeled data points based on feature similarity, without target label training."
  },
  {
    moduleId: 2, difficulty: "easy",
    question: "What is correlation?",
    options: [
      "A mathematical proof that one variable causes another to change",
      "A statistical measure of the strength and direction of a linear relationship between two variables",
      "The average squared error of a regression line",
      "The probability that a data point is an outlier"
    ],
    correct: 1,
    explanation: "Correlation quantifies the linear association between two variables. It ranges from -1 to +1. Crucially, correlation does not imply causation."
  },
  {
    moduleId: 2, difficulty: "easy",
    question: "What does a correlation coefficient of -0.92 indicate?",
    options: [
      "Virtually no relationship between the variables",
      "A strong positive linear relationship",
      "A strong negative linear relationship",
      "A weak negative linear relationship"
    ],
    correct: 2,
    explanation: "A correlation coefficient close to -1 indicates a very strong negative linear relationship — as one variable increases, the other decreases in a linear trend."
  },
  {
    moduleId: 2, difficulty: "easy",
    question: "Why do we perform a train/test split when building machine learning models?",
    options: [
      "To reduce the number of features in our dataset",
      "To train the model on two different computers",
      "To evaluate model performance on unseen data, simulating how it will behave in production",
      "To convert categorical features into numeric formats"
    ],
    correct: 2,
    explanation: "Evaluating models on the training data leads to overly optimistic performance. Splitting unseen test data provides an unbiased metric of generalizability."
  },
  {
    moduleId: 2, difficulty: "medium",
    question: "Which probability distribution describes a continuous, bell-shaped curve where the mean, median, and mode are all equal?",
    options: ["Binomial Distribution", "Normal (Gaussian) Distribution", "Poisson Distribution", "Exponential Distribution"],
    correct: 1,
    explanation: "The Normal (Gaussian) distribution is a symmetric bell-shaped curve. 68% of data falls within 1 standard deviation, and 95% within 2 standard deviations."
  },
  {
    moduleId: 2, difficulty: "medium",
    question: "Which probability distribution is discrete and models the number of events occurring in a fixed interval of time or space, given a constant average rate?",
    options: ["Normal Distribution", "Poisson Distribution", "Binomial Distribution", "Uniform Distribution"],
    correct: 1,
    explanation: "The Poisson distribution models count data (e.g. number of website visits per hour, customer arrivals) under a constant rate of occurrence."
  },
  {
    moduleId: 2, difficulty: "medium",
    question: "What is the Interquartile Range (IQR) used for in outlier detection?",
    options: [
      "Computing the average value of a skewed column",
      "Measuring the spread of the middle 50% of the data, where outliers are values beyond 1.5 times the IQR from the quartiles",
      "Scaling values between 0 and 1",
      "Measuring the correlation coefficient between two columns"
    ],
    correct: 1,
    explanation: "IQR = Q3 - Q1. In a box plot, the whiskers extend to Q1 - 1.5*IQR and Q3 + 1.5*IQR. Any points beyond these whiskers are flagged as outliers."
  },
  {
    moduleId: 2, difficulty: "medium",
    question: "What is data leakage in machine learning?",
    options: [
      "A hacker stealing the database credentials",
      "Information from the target/test dataset leaking into the training process, causing overly optimistic validation scores",
      "The loss of data points due to null values",
      "Exporting data from Python to a CSV file"
    ],
    correct: 1,
    explanation: "Data leakage happens when a model has access to data during training that it wouldn't have in production (e.g. using test set statistics to scale training data)."
  },
  {
    moduleId: 2, difficulty: "medium",
    question: "How does the Z-score method identify outliers?",
    options: [
      "By checking if values are greater than the median",
      "By calculating how many standard deviations a data point is from the mean, flagging points with an absolute Z-score typically greater than 3",
      "By sorting the data and removing the top 10% of rows",
      "By counting the frequency of categorical labels"
    ],
    correct: 1,
    explanation: "Z-score = (x - mean)/std. A Z-score of +3 means the value is 3 standard deviations above the mean. Absolute values > 3 are rare in normal data, indicating outliers."
  },
  {
    moduleId: 2, difficulty: "hard",
    question: "Which probability distribution models the number of successes in a fixed number of independent trials, where each trial has a constant probability of success?",
    options: ["Poisson Distribution", "Binomial Distribution", "Normal Distribution", "Log-normal Distribution"],
    correct: 1,
    explanation: "The Binomial distribution models discrete binary outcomes (success/failure, heads/tails) over n independent trials (e.g. flipping a coin 10 times)."
  },
  {
    moduleId: 2, difficulty: "hard",
    question: "If a dataset has a positive skew, what is the relative order of the mean, median, and mode?",
    options: [
      "Mean < Median < Mode",
      "Mode < Median < Mean",
      "Mean = Median = Mode",
      "Median < Mode < Mean"
    ],
    correct: 1,
    explanation: "In a positively (right) skewed distribution, the long tail pulls the mean to the right. The mode remains at the peak, and the median is in the middle: Mode < Median < Mean."
  },
  {
    moduleId: 2, difficulty: "hard",
    question: "Why should you fit a data scaler (like StandardScaler) ONLY on the training split, and not the full dataset?",
    options: [
      "Fitting on the full dataset is computationally impossible",
      "It causes data leakage, as parameters like mean and standard deviation from the test set influence the scaled values of the training set",
      "StandardScaler only accepts matrices under 100 rows",
      "The test set doesn't need to be scaled"
    ],
    correct: 1,
    explanation: "Fitting the scaler on the full dataset leaks information about the test set's mean/std into the training set. To avoid this, fit the scaler on X_train only, then use that fitted scaler to transform both X_train and X_test."
  },
  /* ── NEW: pd.merge quiz question ── */
  {
    id: "merge-q1", moduleId: 1, difficulty: "medium",
    question: "Which pd.merge() how parameter returns ALL rows from both DataFrames, filling NaN where there is no match?",
    options: ["how='inner'", "how='left'", "how='right'", "how='outer'"],
    correct: 3,
    explanation: "how='outer' is a FULL OUTER JOIN — it returns all rows from both DataFrames, filling NaN where no match exists. how='inner' returns only matching rows. how='left' keeps all left rows. how='right' keeps all right rows."
  }
];
