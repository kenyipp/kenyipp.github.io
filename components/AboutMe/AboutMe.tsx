import { Box, Typography } from "@mui/material";

import { PageSection } from "../PageSection";
import type { AboutMeProps } from "./types";

export function AboutMe({ today }: AboutMeProps) {
	return (
		<PageSection tag="about-me" title="About Me">
			<Box>
				<Typography component="h3" variant="h4">
					I am a Senior Software Engineer @ Mogo Finance Technology Inc.
				</Typography>
				<br />I have {Number(today.slice(0, 4)) - 2017} years of experience
				building web, mobile and cloud applications, mostly in fintech and
				e-commerce. Recently I helped bring self-directed and managed investing
				together into one app, and I work across all of it: the React Native
				app, the Node.js services behind it and the AWS infrastructure they run
				on.
				<br />
				<br />I like simple designs, strong test coverage and fixing problems at
				the root. I enjoy event-driven and serverless architecture with AWS CDK,
				and I care about what a system costs to run as much as how fast it is.
				<br />
				<br />I also build with AI, both as product features and as part of how
				a team writes and reviews code.
			</Box>
		</PageSection>
	);
}
