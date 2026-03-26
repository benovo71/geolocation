import { getCurrentLocation } from "./geolocation.js";
import { parseCoordinates } from "./coordinateParser.js";
import { showCoordinateModal } from "./modal.js";
import { addPostToTimeline } from "./timeline.js";
import "./styles.scss";

document.addEventListener("DOMContentLoaded", () => {
  const input = document.querySelector("#post-input");

  if (!input) return;

  input.addEventListener("keydown", async (e) => {
    if (e.key !== "Enter") return;

    const text = input.value.trim();
    if (!text) return;

    try {
      // Пытаемся получить координаты автоматически
      let coords = await getCurrentLocation();
      addPostWithCoords(text, coords);
    } catch (geoError) {
      console.warn("Geolocation failed:", geoError.message);

      // Предлагаем ввести вручную
      try {
        const coords = await showCoordinateModal();
        addPostWithCoords(text, coords);
      } catch (modalError) {
        console.log("User cancelled coordinate input");
        // Пост не добавляется, если пользователь отменил ввод
      }
    }

    // Очищаем поле
    input.value = "";
  });

  function addPostWithCoords(text, coords) {
    addPostToTimeline(text, coords);
  }
});
