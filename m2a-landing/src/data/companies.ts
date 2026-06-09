export interface Company {
	id: number;
	name: string;
	logo: string;
	website: string;
	color: string;
}

export const companies: Company[] = [
	{
		id: 1,
		name: "ADP Facilities Ltd",
		logo: "/logos/ADP-Facilities Ltd Logo.png",
		website: "https://www.adp-fm.co.uk/",
		color: "#3b82f6",
	},
	{
		id: 2,
		name: "Irobo Edu",
		logo: "/logos/Irobo Edu Logo.png",
		website: "https://irobo-edu.de/",
		color: "#f97316",
	},
	{
		id: 3,
		name: "Irobo Group",
		logo: "/logos/Irobo Group Logo.png",
		website: "https://www.irobo-group.com/",
		color: "#06b6d4",
	},
	{
		id: 4,
		name: "Pilot100",
		logo: "/logos/Pilot100 Logo.svg",
		website: "https://pilot100atpl.com/",
		color: "#2dd4bf",
	},
	{
		id: 5,
		name: "M2A Facility Management",
		logo: "/logos/M2A Facility Mangement GmbH Logo.png",
		website: "https://m2a-fm.de/",
		color: "#06b6d4",
	},
	{
		id: 6,
		name: "M2A Dev",
		logo: "/logos/M2A Dev Logo.png",
		website: "https://m2a-dev.com/",
		color: "#3a9d96",
	},
	{
		id: 7,
		name: "M2A Logistics",
		logo: "/logos/M2A Logistics Logo.png",
		website: "http://m2a-logistics.de/",
		color: "#eab308",
	},
];
