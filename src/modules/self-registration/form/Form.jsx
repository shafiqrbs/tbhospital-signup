import DatePickerForm from "@components/form-builders/DatePicker";
import DateSelectorForm from "@components/form-builders/DateSelectorForm";
import InputForm from "@components/form-builders/InputForm";
import InputNumberForm from "@components/form-builders/InputNumberForm";
import { Box, Button, Flex, Grid, Image, SegmentedControl, Stack, Text } from "@mantine/core";
import { useForm } from "@mantine/form";
import { useTranslation } from "react-i18next";
import { generateSelfRegistrationRequest } from "../helpers/request";
import React, { useEffect } from "react";
import { calculateDetailedAge } from "@utils";
import { DISTRICT_LIST } from "@constant";
import SelectForm from "@components/form-builders/SelectForm";

const FORM_FIELD_INFO = [
	{
		label: "Appointment",
		description:
			"Select the appointment date from the calendar. On this date the patient will meet the doctor.",
	},
	{
		label: "Patient",
		description:
			"It is a long established fact that a reader will be distracted by the readable content of a page when",
	},
	{
		label: "Gender",
		description:
			"It is a long established fact that a reader will be distracted by the readable content of a page when",
	},
	{
		label: "Mobile",
		description:
			"It is a long established fact that a reader will be distracted by the readable content of a page when",
	},
	{
		label: "Email",
		description:
			"It is a long established fact that a reader will be distracted by the readable content of a page when",
	},
	{
		label: "Date of Birth",
		description:
			"It is a long established fact that a reader will be distracted by the readable content of a page when",
	},
	{
		label: "Identity Mode",
		description:
			"It is a long established fact that a reader will be distracted by the readable content of a page when",
	},
	{
		label: "NID/Birth Certificate",
		description:
			"It is a long established fact that a reader will be distracted by the readable content of a page when",
	},
];

export default function Form() {
	const { t } = useTranslation();
	const form = useForm(generateSelfRegistrationRequest());

	useEffect(() => {
		if (form.values.dob) {
			const detailedAge = calculateDetailedAge(form.values.dob);

			form.setFieldValue("year", detailedAge.years);
			form.setFieldValue("month", detailedAge.months);
			form.setFieldValue("day", detailedAge.days);
		}
	}, [form.values.dob]);

	const handleAgeFieldChange = (field, value) => {
		form.setFieldValue(field, value);

		// update the total age field when any of the detailed age fields change
		const year = form.values.year || 0;
		const month = form.values.month || 0;
		const day = form.values.day || 0;

		// calculate total age in years (approximate)
		const totalAgeInYears = year + month / 12 + day / 365;
		form.setFieldValue("age", Math.floor(totalAgeInYears));
	};

	const handleSubmit = (values) => {
		console.log(values);
	};

	return (
		<>
		<Flex w="1000px" mx="auto" gap="sm">
			<Box bg="white" p="24px" style={{ borderRadius: "12px" }}>
				<form onSubmit={form.onSubmit(handleSubmit)}>
					<Grid columns={12}>
						<Grid.Col span={6} mb="xs">
							<DatePickerForm
								form={form}
								name="appointment"
								label="Appointment"
								tooltip={t("enterAppointmentDate")}
								placeholder="DD/MM/YYYY"
								id="appointment"
								nextField="patientName"
							/>
						</Grid.Col>
						<Grid.Col span={6} mb="xs"></Grid.Col>
						<Grid.Col span={6} mb="xs">
							<InputForm
								form={form}
								name="patientName"
								label="Patient name"
								tooltip={t("enterPatientName")}
								placeholder="Md. Abdul"
								id="patientName"
								nextField="patientName"
							/>
						</Grid.Col>
						<Grid.Col span={6} mb="xs">
							<label className="text-form-label">Gender</label>
							<SegmentedControl
								w="100%"
								color="blue"
								data={["Male", "Female", "Other"]}
								value={form.values.gender}
								onChange={(value) => form.setFieldValue("gender", value)}
							/>
						</Grid.Col>
						<Grid.Col span={6} mb="xs">
							<InputForm
								form={form}
								name="mobile"
								label="Mobile"
								tooltip={t("enterMobile")}
								placeholder="+8801717171717"
								id="mobile"
								nextField="mobile"
							/>
						</Grid.Col>
						<Grid.Col span={6} mb="xs">
							<InputForm
								form={form}
								name="email"
								label="Email"
								tooltip={t("enterEmail")}
								placeholder="abdul@gmail.com"
								id="email"
								nextField="email"
							/>
						</Grid.Col>
						<Grid.Col span={6} mb="xs">
							<DateSelectorForm
								form={form}
								name="dob"
								label="Date of Birth"
								tooltip={t("enterDob")}
								placeholder="DD/MM/YYYY"
								id="dob"
								nextField="dob"
							/>
						</Grid.Col>
						<Grid.Col span={6} mb="xs">
							<label className="text-form-label">Age</label>
							<Flex gap="xs">
								<InputNumberForm
									form={form}
									label=""
									placeholder="Years"
									tooltip={t("years")}
									name="year"
									id="year"
									nextField="month"
									value={form.values.year}
									min={0}
									max={150}
									leftSection={
										<Text fz="sm" px="sm">
											{t("Y")}
										</Text>
									}
									onChange={(value) => handleAgeFieldChange("year", value)}
								/>
								<InputNumberForm
									form={form}
									label=""
									placeholder="Months"
									tooltip={t("months")}
									name="month"
									id="month"
									nextField="day"
									value={form.values.month}
									min={0}
									max={11}
									leftSection={
										<Text fz="sm" px="sm">
											{t("M")}
										</Text>
									}
									onChange={(value) => handleAgeFieldChange("month", value)}
								/>
								<InputNumberForm
									form={form}
									label=""
									placeholder="Days"
									tooltip={t("days")}
									name="day"
									id="day"
									nextField="mobile"
									value={form.values.day}
									min={0}
									max={31}
									leftSection={
										<Text fz="sm" px="sm">
											{t("D")}
										</Text>
									}
									onChange={(value) => handleAgeFieldChange("day", value)}
								/>
							</Flex>
						</Grid.Col>
						<Grid.Col span={6} mb="xs">
							<label className="text-form-label">Identity Mode</label>
							<SegmentedControl
								w="100%"
								color="blue"
								data={["NID", "Birth Certificate"]}
								value={form.values.identityMode}
								onChange={(value) => form.setFieldValue("identityMode", value)}
							/>
						</Grid.Col>
						<Grid.Col span={6} mb="xs">
							<InputForm
								form={form}
								name="identityNumber"
								label="NID/Birth Certificate"
								tooltip={t("enterIdentityNumber")}
								placeholder="554432236"
								id="identityNumber"
								nextField="identityNumber"
							/>
						</Grid.Col>
						<Grid.Col span={6} mb="xs">
							<SelectForm
								form={form}
								tooltip={t("enterPatientDistrict")}
								placeholder="Dhaka"
								name="district"
								id="district"
								label="District"
								nextField="identity"
								value={form.values.district}
								dropdownValue={DISTRICT_LIST}
								searchable
							/>
						</Grid.Col>
						<Grid.Col span={6} mb="xs">
							<InputForm
								form={form}
								name="address"
								label="Address"
								tooltip={t("enterAddress")}
								placeholder="Dhaka, Bangladesh"
								id="address"
								nextField=""
							/>
						</Grid.Col>
					</Grid>
					<Flex justify="flex-end" mt="24px" gap="xs">
						<Button bg="var(--theme-reset-btn-color)" color="white">
							Reset
						</Button>
						<Button type="submit" bg="var(--mantine-color-blue-9)" color="white">
							Save
						</Button>
					</Flex>
				</form>
			</Box>
			<Box bg="white" p="24px" style={{ borderRadius: "12px" }}>
				<Image w="300px" src="./banner.png" alt="health_keeper" radius={8} />
				<Stack mt="xs">
					{FORM_FIELD_INFO.map((field) => (
						<Box key={field.label}>
							<Text ff="inter" fw={500} size="14px" mb="4px">
								{field.label}:
							</Text>
							<Text size="xs" lh="16px">
								{field.description}
							</Text>
						</Box>
					))}
				</Stack>
			</Box>
		</Flex>
		</>
	);
}
