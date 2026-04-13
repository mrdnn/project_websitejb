<script>
document.addEventListener("DOMContentLoaded", function () {

  const filterSelect = document.getElementById("gameFilter");
  const searchInput = document.getElementById("searchInput");
  const products = document.querySelectorAll(".product");

  const cartButtons = document.querySelectorAll(".add-to-cart");
  const cartItemsContainer = document.getElementById("cartItems");
  const cartCount = document.getElementById("cartCount");
  const cartTotal = document.getElementById("cartTotal");
  const checkoutWA = document.getElementById("checkoutWA");
  const clearCart = document.getElementById("clearCart");

  let cart = [];

  // ================= FILTER =================
  function filterProduk() {
    const game = filterSelect ? filterSelect.value.toLowerCase() : "all";
    const keyword = searchInput ? searchInput.value.toLowerCase() : "";

    products.forEach((product) => {
      const productGame = (product.dataset.game || "").toLowerCase();
      const text = product.innerText.toLowerCase();

      const cocokGame = game === "all" || game === productGame;
      const cocokSearch = text.includes(keyword);

      product.style.display = cocokGame && cocokSearch ? "" : "none";
    });
  }

  // ================= FORMAT =================
  function formatRupiah(angka) {
    return "Rp " + angka.toLocaleString("id-ID");
  }

  // ================= CART =================
  function renderCart() {
    cartCount.textContent = cart.length;

    if (cart.length === 0) {
      cartItemsContainer.innerHTML = `<p class="text-center text-light">Keranjang masih kosong.</p>`;
      cartTotal.textContent = "Rp 0";
      checkoutWA.href = "#";
      return;
    }

    let total = 0;
    let html = `
      <div class="table-responsive">
        <table class="table table-dark table-bordered text-center">
          <thead>
            <tr>
              <th>Produk</th>
              <th>Harga</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
    `;

    cart.forEach((item, index) => {
      total += item.price;
      html += `
        <tr>
          <td>${item.name}</td>
          <td>${formatRupiah(item.price)}</td>
          <td>
            <button class="btn btn-danger btn-sm remove-item" data-index="${index}">
              🗑️
            </button>
          </td>
        </tr>
      `;
    });

    html += `</tbody></table></div>`;

    cartItemsContainer.innerHTML = html;
    cartTotal.textContent = formatRupiah(total);

    let message = "Halo kak, saya ingin checkout:%0A%0A";
    cart.forEach((item, i) => {
      message += `${i + 1}. ${item.name} - ${formatRupiah(item.price)}%0A`;
    });

    message += `%0ATotal: ${formatRupiah(total)}`;

    checkoutWA.href = `https://wa.me/6285641227169?text=${message}`;

    document.querySelectorAll(".remove-item").forEach((btn) => {
      btn.addEventListener("click", function () {
        cart.splice(this.dataset.index, 1);
        renderCart();
      });
    });
  }

  // ================= EVENT =================
  cartButtons.forEach((btn) => {
    btn.addEventListener("click", function () {
      const name = this.dataset.name;
      const price = parseInt(this.dataset.price);

      cart.push({ name, price });
      renderCart();

      alert(name + " ditambahkan ke keranjang!");
    });
  });

  if (clearCart) {
    clearCart.addEventListener("click", function () {
      cart = [];
      renderCart();
    });
  }

  if (filterSelect) {
    filterSelect.addEventListener("change", filterProduk);
  }

  if (searchInput) {
    searchInput.addEventListener("input", filterProduk);
  }

  // jalan pertama
  filterProduk();
  renderCart();

});
</script>