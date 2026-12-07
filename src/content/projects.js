// Projects shown as cards. "short" is the name used on the research map.
// "themes" links each project to the map.
// "slug" gives a project its own page, written in content/projects/<slug>.md
// "credit" names the source of a cover image that isn't your own photo:
//   label (optional, "Photo" if left out), name, and url (optional)
export const projects = [
	{
		title: "Co-designing social support for aging in place",
		short: "Social support co-design",
		tag: "Master's thesis",
		image: "/images/covers/thesis.jpg",
		alt: "Older adults' hands working together on a printed sheet, one pointing and one writing",
		credit: {
			name: "Age Cymru on Unsplash",
			url: "https://unsplash.com/photos/three-older-adults-are-looking-at-a-paper-hqq2aIEURNA",
		},
		where: "CARE Lab, UMBC",
		when: "2026",
		themes: ["aging"],
	},
	{
		title: "Sustainable 3D printing materials",
		short: "Sustainable 3D printing",
		tag: "Audience Choice Award",
		image: "/images/covers/materials.jpg",
		alt: "Three students at a workshop table weigh, mix, and hand-extrude biomaterial paste made from eggshells, coffee grounds, sourdough, and orange peel, next to a paste 3D printer printing a coiled shape",
		credit: {
			label: "Image",
			name: "AI-assisted, based on workshop photos",
		},
		where: "Entangled Ecologies Lab, UMBC",
		when: "2026",
		themes: ["sustainability"],
	},
	{
		title: "Security in digital health",
		short: "Digital health security",
		tag: "Paper in preparation",
		image: "/images/covers/security.svg",
		alt: "",
		where: "CARE Lab, UMBC",
		when: "2026",
		themes: ["health", "safety"],
	},
	{
		title: "Serious game for children's road safety",
		short: "Road safety serious game",
		tag: "IEEE IEIT 2023",
		image: "/images/covers/road-safety.jpg",
		alt: "Child playing the road safety game on a laptop",
		where: "Shahid Beheshti University",
		when: "2022–23",
		themes: ["safety"],
		slug: "road-safety-game",
		updated: "December 2025",
	},
	{
		title: "White matter hyperintensity analysis",
		short: "MRI white matter analysis",
		tag: "Alzheimer's & Dementia 2024",
		image: "/images/covers/mri.jpg",
		alt: "Brain MRI slices with colored regions of interest",
		where: "MRISC Lab, University of Kentucky",
		when: "2023–24",
		themes: ["health", "aging"],
	},
	{
		title: "Redesigning NotebookLM for first-time users",
		tag: "Design case study",
		image: "/images/covers/notebooklm.jpg",
		alt: "Paper sketch of a redesigned NotebookLM landing page",
		where: "HCC course project",
		when: "2025",
		themes: [],
		slug: "notebooklm-redesign",
		updated: "December 2025",
	},
	{
		title: "A heuristic critique of Zara's website",
		tag: "Design case study",
		image: "/images/covers/zara.jpg",
		alt: "Annotated Zara product page showing a usability problem",
		where: "HCC course project",
		when: "2025",
		themes: [],
		slug: "zara-redesign",
		updated: "December 2025",
	},
];

// Themes for the "How my projects connect" map
export const themes = [
	{ id: "safety", label: "Safety" },
	{ id: "health", label: "Health" },
	{ id: "aging", label: "Aging" },
	{ id: "sustainability", label: "Sustainability" },
];
