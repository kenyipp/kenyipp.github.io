const monthFormatter = new Intl.DateTimeFormat("en", {
	month: "long",
	year: "numeric",
	timeZone: "UTC",
});

// "2023-07" is read as midnight UTC, so it is formatted in UTC as well
export const formatMonth = (month: string) =>
	monthFormatter.format(new Date(month));

const toMonthCount = (date: string) => {
	const [year, month] = date.split("-").map(Number);
	return (year ?? 0) * 12 + (month ?? 0);
};

const pluralize = (count: number, unit: string) =>
	`${count} ${unit}${count === 1 ? "" : "s"}`;

export const formatDuration = ({ from, to }: { from: string; to: string }) => {
	const totalMonths = toMonthCount(to) - toMonthCount(from);
	const years = Math.floor(totalMonths / 12);
	const months = totalMonths % 12;
	return [
		years > 0 && pluralize(years, "year"),
		(months > 0 || years === 0) && pluralize(months, "month"),
	]
		.filter(Boolean)
		.join(" ");
};

export const useWorkingExperience = () => [
	{
		title: "Senior Software Engineer",
		company: "Mogo Finance Technology Inc.",
		website: "https://www.mogo.ca",
		from: "2023-07",
		to: null,
		descriptions: [
			"Unified self-directed investing (Mogo Trade) and managed investing (Moka) into one app with a single login, building the shared user service and the migration of existing members.",
			"Build features on that platform, from the React Native app to the backend services, including portfolio performance analytics and market insights.",
			"Keep the mobile app healthy: React Native and Expo upgrades, faster screen loading, end-to-end tests with Maestro, and error and session monitoring.",
			"Design and run AWS infrastructure with CDK, using Lambda, ECS, Step Functions and event-driven messaging, with CI/CD pipelines for new services.",
			"Develop AI features on Amazon Bedrock, and set up shared engineering standards and AI-assisted code review across the team's repositories.",
			"Modernized legacy systems: rewrote broken programs, retired unused services and consolidated several admin portals into one with role-based access.",
			"Work closely with Customer Support and FinOps to turn their operational needs into tools and automated workflows.",
		],
		techStacks: [
			"Node.js",
			"TypeScript",
			"React Native",
			"Expo",
			"Next.js",
			"PostgreSQL",
			"MongoDB",
			"Redis",
			"Lambda",
			"ECS",
			"Step Functions",
			"SQS",
			"DynamoDB",
			"Amazon Bedrock",
			"AWS CDK",
			"Jest",
			"Maestro",
			"GitHub Actions",
			"Bitrise",
			"Sentry",
			"Datadog",
		],
	},
	{
		title: "Full Stack Developer",
		company: "Atimi Software",
		website: "https://www.atimi.com",
		from: "2022-08",
		to: "2023-07",
		descriptions: [
			"Designed and developed backend services and an admin portal for a job-matching application, enhancing functionality and ease of use.",
			"Contributed to refactoring legacy code by writing well-structured test cases to ensure code quality and reliability.",
			"Took over a project single-handedly from the outgoing developer and documented its architecture, database schema and infrastructure for handover.",
			"Assisted in onboarding the client’s new developer, providing guidance and sharing project knowledge to facilitate a smooth transition.",
		],
		techStacks: [
			"Node.js",
			"React.js",
			"TypeScript",
			"MySQL",
			"BitBucket Pipeline",
			"Mocha",
			"Design Pattern",
			"Lambda",
			"API Gateway",
			"CloudWatch",
			"CloudFormation",
			"SAM",
			"Agile Methodology",
		],
	},
	{
		title: "Senior Software Engineer",
		company: "Juvo Plus",
		website: "https://www.juvoplus.com",
		from: "2018-09",
		to: "2022-07",
		descriptions: [
			"Led the refactoring and development of key features for legacy systems, including order management, product catalog, marketing automation, and shipping services, ensuring high code quality through comprehensive unit and integration tests",
			"Provided technical guidance and conducted training for new team members, fostering best practices for project success",
			"Designed and implemented a high-performance analytical database using ClickHouse, creating automated cron jobs for safe, efficient data updates with built-in validation checks",
			"Refactored the image resizing system by migrating from a container-based service to AWS Lambda and API Gateway, enabling the system to scale efficiently for high volumes of API requests while significantly improving performance and reducing costs",
			"Collaborated with cross-functional teams to align technical solutions with business goals, delivering impactful features and improving system reliability",
		],
		techStacks: [
			"Node.js",
			"Next.js",
			"MySQL",
			"ClickHouse",
			"Circle CI",
			"Docker",
			"Mocha",
			"Lambda",
			"API Gateway",
			"DynamoDB",
			"DataDog",
		],
	},
	{
		title: "Software Engineer Internship",
		company: "Mindlayer",
		website: "https://www.mindlayer.io",
		from: "2017-07",
		to: "2018-09",
		descriptions: [
			"Developed a machine learning portal enabling clients to upload training data and create custom chatbots, improving user experience and AI model integration",
			"Designed and implemented an intuitive drag-and-drop interface for building chatbot flows, leveraging HTML and React.js to enhance functionality and user interactivity",
			"Collaborated closely with the AI team to integrate chatbot models into client mobile applications, including platforms like Facebook Messenger and Telegram, ensuring smooth deployment and user engagement",
		],
		techStacks: [
			"Node.js",
			"Python",
			"React.js",
			"MongoDB",
			"Basic AI",
			"Docker",
			"Lambda",
			"S3",
			"EC2",
		],
	},
	{
		title: "Part-time Developer",
		company: "CityU Appslab",
		website: "http://www.cityu.edu.hk/cepie/ip_sale/CityU_Apps_Lab.htm",
		from: "2016-09",
		to: "2017-07",
		descriptions: [
			"Collaborated with healthcare professionals to design and develop a cross-platform mobile application that generates personalized medical reports based on user-provided data through questionnaires",
			"Built an intuitive admin portal allowing doctors to create, customize, and manage questionnaires, and configure medical reports tailored to individual patient responses",
		],
		techStacks: ["Node.js", "React.js", "Express.js", "Docker", "MongoDB"],
	},
];
