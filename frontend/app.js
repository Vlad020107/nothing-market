console.log("APP LOADED FROM 8001 VERSION");

const API_URL = "https://nothing-market-api.onrender.com/api";

const productsContainer = document.getElementById("products");
const cartButton = document.getElementById("cartButton");
const closeCartButton = document.getElementById("closeCart");
const cartDrawer = document.getElementById("cartDrawer");
const overlay = document.getElementById("overlay");
const cartCount = document.getElementById("cartCount");
const cartItemsContainer = document.getElementById("cartItems");
const cartTotalElement = document.getElementById("cartTotal");
const checkoutButton = document.getElementById("checkoutButton");

const filterButtons = document.querySelectorAll(".filter-btn");

const cart = [];
let allProducts = [];
let currentFilter = "all";


function openCart() {
  cartDrawer.classList.add("is-open");
  overlay.classList.add("is-visible");
}


function closeCart() {
  cartDrawer.classList.remove("is-open");
  overlay.classList.remove("is-visible");
}


function formatPrice(price) {
  return `${Number(price).toFixed(2)} €`;
}


function renderProducts() {
  const filteredProducts = allProducts.filter((product) => {
    return (
      currentFilter === "all" ||
      product.category === currentFilter
    );
  });

  if (filteredProducts.length === 0) {
    productsContainer.innerHTML = `
      <p class="cart-empty">
        В этой категории пока ничего нет.
      </p>
    `;

    return;
  }

  productsContainer.innerHTML = filteredProducts
    .map((product) => {
      return `
        <article
          class="product-card"
          data-category="${product.category}"
        >
          <div class="product-card__image">
            VOID
          </div>

          <div class="product-card__body">
            <p class="product-card__tag">
              ${product.category}
            </p>

            <h3>${product.name}</h3>

            <p>${product.description}</p>

            <div class="product-card__meta">
              <strong>
                ${formatPrice(product.price)}
              </strong>

              <button
                class="btn btn--small add-to-cart"
                type="button"
                data-id="${product.id}"
                data-name="${product.name}"
                data-price="${product.price}"
              >
                В корзину
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  addCartListeners();
}


async function loadProducts() {
  try {
    const response = await fetch(`${API_URL}/products`);

    if (!response.ok) {
      throw new Error(
        `Ошибка загрузки товаров: ${response.status}`
      );
    }

    allProducts = await response.json();

    renderProducts();
  } catch (error) {
    console.error(error);

    productsContainer.innerHTML = `
      <p class="cart-empty">
        Не удалось загрузить товары.
        Проверь, запущен ли backend.
      </p>
    `;
  }
}


function addCartListeners() {
  const addButtons = document.querySelectorAll(".add-to-cart");

  addButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const productId = Number(button.dataset.id);
      const productName = button.dataset.name;
      const productPrice = Number(button.dataset.price);

      const existingItem = cart.find(
        (item) => item.id === productId
      );

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        cart.push({
          id: productId,
          name: productName,
          price: productPrice,
          quantity: 1,
        });
      }

      renderCart();
      openCart();
    });
  });
}


function renderCart() {
  const totalQuantity = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  cartCount.textContent = totalQuantity;
  cartTotalElement.textContent = formatPrice(totalPrice);

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `
      <p class="cart-empty">
        Пока здесь ничего. И это тематично.
      </p>
    `;

    return;
  }

  cartItemsContainer.innerHTML = cart
    .map((item) => {
      return `
        <div class="cart-item">
          <div>
            <strong>${item.name}</strong>

            <p>
              ${item.quantity} × ${formatPrice(item.price)}
            </p>
          </div>

          <button
            class="remove-item"
            type="button"
            data-id="${item.id}"
          >
            Удалить
          </button>
        </div>
      `;
    })
    .join("");

  const removeButtons = document.querySelectorAll(".remove-item");

  removeButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const productId = Number(button.dataset.id);

      const itemIndex = cart.findIndex(
        (item) => item.id === productId
      );

      if (itemIndex !== -1) {
        cart.splice(itemIndex, 1);
        renderCart();
      }
    });
  });
}


filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((filterButton) => {
      filterButton.classList.remove("is-active");
    });

    button.classList.add("is-active");

    currentFilter = button.dataset.filter;

    renderProducts();
  });
});


cartButton.addEventListener("click", openCart);
closeCartButton.addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);


checkoutButton.addEventListener("click", async () => {
  if (cart.length === 0) {
    alert("Корзина пуста. Добавь немного ничего.");
    return;
  }

  const customerName = prompt("Как тебя зовут?");
  const email = prompt("Введи email:");

  if (!customerName || !email) {
    alert("Для оформления нужны имя и email.");
    return;
  }

  const orderData = {
    customer_name: customerName,
    email: email,
    items: cart.map((item) => {
      return {
        product_id: item.id,
        quantity: item.quantity,
      };
    }),
  };

  try {
    const response = await fetch(`${API_URL}/orders`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(orderData),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(
        result.detail || "Не удалось создать заказ."
      );
    }

    alert(
      `Заказ №${result.order_id} принят.\n` +
      `Сумма: ${formatPrice(result.total)}.\n` +
      `Доставка: концептуальная.`
    );

    cart.length = 0;
    renderCart();
    closeCart();
  } catch (error) {
    console.error(error);
    alert(error.message);
  }
});


loadProducts();
renderCart();