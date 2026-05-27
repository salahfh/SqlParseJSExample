// import { init, parse, format, validate } from '@guanmingchiu/sqlparser-ts';
// import { jp } from "jsonpath"

const { init, parse, format, validate } = await import("@guanmingchiu/sqlparser-ts");
const { default: jp } = await import("jsonpath");

const q =`
SELECT
    c.customer_id,
    c.first_name,
    c.last_name,
    SUM(o.total_amount) AS total_spent
FROM
    sales.customers c
INNER JOIN
    sales.orders o ON c.customer_id = o.customer_id
WHERE
    c.customer_id = 1
GROUP BY
    c.customer_id, c.first_name, c.last_name;

`
await init();

const ast = parse(q, 'mssql');

const schema = jp.query(ast, '$..Table..name[0]..Identifier.value')
const tables = jp.query(ast, '$..Table..name[1]..Identifier.value')
const full_path = schema.map((left, idx) => [left, tables[idx]]).map(([s, t]) => `${s}.${t}`)


console.log(schema)
console.log(tables)
console.log(full_path)
