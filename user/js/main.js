const viewedList = document.querySelector(".viewed__list");
const nextBtn = document.querySelector(".viewed__next");
// Tạo nút prev
const prevBtn = document.createElement("button");
prevBtn.innerHTML = `<i class="fa-solid fa-chevron-left"></i>`;
prevBtn.classList.add("viewed__prev");
document.querySelector(".viewed__Products").appendChild(prevBtn);
prevBtn.style.display = "none";

// Kích thước cuộn mỗi lần (4 sản phẩm)
const itemWidth = 280 + 15; // 280px min-width + 15px gap
const scrollAmount = itemWidth * 4;

// Sự kiện click Next
nextBtn.addEventListener("click", () => {
  viewedList.scrollBy({
    left: scrollAmount,
    behavior: "smooth",
  });
  prevBtn.style.display = "block";
});

// Sự kiện click "prev"
prevBtn.addEventListener("click", () => {
  viewedList.scrollBy({
    left: -scrollAmount,
    behavior: "smooth",
  });
});
// kiểm tra vị trí để ẩn hiện nút
viewedList.addEventListener("scroll", () => {
  if (viewedList.scrollLeft <= 0) {
    prevBtn.style.display = "none"; //về đầu => ẩn
  } else {
    prevBtn.style.display = "block";
  }

  const maxScroll = viewedList.scrollWidth - viewedList.clientWidth - 5;
  if (viewedList.scrollLeft >= maxScroll) {
    nextBtn.style.display = "none"; // đến cuối => ẩn nút next
  } else {
    nextBtn.style.display = "block";
  }
});

// ====== MODAL THÔNG BÁO ======
// Tạo modal thêm sản phẩm thành công
const createSuccessModal = () => {
  const modal = document.createElement("div");
  modal.id = "successModal";
  modal.className = "notification-modal";
  modal.innerHTML = `
    <div class="notification-content success">
      <div class="notification-icon">
        <i class="fa-solid fa-circle-check"></i>
      </div>
      <h3>Thêm vào giỏ hàng thành công!</h3>
      <p>Sản phẩm đã được thêm vào giỏ hàng của bạn</p>
      <button class="notification-btn" onclick="closeSuccessModal()">Đồng ý</button>
    </div>
  `;
  document.body.appendChild(modal);
};

// Tạo modal thanh toán thành công
const createCheckoutModal = () => {
  const modal = document.createElement("div");
  modal.id = "checkoutModal";
  modal.className = "notification-modal";
  modal.innerHTML = `
    <div class="notification-content checkout">
      <div class="notification-icon">
        <i class="fa-solid fa-circle-check"></i>
      </div>
      <h3>Thanh toán thành công!</h3>
      <p>Đơn hàng của bạn đã được xác nhận</p>
      <p class="sub-text">Cảm ơn bạn đã mua hàng!</p>
      <button class="notification-btn" onclick="closeCheckoutModal()">Hoàn tất</button>
    </div>
  `;
  document.body.appendChild(modal);
};

// Khởi tạo các modal
createSuccessModal();
createCheckoutModal();

// Hàm hiển thị modal thêm sản phẩm
const showSuccessModal = () => {
  const modal = document.getElementById("successModal");
  modal.style.display = "flex";
  // Tự động đóng sau 2 giây
  setTimeout(() => {
    closeSuccessModal();
  }, 2000);
};

// Hàm đóng modal thêm sản phẩm
const closeSuccessModal = () => {
  const modal = document.getElementById("successModal");
  modal.style.display = "none";
};

// Hàm hiển thị modal thanh toán
const showCheckoutModal = () => {
  const modal = document.getElementById("checkoutModal");
  modal.style.display = "flex";
};

// Hàm đóng modal thanh toán
const closeCheckoutModal = () => {
  const modal = document.getElementById("checkoutModal");
  modal.style.display = "none";
};

// ====== Xử lý phần User ==========
// resful API
let allProducts = [];
const getListProducts = () => {
  const promise = axios({
    url: "https://68fed3b1e02b16d1753b83d9.mockapi.io/product",
    method: "GET",
  });

  console.log(promise);

  promise
    .then((result) => {
      allProducts = result.data;
      renderProduct(allProducts);
    })
    .catch((error) => {
      console.log(error);
    });
};
getListProducts();

const renderProduct = (data) => {
  let contentHTML = "";
  console.log("renderProducts", data);
  for (let i = 0; i < data.length; i++) {
    const product = data[i];
    contentHTML += `
     <div class="product__item" data-id="${product.id}">
            <img
              src=${product.img}
              alt=${product.type}
            />
            <p class="name__product">${product.name}</p>
            <p class="price__product">${product.price} <span></span></p>
            <p class="desc__product">${product.desc}</p>
            <div class="cart__product">
              <p class="type__product">${product.type}</p>
              <i class="fa-solid fa-cart-shopping" title="Add to cart"></i>
            </div>
          </div>
    `;
  }
  document.getElementById("ListProduct").innerHTML = contentHTML;
};

// Filter Phone
document.getElementById("brandFilter").addEventListener("change", () => {
  const type = document.getElementById("brandFilter").value;
  if (type === "all") {
    renderProduct(allProducts);
  } else {
    const filtered = allProducts.filter((item) => {
      return item.type.toLowerCase() === type.toLowerCase();
    });
    renderProduct(filtered);
  }
});

// ============ Giỏ hàng ===========
// Giỏ hàng từ localStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Hiển thị modal giỏ hàng
const buttons = document.querySelectorAll(".btn__login__cart button");
const cartButton = buttons[1]; //nút giỏ hàng
const cartModal = document.getElementById("cartModal");
const closeCartBtns = document.querySelectorAll(".closeCart");

// Tạo badge số lượng cho giỏ hàng
const createCartBadge = () => {
  // Kiểm tra nếu badge đã tồn tại thì không tạo lại
  if (document.getElementById("cartBadge")) {
    return;
  }
  
  const badge = document.createElement("span");
  badge.id = "cartBadge";
  badge.className = "cart-badge";
  cartButton.style.position = "relative";
  cartButton.appendChild(badge);
  updateCartBadge();
};

// Cập nhật số lượng trên badge
const updateCartBadge = () => {
  let badge = document.getElementById("cartBadge");
  
  // Nếu badge chưa tồn tại, tạo mới
  if (!badge) {
    createCartBadge();
    badge = document.getElementById("cartBadge");
  }
  
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  
  if (badge) {
    if (totalItems > 0) {
      badge.textContent = totalItems > 99 ? "99+" : totalItems;
      badge.style.display = "flex";
    } else {
      badge.style.display = "none";
    }
  }
};

// Khởi tạo badge khi trang load
setTimeout(() => {
  createCartBadge();
}, 100);

// Mở giỏ
cartButton.addEventListener("click", () => {
  cartModal.style.display = "flex";
  renderCart();
});

// Đóng giỏ
closeCartBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    cartModal.style.display = "none";
  });
});

//======================
// Thêm vào giỏ hàng
document.getElementById("ListProduct").addEventListener("click", (event) => {
  if (event.target.classList.contains("fa-cart-shopping")) {
    const card = event.target.closest(".product__item");
    console.log(card);
    const id = card.dataset.id;
    const name = card.querySelector(".name__product").textContent;
    const price = parseFloat(card.querySelector(".price__product").textContent);
    const img = card.querySelector("img").src;

    addToCart({ id, name, price, img });
  }
});

const addToCart = (product) => {
  const existing = cart.find((item) => item.id === product.id);
  if (existing) {
    existing.quantity += 1;
  } else {
    product.quantity = 1;
    cart.push(product);
  }
  saveCart();
  renderCart();
  updateCartBadge(); // Cập nhật badge
  
  // Hiển thị modal thông báo thành công
  showSuccessModal();
};

// Hiển thị giỏ hàng
const renderCart = () => {
  let content = "";
  let totalPrice = 0;

  cart.forEach((item) => {
    const itemTotal = item.price * item.quantity;
    totalPrice += itemTotal;

    content += `
     <tr>
        <td><img src="${item.img}" alt="${item.name}">${item.name}</td>
        <td>${item.price} đ</td>
        <td>
          <button onclick="changeQuantity('${item.id}', -1)">-</button>
          ${item.quantity}
          <button onclick="changeQuantity('${item.id}', 1)">+</button>
        </td>
        <td>${itemTotal} đ</td>
        <td><button onclick="removeItem('${item.id}')">Xóa</button></td>
      </tr>
    `;
  });

  document.getElementById("cartTable").innerHTML = content;
};

// Thay đổi số lượng
const changeQuantity = (productId, delta) => {
  const item = cart.find((item) => item.id === productId);
  if (!item) return;

  item.quantity += delta;
  if (item.quantity <= 0) {
    removeItem(productId);
  } else {
    saveCart();
    renderCart();
    updateCartBadge(); // Cập nhật badge
  }
};

// Xóa sản phẩm khỏi giỏ hàng
const removeItem = (productId) => {
  cart = cart.filter((item) => item.id !== productId);
  saveCart();
  renderCart();
  updateCartBadge(); // Cập nhật badge
};

// Lưu giỏ hàng
const saveCart = () => {
  localStorage.setItem("cart", JSON.stringify(cart));
};

// Thanh toán
document.getElementById("checkoutBtn").addEventListener("click", () => {
  console.log("hello Tùng Dương");
  
  // Đóng modal giỏ hàng
  cartModal.style.display = "none";
  
  // Hiển thị modal thanh toán thành công
  showCheckoutModal();
  
  // Xóa giỏ hàng
  cart = [];
  saveCart();
  renderCart();
  updateCartBadge(); // Cập nhật badge về 0
});