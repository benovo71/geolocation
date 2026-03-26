/**
 * Запрашивает геолокацию через браузерный API
 * @returns {Promise<{ latitude: number, longitude: number }>}
 * @throws {Error} если геолокация недоступна или отклонена
 */
export function getCurrentLocation() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error("Geolocation is not supported by this browser"));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
      },
      (error) => {
        const messages = {
          1: "Permission denied",
          2: "Position unavailable",
          3: "Timeout",
        };
        reject(new Error(messages[error.code] || "Geolocation error"));
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 },
    );
  });
}
