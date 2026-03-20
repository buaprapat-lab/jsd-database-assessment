// Task 3 Bonus: Staff Performance Review
// At the end of the month, the owner wants to reward the hardest-working cashiers.
// To decide fairly, they want to see how many orders each staff member has processed,
// with the busiest staff member appearing at the top of the list.
//
// The dataset is identical in MongoDB — the same business insight can be retrieved.
//
// Hint: Write an aggregation query on the orders collection to count the number of orders
// per staff member. Each order embeds the staff member's first and last name directly.
// The result should show each staff member's full name and their total order count,
// ordered by the count in descending order.

// ---------------------------------------------------------------
// Your thinking process (required)
// ---------------------------------------------------------------
// Before writing your query, explain in your own words how you
// interpreted the task, what data you need, which collection(s)
// are involved, and what MongoDB concepts you plan to use.
// Write in English or Thai. Do not skip this step.
//
// Your thinking:
// 1. Main task: show first_name, last_name from Staffs / แล้วนับ order_count (ตัวแปรใหม่) เพื่อเรียงมากไปน้อย
// 2. fectch data from orders (and staff)
// 3. รวมจำนวน order (ไม่ใช่ price นะ) คือต้องนับ _id เปล่านะ???? กรี๊ดยากอ่ะ
// 4. ลองรันแล้วไม่ผ่าน คิดอีกที ต้องเชื่อมตาราง staff + orders เลยต้องใช้ $lookup ให้ไปส่องมา???

use("chrome-burger-db");

//อันนี้ทำไม่เป็นเลยค่ะ ต้องดูเฉลย TT__TT

db.staff.aggregate([
  // 1. เชื่อมตาราง staff เข้ากับ orders (เหมือน JOIN)
  {
    $lookup: {
      from: "orders", // เชื่อมกับคอลเลกชัน orders
      localField: "_id", // ใช้ ID ของ staff
      foreignField: "staff.staff_id", // ไปหาที่ฟิลด์ staff_id ใน orders
      as: "staff_orders", // ตั้งชื่อผลลัพธ์ที่ได้ว่า staff_orders (จะเป็น Array)
    },
  },
  // 2. คำนวณและเลือกฟิลด์ที่จะโชว์ (เหมือน SELECT และ COUNT)
  {
    $project: {
      _id: 0,
      first_name: 1,
      last_name: 1,
      // นับจำนวนสมาชิกใน Array staff_orders ที่เรา Join มา
      order_count: { $size: "$staff_orders" },
    },
  },
  // 3. เรียงลำดับจากมากไปน้อย (เหมือน ORDER BY ... DESC)
  {
    $sort: { order_count: -1 },
  },
]);
