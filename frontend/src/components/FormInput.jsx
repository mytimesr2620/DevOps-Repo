const FormInput = ({ label, type = 'text', value, onChange, options, textarea, required, name, placeholder }) => (
  <label className="form-field">
    <span>{label}</span>
    {options ? (
      <select name={name} value={value} onChange={onChange} required={required}>
        <option value="">Select</option>
        {options.map((option) => <option key={option} value={option}>{option}</option>)}
      </select>
    ) : textarea ? (
      <textarea name={name} value={value} onChange={onChange} required={required} placeholder={placeholder} />
    ) : (
      <input name={name} type={type} value={value} onChange={onChange} required={required} placeholder={placeholder} />
    )}
  </label>
);

export default FormInput;
