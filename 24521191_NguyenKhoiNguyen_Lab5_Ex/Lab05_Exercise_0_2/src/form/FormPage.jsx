import { Link } from "react-router";
import FormProvider from "./FormProvider.jsx";
import SimpleForm from "./SimpleForm.jsx";
import "./form.css";

export default function FormPage() {
  return (
    <main className="page-shell form-page">
      <nav aria-label="Back to directory">
        <Link to="/people" className="form-back-link">
          ← Back to People Directory
        </Link>
      </nav>

      <FormProvider>
        <SimpleForm />
      </FormProvider>
    </main>
  );
}
