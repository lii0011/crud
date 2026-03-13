
import { CardProductComponet } from "../component/CrardProductComponent.js";
import { getData } from "../store/getData.js";

const productData = await getData("/products");
console.log("productData :", productData);

//categories
const categoriesData = await getData("/categories");
console.log("categories", categoriesData);

// render area
let cardContainer = document.getElementById("card-container");
// render data into card
productData.map((pro) => {
  cardContainer.innerHTML += CardProductComponet(pro);
});


productData.map(pro => {
    //select card id 
    const button = document.getElementById(`${pro.id}`);
    if (button) {
        button.addEventListener("click", () => {
            window.location.href = (`./html/product-details.html?id=${pro.id}`);
        });
    }
})