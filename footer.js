class footerData extends HTMLElement {
  constructor() {
    super();
  }

  connectedCallback() {
    this.initData();
    this.handleEvents();
  }

  async initData() {
    let response = await this.getData();
    if (response) {
      console.log("Data:", response);
      this.showUi(response);
      this.searchFunctionality(response);
    }
  }

  showUi(data) {
    if (!data || data.length === 0) {
      this.innerHTML = `<p>No data available</p>`;
      return;
    }
    const dataCount = document.createElement("p");
    dataCount.textContent = `Total Posts: ${data.length}`;
    this.appendChild(dataCount);
    const wrapper = document.createElement("div");
    const content = data
      .map(
        (item) => `
        <div style="border: 1px solid #ccc; padding: 10px; margin: 10px 0;" class="post-item">
          <h3>${item.title}</h3>
          <p>${item.body}</p>
        </div>
      `
      )
      .join("");
    wrapper.innerHTML = content;
    this.appendChild(wrapper);
  }

  searchFunctionality(data) {
    const searchInput = document.getElementById("footerSearchInput");
    searchInput.addEventListener("input", (event) => {
      const query = event.target.value.toLowerCase();
      const filteredData = data.filter(
        (item) =>
          item.title.toLowerCase().includes(query) ||
          item.body.toLowerCase().includes(query)
      );
      this.innerHTML = "";
      this.showUi(filteredData);
    });
  }

  handleEvents() {
    this.addEventListener("click", (e) => {
      if(e.target.closest('.post-item')){
        console.log("Footer clicked", e.target);
        // alert("Footer post item clicked!");
      }
    });
  }

  async getData() {
    try {
      const res = await fetch("https://jsonplaceholder.typicode.com/posts");
      if (!res.ok) {
        throw new Error("Network response was not ok");
      }
      const data = await res.json();
      return data;
    } catch (error) {
      console.error("Error fetching footer data:", error);
      return null;
    }
  }
}

customElements.define("footer-data", footerData);