const data = [
  { id: 1, value: "Data One", title: "First Data", imgSrc: "img-1.png" },
  { id: 2, value: "Data Two", title: "Second Data", imgSrc: "img-2.png" },
  { id: 3, value: "Data Three", title: "Third Data", imgSrc: "img-3.png" },
  { id: 3, value: "Data Four", title: "Four Data", imgSrc: "img-4.png" },
];

document.getElementById("searchInput").addEventListener("input", function (e) {
  const filter = e.target.value.toLowerCase();
  const items = data.filter(
    (item) =>
      item.title.toLowerCase().includes(filter) ||
      item.value.toLowerCase().includes(filter)
  );
  const dataItemElement = document.querySelector("data-item");
  dataItemElement.updateItems(items);
});

class DataItem extends HTMLElement {
  constructor() {
    super();
  }

  connectedCallback() {
    this.initData();
  }

  initData() {
    if (data) {
      const wrapper = document.createElement("div");
      const content = data
        .map(
          (item) => `
        <div style="border: 1px solid #ccc; padding: 10px; margin: 10px 0;">
          <h3>${item.title}</h3>
          <p>${item.value}</p>
          <img src="${item.imgSrc}" alt="${item.title}" style="max-width: 400px;width: 100%; height: auto; aspect-ratio: 1; object-fit: cover;"/>
        </div>
      `
        )
        .join("");
      wrapper.innerHTML = content;
      wrapper.style.display = "flex";
      wrapper.style.gap = "10px";
      this.appendChild(wrapper);
    } else {
      this.innerHTML = `<p>Item not found</p>`;
    }
  }

  updateItems(items) {
    this.innerHTML = "";
    if (items.length > 0) {
      const wrapper = document.createElement("div");
      const content = items
        .map(
          (item) => `
        <div style="border: 1px solid #ccc; padding: 10px; margin: 10px 0;">
          <h3>${item.title}</h3>
          <p>${item.value}</p>
          <img src="${item.imgSrc}" alt="${item.title}" style="max-width: 400px; width: 100%; height: auto; aspect-ratio: 1; object-fit: cover;"/>
        </div>
      `
        )
        .join("");
      wrapper.innerHTML = content;
      wrapper.style.display = "flex";
      wrapper.style.gap = "10px";
      this.appendChild(wrapper);
    } else {
      this.innerHTML = `<p>No items match your search</p>`;
    }
  }
}

customElements.define("data-item", DataItem);
