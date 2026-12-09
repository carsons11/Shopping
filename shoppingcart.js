shop = [
    { name: "6 Infinity Stones", origin: "MCU", cost: Math.floor(Math.random() * 9999), image: `InfinityStones.png`, category: "Comics"},
    { name: "Stack of Command Blocks", origin: "Minecraft", cost: Math.floor(Math.random() * 9999), image: `Command-Block.gif`, category: "Games"},
    { name: "Omnitrix", origin: "BEN 10", cost: Math.floor(Math.random() * 9999), image: `Omnitrix.webp`, category: "Movie/TV"},
    { name: "Master Ball", origin: "Pokémon", cost: Math.floor(Math.random() * 9999), image: `Master-Ball.png`, category: "Games"},
    { name: "7 DragonBalls", origin: "DragonBall", cost: Math.floor(Math.random() * 9999), image: `7-Dragonballs.png`, category: "Comics"},
    { name: "Chaos Emerald", origin: "Sonic", cost: Math.floor(Math.random() * 9999), image: `Chaos-Emeralds.png`, category: "Games"},
    { name: "Kryptonite", origin: "DCU", cost: Math.floor(Math.random() * 1000), image: `Kryptonite.png`, category: "Comics"},
    { name: "5 pieces of Exodia", origin: "Yu-Gi-Oh", cost: Math.floor(Math.random() * 9999), image: `Exodia.png`, category: "Comics"},
    { name: "Sun Wukong's Staff", origin: "Chinese mythology", cost: Math.floor(Math.random() * 9999), image: `Sun-Wukong-Staff.png`, category: "Mythology"},
    { name: "Gold Scar", origin: "Fortnite", cost: Math.floor(Math.random() * 9999), image: `Gold-Scar.jpg`, category: "Games"},
    { name: "Death Note", origin: "Death Note", cost: Math.floor(Math.random() * 9999), image: `Death_Note.webp`, category: "Comics"},
    { name: "Roblox Banhammer", origin: "Roblox", cost: Math.floor(Math.random() * 9999), image: `Banhammer.png`, category: "Games"},
    { name: "Krabby Patty Secret Formula", origin: "SpongeBob Squarepants", cost: 9999, image: `Krabby_Patty_secret_formula.webp`, category: "Comics"},
    { name: "Lego Death Star II", origin: "Star Wars", cost: 3449, image: `Death-Star.png`, category: "Movie/TV"},
    { name: "Master Sword", origin: "The Legend of Zelda", cost: Math.floor(Math.random() * 9999), image: `Master_Sword.png`, category: "Games"},
    { name: "Energy Sword", origin: "Halo", cost: Math.floor(Math.random() * 9999), image: `Halo.webp`, category: "Games"},
    { name: "Gravity Gun", origin: "Half Life 2", cost: Math.floor(Math.random() * 9999), image: `Gravity-Gun.png`, category: "Games"},
    { name: "Megatron", origin: "Transformer", cost: Math.floor(Math.random() * 9999), image: `Megatron.png`, category: "Comics"},
    { name: "The Real Knife", origin: "Undertale", cost: Math.floor(Math.random() * 9999), image: `Real_Knife_item.webp`, category: "Games"},
    { name: "The Ruby Slippers", origin: "The Wizard Of Oz", cost: 28000000, image: `Ruby-slippers.png`, category: "Movie/TV"},
    { name: "Compound V", origin: "The Boys", cost: Math.floor(Math.random() * 9999), image: `Compound-V.png`, category: "Comics"},
]

cart = {items:[],price:0}


function inject() {
    const cardmenu = document.querySelector(".cardsmenu");
    shop.forEach(shop => {
        stockNumber = Math.round((Math.random()*16)+3)
        cardmenu.insertAdjacentHTML("beforeend", ` <div class="card" data-item="${shop.name}" data-cost="${shop.cost}" data-stock="${stockNumber}" data-category="${shop.category}">
        <h2 class="title">${shop.name}</h2>
        <p class="desc">${shop.origin}</p>
        <p class="price">$: ${shop.cost}</p>        
        <img class="img" src="img/${shop.image}" alt="Doesn't work">
        <button class="btn">Add to Cart</button>
        <p class="stock">Stock: ${stockNumber}</p>   
        </div>`)
    });
    const subtotal = document.querySelector(".total");
    subtotal.insertAdjacentHTML("beforeend", `<p class="total-title">Subtotal: $${cart.price}</p>`)
}
inject();

const buttons = document.querySelectorAll(".btn");
buttons.forEach((button)=>
  button.addEventListener("click",function(event){
    const nextItem = (event.target.closest(".card").getAttribute("data-item"));
    const nextPrice = (event.target.closest(".card").getAttribute("data-cost"));
    const current = event.target.closest(".card")
    if (current.dataset.stock > 0){
    cart.price += parseInt(nextPrice)
    listItems = cart.items
    dupeItems = false
    const newTotal = document.querySelector('.total-title');
    newTotal.textContent = `Subtotal: $${cart.price}`;
    listItems.forEach(cart =>{
    if(nextItem === cart){
        const change = document.getElementById(nextItem)    
        change.dataset.amount ++
        change.textContent= `${nextItem} $${nextPrice} x ${change.dataset.amount}`  
        change.insertAdjacentHTML("beforeend", `<button id="remove" >x</button> `)
        dupeItems = true
    }
    })
  if(dupeItems === false){
    const insideCart = document.querySelector(".cart");
    insideCart.insertAdjacentHTML("beforeend",
        `<p class = "select" id="${nextItem}" data-buy="${nextItem}" data-price="${nextPrice}" data-amount=1> ${nextItem} $${nextPrice}
        <button id="remove" >x</button> </p>`)
    const newTotal = document.querySelector('.total-title');
    newTotal.textContent = `Subtotal: $${cart.price}`;
    cart.items.push(`${nextItem}`)
    removeButton();
    }
    current.dataset.stock --
    current.querySelector(".stock").textContent =
        `Stock: ${current.dataset.stock}`;
    }
    }));

function removeButton(){
    const remove = document.querySelectorAll(".select");
    remove.forEach((button)=>
    button.addEventListener("click",function(event){
        const removeItem = (event.target.closest(".select").getAttribute("data-buy"));
        const removePrice = (event.target.closest(".select").getAttribute("data-price"));
        cart.price -= parseInt(removePrice)
        listItems = cart.items
        const newTotal = document.querySelector('.total-title');
        newTotal.textContent = `Subtotal: $${cart.price}`;
        listItems.forEach(item =>{
            if(removeItem === item){
                const change = document.getElementById(removeItem)
                change.dataset.amount --
                change.textContent= `${removeItem} $${removePrice} x ${change.dataset.amount}`  
                change.insertAdjacentHTML("beforeend", `<button id="remove">x</button> `)
            if(change.dataset.amount <=0){
                change.remove()
                newTotal.textContent = `Subtotal: $${cart.price}`;
                newList = cart.items
                console.log(newList)
                const index = newList.indexOf(removeItem);
                if (index !== -1){
                    newList.splice(index,1);
                }
                cart.items = newList
                }
            }
            
        })
        const current = [...document.querySelectorAll(".card")].find(card => card.dataset.item === removeItem);
        current.dataset.stock ++
        current.querySelector(".stock").textContent =
        (`Stock: ${current.dataset.stock}`)
    }));
}

couponchecker = 0
document.querySelector("form").addEventListener("submit", function (event) {
    event.preventDefault();
    let y = document.querySelector("#coupon");
    let w = document.querySelector(".discount-applied")
    if (y.value.toLowerCase() !== "typicalgamer" & y.value.toLowerCase() !== "lebron" & y.value.toLowerCase() !== "piratetoken") {
        w.textContent = "Invalid discount!"
        y.value = "";
    } 
    else if (y.value.toLowerCase() === "typicalgamer" || y.value.toLowerCase() === "lebron" || y.value.toLowerCase() === "piratetoken") {   
        if (couponchecker >= 1){
            w.textContent = "You can only apply one discount!"
            y.value = "";
        }
        else {      
            w.textContent = "Discount has been applied! 20 percent off!"
            couponchecker += 1
            y.value = "";
            cart.price = (cart.price * 0.80)
            const newTotal = document.querySelector('.total-title');
            newTotal.textContent = `Subtotal: $${cart.price}`;
        }       
    }
}
)

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach((button) => {
    button.addEventListener("click", function() {
        const category = button.dataset.category;
        filterByCat(category);
    });
});

function filterByCat(category) {
  document.querySelectorAll(".card").forEach((card) => {
    let cardCat = card.getAttribute("data-category");
    if (category === cardCat || category === "all") {
      card.style.display = "";
    } else {
      card.style.display = "none";
    }
  });
}


