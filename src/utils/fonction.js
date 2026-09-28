/**
 * Utility functions for the Tontine application
 */

/**
 * Returns the Tailwind CSS class for a given member status
 * @param {string} status - The status (actif, inactif, suspendu)
 * @returns {string} The CSS class string
 */
export const getStatusClass = (status) => {
  const statutStyles = {
    actif: "bg-emerald-200 text-emerald-700",
    inactif: "bg-red-200 text-red-700",
    annule: "bg-red-200 text-red-700",
    suspendu: "bg-amber-200 text-amber-700",
    termine: "bg-success text-white",
  };
  return statutStyles[status] || "bg-gray-100 text-gray-700";
};

/**
 * Formats a number with spaces as thousand separators
 * @param {number} num - The number to format
 * @returns {string} The formatted number (e.g., 50000 -> "50 000")
 */
export const formatNumberWithSpaces = (num) => {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
};

/**
 * Formats an amount as currency with spaces and appends the currency code
 * @param {number} amount - The amount to format
 * @param {string} [currency="F CFA"] - The currency code (default: "F CFA")
 * @returns {string} The formatted currency string (e.g., 50000 -> "50 000 F CFA")
 */
export const formatCurrency = (amount, currency = "F CFA") => {
  return `${formatNumberWithSpaces(amount)} ${currency}`;
};

/**
 * Checks if a value is required (not empty)
 * @param {any} value - The value to check
 * @returns {boolean} True if value is not null, undefined, or empty string
 */
export const isRequired = (value) => {
  return value !== null && value !== undefined && value !== "";
};

/**
 * Checks if two passwords match
 * @param {string} password - The first password
 * @param {string} confirmPassword - The second password to confirm
 * @returns {boolean} True if passwords match
 */
export const passwordsMatch = (password, confirmPassword) => {
  return password === confirmPassword;
};

/**
 * Checks if a string meets the minimum length requirement
 * @param {string} value - The string to check
 * @param {number} minLength - The minimum length required
 * @returns {boolean} True if string length is at least minLength
 */
export const isMinLength = (value, minLength) => {
  return value.length >= minLength;
};

/**
 * Validates an email address format
 * @param {string} email - The email address to validate
 * @returns {boolean} True if email format is valid
 */
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Navigation items for the application layout
 * @type {Array<{label: string, path: string, iconName: keyof typeof import("lucide-react")}>}
 */
export const navItems = [
  { label: "Dashboard", path: "/dashboard", iconName: "ClipboardList" },
  { label: "Groupes", path: "/groupes", iconName: "ClipboardList" },
  { label: "Membres", path: "/membres", iconName: "UsersRound" },
  { label: "Paiement", path: "/paiement", iconName: "CreditCard" },
  { label: "Historique", path: "/historique", iconName: "Clock" },
];

/**
 * Validates login credentials (demo function - in reality this would call an API)
 * @param {string} email - The email to validate
 * @param {string} password - The password to validate
 * @returns {boolean} True if credentials are valid (for demo purposes)
 */
export const validateCredentials = (email, password) => {
  // This is hardcoded for demo - replace with actual API call
  return email === "angearielouattara@gmail.com" && password === "123";
};