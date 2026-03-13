import { CardProductComponet } from "../component/CrardProductComponent.js";
import { DetailCardProductComponet } from "../component/DetailCrardProductComponent.js";
import { getData } from "../store/getData.js";

//get all data
const productData = await getData("/products");
console.log("product data in detail", productData);

//query id
const param = new URLSearchParams(window.location.search);
const id = param.get("id");
console.log("id : ", id);

//
const productDetail = productData.find((pro) => String(pro.id) === String(id));
if (productDetail) {
  const product = document.getElementById("product-detail");
    product.innerHTML = DetailCardProductComponet(productDetail);
}
window.backHome = function () {
  window.location.href = "../index.html";
};
