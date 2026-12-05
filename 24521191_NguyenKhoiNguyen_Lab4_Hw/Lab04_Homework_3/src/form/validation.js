export const INITIAL_FORM_VALUES = Object.freeze({
  fullName: "",
  email: "",
  message: "",
});

export function validateForm(values) {
  const errors = {};

  const fullName = values.fullName.trim();
  const email = values.email.trim();
  const message = values.message.trim();

  if (!fullName) {
    errors.fullName = "Full name is required.";
  } else if (fullName.length < 2) {
    errors.fullName = "Enter at least 2 characters.";
  }

  if (!email) {
    errors.email = "Email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Enter a valid email address.";
  }

  if (!message) {
    errors.message = "Message is required.";
  } else if (message.length < 10) {
    errors.message = "Enter at least 10 characters.";
  }

  return errors;
}
