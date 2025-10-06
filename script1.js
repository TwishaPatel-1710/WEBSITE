fetch("products.json")
  .then(response => response.json())
  .then(data => {
    const grid = document.getElementById("category-grid");
    grid.innerHTML = "";

    data.forEach(item => {
      const div = document.createElement("div");
      div.classList.add("category-item");
      div.innerHTML = `
        <img src="${item.image}" alt="${item.name}">
        <a href="${item.link}">${item.name}</a>
      `;
      grid.appendChild(div);
    });
  })
  .catch(error => console.error("Error loading products:", error));
