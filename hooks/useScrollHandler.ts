import { useRouter } from "next/router";
import { useEffect, useRef } from "react";

const UpdateIntervalMs = 300;
const tags = ["about-me", "working-experience", "projects", "education-award"];

export const useScrollHandler = () => {
	const router = useRouter();
	const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

	const updateTag = () => {
		const container = document.getElementById("main-content");
		const scrollTop = container?.scrollTop ?? 0;
		let scrollTag = tags[tags.length - 1];
		for (let index = 0; index < tags.length - 1; index++) {
			const tag = tags[index];
			if (tag) {
				const element = document.getElementById(tag);
				if (element) {
					const elementBottom = element.offsetTop + element.offsetHeight / 2;
					if (scrollTop < elementBottom) {
						scrollTag = tag;
						break;
					}
				}
			}
		}
		if (router.query.tag !== scrollTag) {
			router.replace(
				{ pathname: router.pathname, query: { tag: scrollTag } },
				undefined,
				{
					shallow: true,
				},
			);
		}
	};

	// at most one update per interval, always with the final scroll position
	const onMainContentScroll = () => {
		if (timer.current) {
			return;
		}
		timer.current = setTimeout(() => {
			timer.current = null;
			updateTag();
		}, UpdateIntervalMs);
	};

	useEffect(
		() => () => {
			if (timer.current) {
				clearTimeout(timer.current);
				timer.current = null;
			}
		},
		[],
	);

	return {
		onMainContentScroll,
	};
};
