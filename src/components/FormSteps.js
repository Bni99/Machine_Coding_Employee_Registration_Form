import PersonalInformation from "./PersonalInformation";
import JobDetails from "./JobDetails";

export const FormSteps = [
  {
    name: "Personal Information",
    component: PersonalInformation,
    inputs: [
      {
        label: "Full Name",
        name: "fullName",
        type: "text",
        placeholder: "Enter your Full Name",
        required: true,
      },
      {
        label: "Email Address",
        name: "email",
        type: "email",
        placeholder: "Enter your email",
        required: true,
      },
      {
        label: "Phone number",
        name: "phoneNumber",
        type: "tel",
        placeholder: "Enter 10 digit Mobile Number",
        required: true,
      },
      {
        label: "Gender",
        name: "gender",
        type: "radio",
        required: true,
        options: [
          { optionValue: "male", optionLabel: "Male" },
          { optionValue: "female", optionLabel: "Female" },
          { optionValue: "other", optionLabel: "Other" },
        ],
      },
      {
        label: "Date of Birth",
        name: "dateOfBirth",
        type: "date",
        placeholder: "",
        required: true,
      },
    ],
  },
  {
    name: "Job Details",
    component: JobDetails,
    inputs: [
      {
        label: "Department",
        name: "department",
        type: "select",
        required: true,
        options: [
          { optionValue: "", optionLabel: "Select Department" },
          { optionValue: "engineering", optionLabel: "Engineering" },
          { optionValue: "hr", optionLabel: "HR" },
          { optionValue: "finance", optionLabel: "Finance" },
        ],
      },
      {
        label: "Employment Type",
        name: "employmentType",
        type: "radio",
        required: true,
        options: [
          { optionValue: "fullTime", optionLabel: "Full Time" },
          { optionValue: "partTime", optionLabel: "Part Time" },
          { optionValue: "contract", optionLabel: "Contract" },
        ],
      },
      {
        label: "Skills",
        type: "checkbox",
        name: "skills",
        required: true,
        options: [
          { optionValue: "react", optionLabel: "React" },
          { optionValue: "angular", optionLabel: "Angular" },
          { optionValue: "vue", optionLabel: "Vue" },
          { optionValue: "node", optionLabel: "Node" },
          { optionValue: "python", optionLabel: "Python" },
          { optionValue: "java", optionLabel: "Java" },
          { optionValue: "aws", optionLabel: "AWS" },
          { optionValue: "docker", optionLabel: "Docker" },
        ],
      },
    ],
  },
];
