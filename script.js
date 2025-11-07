let currentSlide = 0;
const customerList = [];

function showSlide(index) {
  const slideContainer = document.getElementById("slideContainer");
  currentSlide = index;
  slideContainer.style.transform = `translateX(-${index * 50}%)`;
}

function addCustomer() {
  const name = document.getElementById("name").value;
  const age = document.getElementById("age").value;
  const contact = document.getElementById("contact").value;
  const address = document.getElementById("address").value;
  const email = document.getElementById("email").value;

  if (!name || !age || !contact || !address || !email) {
    Swal.fire({
      icon: "warning",
      title: "Please fill all fields!"
    });
    return;
  }

  const customer = { name, age, contact, address, email };
  customerList.push(customer);
  updateTable();

  Swal.fire({
    position: "top-end",
    icon: "success",
    title: "Customer added successfully!",
    showConfirmButton: false,
    timer: 1500
  });

  // Clear form fields
  document.getElementById("name").value = "";
  document.getElementById("age").value = "";
  document.getElementById("contact").value = "";
  document.getElementById("address").value = "";
  document.getElementById("email").value = "";

  // Move to list slide automatically
  showSlide(1);
}

function updateTable() {
  const table = document.getElementById("tblCustomerList");
  let body = `
    <tr>
      <th>Name</th>
      <th>Age</th>
      <th>Contact</th>
      <th>Address</th>
      <th>Email</th>
    </tr>
  `;

  customerList.forEach(cus => {
    body += `
      <tr>
        <td>${cus.name}</td>
        <td>${cus.age}</td>
        <td>${cus.contact}</td>
        <td>${cus.address}</td>
        <td>${cus.email}</td>
      </tr>
    `;
  });

  table.innerHTML = body;
}

function showSlide(index) {
  const slideContainer = document.getElementById("slideContainer");
  currentSlide = index;
  slideContainer.style.transform = `translateX(-${index * 50}%)`;
}

function addItem() {
  const itemCode = document.getElementById("itemCode").value;
  const itemName = document.getElementById("itemName").value;
  const itemPrice = document.getElementById("itemPrice").value;
  const itemQty = document.getElementById("itemQty").value;
  const itemDesc = document.getElementById("itemDesc").value;

  if (!itemCode || !itemName || !itemPrice || !itemQty || !itemDesc) {
    Swal.fire({
      icon: "warning",
      title: "Please fill all fields!"
    });
    return;
  }

  const item = { itemCode, itemName, itemPrice, itemQty, itemDesc };
  itemList.push(item);
  updateTable();

  Swal.fire({
    position: "top-end",
    icon: "success",
    title: "Item added successfully!",
    showConfirmButton: false,
    timer: 1500
  });

  // Clear fields
  document.getElementById("itemCode").value = "";
  document.getElementById("itemName").value = "";
  document.getElementById("itemPrice").value = "";
  document.getElementById("itemQty").value = "";
  document.getElementById("itemDesc").value = "";

  showSlide(1); // move to list
}

function updateTable() {
  const table = document.getElementById("tblItemList");
  let body = `
    <tr>
      <th>Item Code</th>
      <th>Item Name</th>
      <th>Price (Rs)</th>
      <th>Quantity</th>
      <th>Description</th>
    </tr>
  `;

localStorage.setItem("itemList", JSON.stringify(itemList));
  
Swal.fire({
    position: "top-end",
    icon: "success",
    title: "Item added successfully!",
    showConfirmButton: false,
    timer: 1500
  });







  itemList.forEach(item => {
    body += `
      <tr>
        <td>${item.itemCode}</td>
        <td>${item.itemName}</td>
        <td>${item.itemPrice}</td>
        <td>${item.itemQty}</td>
        <td>${item.itemDesc}</td>
      </tr>
    `;
  });

  table.innerHTML = body;
}
