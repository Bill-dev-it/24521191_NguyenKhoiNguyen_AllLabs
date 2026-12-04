import test from "node:test";
import assert from "node:assert/strict";
import { validateForm } from "../src/form/validation.js";

test("rejects all empty values", () => {
  const errors = validateForm({
    fullName: "",
    email: "",
    message: "",
  });

  assert.deepEqual(
    Object.keys(errors).sort(),
    ["email", "fullName", "message"]
  );
});

test("rejects whitespace and malformed email", () => {
  const errors = validateForm({
    fullName: " ",
    email: "bad-email",
    message: " short ",
  });

  assert.equal(errors.fullName, "Full name is required.");
  assert.equal(errors.email, "Enter a valid email address.");
  assert.equal(errors.message, "Enter at least 10 characters.");
});

test("accepts valid form values", () => {
  const errors = validateForm({
    fullName: "Nguyen Khoi Nguyen",
    email: "nguyen@example.com",
    message: "This message is long enough.",
  });

  assert.deepEqual(errors, {});
});

test("does not mutate the input object", () => {
  const values = Object.freeze({
    fullName: "A",
    email: "test@example.com",
    message: "1234567890",
  });

  validateForm(values);
  assert.equal(values.fullName, "A");
});
