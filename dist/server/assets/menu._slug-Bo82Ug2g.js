import { i as getRelatedMenuItems, o as tagLabels, r as formatPrice } from "./menu-Ea2FePw3.js";
import { t as cdn } from "./site-D7ZZUSTx.js";
import { o as useCart, r as Route } from "./router-kIyoYwgO.js";
import { useState } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
// src/routes/menu.$slug.tsx?tsr-split=component
function MenuDetailPage() {
	const item = Route.useLoaderData();
	const related = getRelatedMenuItems(item, 3);
	const { items: cartItems, hydrated, addItem } = useCart();
	const [quantity, setQuantity] = useState(1);
	const [justAdded, setJustAdded] = useState(false);
	const inCartQty = hydrated ? cartItems.find((entry) => entry.slug === item.slug)?.quantity ?? 0 : 0;
	function handleAddToCart() {
		addItem({
			slug: item.slug,
			name: item.name,
			price: item.price,
			image: item.image
		}, quantity);
		setJustAdded(true);
	}
	return /* @__PURE__ */ jsxs("div", {
		className: "mx-auto max-w-6xl px-4 pt-10 sm:px-6 sm:pt-16",
		children: [
			/* @__PURE__ */ jsx("a", {
				href: "/menu",
				className: "mb-8 inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-olive-700 hover:text-olive-900",
				children: "← Back to full menu"
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:items-start lg:gap-14",
				children: [/* @__PURE__ */ jsx("div", {
					className: "overflow-hidden rounded-[2rem] bg-paper",
					children: /* @__PURE__ */ jsx("img", {
						src: cdn(item.image, 1200),
						srcSet: `${cdn(item.image, 700)} 700w, ${cdn(item.image, 1200)} 1200w`,
						sizes: "(min-width: 1024px) 560px, 100vw",
						alt: item.imageAlt,
						width: 1200,
						height: 900,
						className: "aspect-[4/3] w-full object-cover"
					})
				}), /* @__PURE__ */ jsxs("div", { children: [
					/* @__PURE__ */ jsx("p", {
						className: "rise rise-1 text-sm font-bold tracking-[0.2em] text-terracotta uppercase",
						children: item.sectionTitle
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "rise rise-2 mt-2 flex flex-wrap items-baseline justify-between gap-4",
						children: [/* @__PURE__ */ jsx("h1", {
							className: "font-display text-4xl leading-tight font-medium text-olive-900 sm:text-5xl",
							children: item.name
						}), /* @__PURE__ */ jsx("span", {
							className: "font-display text-3xl font-medium text-terracotta",
							children: formatPrice(item.price)
						})]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "rise rise-3 mt-4 flex flex-wrap items-center gap-2",
						children: [/* @__PURE__ */ jsxs("span", {
							className: "rounded-full border border-olive-900/15 bg-paper px-3 py-1 text-xs font-semibold text-olive-700",
							children: ["Prep time: ", item.prepTime]
						}), item.tags?.map((tag) => /* @__PURE__ */ jsx("span", {
							className: tag === "Favorite" ? "rounded-full bg-lemon px-3 py-1 text-xs font-semibold text-olive-900" : "rounded-full bg-olive-50 px-3 py-1 text-xs font-semibold text-olive-700",
							children: tagLabels[tag]
						}, tag))]
					}),
					/* @__PURE__ */ jsx("p", {
						className: "rise rise-4 mt-6 text-lg leading-relaxed text-olive-700",
						children: item.story
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "mt-8 rounded-[1.5rem] bg-paper p-5 sm:p-6",
						children: [/* @__PURE__ */ jsxs("div", {
							className: "flex flex-col gap-4 sm:flex-row sm:items-center",
							children: [/* @__PURE__ */ jsxs("div", {
								className: "flex items-center justify-between gap-4 sm:justify-start",
								children: [/* @__PURE__ */ jsx("span", {
									className: "text-sm font-semibold text-olive-900",
									children: "Quantity"
								}), /* @__PURE__ */ jsxs("div", {
									className: "inline-flex items-center gap-1 rounded-full border border-olive-900/15 bg-white p-1",
									children: [
										/* @__PURE__ */ jsx("button", {
											type: "button",
											"aria-label": "Decrease quantity",
											onClick: () => {
												setJustAdded(false);
												setQuantity((q) => Math.max(1, q - 1));
											},
											className: "flex h-10 w-10 items-center justify-center rounded-full text-lg font-semibold text-olive-900 hover:bg-olive-50",
											children: "−"
										}),
										/* @__PURE__ */ jsx("span", {
											className: "min-w-8 text-center font-semibold text-olive-900",
											children: quantity
										}),
										/* @__PURE__ */ jsx("button", {
											type: "button",
											"aria-label": "Increase quantity",
											onClick: () => {
												setJustAdded(false);
												setQuantity((q) => Math.min(20, q + 1));
											},
											className: "flex h-10 w-10 items-center justify-center rounded-full text-lg font-semibold text-olive-900 hover:bg-olive-50",
											children: "+"
										})
									]
								})]
							}), /* @__PURE__ */ jsxs("button", {
								type: "button",
								onClick: handleAddToCart,
								className: "min-h-[48px] flex-1 rounded-full bg-olive-900 px-6 py-3 font-semibold text-cream transition hover:-translate-y-0.5 hover:bg-olive-700",
								children: ["Add to cart · ", formatPrice(item.price * quantity)]
							})]
						}), (justAdded || inCartQty > 0) && /* @__PURE__ */ jsxs("div", {
							className: "mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-lemon-soft px-4 py-3 text-sm font-medium text-olive-900",
							children: [/* @__PURE__ */ jsx("span", { children: justAdded ? `Added ${quantity} × ${item.name} to your cart.` : `Currently in your cart: ${inCartQty}.` }), /* @__PURE__ */ jsx("a", {
								href: "/cart",
								className: "font-semibold underline decoration-olive-900/60 underline-offset-4 hover:text-terracotta",
								children: "View cart & checkout →"
							})]
						})]
					}),
					/* @__PURE__ */ jsxs("dl", {
						className: "mt-8 space-y-6 border-t border-olive-900/15 pt-8",
						children: [
							/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("dt", {
								className: "text-xs font-bold tracking-[0.2em] text-terracotta uppercase",
								children: "Key ingredients"
							}), /* @__PURE__ */ jsx("dd", {
								className: "mt-2.5 flex flex-wrap gap-2",
								children: item.ingredients.map((ingredient) => /* @__PURE__ */ jsx("span", {
									className: "rounded-full border border-olive-900/10 bg-white/70 px-3 py-1 text-sm text-olive-700",
									children: ingredient
								}, ingredient))
							})] }),
							item.allergens && item.allergens.length > 0 && /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("dt", {
								className: "text-xs font-bold tracking-[0.2em] text-terracotta uppercase",
								children: "Allergens"
							}), /* @__PURE__ */ jsxs("dd", {
								className: "mt-1.5 text-sm text-olive-700",
								children: [
									"Contains: ",
									item.allergens.join(", "),
									". Let our kitchen know of any allergies when ordering or booking."
								]
							})] }),
							item.pairing && /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("dt", {
								className: "text-xs font-bold tracking-[0.2em] text-terracotta uppercase",
								children: "Kitchen pairing"
							}), /* @__PURE__ */ jsx("dd", {
								className: "mt-1.5 text-olive-700",
								children: item.pairing
							})] })
						]
					})
				] })]
			}),
			related.length > 0 && /* @__PURE__ */ jsxs("section", {
				className: "mt-20 border-t border-olive-900/15 pt-14",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "flex flex-wrap items-end justify-between gap-4",
					children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("p", {
						className: "text-xs font-bold tracking-[0.2em] text-terracotta uppercase",
						children: "From the kitchen"
					}), /* @__PURE__ */ jsx("h2", {
						className: "font-display mt-2 text-3xl font-medium text-olive-900",
						children: "Pair it with"
					})] }), /* @__PURE__ */ jsx("a", {
						href: "/menu",
						className: "font-semibold text-olive-900 underline decoration-lemon decoration-2 underline-offset-8",
						children: "See all dishes →"
					})]
				}), /* @__PURE__ */ jsx("div", {
					className: "mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3",
					children: related.map((other) => /* @__PURE__ */ jsxs("a", {
						href: `/menu/${other.slug}`,
						className: "group overflow-hidden rounded-[1.5rem] bg-paper transition hover:-translate-y-1 hover:shadow-lg hover:shadow-olive-900/10",
						children: [/* @__PURE__ */ jsx("div", {
							className: "aspect-[4/3] overflow-hidden",
							children: /* @__PURE__ */ jsx("img", {
								src: cdn(other.image, 600),
								alt: other.imageAlt,
								loading: "lazy",
								width: 600,
								height: 450,
								className: "h-full w-full object-cover transition duration-500 group-hover:scale-105"
							})
						}), /* @__PURE__ */ jsxs("div", {
							className: "p-5",
							children: [/* @__PURE__ */ jsxs("div", {
								className: "flex items-baseline justify-between gap-3",
								children: [/* @__PURE__ */ jsx("h3", {
									className: "font-display text-xl font-medium text-olive-900 group-hover:text-terracotta",
									children: other.name
								}), /* @__PURE__ */ jsx("span", {
									className: "font-semibold text-terracotta",
									children: formatPrice(other.price)
								})]
							}), /* @__PURE__ */ jsx("p", {
								className: "mt-1.5 text-sm text-olive-700",
								children: other.description
							})]
						})]
					}, other.slug))
				})]
			})
		]
	});
}
export { MenuDetailPage as component };
