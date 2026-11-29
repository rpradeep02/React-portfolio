import PropTypes from "prop-types";

// A labelled input (or textarea) with its error message underneath.
const FormField = ({ label, name, error, multiline, ...inputProps }) => {
  const Control = multiline ? "textarea" : "input";
  const errorId = `${name}-error`;

  return (
    <div className='flex flex-col'>
      <label className='flex flex-col'>
        <span className='text-white font-medium mb-4'>{label}</span>
        <Control
          {...inputProps}
          name={name}
          required
          aria-invalid={error ? "true" : "false"}
          aria-describedby={error ? errorId : undefined}
          className='focus-ring bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg border-2 border-transparent aria-[invalid=true]:border-red-400 font-medium'
        />
      </label>
      {error && (
        <p id={errorId} className='mt-2 text-red-400 text-[14px] font-medium'>
          {error}
        </p>
      )}
    </div>
  );
};

FormField.propTypes = {
  label: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  error: PropTypes.string,
  multiline: PropTypes.bool,
};

export default FormField;
