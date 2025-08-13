const generateInitialValues = () => {
	return {
		appointment: new Date(),
		patientName: "",
		mobile: "",
		dob: new Date(),
		identityMode: "NID",
		identityNumber: "",
		district: "",
		gender: "Male",
		email: "",
		address: "",
		year: 0,
		month: 0,
		day: 0,
	};
};

export const generateSelfRegistrationRequest = () => {
	return { initialValues: generateInitialValues() };
};
