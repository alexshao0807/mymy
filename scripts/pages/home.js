import {cart, addToCart, getCartNum} from "../../data/cart.js";
import {products} from "../../data/products.js";
import { renderHeader } from "../component/header.js"; 
import { renderProductGrid } from "../component/productGrid.js";

renderHeader();
renderProductGrid(products);



