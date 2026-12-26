import { Box, Link, Typography } from "@mui/material";

import { PageSection } from "../PageSection";

export function Projects() {
	return (
		<PageSection title="Side Projects" tag="projects">
			<ProjectRealWorld />
		</PageSection>
	);
}

function ProjectRealWorld() {
	return (
		<Box py={3}>
			<Typography component="h3" variant="h5" mb={1}>
				RealWorld Node.js Example App
			</Typography>
			<Typography component="p" variant="subtitle2">
				Repository Url:{" "}
				<Link
					href="https://github.com/kenyipp/realworld-nodejs-example-app"
					underline="none"
					target="_blank"
				>
					https://github.com/kenyipp/realworld-nodejs-example-app
				</Link>
			</Typography>
			<br />A backend for a blogging platform, built to the{" "}
			<Link href="https://github.com/gothinkster/realworld" target="_blank">
				RealWorld
			</Link>{" "}
			API spec with TypeScript, Express.js and Knex. It is listed on the
			Codebase.show{" "}
			<Link
				href="https://codebase.show/projects/realworld?category=backend&language=typescript"
				target="_blank"
			>
				project page
			</Link>
			.
			<br />
			<br />
			It runs on AWS Lambda and API Gateway, with the infrastructure defined in{" "}
			<Link
				href="https://github.com/kenyipp/realworld-nodejs-example-app-infra"
				target="_blank"
			>
				CDK
			</Link>
			.
			<br />
			<br />
			It has{" "}
			<Link
				href="https://github.com/kenyipp/realworld-nodejs-example-app/tree/develop/packages/core/tests"
				target="_blank"
			>
				unit
			</Link>
			,{" "}
			<Link
				href="https://github.com/kenyipp/realworld-nodejs-example-app/tree/develop/apps/article/tests"
				target="_blank"
			>
				integration
			</Link>{" "}
			and{" "}
			<Link
				href="https://github.com/kenyipp/realworld-nodejs-example-app/tree/develop/tests/integration"
				target="_blank"
			>
				end-to-end
			</Link>{" "}
			tests. A{" "}
			<Link
				href="https://github.com/kenyipp/realworld-nodejs-example-app/blob/master/.github/workflows/ci.yaml"
				target="_blank"
			>
				GitHub Actions pipeline
			</Link>{" "}
			checks every change and requires at least 90% code coverage, reported on{" "}
			<Link
				href="https://app.codecov.io/gh/kenyipp/realworld-nodejs-example-app"
				target="_blank"
			>
				Codecov
			</Link>
			.
		</Box>
	);
}
