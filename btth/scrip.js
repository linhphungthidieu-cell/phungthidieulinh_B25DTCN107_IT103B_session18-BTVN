let products = [
  {
    productId: "SP001",
    name: "Cá khô",
    price: 19000,
  },
  {
    productId: "SP002",
    name: "Cá khô",
    price: 19000,
  },
  {
    productId: "SP003",
    name: "Cá khô",
    price: 19000,
  },
  {
    productId: "SP004",
    name: "Cá khô",
    price: 19000,
  },
  {
    productId: "SP005",
    name: "Cá khô",
    price: 19000,
  },
  {
    productId: "SP006",
    name: "Cá khô",
    price: 19000,
  },
  {
    productId: "SP007",
    name: "Cá khô",
    price: 19000,
  },
];
let productUI = document.getElementById(`product-tbody`);
let renderUI = (products) => {
  let html = "";
  products.forEach((prod, index) => {
    html += `<tr>
                <td>${index + 1}</td>
                <td>${prod.productId}</td>
                <td>${prod.name}</td>
                <td>${prod.price}</td>
                <td>
                  <div class="action-buttons">
                    <button class="btn-edit" onclick="updateProduct(${index})">Sửa</button>
                    <button class="btn-delete" onclick="deleteProduct(${index})">Xóa</button>
                  </div>
                </td>
              </tr>`;
  });
  productUI.innerHTML = html;
};
renderUI(products);

let productForm = document.getElementById(`product-form`);
productForm.addEventListener("submit", (e) => {
  e.preventDefault();
  let productId = document.getElementById(`product-code`).value;
  let name = document.getElementById(`product-name`).value;
  let price = document.getElementById(`product-price`).value;
  if(validateId(products, productId)) {
    alert(`Id đã tồn tại`);
    return;
  }
  if (validateName(name)) {
    alert(`Tên phải dài hơn 3 ký tự`);
    return;
  }
  if (validatePrice(price)) {
    alert(`Giá không được nhỏ hơn 1000`);
    return;
  }

  let newProduct = {
    productId,
    name,
    price,
  };
  products.push(newProduct);
  renderUI(products);
});

let validateId = (products, newId) => {
  let result = false;
  if (newId.trim() === "") {
    return true;
  }
  return products.some(
    (products) => products.productId.toLowerCase() === newId.toLowerCase(),
  );
};
let validateName = (newName) => {
  if (newName.length < 3) {
    return true;
  } else {
    return false;
  }
};

let validatePrice = (newPrice) => {
  if (newPrice <= 1000) {
    return true;
  } else {
    return false;
  }
};
let deleteProduct = (index) => {
  let confirm = window.confirm(
    `Bạn có muốn xoá sản phẩm ${products[index].name} không ?`,
  );
  if (confirm) {
    products.splice(index, 1);
    renderUI(products);
  } else {
    alert(`Huỷ thao tác xoá`);
  }
};

let updateProduct = (index) => {
  let productId = document.getElementById(`product-code`);
  let name = document.getElementById(`product-name`);
  let price = document.getElementById(`product-price`);
  productId.value = products[index].productId;
};

let pagination = (products, productPerPage, currentPage) => {
  let result = [];
  for (
    let i = (currentPage - 1) * productPerPage;
    i < currentPage * productPerPage;
    i++
  ) {
    if (products[i] == undefined) {
      break;
    }
    result.push(products[i]);
    i;
  }
  console.log(result);
};
pagination(products, 3, 1);