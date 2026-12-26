import { type SxProps, useTheme } from "@mui/material";

export const useStyles = () => {
	const theme = useTheme();

	const container: SxProps = {
		position: "relative",
		minHeight: "100%",
		height: "100%",
	};

	const main: SxProps = {
		pl: "15px",
		height: "100%",
		overflow: "auto",
		marginLeft: "280px",
		[`@media (max-width: ${theme.breakpoints.values.md}px)`]: {
			marginLeft: 0,
			pl: 0,
		},
	};

	const visuallyHidden: SxProps = {
		position: "absolute",
		width: "1px",
		height: "1px",
		overflow: "hidden",
		clipPath: "inset(50%)",
		whiteSpace: "nowrap",
	};

	return {
		container,
		main,
		visuallyHidden,
	};
};
