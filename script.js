
(function () {
  const filterSelect = document.querySelector('#gameFilter');
  const items = document.querySelectorAll('.product');

  if (!filterSelect || items.length === 0) return;

  const applyFilter = (value) => {
    items.forEach(item => {
      const type = item.dataset.game;

      const show =
        value === 'all' ||
        value === type;

      item.style.display = show ? '' : 'none';
    });
  };

  filterSelect.addEventListener('change', (e) => {
    applyFilter(e.target.value);
  });
})();
document.getElementById("testimonialForm").addEventListener("submit", function(e){
  e.preventDefault();

  let nama = document.getElementById("nama").value;
  let komen = document.getElementById("komen").value;
  let rating = document.getElementById("rating").value;

  let card = `
  <div class="col-md-5">
    <div class="card bg-primary text-white p-3 h-100">
      ${rating}
      <p>"${komen}"</p>
      <small>- ${nama}</small>
    </div>
  </div>`;

  document.getElementById("testimonialList").innerHTML += card;

  document.getElementById("testimonialForm").reset();
});