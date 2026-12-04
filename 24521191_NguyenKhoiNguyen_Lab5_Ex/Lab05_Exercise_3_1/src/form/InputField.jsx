import { useId } from "react";
import { useFormContext } from "./FormContext.js";

export default function InputField({
  name,
  label,
  type = "text",
  autoComplete,
  multiline = false,
}) {
  const id = useId();
  const errorId = `${id}-error`;

  const {
    values,
    errors,
    touched,
    attempted,
    handleChange,
    handleBlur,
  } = useFormContext();

  const visibleError =
    touched[name] || attempted ? errors[name] : undefined;

  const inputProps = {
    id,
    name,
    value: values[name],
    onChange: handleChange,
    onBlur: handleBlur,
    "aria-invalid": Boolean(visibleError),
    "aria-describedby": visibleError
      ? errorId
      : undefined,
    className: "form-control",
    required: true,
  };

  return (
    <div className="form-field">
      <label htmlFor={id}>{label}</label>

      {multiline ? (
        <textarea {...inputProps} rows={4} />
      ) : (
        <input
          {...inputProps}
          type={type}
          autoComplete={autoComplete}
        />
      )}

      {visibleError && (
        <p
          id={errorId}
          className="form-error"
          role="alert"
        >
          {visibleError}
        </p>
      )}
    </div>
  );
}
