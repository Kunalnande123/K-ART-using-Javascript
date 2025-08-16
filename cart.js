document.addEventListener("DOMContentLoaded",()=>{
    displayCart()
})

function displayCart(){
    let cartContent=document.getElementById("cartContent")
    let totalPrice=document.getElementById("totalPrice")
    let cart=JSON.parse(localStorage.getItem("cart")) || []

    cartContent.innerHTML="";
    let totalbill=0;
    if(cart.length===0){
        cartContent.innerHTML=`<p>Your Cart Is Empty...Start SHOPPING........</p>`;
        totalPrice.innerHTML=""
    }

    cart.map((products,i)=>{
        totalbill += products.price*80;

        let elem = document.createElement("div")
        elem.setAttribute("class","product-info")
        elem.innerHTML=`
            <div>
                <img src="${products.images[0]}">
            </div>
            <div>
                <h2>${products.title}</h2>
                <p><strong>Availablity:</strong> ${products.availabilityStatus}</p>
                <p><strong>Category:</strong> ${products.category}</p>
                <p><strong>Return Policy:</strong> ${products.returnPolicy}</p>
                <p><strong>Shipping Information:</strong> ${products.shippingInformation}</p>
                <p><strong>Stock:</strong> ${products.stock} product available</p>
                <p><strong>Warranty Information:</strong> ${products.warrantyInformation}</p>
                <p><strong>Price:</strong> ₹ ${Math.round(products.price*80)}</p>
            </div>
            <div>
                <button id="remove" onclick="RemoveFromCart(${i})">Remove</button>
            </div>
        `;
        cartContent.append(elem)
    });
    totalPrice.innerHTML=`
        <div id="total">
            <h1>Total Price: ₹ ${Math.round(totalbill)}</h1>
            <a href="./home.html"><button id="backhome">Back to Home</button></a>
        </div>
    `;
}

function RemoveFromCart(index){
    let cart=JSON.parse(localStorage.getItem("cart")) || []
    cart.splice(index,1)
    localStorage.setItem("cart",JSON.stringify(cart))
    displayCart()
}
