import { c as createServerFn, i as TSS_SERVER_FUNCTION } from "./createServerFn-CIHAFgYl.mjs";
import processModule from "node:process";
import fs from "node:fs";
import path from "node:path";
//#region node_modules/.nitro/vite/services/ssr/assets/cms-fns-B2bSR99T.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var defaultContent = {
	home: {
		heroTitle: "Milky Man\nTouch",
		heroSubtitle: "Fresh Every Morning",
		heroDescription: "Get milk, ghee, paneer, curd and daily dairy essentials delivered to your doorstep. Pure, farm-fresh and always on time.",
		promoBadge: "100% Vegetarian",
		buttonTextPrimary: "Get Started",
		buttonTextSecondary: "Order Now"
	},
	about: {
		title: "About D+ Milky Man",
		subtitle: "Purity & Trust Since 1998",
		storyTitle: "Our Pure Journey",
		storyContent: "Starting from a small family dairy farm, D+ Milky Man has grown into a state-of-the-art cooperative supplying premium dairy products to hundreds of retail stores. We believe in preserving natural goodness without any artificial additives or preservatives.",
		values: [
			{
				title: "100% Pure Sourcing",
				description: "Directly sourced from grass-fed cattle with zero adulteration."
			},
			{
				title: "Hygienic Packaging",
				description: "Untouched by human hands during pasteurization and bottling."
			},
			{
				title: "Express Logistics",
				description: "Ensuring delivery before 7:00 AM every single day."
			}
		]
	},
	productsPage: {
		title: "Our Premium Dairy Range",
		description: "Sourced fresh from clean, local farms and processed with advanced quality control measures."
	},
	plants: {
		title: "State-Of-The-Art Processing Plants",
		description: "Our processing units combine traditional care with cutting-edge technology to maintain nutrition and freshness.",
		facilities: [{
			name: "Central Mumbai Pasteurization Plant",
			location: "Thane, Maharashtra",
			capacity: "50,000 Liters / Day",
			image: "https://images.unsplash.com/photo-1527018601619-a508a2be00cd?auto=format&fit=crop&q=80&w=800"
		}, {
			name: "Western Pune Bottling & Cold Storage",
			location: "Hadapsar, Pune",
			capacity: "35,000 Liters / Day",
			image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=800"
		}]
	},
	distributors: {
		title: "Join D+ Milky Man Network",
		description: "Partner with India's fastest-growing dairy delivery service. Benefit from robust supply chains and great margins.",
		benefits: [
			"Guaranteed early morning daily delivery",
			"Competitive profit margins & cashbacks",
			"Comprehensive marketing & branding support",
			"User-friendly distributor portal for order management"
		]
	},
	contact: {
		title: "Connect With Us",
		description: "Interested in partnership or have customer feedback? Reach out to us, and we will get back to you immediately.",
		address: "D+ Milky Man Headquarters, Nariman Point, Mumbai, MH - 400021",
		phone: "+91 22 8888 9999",
		email: "customercare@milkyman.in"
	}
};
var dataFilePath = path.resolve(processModule.cwd(), "src/lib/cms-data.json");
function getCMSContent() {
	try {
		if (fs.existsSync(dataFilePath)) {
			const raw = fs.readFileSync(dataFilePath, "utf8");
			return JSON.parse(raw);
		}
	} catch (err) {
		console.error("Error reading CMS data from disk, falling back to defaults:", err);
	}
	return defaultContent;
}
function saveCMSContent(content) {
	try {
		fs.writeFileSync(dataFilePath, JSON.stringify(content, null, 2), "utf8");
		return true;
	} catch (err) {
		console.error("Error saving CMS data to disk:", err);
		return false;
	}
}
var getCmsContentFn_createServerFn_handler = createServerRpc({
	id: "03c9d78a93da1955e8bd396130ff86095c572c229305f24132095cb811c3becf",
	name: "getCmsContentFn",
	filename: "src/lib/cms-fns.ts"
}, (opts) => getCmsContentFn.__executeServer(opts));
var getCmsContentFn = createServerFn({ method: "GET" }).handler(getCmsContentFn_createServerFn_handler, async () => {
	return getCMSContent();
});
var updateCmsContentFn_createServerFn_handler = createServerRpc({
	id: "d41525fcf46ba2a748206a28f821b12b27d71315a680f8b3b37414f814b85fff",
	name: "updateCmsContentFn",
	filename: "src/lib/cms-fns.ts"
}, (opts) => updateCmsContentFn.__executeServer(opts));
var updateCmsContentFn = createServerFn({ method: "POST" }).validator((data) => data).handler(updateCmsContentFn_createServerFn_handler, async ({ data }) => {
	try {
		const success = saveCMSContent(data);
		return {
			success,
			error: success ? void 0 : "Failed to save data to disk"
		};
	} catch (e) {
		return {
			success: false,
			error: e.message
		};
	}
});
//#endregion
export { getCmsContentFn_createServerFn_handler, updateCmsContentFn_createServerFn_handler };
