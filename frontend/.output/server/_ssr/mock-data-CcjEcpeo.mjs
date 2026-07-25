import { t as dairy_products_default } from "./dairy-products-BUTt09af.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/mock-data-CcjEcpeo.js
var companies = [
	{
		id: "c1",
		name: "FreshMart Retail",
		owner: "Rajesh Kumar",
		location: "Mumbai, MH",
		email: "raj@freshmart.in",
		status: "approved",
		registeredAt: "2026-06-12"
	},
	{
		id: "c2",
		name: "Green Valley Stores",
		owner: "Anita Sharma",
		location: "Pune, MH",
		email: "anita@greenvalley.in",
		status: "pending",
		registeredAt: "2026-07-15"
	},
	{
		id: "c3",
		name: "DailyNeeds Hub",
		owner: "Suresh Patel",
		location: "Ahmedabad, GJ",
		email: "suresh@dailyneeds.in",
		status: "approved",
		registeredAt: "2026-05-02"
	},
	{
		id: "c4",
		name: "MetroBazaar",
		owner: "Priya Nair",
		location: "Bangalore, KA",
		email: "priya@metrobazaar.in",
		status: "inactive",
		registeredAt: "2026-04-20"
	},
	{
		id: "c5",
		name: "Sunrise Provisions",
		owner: "Vikram Singh",
		location: "Delhi, DL",
		email: "vikram@sunrise.in",
		status: "rejected",
		registeredAt: "2026-07-10"
	},
	{
		id: "c6",
		name: "Urban Grocers",
		owner: "Meera Iyer",
		location: "Chennai, TN",
		email: "meera@urbangrocers.in",
		status: "approved",
		registeredAt: "2026-06-28"
	},
	{
		id: "c7",
		name: "QuickCart Express",
		owner: "Amit Verma",
		location: "Hyderabad, TS",
		email: "amit@quickcart.in",
		status: "pending",
		registeredAt: "2026-07-18"
	}
];
var categories = [
	{
		id: "cat1",
		name: "Milk",
		description: "Fresh pasteurised milk",
		image: dairy_products_default,
		productCount: 4,
		active: true
	},
	{
		id: "cat2",
		name: "Ghee",
		description: "Pure cow ghee",
		image: dairy_products_default,
		productCount: 2,
		active: true
	},
	{
		id: "cat3",
		name: "Butter",
		description: "Creamy dairy butter",
		image: dairy_products_default,
		productCount: 2,
		active: true
	},
	{
		id: "cat4",
		name: "Curd",
		description: "Thick curd varieties",
		image: dairy_products_default,
		productCount: 3,
		active: true
	},
	{
		id: "cat5",
		name: "Paneer",
		description: "Fresh cottage cheese",
		image: dairy_products_default,
		productCount: 2,
		active: true
	},
	{
		id: "cat6",
		name: "Cheese",
		description: "Premium processed & gourmet cheese",
		image: dairy_products_default,
		productCount: 2,
		active: true
	},
	{
		id: "cat7",
		name: "Yogurt",
		description: "Flavoured & probiotic yogurt",
		image: dairy_products_default,
		productCount: 2,
		active: true
	}
];
var products = [
	{
		id: "p1",
		name: "Full Cream Milk",
		categoryId: "cat1",
		description: "Rich & pure pasteurised full cream milk",
		image: dairy_products_default,
		variants: [{
			qty: "500 ml",
			price: 32
		}, {
			qty: "1 L",
			price: 62
		}],
		stock: 240,
		active: true
	},
	{
		id: "p2",
		name: "Toned Milk",
		categoryId: "cat1",
		description: "Goodness of milk everyday",
		image: dairy_products_default,
		variants: [{
			qty: "500 ml",
			price: 27
		}, {
			qty: "1 L",
			price: 52
		}],
		stock: 320,
		active: true
	},
	{
		id: "p3",
		name: "Double Toned Milk",
		categoryId: "cat1",
		description: "Low fat, high nutrition",
		image: dairy_products_default,
		variants: [{
			qty: "1 L",
			price: 48
		}],
		stock: 180,
		active: true
	},
	{
		id: "p4",
		name: "Standardised Milk",
		categoryId: "cat1",
		description: "Balanced fat content",
		image: dairy_products_default,
		variants: [{
			qty: "1 L",
			price: 58
		}],
		stock: 200,
		active: true
	},
	{
		id: "p5",
		name: "Pure Cow Ghee",
		categoryId: "cat2",
		description: "Rich aroma pure & natural",
		image: dairy_products_default,
		variants: [{
			qty: "500 ml",
			price: 340
		}, {
			qty: "1 L",
			price: 660
		}],
		stock: 90,
		active: true
	},
	{
		id: "p6",
		name: "A2 Ghee",
		categoryId: "cat2",
		description: "Premium A2 cow ghee",
		image: dairy_products_default,
		variants: [{
			qty: "500 ml",
			price: 720
		}],
		stock: 45,
		active: true
	},
	{
		id: "p7",
		name: "White Butter",
		categoryId: "cat3",
		description: "Fresh churned white butter",
		image: dairy_products_default,
		variants: [{
			qty: "200 g",
			price: 90
		}, {
			qty: "500 g",
			price: 210
		}],
		stock: 120,
		active: true
	},
	{
		id: "p8",
		name: "Salted Butter",
		categoryId: "cat3",
		description: "Table butter",
		image: dairy_products_default,
		variants: [{
			qty: "100 g",
			price: 55
		}],
		stock: 150,
		active: true
	},
	{
		id: "p9",
		name: "Thick Curd",
		categoryId: "cat4",
		description: "Thick & creamy dahi",
		image: dairy_products_default,
		variants: [{
			qty: "200 g",
			price: 25
		}, {
			qty: "400 g",
			price: 45
		}],
		stock: 210,
		active: true
	},
	{
		id: "p10",
		name: "Greek Yogurt",
		categoryId: "cat4",
		description: "Protein rich Greek style",
		image: dairy_products_default,
		variants: [{
			qty: "100 g",
			price: 40
		}],
		stock: 80,
		active: true
	},
	{
		id: "p11",
		name: "Lassi",
		categoryId: "cat4",
		description: "Sweet traditional lassi",
		image: dairy_products_default,
		variants: [{
			qty: "200 ml",
			price: 20
		}],
		stock: 160,
		active: true
	},
	{
		id: "p12",
		name: "Fresh Paneer",
		categoryId: "cat5",
		description: "Soft & fresh made from pure milk",
		image: dairy_products_default,
		variants: [{
			qty: "200 g",
			price: 85
		}, {
			qty: "500 g",
			price: 200
		}],
		stock: 100,
		active: true
	},
	{
		id: "p13",
		name: "Malai Paneer",
		categoryId: "cat5",
		description: "Extra soft malai paneer",
		image: dairy_products_default,
		variants: [{
			qty: "250 g",
			price: 120
		}],
		stock: 60,
		active: true
	},
	{
		id: "p14",
		name: "Mozzarella Cheese",
		categoryId: "cat6",
		description: "Perfect melting mozzarella block",
		image: dairy_products_default,
		variants: [{
			qty: "200 g",
			price: 140
		}, {
			qty: "500 g",
			price: 320
		}],
		stock: 75,
		active: true
	},
	{
		id: "p15",
		name: "Cheddar Cheese Slice",
		categoryId: "cat6",
		description: "Creamy cheese slices for snacks",
		image: dairy_products_default,
		variants: [{
			qty: "150 g",
			price: 110
		}],
		stock: 110,
		active: true
	},
	{
		id: "p16",
		name: "Strawberry Yogurt",
		categoryId: "cat7",
		description: "Creamy yogurt with real strawberries",
		image: dairy_products_default,
		variants: [{
			qty: "100 g",
			price: 35
		}],
		stock: 140,
		active: true
	},
	{
		id: "p17",
		name: "Mango Probiotic Yogurt",
		categoryId: "cat7",
		description: "Healthy and gut-friendly mango yogurt",
		image: dairy_products_default,
		variants: [{
			qty: "100 g",
			price: 38
		}],
		stock: 120,
		active: true
	}
];
var orders = [
	{
		id: "o1",
		number: "MM-1024",
		companyId: "c1",
		companyName: "FreshMart Retail",
		items: [{
			productId: "p1",
			productName: "Full Cream Milk",
			qty: 20,
			price: 62
		}, {
			productId: "p5",
			productName: "Pure Cow Ghee",
			qty: 5,
			price: 340
		}],
		amount: 2940,
		orderedAt: "2026-07-18",
		status: "delivered",
		payment: "paid"
	},
	{
		id: "o2",
		number: "MM-1025",
		companyId: "c3",
		companyName: "DailyNeeds Hub",
		items: [{
			productId: "p2",
			productName: "Toned Milk",
			qty: 40,
			price: 52
		}],
		amount: 2080,
		orderedAt: "2026-07-18",
		status: "out_for_delivery",
		payment: "unpaid"
	},
	{
		id: "o3",
		number: "MM-1026",
		companyId: "c6",
		companyName: "Urban Grocers",
		items: [{
			productId: "p12",
			productName: "Fresh Paneer",
			qty: 15,
			price: 200
		}, {
			productId: "p9",
			productName: "Thick Curd",
			qty: 30,
			price: 45
		}],
		amount: 4350,
		orderedAt: "2026-07-19",
		status: "packed",
		payment: "unpaid"
	},
	{
		id: "o4",
		number: "MM-1027",
		companyId: "c1",
		companyName: "FreshMart Retail",
		items: [{
			productId: "p7",
			productName: "White Butter",
			qty: 10,
			price: 210
		}],
		amount: 2100,
		orderedAt: "2026-07-19",
		status: "confirmed",
		payment: "unpaid"
	},
	{
		id: "o5",
		number: "MM-1028",
		companyId: "c3",
		companyName: "DailyNeeds Hub",
		items: [{
			productId: "p1",
			productName: "Full Cream Milk",
			qty: 50,
			price: 62
		}],
		amount: 3100,
		orderedAt: "2026-07-19",
		status: "pending",
		payment: "unpaid"
	},
	{
		id: "o6",
		number: "MM-1023",
		companyId: "c6",
		companyName: "Urban Grocers",
		items: [{
			productId: "p5",
			productName: "Pure Cow Ghee",
			qty: 12,
			price: 660
		}],
		amount: 7920,
		orderedAt: "2026-07-17",
		status: "delivered",
		payment: "paid"
	}
];
companies.length, companies.filter((c) => c.status === "pending").length, companies.filter((c) => c.status === "approved").length, categories.length, products.length, orders.length, orders.filter((o) => o.status === "delivered").length, orders.filter((o) => o.payment === "paid").length, orders.filter((o) => o.payment === "paid").reduce((s, o) => s + o.amount, 0);
var initialNotifications = [
	{
		id: "n1",
		title: "Registration Approved",
		message: "Welcome to D+ Milky Man! Your company account has been verified and approved.",
		type: "success",
		read: false,
		createdAt: "2026-07-20"
	},
	{
		id: "n2",
		title: "Order Confirmed",
		message: "Your order MM-1027 has been confirmed by the distributor.",
		type: "info",
		read: true,
		createdAt: "2026-07-19"
	},
	{
		id: "n3",
		title: "Out for Delivery",
		message: "Order MM-1025 is out for delivery with agent Ramesh Kumar.",
		type: "success",
		read: false,
		createdAt: "2026-07-18"
	},
	{
		id: "n4",
		title: "New Product Added",
		message: "Premium A2 Ghee has been added to our catalog. Order now!",
		type: "info",
		read: false,
		createdAt: "2026-07-17"
	},
	{
		id: "n5",
		title: "Price Updated",
		message: "Prices for Full Cream Milk 1L have been updated.",
		type: "warning",
		read: true,
		createdAt: "2026-07-16"
	}
];
//#endregion
export { products as a, orders as i, companies as n, initialNotifications as r, categories as t };
