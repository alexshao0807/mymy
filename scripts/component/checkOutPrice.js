import {cart} from "../../data/cart.js";
import {getProduct} from"../../data/products.js";
import {getdelivaryOption} from"../../data/deliveryOption.js";
export function renderCheckOutPrice(){
    let productNum = 0;
    let productPrice = 0;
    let delivaryPrice = 0;
    let totalPrice = 0;
    cart.forEach((item)=>{
        const productId = item.id;
        const delivaryId = item.delivaryId;
        const product = getProduct(productId);
        const dedeliveryOption = getdelivaryOption(delivaryId);
        productNum += item.num;
        productPrice += product.discountPrice*item.num;
        delivaryPrice += dedeliveryOption.price;
    });
    totalPrice = productPrice+delivaryPrice;
    const html = `
    <h2 class="checkout-summary">訂單總結</h2>
                <p class="checkout-items">總商品數 ${productNum}</p>
                <p class="items-price">
                    <span>金額 : </span>
                    <span>$${productPrice}</span>
                </p>
                <p class="delivery-price">
                    <span>運費 : </span>
                    <span>$${delivaryPrice}</span>
                </p>
                <hr class="checkout-summary-hr">
                <p class="total-price">
                    <span>總額 : </span>
                    <span>$${totalPrice}</span>
                </p>
                <button class="checkout-button">結帳</button>
`
document.querySelector(".checkout-right").innerHTML = html;
}
