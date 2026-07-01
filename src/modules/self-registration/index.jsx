import { BackgroundImage, Box, Flex } from "@mantine/core";
import Form from "./form/Form";
import React from "react";

export default function Index() {
	return (
		<Box h="100vh">
			<BackgroundImage bga="fixed" src="./health_keeper.jpeg" h="100%" bgp="30% 30%">
				<Flex align="center" bg="rgba(0, 0, 0, 0.85)" h="100%" px="xl">
					<Form />
				</Flex>
			</BackgroundImage>
		</Box>
	);
}
