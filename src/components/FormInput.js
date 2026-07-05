const FormInput = ({
  name,
  label,
  type,
  placeholder,
  required,
  options,
  value,
  setData,
}) => {
  const handleChange = (e) => {
    setData((prevVal) => {
      return { ...prevVal, [e.target.name]: e.target.value };
    });
  };

  const handleChangeForCheckbox = (e) => {
    const { value, checked, name } = e.target;
    if (checked) {
      setData((prevData) => {
        return { ...prevData, [name]: [...prevData[name], value] };
      });
    } else {
      setData((prevData) => {
        let data = prevData[name];
        let newData = data.filter((d) => {
          return d !== value;
        });
        return { ...prevData, [name]: newData };
      });
    }
  };

  if (type === "radio") {
    return (
      <div className="form-input-radio">
        <p>{label}</p>
        <div className="radio-buttons">
          {options?.map((option) => {
            const { optionLabel, optionValue } = option;
            return (
              <div className="radio-button">
                <input
                  type={type}
                  name={name}
                  value={optionValue}
                  id={optionValue}
                  checked={value === optionValue}
                  onChange={handleChange}
                />
                <label htmlFor={optionValue}>{optionLabel}</label>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (type === "checkbox") {
    return (
      <div className="form-input-checkbox">
        <p>{label}</p>
        <div className="checkboxes">
          {options?.map((option) => {
            const { optionLabel, optionValue } = option;
            return (
              <div className="checkbox">
                <input
                  type={type}
                  name={name}
                  value={optionValue}
                  id={optionValue}
                  checked={value?.includes(optionValue)}
                  onChange={handleChangeForCheckbox}
                />
                <label htmlFor={optionValue}>{optionLabel}</label>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (type === "select") {
    return (
      <div className="form-input-select">
        <p>{label}</p>
        <select name={name} value={value} onChange={handleChange}>
          {options.map((option) => {
            const { optionLabel, optionValue } = option;
            return <option value={optionValue}>{optionLabel}</option>;
          })}
        </select>
      </div>
    );
  }

  return (
    <div className="form-input">
      <label htmlFor={name}>{label}</label>
      <input
        type={type}
        name={name}
        id={name}
        placeholder={placeholder}
        required={required}
        value={value}
        onChange={handleChange}
      ></input>
    </div>
  );
};

export default FormInput;
