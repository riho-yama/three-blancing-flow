export default () => {
  document.querySelectorAll(".has-child").forEach((child) => {
    child.addEventListener("click", (element) => {
      const windowWidth = window.innerWidth;
      if (windowWidth < 769) {
        element.currentTarget.classList.toggle("active");
      }
    });
  });
};
