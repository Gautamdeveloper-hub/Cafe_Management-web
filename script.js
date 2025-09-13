document.title="Caffee Project"
const menuOpenButton = document.querySelector("#menu-open-button");
const menuCloseButton = document.querySelector("#menu-close-button");

// Open menu
menuOpenButton.addEventListener("click", () => {
  document.body.classList.toggle("show-mobile-menu");
});


menuCloseButton.addEventListener("click",()=>{
    document.body.classList.remove("show-mobile-menu");
});


