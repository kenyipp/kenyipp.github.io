import { useEffect, useState } from "react";

// YYYY-MM-DD on the local calendar
export const getToday = () => {
	const now = new Date();
	const month = String(now.getMonth() + 1).padStart(2, "0");
	const day = String(now.getDate()).padStart(2, "0");
	return `${now.getFullYear()}-${month}-${day}`;
};

/**
 *
 * The html is generated at build time, so the first render has to use the build
 * date to match it. The visitor's own date takes over right after that.
 *
 */
export const useToday = (buildDate: string) => {
	const [today, setToday] = useState(buildDate);

	useEffect(() => {
		setToday(getToday());
	}, []);

	return today;
};
