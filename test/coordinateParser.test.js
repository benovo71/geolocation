import { parseCoordinates } from "../src/coordinateParser.js";

describe("parseCoordinates", () => {
  // ✅ Валидные форматы
  test("parses coordinates with space after comma", () => {
    const result = parseCoordinates("51.50851, −0.12572");
    expect(result).toEqual({ latitude: 51.50851, longitude: -0.12572 });
  });

  test("parses coordinates without space after comma", () => {
    const result = parseCoordinates("51.50851,−0.12572");
    expect(result).toEqual({ latitude: 51.50851, longitude: -0.12572 });
  });

  test("parses coordinates in square brackets", () => {
    const result = parseCoordinates("[51.50851, −0.12572]");
    expect(result).toEqual({ latitude: 51.50851, longitude: -0.12572 });
  });

  test("parses coordinates with brackets and no space", () => {
    const result = parseCoordinates("[51.50851,−0.12572]");
    expect(result).toEqual({ latitude: 51.50851, longitude: -0.12572 });
  });

  // ❌ Невалидные форматы — должны бросать ошибку
  test("throws error on non-string input", () => {
    expect(() => parseCoordinates(123)).toThrow("Input must be a string");
  });

  test("throws error on empty string", () => {
    expect(() => parseCoordinates("")).toThrow();
  });

  test("throws error on single value", () => {
    expect(() => parseCoordinates("51.50851")).toThrow();
  });

  test("throws error on three values", () => {
    expect(() => parseCoordinates("51.50851, −0.12572, 100")).toThrow();
  });

  test("throws error on non-numeric values", () => {
    expect(() => parseCoordinates("abc, def")).toThrow();
  });

  test("throws error on invalid latitude range", () => {
    expect(() => parseCoordinates("91.0, 0.0")).toThrow("Latitude");
    expect(() => parseCoordinates("-91.0, 0.0")).toThrow("Latitude");
  });

  test("throws error on invalid longitude range", () => {
    expect(() => parseCoordinates("0.0, 181.0")).toThrow("Longitude");
    expect(() => parseCoordinates("0.0, -181.0")).toThrow("Longitude");
  });

  test("trims whitespace around values", () => {
    const result = parseCoordinates("  51.50851  ,  −0.12572  ");
    expect(result).toEqual({ latitude: 51.50851, longitude: -0.12572 });
  });
});
