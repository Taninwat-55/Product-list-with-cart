const productsContainer = document.querySelector('.products-container');
const quantitySpan = document.getElementById('quantity');
const emptyCartImage = document.getElementById('empty-cart-image');
const emptyCartMessage = document.getElementById('empty-cart-message');
const cartItemsContainer = document.getElementById('cart-items-container');
const orderTotalContainer = document.getElementById('order-total-container');
const totalPriceEl = document.getElementById('total-price');
const carbonNeutralBanner = document.getElementById('carbon-neutral-banner');
const confirmOrderBtn = document.getElementById('confirm-order-btn');
const modalOverlay = document.getElementById('confirmation-modal-overlay');
const modalOrderSummary = document.getElementById('modal-order-summary');
const modalTotalPriceEl = document.getElementById('modal-total-price');
const startNewOrderBtn = document.getElementById('start-new-order-btn');

let cart = [];

productsContainer.addEventListener('click', (event) => {
  const button = event.target.closest('.button');
  if (!button) return;

  const productContainer = button.closest('.product-container');
  const productId = productContainer
    .querySelector('.name')
    .textContent.toLowerCase()
    .replace(/\s+/g, '-');
  const existingItem = cart.find((item) => item.id === productId);

  if (event.target.closest('.increment-btn')) {
    existingItem.quantity++;
  } else if (event.target.closest('.decrement-btn')) {
    existingItem.quantity--;
    if (existingItem.quantity === 0) {
      cart = cart.filter((item) => item.id !== productId);
    }
  } else if (!existingItem) {
    const productName = productContainer.querySelector('.name').textContent;
    const productPriceText =
      productContainer.querySelector('.price').textContent;
    const productPrice = parseFloat(productPriceText.replace('$', ''));
    const productImgSrc = productContainer.querySelector(
      '.imageWrapper > img'
    ).src;

    cart.push({
      id: productId,
      name: productName,
      price: productPrice,
      quantity: 1,
      imgSrc: productImgSrc,
    });
  }
  renderCart();
});

cartItemsContainer.addEventListener('click', (event) => {
  const removeButton = event.target.closest('.remove-item-btn');
  if (removeButton) {
    const itemIdToRemove = removeButton.dataset.id;
    cart = cart.filter((item) => item.id !== itemIdToRemove);
    renderCart();
  }
});

confirmOrderBtn.addEventListener('click', () => {
  populateModal();
  modalOverlay.classList.remove('hidden');
});

startNewOrderBtn.addEventListener('click', () => {
  cart = [];
  renderCart();
  modalOverlay.classList.add('hidden');
});

function updateProductButtons() {
  const allProductContainers = document.querySelectorAll('.product-container');
  allProductContainers.forEach((container) => {
    const button = container.querySelector('.button');
    const imageWrapper = container.querySelector('.imageWrapper');
    const productId = container
      .querySelector('.name')
      .textContent.toLowerCase()
      .replace(/\s+/g, '-');
    const itemInCart = cart.find((item) => item.id === productId);

    if (itemInCart) {
      imageWrapper.classList.add('selected');
      button.classList.add('in-cart');
      button.innerHTML = `
        <div class="quantity-control">
          <button class="decrement-btn" aria-label="Decrement quantity">
            <img src="./assets/images/icon-decrement-quantity.svg" alt="" />
          </button>
          <span class="qty-display">${itemInCart.quantity}</span>
          <button class="increment-btn" aria-label="Increment quantity">
            <img src="./assets/images/icon-increment-quantity.svg" alt="" />
          </button>
        </div>
      `;
    } else {
      imageWrapper.classList.remove('selected');
      button.classList.remove('in-cart');
      button.innerHTML = `
        <div class="add-to-cart-initial">
          <img src="./assets/images/icon-add-to-cart.svg" alt="" />
          <span>Add to Cart</span>
        </div>
      `;
    }
  });
}

function renderCart() {
  if (cart.length === 0) {
    emptyCartImage.style.display = 'block';
    emptyCartMessage.style.display = 'block';
    cartItemsContainer.style.display = 'none';
    orderTotalContainer.style.display = 'none';
    carbonNeutralBanner.style.display = 'none';
    confirmOrderBtn.style.display = 'none';
    quantitySpan.textContent = '(0)';
  } else {
    emptyCartImage.style.display = 'none';
    emptyCartMessage.style.display = 'none';
    cartItemsContainer.style.display = 'block';
    orderTotalContainer.style.display = 'block';
    carbonNeutralBanner.style.display = 'flex';
    confirmOrderBtn.style.display = 'block';

    cartItemsContainer.innerHTML = '';
    let grandTotal = 0;
    let totalItems = 0;

    cart.forEach((item) => {
      const itemTotalPrice = item.price * item.quantity;
      grandTotal += itemTotalPrice;
      totalItems += item.quantity;
      const cartItemHTML = `
        <div class="cart-item">
          <div class="item-details">
            <p class="item-name">${item.name}</p>
            <p class="item-info">
              <span class="item-quantity">${item.quantity}x</span>
              @ $${item.price.toFixed(2)}
              <span class="item-line-total">$${itemTotalPrice.toFixed(2)}</span>
            </p>
          </div>
          <button class="remove-item-btn" data-id="${
            item.id
          }" aria-label="Remove ${item.name}">
            <img src="./assets/images/icon-remove-item.svg" alt="" />
          </button>
        </div>
      `;
      cartItemsContainer.innerHTML += cartItemHTML;
    });

    quantitySpan.textContent = `(${totalItems})`;
    totalPriceEl.textContent = `$${grandTotal.toFixed(2)}`;
  }
  updateProductButtons();
}

function populateModal() {
  modalOrderSummary.innerHTML = '';
  let grandTotal = 0;

  cart.forEach((item) => {
    const itemTotalPrice = item.price * item.quantity;
    grandTotal += itemTotalPrice;
    const modalItemHTML = `
      <div class="cart-item">
        <img src="${item.imgSrc}" alt="${
      item.name
    }" class="summary-thumbnail" />
        <div class="item-details">
          <p class="item-name">${item.name}</p>
          <p class="item-info">
            <span class="item-quantity">${item.quantity}x</span>
            @ $${item.price.toFixed(2)}
          </p>
        </div>
        <p class="item-line-total">$${itemTotalPrice.toFixed(2)}</p>
      </div>
    `;
    modalOrderSummary.innerHTML += modalItemHTML;
  });

  modalTotalPriceEl.textContent = `$${grandTotal.toFixed(2)}`;
}

renderCart();
