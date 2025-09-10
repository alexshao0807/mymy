export let cart = JSON.parse(localStorage.getItem("cart"));

if(!cart){
    cart = [];
}

function updateStoreage(){
    localStorage.setItem("cart",JSON.stringify(cart));
}
export function addToCart(productId,buyNum = 1) {
    let cartItem;
    cart.forEach((item) => {
        if (item.id === productId) {
            cartItem = item;
        } 
    });
    if (cartItem) {
        cartItem.num += buyNum;
    } else {
        cart.push({
            id: productId,
            num: 1,
            delivaryId: "1"
        });
    }
    updateStoreage();
}

export function getCartNum() {
    let cartNum = 0;
    cart.forEach((item) => {
        cartNum += item.num;
    });
    return cartNum;
}

export function deleteCartitem(productId){
    const newCart = [];
    cart.forEach((item) =>{
        if(item.id !== productId){
            newCart.push(item); 
        }
    });
    cart = newCart;
    updateStoreage();
}

export function updateCart(productId,delivaryId,buyNum){
    cart.forEach((item)=>{
        if(item.id === productId){
            if(delivaryId){
                item.delivaryId = delivaryId;
            }
            
            if(buyNum){
                item.num = buyNum;
            }
        }
    });
    updateStoreage();
}