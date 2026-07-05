import { translate } from "@/lib/i18n/translations";

// Solo letras (incluye acentos/ñ), espacios, guiones, apóstrofes y comas
// (para el formato "Ciudad, País"). Bloquea números y símbolos sueltos
// antes de gastar una llamada a la API.
const CITY_NAME_PATTERN = /^[\p{L}\s'-]+(,\s*[\p{L}\s'-]+)?$/u;

export function validateCityQuery(rawValue, locale = "es") {
  const value = rawValue.trim();

  if (!value) {
    return { valid: false, message: translate(locale, "cityEmpty") };
  }
  if (value.length < 2) {
    return { valid: false, message: translate(locale, "cityTooShort") };
  }
  if (!CITY_NAME_PATTERN.test(value)) {
    return { valid: false, message: translate(locale, "cityInvalidFormat") };
  }

  return { valid: true, message: null };
}
