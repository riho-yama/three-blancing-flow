/* メインカラー画像を一定間隔で順番に切り替える */
export default () => {
  const imgs = document.querySelectorAll(".main-color__img img");

  imgs.forEach((img) => {
    const base = img.dataset.base;
    const count = Number(img.dataset.count);
    if (!base || !count) return;

    let index = 1;
    setInterval(() => {
      index = (index % count) + 1;
      img.src = `${base}${index}.jpg`;
    }, 1500);
  });
};
