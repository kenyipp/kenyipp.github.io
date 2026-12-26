import { useRouter } from "next/router";
import { useEffect, useRef } from "react";

// Scrolls to the section named in the url when the page is first opened
export const useInitialSection = () => {
	const router = useRouter();
	const isHandled = useRef(false);

	useEffect(() => {
		// the query is empty until the router is ready, as the html is static
		if (!router.isReady || isHandled.current) {
			return;
		}
		isHandled.current = true;

		const { tag } = router.query;
		const section =
			typeof tag === "string" ? document.getElementById(tag) : null;
		if (section) {
			section.scrollIntoView();
			return;
		}
		router.replace(
			{ pathname: router.pathname, query: { tag: "about-me" } },
			undefined,
			{ shallow: true },
		);
	}, [router, router.isReady]);
};
