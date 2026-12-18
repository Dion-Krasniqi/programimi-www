import React, { useState } from "react";
import { items } from "./data.js";
import { selectExpenses, sumExpenses, isOver } from "./logic.js";
const budget = 20;
function Card({ item }) {
  return <article className="card">
    <h2>{item.title}</h2>
    <p>{item.category}</p>
    <p>{item.amount}</p>
  </article>;
}

export default function App() {
  const [value, onChange] = useState("Të gjitha");
  let sel_items = [];
  let sel_expenses = selecExpenses(sel_items);
  let shpenzimet = sumExpenses(sel_expenses);
  let statusi_buxh = isOver(shpenzimet);
  return <main>
    <h1>Menaxhimi i shpenzimeve</h1>
    <div>
        { value == "" ? {statusi_buxh ? "Buxheti u tejkalua" : "Brenda buxhetit"} : "Nuk ka shpenzime"}
        <p>Totali:{shpenzimet}</p>
    </div>
    <label >Kategoria 
      <select value={value} onChange={onChange}>
        <option>Të gjitha</option><option>Ushqim</option><option>Transport</option>
        <option>Studime</option><option>Argëtim</option>
      </select></label>
    <div className="grid">
      { items.length > 0 && items.map((item)=>{
        <Card item={item} key={item.id} onClick={()=>{
          if sel_items.includes(item) { return; } else {
            sel_items.push(item);
          }
          }} />}) 
      }
    </div>
  </main>;
}
