// Wait until the DOM is fully loaded before accessing elements
document.addEventListener("DOMContentLoaded",()=>{
    let productDetails=document.getElementById("product_details")
    // Retrieving all products from localStorage and converting JSON to object
    let allproducts=JSON.parse(localStorage.getItem("allproducts"))
    // console.log(allproducts);
    // Retrieving selected product ID from localStorage    
    let productId=localStorage.getItem("productId")
    // console.log(productId);
    // Checking whether products and productId exist
    if (allproducts && productId){
        // Finding the selected product using product ID
        let selectedProduct=allproducts.find((v)=>
             v.id==productId
    )
    // console.log(selectedProduct);
    // if product is found
    if (selectedProduct){
        productDetails.innerHTML=`
        <main>
        <div id="f">
            <img src="${selectedProduct.thumbnail}" alt="" />
            <div id="product_info">
                <h1>${selectedProduct.title}</h1>
                <p><b>Brand:</b>${selectedProduct.brand}</p>
                <p><b>Category:</b>${selectedProduct.category}</p>
                <p><b>Description:</b>${selectedProduct.description}</p>
                <p><b>Price: ₹<span style="color: red;">${Math.round(selectedProduct.price*90)}</span></b></p>
                <button id="addtocart" style="background-color:blue;color:white">Add to Cart</button>
                <button id="backtohome" style="background-color:red;color:white">Back to Home</button>
            </div>
        </div>
            <div id="customer_reviews">
                <h1>Customer Reviews</h1>
                <hr>
                ${selectedProduct.reviews.map((i)=>`
                    <p>${"❤️".repeat(i.rating)}${"🖤".repeat(5-i.rating)}</p>
                    <p>${i.comment}</p>
                    <p>By <b>${i.reviewerName}</b> on ${new Date(i.date).toString()}</p>
                    <hr>
                    `)}
            </div>
        </main>`
        // Redirect user to home page
        document.getElementById("backtohome").addEventListener("click",()=>{
            window.location.href="../home/home.html"
        })
        document.getElementById("addtocart").addEventListener("click",()=>{addtocart(selectedProduct)})

    }else{
        // If product ID exists but product is not found
        productDetails.innerHTML="<h2>product not available</h2>"
    }

    }else{
        // If localStorage data is missing
        productDetails.innerHTML="<h2>product not found</h2>"
    }
})
// Function to add product to cart
function addtocart(product){
    // Retrieving existing cart or initializing empty array
    let cart=JSON.parse(localStorage.getItem("cart"))||[]
    // adding to cart
    cart.push(product)
    // updating cat to local storage
    localStorage.setItem("cart",JSON.stringify(cart))
    alert("product added successfully!")

}