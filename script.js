const ulEl = document.getElementById("list-container");
const cl_opEl = document.querySelector(".img");
const buttons = document.querySelectorAll(".btn--click");
const addEl = document.querySelector(".btn");
const inEl = document.getElementById("input-box");
const delEl = document.querySelectorAll(".delete");
cl_opEl.addEventListener("click", function () {
  ulEl.classList.toggle("hidden");
  cl_opEl.classList.toggle("opened");
});
// adding li elements
addEl.addEventListener("click", function () {
  if (inEl.value != "") {
    const text = inEl.value;
    const li = document.createElement("li");
    li.innerHTML = `
    <div class="div">
              <button class="btn--click">
                <ion-icon name="ellipse-outline" class="icon"></ion-icon>
                <ion-icon name="checkmark-done-circle" class="icon"></ion-icon>
              </button>
              ${text}
            </div>
            <button class="delete">
              <ion-icon name="trash-outline" class="icon"></ion-icon>
            </button>
    
  `;
    ulEl.insertBefore(li, ulEl.firstChild);
    inEl.value = "";
    if (ulEl.classList.contains("hidden")) {
      ulEl.classList.toggle("hidden");
      cl_opEl.classList.toggle("opened");
    }
  }
});

// the check mark
ulEl.addEventListener("click", function (event) {
  const btnToggle = event.target.closest(".btn--click");
  if (btnToggle) {
    const liEl = btnToggle.closest("li");
    if (liEl) {
      liEl.classList.toggle("checked");
    }
    return; // stop here for toggle button clicks
  }

  const btnDelete = event.target.closest(".delete");
  if (btnDelete) {
    const liEl = btnDelete.closest("li");
    if (liEl) {
      liEl.remove();
    }
  }
});

// delete
