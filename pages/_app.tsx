import { CssBaseline } from "@mui/material";
import { NextSeo, SocialProfileJsonLd } from "next-seo";
import type { AppProps } from "next/app";
import Head from "next/head";

import { Provider } from "../components/Provider";

const description =
	"Ken Yip is a Senior Software Engineer building web, mobile and cloud applications in fintech and e-commerce, with React Native, Node.js and AWS.";

export default function App({ Component, pageProps }: AppProps) {
	return (
		<>
			<Head>
				<meta name="viewport" content="width=device-width, initial-scale=1.0" />
			</Head>
			<NextSeo
				title="Ken Yip - Stay Hungry Stay Foolish"
				description={description}
				canonical="https://kenyip.cc"
				openGraph={{
					title: "Ken Yip - Stay Hungry Stay Foolish",
					description,
					url: "https://kenyip.cc",
					type: "profile",
					images: [
						{
							url: "https://kenyip.cc/og-image.png",
							width: 1200,
							height: 630,
							alt: "Ken Yip",
						},
					],
					profile: {
						firstName: "Ken",
						lastName: "Yip",
						username: "Ken Yip",
						gender: "male",
					},
				}}
				twitter={{ cardType: "summary_large_image" }}
			/>
			<SocialProfileJsonLd
				type="Person"
				name="Ken Yip"
				url="https://kenyip.cc"
				sameAs={[
					"https://www.facebook.com/ken2026",
					"https://github.com/kenyipp",
					"https://www.instagram.com/ken2027",
					"https://www.linkedin.com/in/yip-ken-70723413b",
					"https://twitter.com/kenyipcc",
				]}
			/>
			<Provider>
				<Component {...pageProps} />
				<CssBaseline />
			</Provider>
		</>
	);
}
