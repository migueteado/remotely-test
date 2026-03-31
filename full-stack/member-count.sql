/*
  write your SQL query below
  to run only a specific line press CTRL + Enter 
*/

-- SELECT * FROM maintable_WEE4J

SELECT 
  ReportsTo,
  COUNT(*) AS Members,
  ROUND(AVG(Age)) AS "Average Age"
FROM maintable_WEE4J
WHERE ReportsTo IS NOT NULL
GROUP BY ReportsTo
ORDER BY ReportsTo;