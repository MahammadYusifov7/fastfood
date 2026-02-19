var toggleOpen = document.getElementById('toggleOpen');
var toggleClose = document.getElementById('toggleClose');
var collapseMenu = document.getElementById('collapseMenu');

function handleClick() {
    if (collapseMenu.style.display === 'block') {
        collapseMenu.style.display = 'none';
    } else {
        collapseMenu.style.display = 'block';
    }
}

toggleOpen.addEventListener('click', handleClick);
toggleClose.addEventListener('click', handleClick);


let productList = document.getElementById("productList");
let cardContainer = document.getElementById("cardContainer");

class Product {
    constructor(id, ad, qiymet, category, img) {
        this.id = id;
        ((this.name = ad), (this.price = qiymet), (this.category = category));
        this.img = img;
    }
    showProduct() {
        return `
<div onclick="showId(${this.id}) id=${this.id}
      class="bg-white shadow-sm border border-gray-200 p-2 w-full max-w-sm rounded-lg overflow-hidden mx-auto mt-4">
      <div>
        <img src="${this.img}" class="max-w-[120px] m-auto object-cover rounded-lg transition-transform duration-300 hover:scale-120" />
      </div>
      <div class="p-4 text-center">
        <h3 class="text-xl font-bold">${this.name}</h3>
        <p class="mt-3 text-sm text-slate-500 leading-relaxed">${this.category}</p>
        <p class="mt-3 text-sm text-slate-500 leading-relaxed">${this.price}</p>
        <button type="button"
          class="mt-6 px-4 py-2.5 w-full rounded-lg text-white text-sm tracking-wider font-medium border-none outline-none bg-[#ffbe33] hover:bg-[#e69c00] cursor-pointer">Order</button>
      </div>
    </div>
`
    }
}
let sebet = [];
function showId(id) {
    sebet.push(id);
    showsebet();
}

function showsebet() {
    for (let i = 0; i < sebet.length; i++) {
        const element = sebet[i];
        cardContainer.innerHTML += `
    <li>${element}</li>
    `
    }
}
showsebet();

let AllProduct = [
    new Product(
        1,
        "Delicious Pizza",
        '$20',
        "Veniam debitis quaerat officiis quasi cupiditate quo, quisquam velit, magnam voluptatem repellendus sed eaque",
        "https://themewagon.github.io/feane/images/f1.png",
    ),
    new Product(
        2,
        "Delicious Burger",
        '$15',
        "Veniam debitis quaerat officiis quasi cupiditate quo, quisquam velit, magnam voluptatem repellendus sed eaque",
        "https://themewagon.github.io/feane/images/f2.png",
    ),
    new Product(
        3,
        "Delicious Pizza",
        '$17',
        "Veniam debitis quaerat officiis quasi cupiditate quo, quisquam velit, magnam voluptatem repellendus sed eaque",
        "https://themewagon.github.io/feane/images/f3.png",
    ),
    new Product(
        4,
        "Delicious Pasta",
        '$18',
        "Veniam debitis quaerat officiis quasi cupiditate quo, quisquam velit, magnam voluptatem repellendus sed eaque",
        "https://themewagon.github.io/feane/images/f4.png",
    ),
    new Product(
        5,
        "French Fries",
        '$10',
        "Veniam debitis quaerat officiis quasi cupiditate quo, quisquam velit, magnam voluptatem repellendus sed eaque",
        "https://themewagon.github.io/feane/images/f5.png",
    ),
    new Product(
        6,
        "Delicious Pizza",
        '$15',
        "Veniam debitis quaerat officiis quasi cupiditate quo, quisquam velit, magnam voluptatem repellendus sed eaque",
        "https://themewagon.github.io/feane/images/f6.png",
    ),
    new Product(
        7,
        "Tasty Burger",
        '$12',
        "Veniam debitis quaerat officiis quasi cupiditate quo, quisquam velit, magnam voluptatem repellendus sed eaque",
        "https://themewagon.github.io/feane/images/f7.png",
    ),
    new Product(
        8,
        "Tasty Burger",
        '$14',
        "Veniam debitis quaerat officiis quasi cupiditate quo, quisquam velit, magnam voluptatem repellendus sed eaque",
        "https://themewagon.github.io/feane/images/f8.png",
    ),
    new Product(
        9,
        "Delicious Pasta",
        '$10',
        "Veniam debitis quaerat officiis quasi cupiditate quo, quisquam velit, magnam voluptatem repellendus sed eaque",
        "https://themewagon.github.io/feane/images/f9.png",
    ),
];

for (let i = 0; i < AllProduct.length; i++) {
    productList.innerHTML += AllProduct[i].showProduct();
}