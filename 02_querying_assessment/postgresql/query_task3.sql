-- Task 3: Staff Performance Review
-- At the end of the month, the owner wants to reward the hardest-working cashiers.
-- To decide fairly, they want to see how many orders each staff member has processed,
-- with the busiest staff member appearing at the top of the list.
--
-- Hint: Write a query to find the total number of orders processed by each staff member.
-- The result should show the staff member's full name (concatenated) and their total order count,
-- ordered by the count in descending order.

-- Bonus: The dataset is identical in the MongoDB database, meaning the same business insight can be retrieved.
-- Write the equivalent query for MongoDB. See query_task3_bonus.mongodb.js

-- ---------------------------------------------------------------
-- Your thinking process (required)
-- ---------------------------------------------------------------
-- Before writing your query, explain in your own words how you
-- interpreted the task, what data you need, which table(s) are
-- involved, and what SQL concepts you plan to use.
-- Write in English or Thai. Do not skip this step.
--
-- Your thinking:
--1. Main task: show first_name, last_name from Staffs / แล้วนับ order_count (ตัวแปรใหม่) เพื่อเรียงมากไปน้อย
--2. Fetch data from: Staff -connect by staff_is- Orders
--3. SELECT .. FROM .. / LEFT JOIN .. ON เพื่อเอาแค่เลขไอดีที่ตรงกัน และต้องเผื่อสตาฟคนที่ไม่มีออเดอร์ด้วย / GROUP BY / ORDER BY .. DESC

SELECT first_name, 
       last_name, 
       COUNT (orders.staff_id) AS order_count
FROM staff
LEFT JOIN orders ON staff.staff_id = orders.staff_id
GROUP BY staff.staff_id
ORDER BY order_count DESC;
