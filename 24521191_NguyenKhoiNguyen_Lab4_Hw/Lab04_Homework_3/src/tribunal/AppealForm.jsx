import { useId, useMemo, useState } from 'react';
import { APPEAL_REASONS, normalizeAppeal, validateAppeal } from '../../shared/tribunalContracts.mjs';
import { submitAppeal } from './tribunalApi.js';
import { AppealFormContext, useAppealForm } from './AppealFormContext.js';

const empty = { reason: '', statement: '', evidenceUrl: '', attest: false };

export function AppealFormProvider({ playerID, onSubmitted, disabled, children }) {
  const [values, setValues] = useState(empty);
  const [touched, setTouched] = useState({});
  const [attempted, setAttempted] = useState(false);
  const [busy, setBusy] = useState(false);
  const [apiError, setApiError] = useState('');

  // Pure synchronous validation during render. No useEffect waterfall.
  const errors = validateAppeal(values);
  const isValid = Object.keys(errors).length === 0;
  const update = (name, value) => {
    setValues((old) => ({ ...old, [name]: value }));
    setTouched((old) => ({ ...old, [name]: true }));
    setApiError('');
  };
  const submit = async (event) => {
    event.preventDefault();
    if (busy || disabled) return;
    setAttempted(true);
    if (!isValid) return;
    setBusy(true);
    setApiError('');
    try {
      const response = await submitAppeal(playerID, normalizeAppeal(values));
      setValues(empty);
      setTouched({});
      setAttempted(false);
      onSubmitted(response.appeal);
    } catch (error) {
      setApiError(error.message);
    } finally {
      setBusy(false);
    }
  };
  const contextValue = useMemo(() => ({
    values, errors, touched, attempted, busy, apiError, isValid, disabled, update, submit,
  }), [values, errors, touched, attempted, busy, apiError, isValid, disabled]);
  return <AppealFormContext.Provider value={contextValue}>{children}</AppealFormContext.Provider>;
}

function FieldError({ field, id }) {
  const { errors, touched, attempted } = useAppealForm();
  if (!errors[field] || (!touched[field] && !attempted)) return null;
  return <span id={id} className="appeal-error">{errors[field]}</span>;
}

export function AppealForm() {
  const { values, errors, touched, attempted, busy, apiError, disabled, update, submit } = useAppealForm();
  const id = useId();
  const errorFor = (field) => Boolean(errors[field] && (touched[field] || attempted));
  const controlsDisabled = disabled || busy;
  return (
    <form className="appeal-form" onSubmit={submit} noValidate aria-label="Submit a fair-play appeal">
      <h3>Submit appeal</h3>
      <p className="appeal-hint">A player or authorized representative may submit a demo appeal. Fields marked * are required.</p>
      <div className="appeal-field">
        <label htmlFor={`${id}-reason`}>Appeal reason *</label>
        <select id={`${id}-reason`} value={values.reason} disabled={controlsDisabled}
          aria-invalid={errorFor('reason')} aria-describedby={errorFor('reason') ? `${id}-reason-error` : undefined}
          onChange={(event) => update('reason', event.target.value)}>
          <option value="">Select a reason</option>
          {Object.entries(APPEAL_REASONS).map(([key, label]) => <option value={key} key={key}>{label}</option>)}
        </select>
        <FieldError field="reason" id={`${id}-reason-error`} />
      </div>
      <div className="appeal-field">
        <label htmlFor={`${id}-statement`}>Detailed explanation * (30–1200 characters)</label>
        <textarea id={`${id}-statement`} rows="5" maxLength={1200} value={values.statement} disabled={controlsDisabled}
          aria-invalid={errorFor('statement')} aria-describedby={errorFor('statement') ? `${id}-statement-error` : undefined}
          onChange={(event) => update('statement', event.target.value)} />
        <span className="appeal-hint">{values.statement.trim().length}/1200</span>
        <FieldError field="statement" id={`${id}-statement-error`} />
      </div>
      <div className="appeal-field">
        <label htmlFor={`${id}-url`}>Evidence URL (optional; HTTPS only)</label>
        <input id={`${id}-url`} type="url" autoComplete="url" inputMode="url" value={values.evidenceUrl} disabled={controlsDisabled}
          aria-invalid={errorFor('evidenceUrl')} aria-describedby={errorFor('evidenceUrl') ? `${id}-url-error` : undefined}
          placeholder="https://example.com/evidence" onChange={(event) => update('evidenceUrl', event.target.value)} />
        <FieldError field="evidenceUrl" id={`${id}-url-error`} />
      </div>
      <div className="appeal-field appeal-check">
        <input id={`${id}-attest`} type="checkbox" checked={values.attest} disabled={controlsDisabled}
          aria-invalid={errorFor('attest')} aria-describedby={errorFor('attest') ? `${id}-attest-error` : undefined}
          onChange={(event) => update('attest', event.target.checked)} />
        <label htmlFor={`${id}-attest`}>I confirm the submitted information is accurate. *</label>
        <FieldError field="attest" id={`${id}-attest-error`} />
      </div>
      {apiError && <p className="appeal-api-error" role="alert">{apiError}</p>}
      {disabled && <p className="appeal-api-error" role="status">The appeal window has closed.</p>}
      <button className="appeal-primary" type="submit" disabled={controlsDisabled}>
        {busy ? 'Submitting…' : 'Submit appeal'}
      </button>
    </form>
  );
}
