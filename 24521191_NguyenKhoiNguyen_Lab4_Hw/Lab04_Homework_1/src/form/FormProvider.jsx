import { useState } from "react";
import { FormContext } from "./FormContext.js";
import {
  INITIAL_FORM_VALUES,
  validateForm,
} from "./validation.js";

export default function FormProvider({ children }) {
  const [values, setValues] = useState({
    ...INITIAL_FORM_VALUES,
  });

  const [touched, setTouched] = useState({});
  const [attempted, setAttempted] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);

  // Synchronous derived validation during render
  const errors = validateForm(values);
  const isValid = Object.keys(errors).length === 0;

  function handleChange(event) {
    const { name, value } = event.target;

    setValues((previous) => ({
      ...previous,
      [name]: value,
    }));

    // Prevent stale submitted data
    setSubmittedData(null);
  }

  function handleBlur(event) {
    const { name } = event.target;

    setTouched((previous) => ({
      ...previous,
      [name]: true,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    setAttempted(true);

    if (!isValid) {
      setSubmittedData(null);
      return;
    }

    setSubmittedData({
      fullName: values.fullName.trim(),
      email: values.email.trim(),
      message: values.message.trim(),
    });
  }

  return (
    <FormContext.Provider
      value={{
        values,
        errors,
        isValid,
        touched,
        attempted,
        submittedData,
        handleChange,
        handleBlur,
        handleSubmit,
      }}
    >
      {children}
    </FormContext.Provider>
  );
}
