var productNameInput = document.getElementById("productNameInput");
var productCategoryInput = document.getElementById("productCategoryInput");
var productPriceInput = document.getElementById("productPriceInput");
var productDescriptionInput = document.getElementById(
  "productDescriptionInput",
);
var productImageInput = document.getElementById("productImageInput");
var productsRow = document.getElementById("productsRow");
var searchInput = document.getElementById('searchInput')

var productNameRegex = /^[A-Z][A-Za-z0-9 ]{3,25}$/
var productCategoryRegex = /^(mobile|laptop|clothes|camera)$/
var productPriceRegex = /^([0-9]|[1-9][0-9]|[1-9][0-9][0-9]|1000)/
var productDescription = /^[a-z0-9]{25,500}$/

var productList = [];

if(localStorage.getItem('products')!== null){
  var productList = JSON.parse(localStorage.getItem('products'));
  displayAllProducts();
}

else{
  var productList = [];
}

function addProduct() {
  var newProduct = {
    name: productNameInput.value,
    category: productCategoryInput.value,
    price: productPriceInput.value,
    description: productDescriptionInput.value,
    imgSrc: productImageInput.files[0].name,
  };

  productList.push(newProduct);
  localStorage.setItem('products', JSON.stringify(productList))

  displayProduct(productList.length - 1);
}

function displayProduct(index) {
  productsRow.innerHTML += `
            <div class="col-md-4">
              <div class="product-card rounded-3 overflow-hidden shadow">
                <div class="product-img bg-white p-3">
                  <img class="w-100" src="images/${productList[index].imgSrc}"/>
                </div>
                <div class="product-info p-4">
                  <h3 class="h5">${productList[index].name}</h3>
                  <div
                    class="d-flex justify-content-between align-items-center"
                  >
                    <div class="category">
                      <i class="fa-solid fa-tags"></i>
                      <span>${productList[index].category}</span>
                    </div>
                    <div class="price">
                      <i class="fa-solid fa-dollar-sign"></i>
                      <span>${productList[index].price}</span>
                    </div>
                  </div>
                  <p class="m-4 text-secondary">
                    ${productList[index].description}
                  </p>
                  <div class="btn-actions">
                    <button class="btn btn-outline-warning">Update</button>
                    <button class="btn btn-outline-danger onclick = "deleteProduct(${index })">Delete</button>
                  </div>
                </div>
              </div>
            </div>`;
}

function displayAllProducts(){
  for(var i=0; i < productList.length; i++){
    displayProduct(i)
  }
}

function deleteProduct(index){
  productList.splice(index,1);
  localStorage.setItem('products',JSON.stringify(productList)); 
  productsRow.innerHTML = '';
  displayAllProducts()
}

function searchProducts(){
  var keyword = searchInput.value;
  productsRow.innerHTML= '';

  for(var i = 0; i < productList.length; i++){
    if(productList[i].name.toUpperCase().incudes(keyword.toUpperCase())){
      displayProduct(i)
    }
  }
}

function validateName(){
  if(productNameRegex.test(productNameInput.value)){
    productNameInput.nextElementSibling.classList.add('d-none');
    productNameInput.classList.remove('is-invalid')
    productNameInput.classList.add('is-valid')
    }else{
    productNameInput.nextElementSibling.classList.remove('d-none');
    productNameInput.classList.add('is-invalid')
    productNameInput.classList.remove('is-valid')
    
  }
}

function validateCategory(){
  if(productCategoryRegex.test(productCategoryInput.value)){
    productCategoryInput.nextElementSibling.classList.add("d-none");
    productCategoryInput.classList.add("is-valid");
    productCategoryInput.classList.remove("is-invalid");

  }else{
    productCategoryInput.nextElementSibling.classList.remove("d-none");
    productCategoryInput.classList.add("is-invalid");
    productCategoryInput.classList.remove("is-valid");
  }
}