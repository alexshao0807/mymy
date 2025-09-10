import {cart,deleteCartitem,updateCart} from "../../data/cart.js";
import { getProduct } from "../../data/products.js";
import { dedeliveryOption } from "../../data/deliveryOption.js";
import {renderCheckOutPrice} from "./checkOutPrice.js";
import { renderHeader } from "./header.js";

function generateDedeliveryOption(productId,delivaryId){
    let html = "";
    dedeliveryOption.forEach((option)=>{
        html +=
        `<div class="delivery-option">
                        <input
                        ${option.id === delivaryId ? "checked" : ""}
                        type="radio" 
                        class="delivery-option-input" 
                        name="delivery-option-${productId}"
                        data-product-id = ${productId}
                        data-delivary-id = ${option.id}
                        >
                        <p class="delivery-option-name">${option.name}</p>
                        <p class="delivery-option-price">$${option.price}</p>
        </div>
        `
    })
    return html;
}

let html = "";
cart.forEach((item) => {
    const productId = item.id;
    let cartItem = getProduct(productId);
    

    html += `
        <div class="product-row js-product-row-${cartItem.id}">
            <img class="product-image" src="${cartItem.img}" />
            <div class="product-information">
                <p class="product-name">${cartItem.name}</p>
                <div class="product-detail">
                    <div class="product-detail-left">
                        <div class="product-price">
                            ${cartItem.originPrice ? 
                            '<p class="origin-price">$' + cartItem.originPrice + '</p>'
                            : ""}
                            <p class="discount-price">$${cartItem.discountPrice}</p>
                        </div>  
                        <div class="buy-num-row">
                            <p class="num-p">數量</p>
                            <input 
                            class="buy-num" 
                            value="${item.num}"
                            data-product-id=${cartItem.id}
                            >
                        </div>
                    </div>
                    <div class="product-detail-right">
                        <button data-product-id=${cartItem.id} class="delete-from-cart">刪除</button>
                    </div>
                </div>
                <hr class="product-information-hr">
                <div class="delivery-options">
                    <p class="delivery-option-p">運送方式</p>
                    ${generateDedeliveryOption(cartItem.id,item.delivaryId)}
                </div>             
            </div>
        </div>
    `;
});

export function renderCheckoutOder(){
    document.querySelector(".checkout-left").innerHTML = html;

    document.querySelectorAll(".delete-from-cart").forEach((buttom) =>{
        buttom.addEventListener("click",()=>{
            const productId = buttom.dataset.productId
            deleteCartitem(productId);
            document.querySelector(`.js-product-row-${productId}`).remove();
            renderCheckOutPrice();
            renderHeader();
        })
    });

    document.querySelectorAll(".delivery-option-input").forEach((input)=>{
        input.addEventListener("click",()=>{
            //updateCart();
            const delivaryId = input.dataset.delivaryId;
            const productId = input.dataset.productId;
            updateCart(productId,delivaryId,false);
            renderCheckOutPrice();
        })
    });

    document.querySelectorAll(".buy-num").forEach((input)=>{
        input.addEventListener("change",()=>{
            const productId = input.dataset.productId;
            const buyNum = Number(input.value);
            updateCart(productId,false,buyNum);
            renderCheckOutPrice();
            renderHeader();
        })
    });
}

