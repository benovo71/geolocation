/**
 * Добавляет пост в ленту Timeline
 * @param {string} text - текст поста
 * @param {{ latitude: number, longitude: number }} coords - координаты
 */
export function addPostToTimeline(text, coords) {
  const timeline = document.querySelector("#timeline");
  if (!timeline) return;

  const post = document.createElement("article");
  post.className = "timeline-post";
  post.dataset.timestamp = Date.now();

  // Форматируем координаты для отображения
  const lat = coords.latitude.toFixed(5);
  const lon = coords.longitude.toFixed(5);

  post.innerHTML = `
    <div class="post-content">
      <p class="post-text">${escapeHtml(text)}</p>
      <div class="post-coords">
        <span class="coord-icon">📍</span>
        <span class="coord-value">${lat}, ${lon}</span>
        <a 
          href="https://www.google.com/maps?q=${lat},${lon}" 
          target="_blank" 
          class="coord-link"
          aria-label="Открыть в картах"
        >
          🔗
        </a>
      </div>
    </div>
    <time class="post-time">${new Date().toLocaleString("ru-RU")}</time>
  `;

  // Добавляем в начало ленты (новые сверху)
  timeline.prepend(post);
}

/**
 * Экранирует HTML-символы для защиты от XSS
 * @param {string} str
 * @returns {string}
 */
function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}
