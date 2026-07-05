import FormInput from "./FormInput";

const PersonalInformation = ({ name, inputs, data, setData }) => {
  console.log(data);
  return (
    <div className="step-container">
      <h4>1. {name}</h4>
      <div className="input-container">
        {inputs.map((input) => {
          return (
            <FormInput {...input} value={data[input.name]} setData={setData} />
          );
        })}
      </div>
    </div>
  );
};
export default PersonalInformation;
