import { FormSteps } from "./FormSteps";
import { useState } from "react";

const Form = () => {
  const [data, setData] = useState({
    fullName: "",
    email: "",
    phoneNumber: "",
    gender: "",
    dateOfBirth: "",
    employmentType: "",
    skills: [],
    department: "",
  });

  const handleFormSubmission = (e) => {
    e.preventDefault();
    console.log(data);
  };

  return (
    <div className="form-container">
      <div className="form-section">
        <div className="form-design"></div>
        <div>
          <h3 className="form-heading">Employee Onboarding Form</h3>
          <p className="form-description">
            Please fill in the details to complete your registration
          </p>
        </div>
      </div>
      <form onSubmit={handleFormSubmission}>
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          {FormSteps.map((formStep) => {
            const FormComponent = formStep.component;
            const { inputs, name } = formStep;
            return (
              <FormComponent
                name={name}
                inputs={inputs}
                data={data}
                setData={setData}
              />
            );
          })}
          <button className="submit-button" type="submit">
            Submit Registration
          </button>
        </div>
      </form>
    </div>
  );
};
export default Form;
