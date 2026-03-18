
function kun() {
    document.documentElement.setAttribute("data-theme", "light");
}

function tun() {
    document.documentElement.setAttribute("data-theme", "dark");
}
let vaqt = document.querySelector("#hours");
let daqiqa = document.querySelector("#minute");
let soniya = document.querySelector("#second");

console.log(vaqt, daqiqa,soniya);


function soat (){
    let now = new Date();

    let vremya = String(now.getHours()).padStart(2, '0');
    let min = String(now.getMinutes()).padStart(2,'0');
    let sekund = String(now.getSeconds()).padStart(2,'0');

    vaqt.textContent = vremya;
    daqiqa.textContent = min;
    soniya.textContent = sekund;
}

setInterval(soat,1000)

   const productsContainer = document.getElementById('products');
    const searchInput = document.getElementById('input');
    const sortSelect = document.getElementById('sort');
    let products = [];

  
    fetch('https://fakestoreapi.com/products')
      .then(res => res.json())
      .then(data => {
        products = data;
        renderProducts(products);
      })
      .catch(err => {
        console.error(err);
        productsContainer.innerHTML = "<p>Error fetching products</p>";
      });


function renderProducts(list) {
  productsContainer.innerHTML = '';

  if(list.length === 0){
    productsContainer.innerHTML = "<p class='text-center mt-10'>Product topilmadi</p>";
    return;
  }

  list.forEach(product => {
    const productDiv = document.createElement('div');
    productDiv.innerHTML = `
<div class="bg-white p-3 rounded shadow flex flex-col items-center w-[250px] mx-auto mt-10">
  <img src="${product.image}" class="w-[230px] h-48 object-contain mb-2">
  <h3 class="font-bold text-sm mb-1 break-words w-[150px]">${product.title}</h3>
  <p class="text-gray-700 mb-1 font-bold">$${product.price}</p>
  <p class="text-gray-500 text-xs">${product.category}</p>
  <div class="relative inline-block max-w-xs group cursor-pointer">
 
  <p class="truncate w-[250px]">
    ${product.description}
  </p>
 <div class="flex flex-col justify-center text-center ml-7 items-center rounded-full mt-4 font-bold bg-gray-400 h-[70px] w-[200px]">
  <p> ${product.rating.rate}</p>
  <p>${product.rating.count}</p>
 </div>



  <div class="absolute left-0 top-full mt-1 w-max max-w-xs bg-gray-800 text-white text-sm p-2 rounded shadow-lg opacity-0 invisible group-hover:visible group-hover:opacity-100 transition-opacity duration-200 z-10">
    ${product.description}
  </div>
</div>
<div class="flex items-center justify-center gap-3 mt-7 bg-gray-200 w-[246px] h-[48px] rounded-[24px]">
  <img class="w-[18px] h-[18px]" src="./Icon (2).png" alt="">

  <button onclick="addToCart()" class="font-bold">
    Add to Cart
  </button>
</div>
</div>
    `;
    productsContainer.appendChild(productDiv);
  });
}


    function filterAndSortProducts() {
      let filtered = products.filter(p => 
        p.title.toLowerCase().includes(searchInput.value.toLowerCase())
      );

      const sortValue = sortSelect.value;
      if(sortValue === 'asc') {
        filtered.sort((a,b) => a.price - b.price);
      } else if(sortValue === 'desc') {
        filtered.sort((a,b) => b.price - a.price);
      }

      renderProducts(filtered);
    }

   
    searchInput.addEventListener('input', filterAndSortProducts);
    sortSelect.addEventListener('change', filterAndSortProducts);
    


  let count = 0;

  function addToCart() {
    count++;
    document.getElementById("cartCount").innerText = count;
  }
function addToCart() {
  count++;
  let badge = document.getElementById("cartCount");
  badge.innerText = count;

  badge.classList.add("scale-125");
  setTimeout(() => {
    badge.classList.remove("scale-125");
  }, 150);
}