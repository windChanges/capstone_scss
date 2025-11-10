import ApiServices from "./apiServices.js";
import Product from "./product_models.js";

const api = new ApiServices();

// Modal Elements
const modal = document.getElementById("productModal");
const addProductBtn = document.getElementById("add__productBtn");
const closeModalBtn = document.querySelector(".close__modal");
const cancelBtn = document.querySelector(".btn__cancel");
const productForm = document.getElementById("productForm");

// Open Modal
addProductBtn.addEventListener("click", () => {
  modal.classList.add("show");
});

// Close Modal
const closeModal = () => {
  modal.classList.remove("show");
  productForm.reset();
};

closeModalBtn.addEventListener("click", closeModal);
cancelBtn.addEventListener("click", closeModal);

// Close modal when clicking outside
window.addEventListener("click", (e) => {
  if (e.target === modal) {
    closeModal();
  }
});

// Handle Form Submit
// productForm.addEventListener("submit", (e) => {
//   e.preventDefault();

//   // Get form data
//   const formData = new FormData(productForm);
//   const productData = {
//     id: formData.get("id"),
//     name: formData.get("name"),
//     price: Number(formData.get("price")),
//     screen: formData.get("screen"),
//     backCamera: formData.get("backCamera"),
//     frontCamera: formData.get("frontCamera"),
//     img: formData.get("img"),
//     desc: formData.get("desc"),
//     type: formData.get("type"),
//   };

//   console.log("Product Data:", productData);

//   // Gửi dữ liệu lên API (sử dụng axios)
//   // axios.post('YOUR_API_URL', productData)
//   //   .then(response => {
//   //     console.log('Success:', response.data);
//   //     alert('Thêm sản phẩm thành công!');
//   //     closeModal();
//   //     // Refresh product list
//   //   })
//   //   .catch(error => {
//   //     console.error('Error:', error);
//   //     alert('Có lỗi xảy ra khi thêm sản phẩm!');
//   //   });

//   // Temporary alert for demo
//   alert("Sản phẩm đã được thêm!\nKiểm tra console để xem dữ liệu.");
//   closeModal();
// });

// render list product
// resful API
let allProducts = [];
let originalProducts = []; // sao lưu bản gốc

const getListProducts = () => {
  const promise = api.getListProductApi();

  promise
    .then((result) => {
      allProducts = result.data;
      originalProducts = [...result.data]; // lưu bản gốc để reset sau
      renderProduct(allProducts);
    })
    .catch((error) => {
      console.log(error);
    });
};
getListProducts();

const renderProduct = (data) => {
  let contentHTML = "";
  for (let i = 0; i < data.length; i++) {
    const product = data[i];
    contentHTML += `
     <tr>
        <td>${product.id}</td>
        <td>${product.name}</td>
        <td><img src=${product.img} alt="Sample Product" width="50"/></td>
        <td>${product.price}</td>
        <td>${product.type}</td>
        <td>
            <button class="edit__btn" onclick="handleEditProduct('${product.id}')">Update</button>
            <button class="delete__btn" onclick="handleDeleteProduct('${product.id}')">Delete</button>
        </td>
      </tr>
    `;
  }
  document.getElementById("product__tableBody").innerHTML = contentHTML;
};

// sx tăng dần
const LowtoHight = (arr2) => {
  let arr1 = arr2;
  for (let i = 0; i < arr1.length - 1; i++) {
    for (let j = i + 1; j < arr1.length; j++) {
      if (arr1[i].price > arr1[j].price) {
        let tam = arr1[i];
        arr1[i] = arr1[j];
        arr1[j] = tam;
      }
    }
  }
  return arr1;
};

// sx giảm dần
const HightoLow = (arr2) => {
  let arr1 = arr2;
  for (let i = 0; i < arr1.length - 1; i++) {
    for (let j = i + 1; j < arr1.length; j++) {
      if (arr1[i].price < arr1[j].price) {
        let tam = arr1[i];
        arr1[i] = arr1[j];
        arr1[j] = tam;
      }
    }
  }
  return arr1;
};
// filter giá
document.getElementById("filter__price").addEventListener("change", () => {
  const type = document.getElementById("filter__price").value;
  if (type === "all") {
    renderProduct(originalProducts);
  } else if (type === "low-to-high") {
    renderProduct(LowtoHight(allProducts));
  } else {
    renderProduct(HightoLow(allProducts));
  }
});

// Update title thêm sản phẩm khi ấn nút thêm sản phẩm
document.getElementById("add__productBtn").onclick = function () {
  // update modal title
  document.getElementById("title_form").innerHTML = "Thêm sản phẩm";

  // Hiện nút thêm, ẩn nút update
  document.getElementById("btnAdd").classList.remove("hidden");
  document.getElementById("btnUpdate").classList.add("hidden");

  // Reset form
  productForm.reset();
};
// Add Product
const handleAddProduct = (e) => {
  e.preventDefault();
  // get data from user input
  const name = document.getElementById("productName").value;
  const price = document.getElementById("productPrice").value;
  const screen = document.getElementById("productScreen").value;
  const backCamera = document.getElementById("productBackCamera").value;
  const frontCamera = document.getElementById("productFrontCamera").value;
  const img = document.getElementById("productImg").value;
  const type = document.getElementById("productType").value;
  const desc = document.getElementById("productDesc").value;

  // create object product
  const product = new Product(
    "",
    name,
    price,
    screen,
    backCamera,
    frontCamera,
    img,
    type,
    desc
  );
  // add product to server()
  closeModal();
  const promise = api.addProductApi(product);
  promise
    .then((result) => {
      console.log(result.data);
      // đóng của sổ thêm
      closeModal();
      //  alert
      alert(`Add Product with id ${result.data.id} successful!`);
      getListProducts();
    })
    .catch((error) => {
      console.log(error);
    });
};
window.handleAddProduct = handleAddProduct;

// Handle delete product
const handleDeleteProduct = (id) => {
  console.log(id);
  const promise = api.deleteProductApi(id);
  promise
    .then((result) => {
      getListProducts();
      // alert success
      alert(`Delete product id ${result.data.id} successfully`);
    })
    .catch((error) => {
      console.log(error);
    });
};
window.handleDeleteProduct = handleDeleteProduct;

// handle edit product
const handleEditProduct = (id) => {
  modal.classList.add("show");
  // update modal title
  document.getElementById("title_form").innerHTML = "Update Product";
  // Hiện nút update, ẩn nút thêm
  document.getElementById("btnUpdate").classList.remove("hidden");
  document.getElementById("btnAdd").classList.add("hidden");

  // get product by id
  const promise = api.getProductByid(id);
  promise
    .then((result) => {
      const product = result.data;
      document.getElementById("productName").value = product.name;
      document.getElementById("productPrice").value = product.price;
      document.getElementById("productScreen").value = product.screen;
      document.getElementById("productBackCamera").value = product.backCamera;
      document.getElementById("productFrontCamera").value = product.frontCamera;
      document.getElementById("productImg").value = product.img;
      document.getElementById("productType").value = product.type;
      document.getElementById("productDesc").value = product.desc;
    })
    .catch((error) => {
      console.log(error);
    });
  document.getElementById("btnUpdate").setAttribute("data-id", id);
};
window.handleEditProduct = handleEditProduct;

const handleUpdateProduct = (id) => {
  // get data from user input
  const name = document.getElementById("productName").value;
  const price = document.getElementById("productPrice").value;
  const screen = document.getElementById("productScreen").value;
  const backCamera = document.getElementById("productBackCamera").value;
  const frontCamera = document.getElementById("productFrontCamera").value;
  const img = document.getElementById("productImg").value;
  const type = document.getElementById("productType").value;
  const desc = document.getElementById("productDesc").value;

  // create object product
  const product = new Product(
    id,
    name,
    price,
    screen,
    backCamera,
    frontCamera,
    img,
    type,
    desc
  );
  // update product to server
  const promise = api.updateProductIdApi(product);
  promise
    .then((result) => {
      const product = result.data;
      // đóng của sổ thêm
      closeModal();
      //  alert
      alert(`Update Prodcut with id ${result.data.id} successful!`);
      getListProducts();
    })
    .catch((error) => {
      console.log(error);
    });
};
window.handleUpdateProduct = handleUpdateProduct;

document.getElementById("btnUpdate").addEventListener("click", () => {
  const id = document.getElementById("btnUpdate").getAttribute("data-id");
  handleUpdateProduct(id);
  getListProducts();
});
