const productsection = document.querySelector(".section2")

function getProductData(){
    const loading = document.createElement("p")
    loading.textContent = "loading..."
    loading.classList.add("loading");
    productsection.appendChild(loading)
}
fetch("https://dummyjson.com/products")
  .then((res) => res.json())
  .then((data) => {
    const allproducts = data.products;
    const productsData = allproducts.map((product) => {
      const data = {
        title: product.title,
        price: product.price,
        tags: product.tags,
        description: product.description,
        img: product.images[0],
      };
      return data
    });
    console.log(productsData)
  });

  getProductData()

  function createElement(e) {
    const element = document.createElement(e)
    return element
  }

  function createCard (){
    const card = document.createElement("div")
    card.classList.add("card")
    const img = document.createElement("img")
  }