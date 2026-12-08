import "./style.css";
import { products } from "./data.js";
import { productCard } from "./templates.js";

document.querySelector("#grid").innerHTML = products.map(productCard).join("");
