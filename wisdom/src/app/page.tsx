"use client";
import React, { useState } from "react";
import { ArrowLeft, ChevronRight, Info, Play, Search } from "lucide-react";

// Mock data
const certifications = [
	{
		id: "fair-trade",
		name: "Fair Trade Certified",
		icon: "🤝",
		color: "bg-green-700",
		description:
			"Ensures better prices, decent working conditions, and fair terms for farmers and workers.",
		category: "Social Equity",
		focusArea: "Fair wages, community development, worker rights",
		keyCriteria: [
			"Safe working conditions",
			"Fair pricing for farmers",
			"Community premium",
		],
		industries: "Coffee, cocoa, tea, bananas, flowers, apparel",
		verification:
			"Third-party audits by FLOCERT rigorous supply chain tracking",
		scope: "Global, with a strong presence in developing countries",
	},
	{
		id: "usda-organic",
		name: "USDA Organic",
		icon: "🌱",
		color: "bg-green-800",
		description:
			"Ensures products are grown and processed without synthetic pesticides or fertilizers.",
		category: "Food & Agriculture",
		focusArea: "Soil health, no synthetic pesticides or GMOs",
		keyCriteria: [
			"95% organic ingredients",
			"No irradiated substances",
			"Natural resource conservation",
		],
		industries: "Food, beverages, textiles, cosmetics",
		verification: "Annual third-party audits by USDA-accredited agents",
		scope: "Primarily United States, with equivalency agreements",
	},
	{
		id: "leaping-bunny",
		name: "Leaping Bunny",
		icon: "🐰",
		color: "bg-yellow-600",
		description:
			"Guarantees no animal testing at any stage of product development.",
		category: "Animal Welfare",
		focusArea: "Cruelty-free products",
		keyCriteria: [
			"No animal testing",
			"Supplier monitoring",
			"Independent audits",
		],
		industries: "Cosmetics, personal care, household products",
		verification: "Annual audits and supplier declarations",
		scope: "International standard",
	},
	{
		id: "fsc",
		name: "Forest Stewardship Council (FSC)",
		icon: "🌲",
		color: "bg-green-700",
		description:
			"Certifies that products come from responsibly managed forests that provide environmental benefits.",
		category: "Environmental",
		focusArea: "Sustainable forestry",
		keyCriteria: [
			"Biodiversity protection",
			"Indigenous rights",
			"Worker safety",
		],
		industries: "Paper, wood products, furniture",
		verification: "Third-party certification",
		scope: "Global",
	},
	{
		id: "b-corp",
		name: "B Corp Certified",
		icon: "♻️",
		color: "bg-teal-700",
		description:
			"Verifies that a company meets high standards of social and environmental performance.",
		category: "Business Ethics",
		focusArea: "Holistic sustainability",
		keyCriteria: [
			"Social responsibility",
			"Environmental impact",
			"Transparency",
		],
		industries: "All sectors",
		verification: "B Lab assessment",
		scope: "Global",
	},
	{
		id: "non-gmo",
		name: "Non-GMO Project Verified",
		icon: "🌾",
		color: "bg-blue-600",
		description:
			"Confirms that a product has been produced in compliance with non-GMO standards.",
		category: "Food Safety",
		focusArea: "GMO-free products",
		keyCriteria: ["No genetic modification", "Traceability", "Ongoing testing"],
		industries: "Food and beverages",
		verification: "Third-party verification",
		scope: "North America",
	},
];
const articles = [
	{
		id: 1,
		title: "Beginner's Guide to Composting",
		description: "Learn the easy art of composting at home",
		category: "Waste Reduction",
		readTime: "5 min read",
		image:
			"https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&h=600&fit=crop",
	},
	{
		id: 2,
		title: "10 Ways to Reduce Your Carbon Footprint",
		description: "Lower your energy consumption",
		category: "Energy Saving",
		readTime: "8 min read",
		image:
			"https://images.unsplash.com/photo-1569163139394-de4798aa62b6?w=800&h=600&fit=crop",
	},
	{
		id: 3,
		title: "Mastering the Art of Reusable Containers",
		description: "A comprehensive guide to shopping and storing",
		category: "Waste Reduction",
		readTime: "6 min read",
		image:
			"https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?w=800&h=600&fit=crop",
	},
];

const videos = [
	{
		id: 1,
		title: "How to Start Composting",
		description: "Learn composting basics",
		type: "Video",
		duration: "5:30",
		category: "Waste Reduction",
		thumbnail:
			"https://images.unsplash.com/photo-1604187351574-c75ca79f5807?w=600&h=400&fit=crop",
	},
	{
		id: 2,
		title: "The Lifecycle of Plastic",
		description: "From production to disposal",
		type: "Infographic",
		category: "Waste Reduction",
		thumbnail:
			"https://images.unsplash.com/photo-1621451537084-482c73073a0f?w=600&h=400&fit=crop",
	},
	{
		id: 3,
		title: "The Lifecycle of Plastic",
		description: "From production to disposal",
		type: "Infographic",
		category: "Waste Reduction",
		thumbnail:
			"https://images.unsplash.com/photo-1621451537084-482c73073a0f?w=600&h=400&fit=crop",
	},
	{
		id: 4,
		title: "The Lifecycle of Plastic",
		description: "From production to disposal",
		type: "Infographic",
		category: "Waste Reduction",
		thumbnail:
			"https://images.unsplash.com/photo-1621451537084-482c73073a0f?w=600&h=400&fit=crop",
	},
];

// Components
const Header: React.FC<{ title: string; onBack?: () => void }> = ({
	title,
	onBack,
}) => (
	<div className='bg-[#2a8064] text-white p-4 flex items-center gap-3 sticky top-0 z-10'>
		{onBack && (
			<button onClick={onBack} className='p-1 hover:bg-green-600 rounded'>
				<ArrowLeft size={24} />
			</button>
		)}
		<h1 className='text-xl font-semibold'>{title}</h1>
	</div>
);

const CertificationsList: React.FC<{
	onSelectCert: (cert: (typeof certifications)[0]) => void;
	onNavigate: (screen: string) => void;
}> = ({ onSelectCert, onNavigate }) => (
	<div className='min-h-screen bg-gray-50'>
		<Header title='Eco-Certifications' />
		<div className='p-4 space-y-3'>
			{certifications.map((cert) => (
				<button
					key={cert.id}
					onClick={() => onSelectCert(cert)}
					className='w-full bg-white rounded-lg p-4 flex items-center gap-4 shadow-sm hover:shadow-md transition-shadow text-left'>
					<div
						className={`${cert.color} w-12 h-12 rounded-full flex items-center justify-center text-2xl flex-shrink-0`}>
						{cert.icon}
					</div>
					<div className='flex-1 min-w-0'>
						<h3 className='font-semibold text-gray-900'>{cert.name}</h3>
						<p className='text-sm text-gray-600 line-clamp-2'>
							{cert.description}
						</p>
					</div>
					<ChevronRight className='text-gray-400 flex-shrink-0' size={20} />
				</button>
			))}

			<button
				onClick={() => onNavigate("compare")}
				className='w-full bg-[#2a8064] text-white rounded-lg p-4 font-semibold mt-6 hover:bg-green-800 transition-colors'>
				Compare Certifications
			</button>

			<button
				onClick={() => onNavigate("articles")}
				className='w-full bg-white border-2 border-[#2a8064] text-[#2a8064] rounded-lg p-4 font-semibold hover:bg-green-50 transition-colors'>
				Sustainable Living Articles
			</button>

			<button
				onClick={() => onNavigate("videos")}
				className='w-full bg-white border-2 border-[#2a8064] text-[#2a8064] rounded-lg p-4 font-semibold hover:bg-green-50 transition-colors'>
				Videos & Infographics
			</button>
		</div>
	</div>
);

const CertificationDetail: React.FC<{
	cert: (typeof certifications)[0];
	onBack: () => void;
}> = ({ cert, onBack }) => (
	<div className='min-h-screen bg-gray-50'>
		<Header title={cert.name} onBack={onBack} />

		<div className='p-4 space-y-6'>
			<div className='bg-white rounded-lg p-6 shadow-sm'>
				<div
					className={`${cert.color} w-20 h-20 rounded-full flex items-center justify-center text-4xl mx-auto mb-4`}>
					{cert.icon}
				</div>
				<h2 className='text-center font-semibold font- text-[#2a8064] text-2xl mb-2'>
					{cert.name}
				</h2>
				<p className='text-center text-gray-600'>{cert.description}</p>
			</div>

			<div className='bg-white rounded-lg p-6 shadow-sm'>
				<h3 className='font-bold text-lg mb-3 text-[#2a8064]'>Key Criteria</h3>
				<div className='space-y-2'>
					{cert.keyCriteria.map((criteria, idx) => (
						<div key={idx} className='flex items-start gap-2'>
							<span className='text-green-600 mt-1'>✓</span>
							<span className='text-gray-700'>{criteria}</span>
						</div>
					))}
				</div>
			</div>

			<div className='bg-white rounded-lg p-6 shadow-sm'>
				<h3 className='font-bold text-lg mb-3 text-[#2a8064]'>Focus Area</h3>
				<p className='text-gray-700'>{cert.focusArea}</p>
			</div>

			<div className='bg-white rounded-lg p-6 shadow-sm'>
				<h3 className='font-bold text-lg mb-3 text-[#2a8064]'>
					Applicable Industries
				</h3>
				<p className='text-gray-700'>{cert.industries}</p>
			</div>

			<div className='bg-white rounded-lg p-6 shadow-sm'>
				<h3 className='font-bold text-lg mb-3 text-gray-900 flex items-center gap-2'>
					Verification Process <Info size={16} className='text-gray-400' />
				</h3>
				<p className='text-gray-700'>{cert.verification}</p>
			</div>

			<div className='bg-white rounded-lg p-6 shadow-sm'>
				<h3 className='font-bold text-lg mb-3 text-gray-900'>Regional Scope</h3>
				<p className='text-gray-700'>{cert.scope}</p>
			</div>
		</div>
	</div>
);

const CompareCertifications: React.FC<{
	onBack: () => void;
	onSelectCert: (cert: (typeof certifications)[0]) => void;
}> = ({ onBack, onSelectCert }) => (
	<div className='min-h-screen text-black bg-gray-50'>
		<Header title='Compare Certifications' onBack={onBack} />

		<div className='p-4'>
			<div className='grid grid-cols-2 gap-4'>
				{certifications.slice(0, 2).map((cert) => (
					<button
						key={cert.id}
						onClick={() => onSelectCert(cert)}
						className='bg-white rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow'>
						<div
							className={`${cert.color} w-16 h-16 rounded-full flex items-center justify-center text-2xl mx-auto mb-3`}>
							{cert.icon}
						</div>
						<h3 className='font-semibold text-sm text-center mb-1'>
							{cert.name}
						</h3>
						<p className='text-xs text-gray-600 text-center'>{cert.category}</p>
					</button>
				))}
			</div>

			<div className='mt-6 bg-white rounded-lg p-6 shadow-sm space-y-4'>
				<div>
					<h3 className='font-bold mb-2 flex items-center gap-2'>
						<span className='w-3 h-3 bg-green-800 rounded-full'></span>
						Focus Area
					</h3>
					<p className='text-sm text-gray-700 mb-3'>
						{certifications[1].focusArea}
					</p>
					<p className='text-sm text-gray-700'>{certifications[0].focusArea}</p>
				</div>

				<div>
					<h3 className='font-bold mb-2'>Key Criteria</h3>
					<div className='space-y-3'>
						<div>
							<p className='text-xs text-gray-500 mb-1'>
								{certifications[1].name}
							</p>
							<ul className='text-sm space-y-1'>
								{certifications[1].keyCriteria.map((c, i) => (
									<li key={i} className='flex items-start gap-2'>
										<span className='text-green-600'>•</span>
										<span className='text-gray-700'>{c}</span>
									</li>
								))}
							</ul>
						</div>
						<div>
							<p className='text-xs text-gray-500 mb-1'>
								{certifications[0].name}
							</p>
							<ul className='text-sm space-y-1'>
								{certifications[0].keyCriteria.map((c, i) => (
									<li key={i} className='flex items-start gap-2'>
										<span className='text-green-600'>•</span>
										<span className='text-gray-700'>{c}</span>
									</li>
								))}
							</ul>
						</div>
					</div>
				</div>

				<div>
					<h3 className='font-bold mb-2'>Applicable Industries</h3>
					<p className='text-sm text-gray-700 mb-2'>
						{certifications[1].industries}
					</p>
					<p className='text-sm text-gray-700'>
						{certifications[0].industries}
					</p>
				</div>

				<div>
					<h3 className='font-bold mb-2'>Verification Process</h3>
					<p className='text-sm text-gray-700 mb-2'>
						{certifications[1].verification}
					</p>
					<p className='text-sm text-gray-700'>
						{certifications[0].verification}
					</p>
				</div>

				<div>
					<h3 className='font-bold mb-2'>Regional Scope</h3>
					<p className='text-sm text-gray-700 mb-2'>
						{certifications[1].scope}
					</p>
					<p className='text-sm text-gray-700'>{certifications[0].scope}</p>
				</div>
			</div>
		</div>
	</div>
);

const ArticlesList: React.FC<{ onBack: () => void }> = ({ onBack }) => {
	const [activeFilter, setActiveFilter] = useState("All");
	const filters = ["All", "Recycling", "Energy Saving"];

	return (
		<div className='min-h-screen bg-gray-50'>
			<Header title='Sustainable Living Articles' onBack={onBack} />

			<div className='p-4'>
				<div className='flex gap-2 mb-4 overflow-x-auto pb-2'>
					{filters.map((filter) => (
						<button
							key={filter}
							onClick={() => setActiveFilter(filter)}
							className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
								activeFilter === filter
									? "bg-[#2a8064] text-white"
									: "bg-white text-gray-700 border border-gray-300"
							}`}>
							{filter}
						</button>
					))}
				</div>

				<div className='space-y-4'>
					{articles.map((article) => (
						<div
							key={article.id}
							className='bg-white text-black rounded-lg overflow-hidden shadow-sm'>
							<div className='h-48 overflow-hidden'>
								<img
									src={article.image}
									alt={article.title}
									className='w-full h-full object-cover'
								/>
							</div>
							<div className='p-4'>
								<span className='text-xs text-green-700 font-semibold uppercase'>
									{article.category}
								</span>
								<h3 className='font-bold text-lg mt-1 mb-2'>{article.title}</h3>
								<p className='text-sm text-gray-600 mb-3'>
									{article.description}
								</p>
								<p className='text-xs text-gray-500'>{article.readTime}</p>
							</div>
						</div>
					))}
				</div>
			</div>
		</div>
	);
};

const VideosInfographics: React.FC<{
	onBack: () => void;
	onNavigate: (screen: string) => void;
}> = ({ onBack, onNavigate }) => {
	const [searchTerm, setSearchTerm] = useState("");
	const [activeTab, setActiveTab] = useState("All");
	const tabs = ["All", "Videos", "Infographics", "Comparisons"];

	return (
		<div className='min-h-screen bg-gray-50'>
			<Header title='Videos & Infographics' onBack={onBack} />

			<div className='p-4'>
				<div className='relative mb-4'>
					<Search
						className='absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400'
						size={20}
					/>
					<input
						type='text'
						placeholder='Search videos & infographics...'
						value={searchTerm}
						onChange={(e) => setSearchTerm(e.target.value)}
						className='w-full pl-10 pr-4 py-3 rounded-lg border text-black border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500'
					/>
				</div>

				<div className='flex gap-2 mb-4 overflow-x-auto pb-2'>
					{tabs.map((tab) => (
						<button
							key={tab}
							onClick={() => setActiveTab(tab)}
							className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
								activeTab === tab
									? "bg-green-700 text-white"
									: "bg-white text-gray-700 border border-gray-300"
							}`}>
							{tab}
						</button>
					))}
				</div>

				<div className='grid grid-cols-2 gap-4'>
					{videos.map((video) => (
						<div
							key={video.id}
							className='bg-white rounded-lg overflow-hidden shadow-sm'>
							<div className='h-32 relative overflow-hidden'>
								<img
									src={video.thumbnail}
									alt={video.title}
									className='w-full h-full object-cover'
								/>
								<div className='absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center text-white'>
									<div className='text-center animate-pulse'>
										<Play className='transition-transform transform hover:scale-110' />
									</div>
								</div>
							</div>
							<div className='p-3'>
								<span className='text-xs text-green-700 font-semibold uppercase'>
									{video.type}
								</span>
								<h3 className='font-semibold  text-black text-sm mt-1 mb-1'>
									{video.title}
								</h3>
								<p className='text-xs text-gray-600'>{video.description}</p>
							</div>
						</div>
					))}
				</div>

				<button
					onClick={() => onNavigate("filter")}
					className='w-full mt-6 bg-green-700 text-white rounded-lg p-4 font-semibold hover:bg-green-800 transition-colors'>
					Advanced Filters
				</button>
			</div>
		</div>
	);
};

const FilterCategory: React.FC<{ onBack: () => void }> = ({ onBack }) => {
	const [selectedTopics, setSelectedTopics] = useState([
		"Waste Reduction",
		"Conscious Consumerism",
	]);
	const [selectedContent, setSelectedContent] = useState(["Videos"]);
	const [selectedDifficulty, setSelectedDifficulty] = useState<string[]>([]);

	const topics = [
		"Waste Reduction",
		"Renewable Energy",
		"Sustainable Fashion",
		"Eco-Friendly Home",
		"Conscious Consumerism",
	];
	const contentTypes = ["Articles", "Guides", "DIY Projects", "Videos"];
	const difficulties = ["Beginner", "Intermediate", "Advanced"];

	const toggleSelection = (
		item: string,
		list: string[],
		setter: React.Dispatch<React.SetStateAction<string[]>>
	): void => {
		if (list.includes(item)) {
			setter(list.filter((i) => i !== item));
		} else {
			setter([...list, item]);
		}
	};

	return (
		<div className='min-h-screen bg-gray-50 pb-24'>
			<Header title='Filter by Category' onBack={onBack} />

			<div className='p-4 space-y-6'>
				<div>
					<h3 className='font-bold text-lg mb-3'>Topics</h3>
					<div className='flex flex-wrap gap-2'>
						{topics.map((topic) => (
							<button
								key={topic}
								onClick={() =>
									toggleSelection(topic, selectedTopics, setSelectedTopics)
								}
								className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
									selectedTopics.includes(topic)
										? "bg-[#2a8060] text-white"
										: "bg-white text-gray-700 border border-gray-300"
								}`}>
								{selectedTopics.includes(topic) && "✓ "}
								{topic}
							</button>
						))}
					</div>
				</div>

				<div>
					<h3 className='font-bold text-lg mb-3'>Content Type</h3>
					<div className='flex flex-wrap gap-2'>
						{contentTypes.map((type) => (
							<button
								key={type}
								onClick={() =>
									toggleSelection(type, selectedContent, setSelectedContent)
								}
								className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
									selectedContent.includes(type)
										? "bg-[#2a8060] text-white"
										: "bg-white text-gray-700 border border-gray-300"
								}`}>
								{selectedContent.includes(type) && "✓ "}
								{type}
							</button>
						))}
					</div>
				</div>

				<div>
					<h3 className='font-bold text-lg mb-3'>Difficulty Level</h3>
					<div className='flex flex-wrap gap-2'>
						{difficulties.map((level) => (
							<button
								key={level}
								onClick={() =>
									toggleSelection(
										level,
										selectedDifficulty,
										setSelectedDifficulty
									)
								}
								className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
									selectedDifficulty.includes(level)
										? "bg-[#2a8060] text-white"
										: "bg-white text-gray-700 border border-gray-300"
								}`}>
								{selectedDifficulty.includes(level) && "✓ "}
								{level}
							</button>
						))}
					</div>
				</div>
			</div>

			<div className='fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 space-y-3'>
				<button
					onClick={() => {
						setSelectedTopics([]);
						setSelectedContent([]);
						setSelectedDifficulty([]);
					}}
					className='w-full bg-white text-[[#2a8064] border-2 border-[[#2a8064] rounded-lg p-4 font-semibold hover:bg-green-50 transition-colors'>
					Reset
				</button>
				<button
					onClick={onBack}
					className='w-full bg-[#2a8064] text-white rounded-lg p-4 font-semibold hover:bg-green-800 transition-colors'>
					Apply Filters
				</button>
			</div>
		</div>
	);
};

// Main App Component
export default function App() {
	const [currentScreen, setCurrentScreen] = useState("list");
	const [selectedCert, setSelectedCert] = useState(null);

	const handleSelectCert = (cert: any) => {
		setSelectedCert(cert);
		setCurrentScreen("detail");
	};

	const handleNavigate = (screen: any) => {
		setCurrentScreen(screen);
	};

	const handleBack = () => {
		if (
			currentScreen === "detail" ||
			currentScreen === "compare" ||
			currentScreen === "articles" ||
			currentScreen === "videos"
		) {
			setCurrentScreen("list");
		} else if (currentScreen === "filter") {
			setCurrentScreen("videos");
		} else {
			setCurrentScreen("list");
		}
	};

	return (
		<div className='max-w-md mx-auto bg-white min-h-screen'>
			{currentScreen === "list" && (
				<CertificationsList
					onSelectCert={handleSelectCert}
					onNavigate={handleNavigate}
				/>
			)}
			{currentScreen === "detail" && selectedCert && (
				<CertificationDetail cert={selectedCert} onBack={handleBack} />
			)}
			{currentScreen === "compare" && (
				<CompareCertifications
					onBack={handleBack}
					onSelectCert={handleSelectCert}
				/>
			)}
			{currentScreen === "articles" && <ArticlesList onBack={handleBack} />}
			{currentScreen === "videos" && (
				<VideosInfographics onBack={handleBack} onNavigate={handleNavigate} />
			)}
			{currentScreen === "filter" && <FilterCategory onBack={handleBack} />}
		</div>
	);
}
