import FormInput from "./FormInput";

const JobDetails = ({ name, inputs, data, setData }) => {
  console.log(inputs);

  return (
    <div className="step-container">
      <h4>2. {name}</h4>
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
export default JobDetails;
