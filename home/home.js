let product=[]
// Function to fetch product data from API
function fetchData(){
    fetch("https://dummyjson.com/products").then(res=>{
        return res.json()}).then(data=>{
        product=data.products
        console.log(product)
        // saving products to local storage for further use
        localStorage.setItem("allproducts",JSON.stringify(product))
        // to display all products on UI
        displayProduct(product)
    })
}
// Function to display products dynamically on the webpage

function displayProduct(prod){
let output=""
prod.map((val)=>{
    output+=`
        <main>
            <div id="img">
                <img src="${val.thumbnail}" alt="">
            </div>
            <h2>${val.title}</h2>
            <div id="desc">
            <button id="rating">Rating:${val.rating}</button>
            <button id="price">₹${Math.round(val.price*90)}</button>
            <button id="stock">Instock:${val.stock}</button>
            <button id="det" style="background-color: blueviolet; border-radius: 25px;" onclick="details(${val.id})">Details</button>
            <div>
        </main>
    `
})
document.getElementById("product_cont").innerHTML=output
}
// Calling fetch function when page loads
fetchData()

// Search functionality
document.getElementById("searchbar").addEventListener("input",function(){
    // Getting search input element
    let searchterm=document.getElementById("searchbar")
    // Filtering products based on title or category
    let filteredproduct=product.filter((val)=>{
        return val.title.toLowerCase().includes(searchterm.value.toLowerCase())|| val.category.toLowerCase().includes(searchterm)
    })
    // to diplay filtered products
    displayProduct(filteredproduct)
})

// function to view details of selected product
function details(productId){
    console.log(productId);
    // storing product id in local storage
    localStorage.setItem("productId",productId)
    // to redirect to viewDetails page
    window.location.href="../viewDetails/viewDetails.html"
}





