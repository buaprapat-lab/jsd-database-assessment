// Task 1 Bonus: Sides Menu Board
// The owner wants to update the printed menu board that displays only the side dishes.
// They need a list of every item in the 'Side' category along with its current price,
// so the designer can produce an accurate board without having to check each item manually.
//
// The dataset is identical in MongoDB — the same business insight can be retrieved.
//
// Hint: Write a query on the menu_items collection to find the name and price
// of all documents where the category is 'Side'.

// ---------------------------------------------------------------
// Your thinking process (required)
// ---------------------------------------------------------------
// Before writing your query, explain in your own words how you
// interpreted the task, what data you need, which collection(s)
// are involved, and what MongoDB concepts you plan to use.
// Write in English or Thai. Do not skip this step.
//
// Your thinking:
//1. Main quest: show every item (Name) in 'Side' category + price
//2.fetch data from collection
//3. $match ให้ตรงกับ category : 'Side' + $prpject เลือกแสดงแค่ชื่อ

use("chrome-burger-db");

db.menu_items.aggregate([
  { $match: { category: "Side" } }, // เหมือน WHERE
  { $project: { name: 1, price: 1, _id: 0 } }, // เหมือน SELECT (1 คือเอา, 0 คือไม่เอา)
]);

// db.menu_items.find({category: 'Side'}, {name: 1, price: 1, _id: 0});
