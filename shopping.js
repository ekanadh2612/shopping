const productsContainer=document.getElementById("productsContainer");
const cartContainer=document.getElementById("cartContainer");
const feedbackEle=document.getElementById("feedback");
const clearCartBtn=document.getElementById("clearCart");
const sortByPriceBtn=document.getElementById("sortByPrice");
const products=[
{
	id: 1,
	name: "Laptop",
	price: 50000
},
{
	id: 2,
	name: "Phone",
	price: 20000
},
{
	id: 3,
	name: "Tablet",
	price: 5000
},
{
	id: 4,
	name: "SmartWatch",
	price: 1000
},
{
	id: 5,
	name: "HeadPhones",
	price: 500
},
]

const cart = [];
products.forEach(function(product){
	/*<div id="productRow">
    <p>Laptop - Rs. 50000</p>
    <button>Add to Cart</button>
    </div>*/
	const {id:productId, name, price} = product;
	const productRow=`<div id="productRow"><p>${name} - Rs. ${price}</p><button onclick=addToCart(${productId})>Add to Cart</button></div>`;
	productsContainer.insertAdjacentHTML("beforeend",productRow);
	/*
	const divElement=document.createElement("div");
	divElement.id="productRow";
	divElement.innerHTML=`<p>${product.name} - Rs. ${product.price}</p><button>Add to Cart</button>`;
	productsContainer.appendChild(divElement);*/
});

function addToCart(id){
	const isProductAvailable = cart.some(function(product){
		return product.id === id;
	});
	if(isProductAvailable){
		updateUserFeedback(`Item is already added to the Cart`,"Error");
		return;
	}
	const productToAdd=products.find(function(product){
		return product.id === id;
	});
	cart.push(productToAdd);
	renderFromCart();
	updateUserFeedback(`${productToAdd.name} is added to the Cart`,"Success");
}

function renderFromCart(){
	cartContainer.innerHTML="";
	cart.forEach(function(product){
		const {id, name, price} = product;
		const productRow=`<div id="productRow"><p>${name} - Rs. ${price}</p><button onclick="removeFromCart(${id})">Remove</button></div>`;
		cartContainer.insertAdjacentHTML("beforeend",productRow);
	});
	/*
	let totalPrice=0;
	for(let i=0; i<cart.length; i++){
		totalPrice=totalPrice+cart[i].price;
	}
	*/
	const totalPrice=cart.reduce(function(acc,currProduct){
		return acc+currProduct.price;
	},0);
	document.getElementById("totalPrice").textContent=`Total Price Rs. ${totalPrice}`;
}

let timerId;
function updateUserFeedback(msg, type){
	clearTimeout(timerId);
	feedbackEle.style.display="block";
	
	if(type==="Success"){
		feedbackEle.style.backgroundColor="green";
	}
	if(type==="Error"){
		feedbackEle.style.backgroundColor="red";
	}
	feedbackEle.textContent = msg;
	timerId=setTimeout(function(){
		feedbackEle.style.display="none";
	},3000);
}

function removeFromCart(id){
	const product=cart.find((product)=>product.id===id);
	/*
	const updatedCart=cart.filter(function(product){
		return product.id!==id;
	});
	cart=updatedCart;
	*/
	const productIndex=cart.findIndex((product)=> product.id===id);
	cart.splice(productIndex,1);
	updateUserFeedback(`${product.name} is Removed from Cart`,"Error");
	renderFromCart();
}

clearCartBtn.addEventListener("click",()=>{
	cart.length=0;
	renderFromCart();
	updateUserFeedback(`Cart is Cleared`,"Success");
});

sortByPriceBtn.addEventListener("click",()=>{
	cart.sort(function(item1, item2){
		return item1.price-item2.price;
	});
	renderFromCart();
});