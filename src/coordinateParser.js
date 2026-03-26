/**
 * Парсит строку с координатами и возвращает объект { latitude, longitude }
 * @param {string} input - строка с координатами
 * @returns {{ latitude: number, longitude: number }}
 * @throws {Error} если формат невалиден
 */
export function parseCoordinates(input) {
  if (typeof input !== "string") {
    throw new Error("Input must be a string");
  }

  // 🔧 Нормализуем Unicode минус (U+2212) в обычный ASCII минус (U+002D)
  const normalized = input.replace(/−/g, "-");

  // Удаляем квадратные скобки и лишние пробелы
  const cleaned = normalized
    .trim()
    .replace(/^\[|\]$/g, "")
    .trim();

  // Разбиваем по запятой
  const parts = cleaned.split(",").map((part) => part.trim());

  if (parts.length !== 2) {
    throw new Error(
      "Coordinates must contain exactly two values separated by comma",
    );
  }

  const [latStr, lonStr] = parts;
  const latitude = parseFloat(latStr);
  const longitude = parseFloat(lonStr);

  // Проверка на валидность чисел
  if (isNaN(latitude) || isNaN(longitude)) {
    throw new Error("Coordinates must be valid numbers");
  }

  // Проверка диапазонов
  if (latitude < -90 || latitude > 90) {
    throw new Error("Latitude must be between -90 and 90");
  }
  if (longitude < -180 || longitude > 180) {
    throw new Error("Longitude must be between -180 and 180");
  }

  return { latitude, longitude };
}
