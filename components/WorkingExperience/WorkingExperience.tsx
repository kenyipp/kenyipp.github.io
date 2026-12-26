import {
	Timeline,
	TimelineConnector,
	TimelineContent,
	TimelineDot,
	TimelineItem,
	TimelineOppositeContent,
	TimelineSeparator,
	timelineOppositeContentClasses,
} from "@mui/lab";
import {
	Chip,
	Link,
	List,
	ListItem,
	ListItemText,
	Typography,
} from "@mui/material";

import { PageSection } from "../PageSection";
import type { WorkingExperienceProps } from "./types";
import { formatDuration, formatMonth, useWorkingExperience } from "./utils";

export function WorkingExperience({ today }: WorkingExperienceProps) {
	const items = useWorkingExperience();
	return (
		<PageSection title="Working Experience" tag="working-experience">
			<Timeline
				sx={{
					[`& .${timelineOppositeContentClasses.root}`]: {
						flex: 0.3,
					},
				}}
			>
				{items.map((workExperience, index) => {
					const from = formatMonth(workExperience.from);
					const to = workExperience.to
						? formatMonth(workExperience.to)
						: "Present";
					const duration = formatDuration({
						from: workExperience.from,
						to: workExperience.to ?? today,
					});
					return (
						<TimelineItem key={workExperience.company}>
							<TimelineOppositeContent>
								<Typography
									component={Link}
									href={workExperience.website}
									target="_blank"
									underline="none"
									color="white"
								>
									{workExperience.company}
								</Typography>
								<Typography color="text.secondary">
									{from} - {to}
								</Typography>
								<Typography color="text.secondary">{duration}</Typography>
							</TimelineOppositeContent>
							<TimelineSeparator>
								<TimelineDot color={index === 0 ? "success" : "info"} />
								<TimelineConnector />
							</TimelineSeparator>
							<TimelineContent>
								<Typography variant="h6" component="h3">
									{workExperience.title}
								</Typography>
								<List>
									{workExperience.descriptions.map((description) => (
										<ListItem key={description}>
											<ListItemText primary={description} />
										</ListItem>
									))}
									<ListItem
										aria-label="Tech stack"
										sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}
									>
										{workExperience.techStacks.map((tech) => (
											<Chip
												key={tech}
												label={tech}
												size="small"
												variant="outlined"
												sx={{
													color: "primary.light",
													borderColor: "divider",
													backgroundColor: "rgba(247, 144, 9, 0.08)",
												}}
											/>
										))}
									</ListItem>
								</List>
							</TimelineContent>
						</TimelineItem>
					);
				})}
			</Timeline>
		</PageSection>
	);
}
