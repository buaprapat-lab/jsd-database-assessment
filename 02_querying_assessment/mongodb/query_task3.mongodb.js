// Task 3: Stock Replenishment Check
// Before placing the weekly supply order, the manager wants to avoid over-ordering ingredients
// that are already well-stocked. They need a list of every ingredient with a stock level
// of 100 or more so those can be deprioritised in this week's order.
//
// Hint: Write a query to find all ingredients in the ingredients collection that have a stock_level of 100.00 or more.

// Bonus: The dataset is identical in the PostgreSQL database, meaning the same business insight can be retrieved.
// Write the equivalent query for PostgreSQL. See query_task3_bonus.sql

// ---------------------------------------------------------------
// Your thinking process (required)
// ---------------------------------------------------------------
// Before writing your query, explain in your own words how you
// interpreted the task, what data you need, which collection(s)
// are involved, and what MongoDB concepts you plan to use.
// Write in English or Thai. Do not skip this step.
//
// Your thinking:
// 1. Main task: show ingredient name + stock level >= 100
// 2. fetch data from: collection ingredients
// 3. find / $gte: 100 or $match + $project

use("chrome-burger-db");

/* 
db.ingredients.find({ 
    stock_level: { $gte: 100 } 
});
*/

db.ingredients.aggregate([
  { $match: { stock_level: { $gte: 100 } } },
  { $project: { _id: 0, name: 1, stock_level: 1 } },
]);
