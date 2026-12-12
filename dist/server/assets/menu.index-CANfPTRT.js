import { a as menu, o as tagLabels, r as formatPrice } from "./menu-Ea2FePw3.js";
import { t as cdn } from "./site-D7ZZUSTx.js";
import { o as useCart } from "./router-kIyoYwgO.js";
import { useState } from "react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
// src/routes/menu.index.tsx?tsr-split=component
var filters = [
	{
		id: "all",
		label: "Everything"
	},
	{
		id: "V",
		label: "Vegetarian"
	},
	{
		id: "VG",
		label: "Vegan"
	},
	{
		id: "GF",
		label: "Gluten-free"
	},
	{
		id: "Favorite",
		label: "House favorites"
	}
];
function MenuPage() {
	const [selectedSection, setSelectedSection] = useState("all");
	const [filter, setFilter] = useState("all");
	const { items: cartItems, hydrated, addItem, updateQuantity } = useCart();
	const quantityFor = (slug) => {
		if (!hydrated) return 0;
		return cartItems.find((entry) => entry.slug === slug)?.quantity ?? 0;
	};
	const handleAdd = (item) => {
		addItem({
			slug: item.slug,
			name: item.name,
			price: item.price,
			image: item.image
		});
	};
	const sections = menu.filter((section) => selectedSection === "all" || section.id === selectedSection).map((section) => ({
		...section,
		items: section.items.filter((item) => filter === "all" || item.tags?.includes(filter))
	})).filter((section) => section.items.length > 0);
	return /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsxs("section", {
			className: "relative overflow-hidden bg-olive-900 text-cream",
			children: [
				/* @__PURE__ */ jsx("img", {
					src: cdn("/img/grilled-fish.png", 1600),
					alt: "",
					className: "absolute inset-0 h-full w-full object-cover opacity-35"
				}),
				/* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-olive-900 to-olive-900/30" }),
				/* @__PURE__ */ jsxs("div", {
					className: "relative mx-auto max-w-6xl px-4 pt-16 pb-12 sm:px-6 sm:pt-24 sm:pb-16",
					children: [
						/* @__PURE__ */ jsx("p", {
							className: "rise rise-1 mb-3 text-sm font-bold tracking-[0.2em] text-lemon uppercase",
							children: "Menu"
						}),
						/* @__PURE__ */ jsx("h1", {
							className: "font-display rise rise-2 text-4xl font-medium sm:text-5xl md:text-6xl",
							children: "Made for sharing"
						}),
						/* @__PURE__ */ jsx("p", {
							className: "rise rise-3 mt-4 max-w-xl text-base text-olive-50/90 sm:mt-5 sm:text-lg",
							children: "Our menu changes with the market. Tap any dish to inspect ingredients and pairings, or add plates directly to your pickup or delivery cart."
						})
					]
				})
			]
		}),
		/* @__PURE__ */ jsx("div", {
			className: "sticky top-[65px] z-30 border-b border-olive-900/10 bg-cream/95 backdrop-blur-md",
			children: /* @__PURE__ */ jsxs("div", {
				className: "mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3 sm:px-6 lg:flex-row lg:items-center lg:justify-between",
				children: [/* @__PURE__ */ jsxs("div", {
					role: "group",
					"aria-label": "Filter by course",
					className: "-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-0.5",
					children: [/* @__PURE__ */ jsx("button", {
						type: "button",
						"aria-pressed": selectedSection === "all",
						onClick: () => setSelectedSection("all"),
						className: "min-h-[40px] shrink-0 rounded-full px-4 py-1.5 text-sm font-semibold text-olive-700 transition hover:bg-olive-50 hover:text-olive-900 aria-pressed:bg-lemon aria-pressed:text-olive-900",
						children: "All courses"
					}), menu.map((s) => /* @__PURE__ */ jsx("button", {
						type: "button",
						"aria-pressed": selectedSection === s.id,
						onClick: () => setSelectedSection(s.id),
						className: "min-h-[40px] shrink-0 rounded-full px-4 py-1.5 text-sm font-semibold text-olive-700 transition hover:bg-olive-50 hover:text-olive-900 aria-pressed:bg-lemon aria-pressed:text-olive-900",
						children: s.title
					}, s.id))]
				}), /* @__PURE__ */ jsx("div", {
					role: "group",
					"aria-label": "Filter by dietary preference",
					className: "-mx-1 flex gap-2 overflow-x-auto px-1 pb-0.5",
					children: filters.map((f) => /* @__PURE__ */ jsx("button", {
						type: "button",
						"aria-pressed": filter === f.id,
						onClick: () => setFilter(f.id),
						className: "min-h-[40px] shrink-0 rounded-full border border-olive-900/15 px-4 py-1.5 text-sm font-medium text-olive-700 transition hover:border-olive-900/40 aria-pressed:border-olive-900 aria-pressed:bg-olive-900 aria-pressed:text-cream",
						children: f.label
					}, f.id))
				})]
			})
		}),
		/* @__PURE__ */ jsxs("div", {
			className: "mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16",
			children: [
				sections.length === 0 && /* @__PURE__ */ jsxs("div", {
					className: "rounded-[1.5rem] bg-paper p-8 text-center text-olive-700 sm:p-12",
					children: [
						/* @__PURE__ */ jsx("p", {
							className: "font-display text-2xl text-olive-900",
							children: "No dishes match both filters"
						}),
						/* @__PURE__ */ jsx("p", {
							className: "mt-2",
							children: "Try resetting your dietary filter or viewing all courses."
						}),
						/* @__PURE__ */ jsx("button", {
							type: "button",
							onClick: () => {
								setSelectedSection("all");
								setFilter("all");
							},
							className: "mt-6 rounded-full bg-olive-900 px-6 py-3 text-sm font-semibold text-cream hover:bg-olive-700",
							children: "Show full menu"
						})
					]
				}),
				sections.map((section) => /* @__PURE__ */ jsx("section", {
					className: "border-b border-dashed border-olive-900/20 py-10 first:pt-0 last:border-none sm:py-12",
					children: /* @__PURE__ */ jsxs("div", {
						className: "grid gap-8 lg:grid-cols-[1fr_2.5fr] lg:gap-10",
						children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h2", {
							className: "font-display text-3xl font-medium text-olive-900 sm:text-4xl",
							children: section.title
						}), /* @__PURE__ */ jsx("p", {
							className: "mt-2 text-olive-500",
							children: section.blurb
						})] }), /* @__PURE__ */ jsx("ul", {
							className: "grid gap-6 sm:grid-cols-2",
							children: section.items.map((item) => {
								const qty = quantityFor(item.slug);
								return /* @__PURE__ */ jsxs("li", {
									className: "flex flex-col justify-between rounded-[1.5rem] border border-olive-900/10 bg-paper/70 p-4 transition hover:border-olive-900/25 hover:bg-paper sm:p-5",
									children: [/* @__PURE__ */ jsxs("div", { children: [
										/* @__PURE__ */ jsx("a", {
											href: `/menu/${item.slug}`,
											className: "group block aspect-[16/10] overflow-hidden rounded-xl bg-olive-50",
											children: /* @__PURE__ */ jsx("img", {
												src: cdn(item.image, 600),
												alt: item.imageAlt,
												loading: "lazy",
												width: 600,
												height: 375,
												className: "h-full w-full object-cover transition duration-500 group-hover:scale-105"
											})
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "mt-4 flex items-baseline gap-2.5",
											children: [
												/* @__PURE__ */ jsx("h3", {
													className: "font-display text-xl font-medium text-olive-900",
													children: /* @__PURE__ */ jsx("a", {
														href: `/menu/${item.slug}`,
														className: "hover:text-terracotta",
														children: item.name
													})
												}),
												/* @__PURE__ */ jsx("span", {
													"aria-hidden": "true",
													className: "flex-1 translate-y-[-4px] border-b border-dotted border-olive-900/30"
												}),
												/* @__PURE__ */ jsx("span", {
													className: "shrink-0 font-semibold text-terracotta",
													children: formatPrice(item.price)
												})
											]
										}),
										/* @__PURE__ */ jsx("p", {
											className: "mt-1.5 text-sm leading-relaxed text-olive-700 sm:text-base",
											children: item.description
										}),
										item.tags && item.tags.length > 0 && /* @__PURE__ */ jsx("ul", {
											className: "mt-3 flex flex-wrap gap-1.5",
											children: item.tags.map((tag) => /* @__PURE__ */ jsx("li", {
												className: tag === "Favorite" ? "rounded-full bg-lemon px-2.5 py-0.5 text-xs font-semibold text-olive-900" : "rounded-full bg-olive-50 px-2.5 py-0.5 text-xs font-semibold text-olive-700",
												children: tagLabels[tag]
											}, tag))
										})
									] }), /* @__PURE__ */ jsxs("div", {
										className: "mt-5 flex items-center justify-between gap-3 border-t border-olive-900/10 pt-4",
										children: [/* @__PURE__ */ jsx("a", {
											href: `/menu/${item.slug}`,
											className: "text-sm font-semibold text-olive-900 underline decoration-lemon decoration-2 underline-offset-4 hover:text-terracotta",
											children: "View details"
										}), qty > 0 ? /* @__PURE__ */ jsxs("div", {
											className: "inline-flex items-center gap-1 rounded-full bg-olive-900 p-1 text-cream",
											children: [
												/* @__PURE__ */ jsx("button", {
													type: "button",
													"aria-label": `Decrease quantity of ${item.name}`,
													onClick: () => updateQuantity(item.slug, qty - 1),
													className: "flex h-8 w-8 items-center justify-center rounded-full text-base font-bold hover:bg-white/15",
													children: "−"
												}),
												/* @__PURE__ */ jsx("span", {
													className: "min-w-6 text-center text-sm font-semibold",
													children: qty
												}),
												/* @__PURE__ */ jsx("button", {
													type: "button",
													"aria-label": `Increase quantity of ${item.name}`,
													onClick: () => updateQuantity(item.slug, qty + 1),
													className: "flex h-8 w-8 items-center justify-center rounded-full text-base font-bold hover:bg-white/15",
													children: "+"
												})
											]
										}) : /* @__PURE__ */ jsx("button", {
											type: "button",
											onClick: () => handleAdd(item),
											className: "min-h-[40px] rounded-full bg-olive-900 px-4 py-2 text-sm font-semibold text-cream transition hover:bg-olive-700",
											children: "Add to cart"
										})]
									})]
								}, item.slug);
							})
						})]
					})
				}, section.id)),
				/* @__PURE__ */ jsxs("div", {
					className: "mt-8 flex flex-col items-start justify-between gap-6 rounded-[1.5rem] bg-paper p-6 sm:p-8 md:flex-row md:items-center",
					children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h2", {
						className: "font-display text-2xl font-medium text-olive-900",
						children: "Dining with us tonight?"
					}), /* @__PURE__ */ jsx("p", {
						className: "mt-1 max-w-xl text-olive-700",
						children: "Planning a party or need a dish adapted for an allergy? Book a table online or reach out to our kitchen team."
					})] }), /* @__PURE__ */ jsxs("div", {
						className: "flex flex-wrap gap-3",
						children: [/* @__PURE__ */ jsx("a", {
							href: "/booking",
							className: "rounded-full bg-olive-900 px-6 py-3 font-semibold text-cream hover:bg-olive-700",
							children: "Book a table"
						}), /* @__PURE__ */ jsx("a", {
							href: "/contact",
							className: "rounded-full border border-olive-900/20 px-6 py-3 font-semibold text-olive-900 hover:bg-cream",
							children: "Contact the kitchen"
						})]
					})]
				})
			]
		})
	] });
}
export { MenuPage as component };
