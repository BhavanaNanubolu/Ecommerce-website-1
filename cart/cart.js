// Execute cart display logic after DOM is fully loaded
document.addEventListener("DOMContentLoaded",()=>{
    displayCart();
})
// Function to display cart items
function displayCart(){
    let cart=JSON.parse(localStorage.getItem("cart"))||[]
    let cartContent=document.getElementById("cart_content")
    let totalPrice=document.getElementById("total_price")
    cartContent.innerHTML=""
    // console.log(cart);
    // console.log(cartContent);
    // console.log(totalPrice);
    if (cart.length===0){
        cartContent.innerHTML="<h2>Your cart is empty</h2>"
        totalPrice.innerHTML=""
        return
    }
    let totalBills=0;
    cart.map((product,i)=>{
        totalBills+=Math.floor(product.price*90)
        console.log(product,i);
        // Create a new div for each cart product
        let newprod=document.createElement("div")
        newprod.setAttribute("class","prod_info")
        newprod.innerHTML=`
        <main>
        <img src="${product.thumbnail}">
        <div style="padding:10px">
            <h1>${product.title}</h1>
            <p><b>Brand:</b>${product.brand}</p>
            <p><b>Category:</b>${product.category}</p>
            <p><b>Description:</b>${product.description}</p>
            <p><b>Price: ₹<span style="color: red;">${Math.round(product.price*90)}</span></b></p>

        </div>
        <button onclick="removefromcart(${i})">Remove</button>
        </main>
        `
        // Append product to cart container
        cartContent.append(newprod)
        
    })
    totalPrice.innerHTML=`
        <h1 style=" padding:10px;float:right;margin:10px;">Total price:${totalBills}</h1>`

}
// Function to remove product from cart
function removefromcart(index){
    // Retrieve cart from localStorage
    let cart=JSON.parse(localStorage.getItem("cart"))
    // Remove selected item using index    
    cart.splice(index,1)
    // Update localStorage with new cart
    localStorage.setItem("cart",JSON.stringify(cart))
    displayCart()
}