import { useState } from "react";
import PropTypes from "prop-types";

import FormField from "../FormField";

const STATUSES = ["open", "won", "lost"];

const DealForm = ({ crm, deal, onSaved, onError }) => {
  const [status, setStatus] = useState(deal.status);
  const [amount, setAmount] = useState(String(deal.amount));
  const [saving, setSaving] = useState(false);
  const [problem, setProblem] = useState(null);
  const [saved, setSaved] = useState(false);

  // Any edit makes the last "Saved" or error message out of date.
  const edit = (setValue) => (event) => {
    setValue(event.target.value);
    setProblem(null);
    setSaved(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (saving) return;
    setSaving(true);
    setProblem(null);
    setSaved(false);

    crm
      .updateDeal(deal.id, { status, amount })
      .then((updated) => {
        onSaved(updated);
        setSaved(true);
      })
      .catch((error) => (error.status === 422 ? setProblem(error.message) : onError(error)))
      .finally(() => setSaving(false));
  };

  return (
    <form noValidate onSubmit={handleSubmit} className='mt-6 bg-black-100 rounded-2xl p-5'>
      <h3 className='text-white font-bold text-[20px]'>Edit this deal</h3>
      <div className='mt-4 grid gap-6 sm:grid-cols-2'>
        <label className='flex flex-col'>
          <span className='text-white font-medium mb-4'>Status</span>
          <select
            name='status'
            value={status}
            onChange={edit(setStatus)}
            className='focus-ring bg-tertiary py-4 px-6 text-white rounded-lg border-2 border-transparent font-medium capitalize'
          >
            {STATUSES.map((value) => (
              <option key={value} value={value}>{value}</option>
            ))}
          </select>
        </label>
        <FormField
          label='Amount in dollars'
          name='amount'
          type='text'
          inputMode='numeric'
          value={amount}
          onChange={edit(setAmount)}
          error={problem}
        />
      </div>
      <div className='mt-6 flex flex-wrap items-center gap-4'>
        <button
          type='submit'
          disabled={saving}
          className='focus-ring bg-accent-dark py-3 px-8 rounded-xl text-white font-bold'
        >
          {saving ? "Saving..." : "Save"}
        </button>
        <p role='status' className='text-green-400 font-medium'>{saved && "Saved."}</p>
      </div>
    </form>
  );
};

DealForm.propTypes = {
  crm: PropTypes.object.isRequired,
  deal: PropTypes.shape({
    id: PropTypes.number.isRequired,
    status: PropTypes.string.isRequired,
    amount: PropTypes.number.isRequired,
  }).isRequired,
  onSaved: PropTypes.func.isRequired,
  onError: PropTypes.func.isRequired,
};

export default DealForm;
