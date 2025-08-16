let products=[];

function FetchData(){
    fetch("https://dummyjson.com/products").then((res)=>{
        return res.json();
    }).then((val)=>{
        // console.log(val.products);
        products=val.products;
        // console.log(products);
        localStorage.setItem("products",JSON.stringify(products))
        fetchProduct(products)
    })
}
FetchData()

function fetchProduct(products){
    // console.log(products);
    let Output="";
    products.map((v)=>{
        let rating =""
        // rating="⭐".repeat.v.rating;
        for(let i=1;i<=Math.round(v.rating);i++) rating +="⭐"
        Output +=`
        <main>
        <h3 id="title">${v.title}</h3>
        <img src="${v.images[0]}"></img>
        <h3>Rating: ${rating}</h3>
        <h3>Price: ₹ ${Math.round(v.price*80)}</h3>
        <div>
            <button id="ViewMore" onclick="ViewMore(${v.id})">View More</button>
            <button id="cart">Add to Cart</button>
        </div>
        </main>
        `;
    })
    document.getElementById("containerBox").innerHTML=Output
}

document.getElementById("search").addEventListener("input",function searchItem(event){
    let searchTerm = event.target.value.toLowerCase();
    // console.log(searchTerm);
    let filterproduct = products.filter((v)=>{
        return v.title.toLowerCase().includes(searchTerm) || v.category.toLowerCase().includes(searchTerm)
    })
    fetchProduct(filterproduct)
})

function ViewMore(productID){
    // console.log(productID);
    localStorage.setItem("productID",productID)
    window.location.href="./ViewMore.html"
}