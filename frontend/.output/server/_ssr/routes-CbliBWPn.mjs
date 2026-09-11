import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-arrow+[...].mjs";
import { L as Leaf, ft as Award, m as Shield, pt as ArrowRight } from "../_libs/lucide-react.mjs";
import { n as Button } from "./button-BTqzCnfc.mjs";
import { g as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as getCmsContentFn } from "./cms-fns-DLQGejY1.mjs";
import { n as useQuery } from "../_libs/tanstack__react-query.mjs";
import { n as PublicHeader, t as PublicFooter } from "./public-footer-DV-vvV_G.mjs";
import { t as dairy_products_default } from "./dairy-products-BUTt09af.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-CbliBWPn.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Landing() {
	const { data: content } = useQuery({
		queryKey: ["cmsContent"],
		queryFn: () => getCmsContentFn()
	});
	const [scrollY, setScrollY] = (0, import_react.useState)(0);
	const [videoProgress, setVideoProgress] = (0, import_react.useState)(0);
	const [videoFinished, setVideoFinished] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const handleScroll = () => {
			setScrollY(window.scrollY);
		};
		window.addEventListener("scroll", handleScroll, { passive: true });
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);
	const d = content?.home;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative min-h-screen overflow-hidden bg-white flex flex-col justify-between",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative z-10 flex-1 flex flex-col",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PublicHeader, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
					className: "w-full h-[calc(100vh-76px)] relative overflow-hidden bg-black flex items-center justify-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
							src: "/hero_video.mp4",
							className: "w-full h-full object-cover",
							autoPlay: true,
							muted: true,
							playsInline: true,
							onTimeUpdate: (e) => {
								const video = e.currentTarget;
								if (video.duration) {
									const progress = video.currentTime / video.duration * 100;
									setVideoProgress(progress);
									if (progress >= 99.5) setVideoFinished(true);
								}
							},
							onEnded: () => {
								setVideoFinished(true);
								setVideoProgress(100);
							}
						}),
						!videoFinished && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "absolute bottom-0 left-0 w-full h-1.5 bg-white/10 z-20",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-full bg-primary transition-all duration-100 ease-out",
								style: { width: `${videoProgress}%` }
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "absolute right-4 bottom-4 bg-black/60 backdrop-blur-md text-white text-xs font-semibold px-2 py-1 rounded",
								children: [
									"Loading Experience: ",
									Math.round(videoProgress),
									"%"
								]
							})]
						}),
						videoFinished && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "absolute inset-0 flex flex-col items-center justify-center bg-black/60 text-white z-20 px-20 text-center animate-fade-in duration-750",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "max-w-3xl space-y-6",
								children: [
									d?.promoBadge && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "inline-block px-4 py-1.5 rounded-full bg-primary text-white text-xs font-bold uppercase tracking-wider animate-bounce",
										children: d.promoBadge
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
										className: "text-4xl md:text-6xl font-extrabold tracking-tight text-white whitespace-pre-line drop-shadow-md",
										children: d?.heroTitle || "Milky Man Touch"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xl md:text-2xl text-primary font-semibold drop-shadow-sm",
										children: d?.heroSubtitle
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-base md:text-lg text-gray-200 max-w-xl mx-auto leading-relaxed drop-shadow-sm",
										children: d?.heroDescription
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap justify-center gap-4 pt-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											asChild: true,
											size: "lg",
											className: "bg-primary hover:bg-primary/90 text-white font-semibold px-8 py-6 rounded-full shadow-lg transition-transform hover:scale-105",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
												to: "/products",
												children: [d?.buttonTextPrimary || "Get Started", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "ml-2 h-5 w-5" })]
											})
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											asChild: true,
											size: "lg",
											variant: "outline",
											className: "bg-white/10 hover:bg-white/20 text-white border-white/35 font-semibold px-8 py-6 rounded-full backdrop-blur-md transition-transform hover:scale-105",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
												to: "/distributors",
												children: d?.buttonTextSecondary || "Order Now"
											})
										})]
									})
								]
							})
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "relative z-20 bg-secondary/30 py-20 px-6 lg:px-10 border-y border-border/50",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mx-auto max-w-7xl",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-center max-w-3xl mx-auto space-y-4 mb-16",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider",
									children: "The D+ Quality Guarantee"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight",
									children: "Why Stores Trust D+ Milky Man"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-muted-foreground text-base sm:text-lg",
									children: "We combine dairy purity, express early morning logistics, and transparent technology to power your store's dairy supplies."
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-8 sm:grid-cols-2 lg:grid-cols-3 [perspective:1000px]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-card border border-border p-8 rounded-3xl shadow-soft card-3d-interactive group",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "h-12 w-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Leaf, { className: "h-6 w-6" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-display text-lg font-bold mb-2",
											children: "100% Organic Sourcing"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-muted-foreground text-sm leading-relaxed",
											children: "Directly sourced from verified pasture-raised cattle with zero adulteration, synthetic hormones, or chemical preservatives."
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-card border border-border p-8 rounded-3xl shadow-soft card-3d-interactive group",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "h-12 w-12 rounded-2xl bg-success/10 text-success flex items-center justify-center mb-6 group-hover:scale-110 transition-transform",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { className: "h-6 w-6" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-display text-lg font-bold mb-2",
											children: "Hygienically Processed"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-muted-foreground text-sm leading-relaxed",
											children: "Processed in our state-of-the-art pasteurization facilities under strict temperature controls, untouched by human hands."
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-card border border-border p-8 rounded-3xl shadow-soft card-3d-interactive group sm:col-span-2 lg:col-span-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "h-12 w-12 rounded-2xl bg-warning/15 text-warning flex items-center justify-center mb-6 group-hover:scale-110 transition-transform",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { className: "h-6 w-6" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-display text-lg font-bold mb-2",
											children: "Express Early Delivery"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-muted-foreground text-sm leading-relaxed",
											children: "Our dedicated cold-chain logistics network ensures fresh milk and dairy stock reaches your doorstep by 7:00 AM daily."
										})
									]
								})
							]
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "relative z-10 mx-auto max-w-7xl px-6 py-24 lg:px-10 w-full",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "ml-auto max-w-2xl rounded-3xl bg-white p-6 shadow-elevated ring-1 ring-border transition-transform duration-200 ease-out",
						style: { transform: `translateY(${Math.max(-50, Math.min(50, -scrollY * .05))}px)` },
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: dairy_products_default,
							alt: "D+ dairy product range: milk, ghee, paneer and curd",
							width: 1200,
							height: 912,
							loading: "lazy",
							className: "mx-auto w-full max-w-xl object-contain"
						})
					})
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PublicFooter, {})]
	});
}
//#endregion
export { Landing as component };
