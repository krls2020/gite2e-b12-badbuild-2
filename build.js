import { readFileSync } from "node:fs";
const menu = JSON.parse(readFileSync("menu.json", "utf8"));
console.log("menu has " + menu.length + " items");
