// Task 4 Bonus: Supplier Dependency Check
// The manager has just heard that 'Freshest Farm Produce' may be delayed on their next delivery.
// Before deciding whether to source from an alternative supplier, they need to know exactly
// which ingredients depend on that supplier, so they can assess the impact on the menu.
//
// The dataset is identical in MongoDB — the same business insight can be retrieved.
//
// Hint: In the ingredients collection, supplier references are stored as ObjectIds rather than names.
// Use an aggregation pipeline with $lookup to join the ingredients collection with the suppliers
// collection, then filter where the supplier name is 'Freshest Farm Produce' and return
// only the ingredient names.

// ---------------------------------------------------------------
// Your thinking process (required)
// ---------------------------------------------------------------
// Before writing your query, explain in your own words how you
// interpreted the task, what data you need, which collection(s)
// are involved, and what MongoDB concepts you plan to use.
// Write in English or Thai. Do not skip this step.
//
// Your thinking:
//1. Main task: show name from Ingredients + name 'Freshest Farm Produce' from supppliers
//2. fetch data from collection Ingredients and Suppliers
//3.

db.ingredients.aggregate([
  // 1. เชื่อมตาราง (เหมือน JOIN)
  {
    $lookup: {
      from: "suppliers", // ไปดึงข้อมูลจากคอลเลกชัน suppliers
      localField: "supplier_id", // ฟิลด์ใน ingredients (ตัวที่เรายืนอยู่)
      foreignField: "_id", // ฟิลด์ใน suppliers (ตัวที่เราไปดึงมา)
      as: "supplier_info", // ตั้งชื่อก้อนข้อมูลที่ดึงมาว่า supplier_info
    },
  },
  // 2. กรองเอาเฉพาะซัพพลายเออร์ที่ชื่อ 'Freshest Farm Produce' (เหมือน WHERE)
  {
    $match: {
      "supplier_info.name": "Freshest Farm Produce",
    },
  },
  // 3. เลือกโชว์เฉพาะชื่อวัตถุดิบ (เหมือน SELECT)
  {
    $project: {
      _id: 0,
      name: 1,
      // อยากโชว์ชื่อซัพพลายเออร์ด้วย
      supplier_name: { $arrayElemAt: ["$supplier_info.name", 0] },
    },
  },
]);
