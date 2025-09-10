import { searchProduct } from "../../data/products.js";
import { renderProductGrid } from "../component/productGrid.js";
import { renderHeader } from "../component/header.js";

renderHeader();
const params= new URLSearchParams(location.search);


const products = searchProduct(params.get("input"));

renderProductGrid(products);