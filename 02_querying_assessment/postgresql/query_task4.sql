-- Task 4: Supplier Dependency Check
-- The manager has just heard that 'Freshest Farm Produce' may be delayed on their next delivery.
-- Before deciding whether to source from an alternative supplier, they need to know exactly
-- which ingredients depend on that supplier, so they can assess the impact on the menu.
--
-- Hint: Write a query to find the names of all ingredients supplied by 'Freshest Farm Produce'.

-- Bonus: The dataset is identical in the MongoDB database, meaning the same business insight can be retrieved.
-- Write the equivalent query for MongoDB. See query_task4_bonus.mongodb.js

-- ---------------------------------------------------------------
-- Your thinking process (required)
-- ---------------------------------------------------------------
-- Before writing your query, explain in your own words how you
-- interpreted the task, what data you need, which table(s) are
-- involved, and what SQL concepts you plan to use.
-- Write in English or Thai. Do not skip this step.
--
-- Your thinking:
--1. Main task: show name from Ingredients + name 'Freshest Farm Produce' from supppliers
--2.Fetch data from: Ingredients -connect by supplier_id- Suppliers
--3. SELECT .. FROM / JOIN .. ON / WHERE ..

SELECT Ingredients.name, --เพราะชื่อซ้ำสองตาราง เลยต้องระบุชื่ิอ
       Suppliers.name --ไม่จำเป็น แต่ใส่ก็ได้ให้คนดูดูชัดๆว่ามาจากฟาร์มนี้ 
FROM Ingredients
JOIN Suppliers ON Ingredients.supplier_id = suppliers.supplier_id
WHERE Suppliers.name = 'Freshest Farm Produce';