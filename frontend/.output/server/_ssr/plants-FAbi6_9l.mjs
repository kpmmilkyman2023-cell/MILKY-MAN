import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-arrow+[...].mjs";
import { d as Sparkles, ht as Activity, m as Shield } from "../_libs/lucide-react.mjs";
import { t as getCmsContentFn } from "./cms-fns-DLQGejY1.mjs";
import { n as useQuery } from "../_libs/tanstack__react-query.mjs";
import { n as PublicHeader, t as PublicFooter } from "./public-footer-DV-vvV_G.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/plants-FAbi6_9l.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function PlantsPage() {
	const { data: content } = useQuery({
		queryKey: ["cmsContent"],
		queryFn: () => getCmsContentFn()
	});
	const [scrollY, setScrollY] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		const handleScroll = () => {
			setScrollY(window.scrollY);
		};
		window.addEventListener("scroll", handleScroll, { passive: true });
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);
	const d = content?.plants;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative min-h-screen overflow-hidden bg-white flex flex-col justify-between",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-y-0 left-0 hidden w-1/3 bg-gradient-hero lg:block pointer-events-none z-0 opacity-15",
				style: { clipPath: "ellipse(85% 110% at 20% 50%)" }
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-y-0 left-0 w-full bg-gradient-hero lg:hidden opacity-10 pointer-events-none z-0" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative z-10 flex-1 flex flex-col justify-between",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PublicHeader, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-16 px-6 lg:px-10 text-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "max-w-4xl mx-auto space-y-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "font-display text-4xl sm:text-5xl font-extrabold text-primary",
								children: d?.title ?? "Processing Plants"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-muted-foreground text-lg max-w-2xl mx-auto",
								children: d?.description ?? "How we process and package fresh dairy essentials."
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "bg-primary/5 py-12 px-6 lg:px-10 mb-16",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-3 bg-white p-6 rounded-2xl border border-border shadow-soft card-3d-reveal card-3d-interactive",
									style: { animationDelay: "0ms" },
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "mx-auto h-12 w-12 rounded-full bg-primary/10 text-primary flex items-center justify-center",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { className: "h-6 w-6" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-bold text-lg text-primary",
											children: "100% Sterile"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-muted-foreground text-sm",
											children: "Automated cleaning in place (CIP) processes."
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-3 bg-white p-6 rounded-2xl border border-border shadow-soft card-3d-reveal card-3d-interactive",
									style: { animationDelay: "150ms" },
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "mx-auto h-12 w-12 rounded-full bg-primary/10 text-primary flex items-center justify-center",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-6 w-6" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-bold text-lg text-primary",
											children: "Cold Chain Lock"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-muted-foreground text-sm",
											children: "Consistent 4°C temperature from plant to doorstep."
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-3 bg-white p-6 rounded-2xl border border-border shadow-soft card-3d-reveal card-3d-interactive",
									style: { animationDelay: "300ms" },
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "mx-auto h-12 w-12 rounded-full bg-primary/10 text-primary flex items-center justify-center",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, { className: "h-6 w-6" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-bold text-lg text-primary",
											children: "Hourly Testing"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-muted-foreground text-sm",
											children: "Rigorous quality checking on chemical & fat composition."
										})
									]
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "px-6 lg:px-10 max-w-6xl mx-auto mb-24 space-y-16",
						children: d?.facilities?.map((fac, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `flex flex-col md:flex-row gap-10 items-center ${idx % 2 === 1 ? "md:flex-row-reverse" : ""}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-full md:w-1/2 rounded-3xl overflow-hidden shadow-elevated h-72 sm:h-96 relative bg-secondary/30",
								style: { transform: `translateY(${(scrollY - 200) * .03 * (idx % 2 === 0 ? 1 : -1)}px)` },
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: fac.image,
									alt: fac.name,
									className: "w-full h-full object-cover"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "w-full md:w-1/2 space-y-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-xs font-semibold text-primary uppercase tracking-widest bg-primary/10 py-1 px-3 rounded-full",
										children: ["Plant #", idx + 1]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-display text-2xl sm:text-3xl font-bold text-primary",
										children: fac.name
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2 text-muted-foreground text-sm sm:text-base",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Location:" }),
											" ",
											fac.location
										] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Capacity:" }),
											" ",
											fac.capacity
										] })]
									})
								]
							})]
						}, fac.name))
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PublicFooter, {})
		]
	});
}
//#endregion
export { PlantsPage as component };
