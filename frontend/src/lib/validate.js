const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// The same rules the server uses, checked first so mistakes show up straight away.
export function validateSignup(form) {
  const errors = {};
  if (form.name.trim().length < 2) errors.name = "Please enter your name.";
  if (!EMAIL_RE.test(form.email.trim())) errors.email = "Please enter a valid email address.";
  if (form.password.length < 8) errors.password = "Use at least 8 characters.";
  if (form.confirmPassword !== form.password) errors.confirmPassword = "Passwords don't match.";
  return errors;
}
