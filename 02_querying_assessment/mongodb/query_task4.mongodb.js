// Task 4: Total Revenue Summary
// At the end of the trading period, the owner wants a single figure that shows how much revenue
// the truck has generated across all recorded orders. This number will be used in their
// financial summary report, so the result should be returned as a single value named total_revenue.
//
// Hint: Write an aggregation query on the orders collection to calculate the total revenue from all orders combined.
// The result should be a single document with a field named total_revenue.

// Bonus: The dataset is identical in the PostgreSQL database, meaning the same business insight can be retrieved.
// Write the equivalent query for PostgreSQL. See query_task4_bonus.sql

// ---------------------------------------------------------------
// Your thinking process (required)
// ---------------------------------------------------------------
// Before writing your query, explain in your own words how you
// interpreted the task, what data you need, which collection(s)
// are involved, and what MongoDB concepts you plan to use.
// Write in English or Thai. Do not skip this step.
//
// Your thinking:
// 1. Main task: total revenue (from all orders) = total_revenue
// 2. fetch data from: collection orders ได้มากจากการ sum total_proice
// 3. total_revenue ได้มากจากการ sum total_price ของทุกออเดอร์มารวมกัน
// ต้องใช้ $group (ระบุ _id เสมอ) เพื่อรวบรวมข้อมูลจากหลายแถว แล้ว $sum

use("chrome-burger-db");

db.orders.aggregate([
  {
    $group: {
      _id: null, // null เพราะต้องรวมออเดอร์
      total_revenue: { $sum: "$total_price" },
    },
  }, //ชื่อฟีลล์ใหม่ และบวก อย่าลืม " "ว่าคือชื่อฟีลล์
  { $project: { _id: 0 } }, //เพราะอยากได้เลขเดียว
]);
