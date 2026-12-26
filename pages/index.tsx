import { AboutMe } from "@ken/components/AboutMe";
import { EducationsAndAwards } from "@ken/components/EducationsAndAwards";
import { Projects } from "@ken/components/Projects";
import { Sidebar } from "@ken/components/Sidebar";
import { TopNavbar } from "@ken/components/TopNavbar";
import { WorkingExperience } from "@ken/components/WorkingExperience";
import {
	getToday,
	useInitialSection,
	useScrollHandler,
	useToday,
} from "@ken/hooks";
import { useStyles } from "@ken/styles";
import { Typography } from "@mui/material";
import { Box } from "@mui/system";
import type { GetStaticProps, NextPage } from "next";

interface PageProps {
	buildDate: string;
}

export const getStaticProps: GetStaticProps<PageProps> = () => ({
	props: { buildDate: getToday() },
});

const Page: NextPage<PageProps> = ({ buildDate }) => {
	const styles = useStyles();
	const { onMainContentScroll } = useScrollHandler();
	const today = useToday(buildDate);
	useInitialSection();

	return (
		<Box sx={styles.container}>
			<TopNavbar />
			<Sidebar
				onSidebarItemClick={({ tag }) => {
					document.getElementById(tag)?.scrollIntoView({ behavior: "smooth" });
				}}
			/>
			<Box
				id="main-content"
				sx={styles.main}
				onScroll={() => onMainContentScroll()}
			>
				<Typography component="h1" sx={styles.visuallyHidden}>
					Ken Yip
				</Typography>
				<AboutMe today={today} />
				<WorkingExperience today={today} />
				<Projects />
				<EducationsAndAwards />
			</Box>
		</Box>
	);
};

export default Page;
