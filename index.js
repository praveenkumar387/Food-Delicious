const btncart = document.querySelector("#card-icon1")
const cart = document.querySelector(".cart")
const cardclosed = document.querySelector("#card-closed")
const buyButtons = document.querySelectorAll(".btn-buy");

btncart.addEventListener('click',()=>{
    cart.classList.add('cart-active')
})
cardclosed.addEventListener('click',()=>{
    cart.classList.remove('cart-active')
})
document.addEventListener('DOMContentLoaded',loadfood)


function loadfood(){
    loadcontect()

}
function loadcontect(){
    // product remove item
    let btnremove = document.querySelectorAll("#card-remove")
    btnremove.forEach((btn)=>{
        btn.addEventListener('click',removeItem)
    })

// quatity change the value input value change
    let Queryelement = document.querySelectorAll(".cart-quantity")
Queryelement.forEach((input)=>{
    input.addEventListener('change',addcount)
})

// add item and plus
let addcart = document.querySelectorAll("#add-one")
addcart.forEach((btn)=>{
    btn.addEventListener('click',addone)
})
// place order
buyButtons.forEach(btn => {
    btn.addEventListener('click',placeorder);
  });
// total add function
cartbox()
    
}
// remove item
    function removeItem(){
        if(confirm('are you remove to sure')){
            let title = this.parentElement.querySelector(".cart-food-titel").innerHTML;
            itemlist=itemlist.filter(el=>el.title!=title)
        this.parentElement.remove() 
        loadcontect()
    }
    }
// place order
function placeorder(){
    alert("sucess")
}
    
// chnage quantity
function addcount(){
    if(isNaN(this.value) || this.value<1){
        this.value=1;
    }
    loadcontect()
}

let itemlist = []

// add item and plus
function addone(){
 let food=this.parentElement;
 let title=food.querySelector('.food-title').innerHTML;
 let price=food.querySelector('.food-price').innerHTML;
 let imgSrc=food.querySelector('.onenot').src;
//  console.log(title,price,imgSrc);
// already product irudha click agama irukaa this code
let newproduct = {title,price,imgSrc}
if(itemlist.find((el)=>el.title==newproduct.title)){
    alert("already add to cart")
    return;
}else{
    itemlist.push(newproduct)
}

let productelement = createlementfunction(title,price,imgSrc)
let element = document.createElement('div')
element.innerHTML = productelement;
let cartbasket = document.querySelector(".content")
cartbasket.append(element)
loadcontect()
}
function createlementfunction(title,price,imgSrc){

    return`
            <div class="cart-box">
            <img src="${imgSrc}" class="cart-img">
            <div class="detail-box">
              <div class="cart-food-titel">${title}</div>
              <div class="price-box">
                <div class="cart-price">${price}</div>
                <div class="cart-amt">${price}</div>
              </div>
              <input type="number" value="1" class="cart-quantity">
            </div>
            <i class="fa-solid fa-trash" id="card-remove"></i>
          </div> `


}
// total value
function cartbox(){
    let cartitems = document.querySelectorAll(".cart-box")
    let totavalue = document.querySelector(".total-price")

    let total = 0;
    cartitems.forEach(product=>{
        let priceelement = product.querySelector(".cart-price")
        let price = parseFloat(priceelement.innerHTML.replace("RS-",""));//rs.72 rs remove 
        let qty = product.querySelector(".cart-quantity").value; //cart count value
        total+=(price*qty);
        product.querySelector(".cart-amt").innerText="RS."+price*qty;


    })
    totavalue.innerHTML='RS.'+total;
// add count product in cart

const  countcart = document.querySelector(".card-count")
let count = itemlist.length;
countcart.innerHTML=count
if(count==0){
    countcart.style.display='none'

}else{
    countcart.style.display='block'

}




}

