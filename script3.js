document.addEventListener("DOMContentLoaded", () => {
  const pricePerUnit = 9990; // Цена за единицу товара
  const quantityInput = document.querySelector(".quantity-input");
  const totalSum1 = document.querySelector(".total-sum"); // Первая сумма
  const totalSum2 = document.querySelector(".total-sum2"); // Вторая сумма
  const totalSum3 = document.querySelector(".total-sum3"); // Вторая сумма
  const minusButton = document.querySelector(".minus");
  const plusButton = document.querySelector(".plus");

  const updateTotalPrices = () => {
    const quantity = parseInt(quantityInput.value, 10);
    const totalPrice = pricePerUnit * quantity;

    // Обновляем обе суммы
    totalSum1.textContent = `${totalPrice} ₽`;
    totalSum2.textContent = `${totalPrice} ₽`;
    totalSum3.textContent = `${totalPrice} ₽`;
  };

  // Уменьшение количества
  minusButton.addEventListener("click", () => {
    let quantity = parseInt(quantityInput.value, 10);
    if (quantity > 1) {
      quantityInput.value = quantity - 1;
      updateTotalPrices();
    }
  });

  // Увеличение количества
  plusButton.addEventListener("click", () => {
    let quantity = parseInt(quantityInput.value, 10);
    quantityInput.value = quantity + 1;
    updateTotalPrices();
  });

  // При ручном вводе количества
  quantityInput.addEventListener("input", () => {
    let quantity = parseInt(quantityInput.value, 10);
    if (isNaN(quantity) || quantity < 1) {
      quantityInput.value = 1;
    }
    updateTotalPrices();
  });
});
