import fs from "fs";
import path from "path";

// Define TypeScript interfaces for our CMS schema
export interface CMSContent {
  home: {
    heroTitle: string;
    heroSubtitle: string;
    heroDescription: string;
    promoBadge: string;
    buttonTextPrimary: string;
    buttonTextSecondary: string;
  };
  about: {
    title: string;
    subtitle: string;
    storyTitle: string;
    storyContent: string;
    values: { title: string; description: string }[];
  };
  productsPage: {
    title: string;
    description: string;
  };
  plants: {
    title: string;
    description: string;
    facilities: {
      name: string;
      location: string;
      capacity: string;
      image: string;
    }[];
  };
  distributors: {
    title: string;
    description: string;
    benefits: string[];
  };
  contact: {
    title: string;
    description: string;
    address: string;
    phone: string;
    email: string;
  };
}

const defaultContent: CMSContent = {
  home: {
    heroTitle: "Milky Man\nTouch",
    heroSubtitle: "Fresh Every Morning",
    heroDescription:
      "Get milk, ghee, paneer, curd and daily dairy essentials delivered to your doorstep. Pure, farm-fresh and always on time.",
    promoBadge: "100% Vegetarian",
    buttonTextPrimary: "Get Started",
    buttonTextSecondary: "Order Now",
  },
  about: {
    title: "About D+ Milky Man",
    subtitle: "Purity & Trust Since 1998",
    storyTitle: "Our Pure Journey",
    storyContent:
      "Starting from a small family dairy farm, D+ Milky Man has grown into a state-of-the-art cooperative supplying premium dairy products to hundreds of retail stores. We believe in preserving natural goodness without any artificial additives or preservatives.",
    values: [
      {
        title: "100% Pure Sourcing",
        description:
          "Directly sourced from grass-fed cattle with zero adulteration.",
      },
      {
        title: "Hygienic Packaging",
        description:
          "Untouched by human hands during pasteurization and bottling.",
      },
      {
        title: "Express Logistics",
        description: "Ensuring delivery before 7:00 AM every single day.",
      },
    ],
  },
  productsPage: {
    title: "Our Premium Dairy Range",
    description:
      "Sourced fresh from clean, local farms and processed with advanced quality control measures.",
  },
  plants: {
    title: "State-Of-The-Art Processing Plants",
    description:
      "Our processing units combine traditional care with cutting-edge technology to maintain nutrition and freshness.",
    facilities: [
      {
        name: "Central Mumbai Pasteurization Plant",
        location: "Thane, Maharashtra",
        capacity: "50,000 Liters / Day",
        image:
          "https://images.unsplash.com/photo-1527018601619-a508a2be00cd?auto=format&fit=crop&q=80&w=800",
      },
      {
        name: "Western Pune Bottling & Cold Storage",
        location: "Hadapsar, Pune",
        capacity: "35,000 Liters / Day",
        image:
          "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=800",
      },
    ],
  },
  distributors: {
    title: "Join D+ Milky Man Network",
    description:
      "Partner with India's fastest-growing dairy delivery service. Benefit from robust supply chains and great margins.",
    benefits: [
      "Guaranteed early morning daily delivery",
      "Competitive profit margins & cashbacks",
      "Comprehensive marketing & branding support",
      "User-friendly distributor portal for order management",
    ],
  },
  contact: {
    title: "Connect With Us",
    description:
      "Interested in partnership or have customer feedback? Reach out to us, and we will get back to you immediately.",
    address: "D+ Milky Man Headquarters, Nariman Point, Mumbai, MH - 400021",
    phone: "+91 22 8888 9999",
    email: "customercare@milkyman.in",
  },
};

const dataFilePath = path.resolve(process.cwd(), "src/lib/cms-data.json");

export function getCMSContent(): CMSContent {
  try {
    if (fs.existsSync(dataFilePath)) {
      const raw = fs.readFileSync(dataFilePath, "utf8");
      return JSON.parse(raw) as CMSContent;
    }
  } catch (err) {
    console.error(
      "Error reading CMS data from disk, falling back to defaults:",
      err,
    );
  }
  return defaultContent;
}

export function saveCMSContent(content: CMSContent): boolean {
  try {
    fs.writeFileSync(dataFilePath, JSON.stringify(content, null, 2), "utf8");
    return true;
  } catch (err) {
    console.error("Error saving CMS data to disk:", err);
    return false;
  }
}
