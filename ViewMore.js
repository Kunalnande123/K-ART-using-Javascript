document.addEventListener("DOMContentLoaded",()=>{
    let products=JSON.parse(localStorage.getItem("products"))
    console.log(products);
    let productID=localStorage.getItem("productID")
    console.log(productID);
    let productdetails=document.getElementById("productdetail")
    if(products && productID){
        let Selectedproduct=products.find((v)=>{
            return v.id==productID
        })
        console.log(Selectedproduct);
        if(Selectedproduct){
            
            // let rating = ""
            // let negativeRating = ""
            // rating="❤️".repeat.Math.round(Selectedproduct.rating) + "🖤".repeat.Math.round(Selectedproduct.rating);
            // for(let i=1;i<=Math.round(Selectedproduct.rating);i++) {
            //     rating +="❤️"
            // }
            // for(let i=1;i<=5-Math.round(Selectedproduct.rating);i++) {
            //     negativeRating +="🖤"
            // }
            // console.log(rating+negativeRating);
            productdetails.innerHTML=`
            <main>
                <div id="part1">
                <img src="${Selectedproduct.images[0]}"/>
                <div id="part2">
                    <h1>${Selectedproduct.title}</h1>
                    <p>Brand: ${Selectedproduct.brand}</p>
                    <p>Category: ${Selectedproduct.category}</p>
                    <p>Description: ${Selectedproduct.description}</p>
                    <p>Price: ₹ ${Math.round(Selectedproduct.price*80)}</p>
                    <p>Discount: ${Selectedproduct.discountPercentage}%</p>
                </div>
                </div>
                <div id="Btn">
                    <button id="Btn1">Add to Cart</button>
                    <button id="Btn2">Back to Home</button>
                    <button id="btn3">Buy Now</button>
                </div>
                <div id="review">
                    <h1>Customer Reviews</h1>
                    <hr>
                    <div id="Reviews">
                    ${Selectedproduct.reviews.map((review)=>`
                        <div id="rating">${"❤️".repeat(review.rating)}${"🖤".repeat(5-review.rating
                        )}</div>
                    <p id="comment">${review.comment}</p>
                    <p id="nam">By <strong>${review.reviewerName}</strong> on ${new Date(review.date)}</p>
                        <hr>
                        `)}
                </div>
                </div>
            </main>
            `
            document.getElementById("Btn2").addEventListener("click",()=>{
                window.location.href="./home.html"
            })
            document.getElementById("Btn1").addEventListener("click",()=>{
                addTocart(Selectedproduct)
            })
        }
        else{
            productdetails.innerHTML="<p>Product Not Found</p>"
        }
    }
    else{
        productdetails.innerHTML="<p>No Product Selected</p>"
    }
})

function addTocart(products){
    let cart = JSON.parse(localStorage.getItem("cart")) || []
    cart.push(products)
    localStorage.setItem("cart",JSON.stringify(cart))
    alert("Product Added to Cart Successfully") 
    console.log(products);
}