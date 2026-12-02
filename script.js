const productList = document.querySelector("#product-list");

const loading=document.querySelector("#loading");

const errorMessage=document.querySelector("#error-message");

async function fetchProducts() {
  try {
    const response = await fetch("https://dummyjson.com/products?limit=8");

    if (!response.ok) {
      throw new Error(response.status);
    }

    const data = await response.json();

    displayProducts(data.products);

    loading.classList.add("d-none");


  } catch (error) {
    console.error(error);

    loading.classList.add("d-none");
    errorMessage.classList.remove("d-none");
  }
}

function displayProducts(products) {
  products.forEach((product) => {
    productList.insertAdjacentHTML(
      "beforeend",
      `
                <div class="col-md-6 col-lg-3">
                    <div class="card h-100">
                        <img class="card-img-top" src="${product.thumbnail}" alt="${product.title}">
                        <div class="card-body">
                            <h5 class="card-title">${product.title}</h5>
                            <p class="card-text">${product.description}</p>
                            <p class="fw-bold">$${product.price}</p>
                        </div>
                    </div>
                </div>
            `,
    );
  });
}
fetchProducts();
