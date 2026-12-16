// Rooms table: hover/focus on a row cross-fades the photo (desktop only; mobile shows thumbnails).
const table = document.querySelector<HTMLElement>("[data-rooms]");
const photo = document.querySelector<HTMLElement>("[data-rooms-photo]");
if (table && photo) {
  const rows = Array.from(table.querySelectorAll<HTMLElement>("[data-room-row]"));
  const imgs = Array.from(photo.querySelectorAll<HTMLElement>("img"));
  const activate = (i: number) => {
    rows.forEach((r, k) => r.classList.toggle("is-active", k === i));
    imgs.forEach((im, k) => im.classList.toggle("is-active", k === i));
  };
  rows.forEach((row, i) => {
    row.addEventListener("mouseenter", () => activate(i));
    row.addEventListener("focusin", () => activate(i));
  });
}
