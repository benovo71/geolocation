/**
 * Показывает модальное окно для ручного ввода координат
 * @returns {Promise<{ latitude: number, longitude: number }>}
 */
export function showCoordinateModal() {
  return new Promise((resolve, reject) => {
    // Создаём модалку
    const modal = document.createElement("div");
    modal.className = "modal";
    modal.innerHTML = `
      <div class="modal-content">
        <h3>Введите координаты вручную</h3>
        <p>Формат: <code>51.50851, −0.12572</code> или <code>[51.50851, −0.12572]</code></p>
        <input type="text" id="coord-input" placeholder="51.50851, −0.12572" />
        <div class="modal-buttons">
          <button id="coord-ok">OK</button>
          <button id="coord-cancel">Отмена</button>
        </div>
        <p id="coord-error" class="error"></p>
      </div>
    `;

    document.body.appendChild(modal);

    const input = modal.querySelector("#coord-input");
    const okBtn = modal.querySelector("#coord-ok");
    const cancelBtn = modal.querySelector("#coord-cancel");
    const errorEl = modal.querySelector("#coord-error");

    // Фокус на поле
    setTimeout(() => input.focus(), 100);

    const close = () => {
      modal.remove();
      document.removeEventListener("keydown", onKeydown);
    };

    const onKeydown = (e) => {
      if (e.key === "Escape") {
        close();
        reject(new Error("Modal cancelled"));
      }
    };

    cancelBtn.addEventListener("click", () => {
      close();
      reject(new Error("Modal cancelled"));
    });

    okBtn.addEventListener("click", () => {
      try {
        const coords = parseCoordinates(input.value);
        close();
        resolve(coords);
      } catch (err) {
        errorEl.textContent = err.message;
        input.classList.add("invalid");
      }
    });

    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        okBtn.click();
      }
    });

    input.addEventListener("input", () => {
      input.classList.remove("invalid");
      errorEl.textContent = "";
    });

    document.addEventListener("keydown", onKeydown);

    // Клик вне модалки закрывает её
    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        close();
        reject(new Error("Modal cancelled"));
      }
    });
  });
}

// Импортируем парсер
import { parseCoordinates } from "./coordinateParser.js";
