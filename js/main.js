document.addEventListener("DOMContentLoaded", () => {
  let links = JSON.parse(localStorage.getItem("links")) || [];
  let dotted = document.querySelector(".dotted");
  let count = document.querySelector(".count");
  let url = document.querySelector("#url");
  let name = document.querySelector("#name");
  let form = document.querySelector("form");

  function dot() {
    if (links.length >= 1) {
      dotted.style.display = "flex";
      count.textContent = links.length;
    } else {
      dotted.style.display = "none";
    }
  }

  dot();
  renderLinks();

  function renderLinks() {
    let labelLinks = document.querySelector(".links");
    if (!labelLinks) return;
    labelLinks.innerHTML = "";
    links.forEach((info, index) => {
      labelLinks.innerHTML += `
        <div class="link border rounded-[15px] flex items-center px-5 py-4">
          <div class="col1 lg:w-[90%] w-[80%]">
            <div class="flex items-center gap-3">
              <div class="CR w-[20px] h-[20px] rounded-[100%]" style="background-color: ${info.color || "#D50D0D"};"></div>
              <h1 class="text-[22px] font-[600]">${info.name}</h1>
            </div>
            <p class="text-[#6C757D]">${info.url}</p>
          </div>
          <div class="col2 flex items-center justify-between text-[26px] text-[#00B4D8] lg:w-[10%] w-[20%]">
            <a href="${info.url}" target="_blank" class="cursor-pointer">
              <i class="fa-solid fa-up-right-from-square"></i>
            </a>
            <button class="cursor-pointer delete">
              <i class="fa-regular fa-trash-can"></i>
            </button>
          </div>
        </div>
      `;
    });

    document.querySelectorAll(".delete").forEach((btn, index) => {
      btn.addEventListener("click", () => {
        links.splice(index, 1);
        localStorage.setItem("links", JSON.stringify(links));
        dot();
        renderLinks();
      });
    });
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    let checkedRadio = document.querySelector('input[name="color"]:checked');

    let link = {
      name: name.value,
      url: url.value,
      color: checkedRadio ? checkedRadio.value : "#D50D0D",
    };

    links.push(link);
    localStorage.setItem("links", JSON.stringify(links));

    dot();
    renderLinks();

    name.value = "";
    url.value = "";
    if (checkedRadio) checkedRadio.checked = false;
  });
  let searchInput = document.querySelector("#search");

  searchInput.addEventListener("input", () => {
    let searchTerm = searchInput.value.toLowerCase();
    document.querySelectorAll(".link").forEach((linkEl) => {
      let nameText = linkEl.querySelector("h1").textContent.toLowerCase();
      if (nameText.includes(searchTerm)) {
        linkEl.style.display = "flex"; 
      } else {
        linkEl.style.display = "none"; 
      }
    });
  });
});
