import InputField from "./InputField.jsx";
import { useFormContext } from "./FormContext.js";

export default function SimpleForm() {
  const {
    handleSubmit,
    isValid,
    attempted,
    submittedData,
  } = useFormContext();

  return (
    <section className="form-card" aria-labelledby="form-title">
      <header className="form-header">
        <p className="eyebrow">
          LAB04 / EXERCISE 1.3
        </p>

        <h1 id="form-title">
          Context Form Engine
        </h1>

        <p>
          Synchronous validation without useEffect
          waterfalls.
        </p>
      </header>

      <form noValidate onSubmit={handleSubmit}>
        <div className="form-fields">
          <InputField
            name="fullName"
            label="Full Name"
            autoComplete="name"
          />

          <InputField
            name="email"
            label="Email Address"
            type="email"
            autoComplete="email"
          />

          <InputField
            name="message"
            label="Message"
            multiline
          />
        </div>

        <button className="submit-button" type="submit">
          Validate & Submit
        </button>
      </form>

      {attempted && !isValid && (
        <p className="form-error" role="status">
          Please correct the highlighted fields.
        </p>
      )}

      {submittedData && (
        <p className="form-success" role="status">
          Validation passed. Data inspector will be
          integrated in the next checkpoint.
        </p>
      )}
    </section>
  );
}
