export const productCard = ({ name, price, emoji, inStock = true }) => `
  <article class="rounded-2xl border-b-4 border-pink-500 bg-white p-5 text-center">
    <p class="text-6xl" aria-hidden="true">${emoji}</p>
    <h2 class="mt-3 text-lg font-bold text-blue-950">${name}</h2>
    <p class="text-slate-600">${price.toLocaleString()} RWF</p>
    <p class="mt-3 font-semibold ${inStock ? "text-blue-700" : "text-pink-700"}">
      ${inStock ? "In stock" : "Out of stock"}
    </p>
  </article>`;
