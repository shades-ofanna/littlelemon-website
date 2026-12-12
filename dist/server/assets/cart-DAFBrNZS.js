import { a as LemonMark, c as getCartTotals, l as readFulfillment, o as useCart, s as DELIVERY_FEE, u as writeFulfillment } from "./router-kIyoYwgO.js";
import { r as formatPrice } from "./menu-Ea2FePw3.js";
import { n as contact, t as cdn } from "./site-D7ZZUSTx.js";
import { useEffect, useState } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
// src/routes/cart.tsx?tsr-split=component
function CartPage() {
	const { items, hydrated, count, updateQuantity, removeItem, clear } = useCart();
	const [fulfillment, setFulfillment] = useState("pickup");
	useEffect(() => {
		setFulfillment(readFulfillment());
	}, []);
	function handleFulfillmentChange(mode) {
		setFulfillment(mode);
		writeFulfillment(mode);
	}
	const totals = getCartTotals(items, fulfillment);
	return /* @__PURE__ */ jsxs("div", {
		className: "mx-auto max-w-6xl px-4 pt-12 sm:px-6 sm:pt-20",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "flex flex-wrap items-end justify-between gap-4",
			children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("p", {
				className: "rise rise-1 mb-3 text-sm font-bold tracking-[0.2em] text-terracotta uppercase",
				children: "Your order"
			}), /* @__PURE__ */ jsx("h1", {
				className: "font-display rise rise-2 text-4xl font-medium text-olive-900 sm:text-5xl",
				children: "Takeaway & delivery cart"
			})] }), hydrated && count > 0 && /* @__PURE__ */ jsx("button", {
				type: "button",
				onClick: clear,
				className: "text-sm font-semibold text-olive-500 underline decoration-olive-900/20 underline-offset-4 hover:text-terracotta",
				children: "Clear cart"
			})]
		}), !hydrated ? /* @__PURE__ */ jsx("div", {
			className: "mt-12 rounded-[2rem] bg-paper p-8 text-olive-700 sm:p-12",
			children: "Loading your cart…"
		}) : count === 0 ? /* @__PURE__ */ jsxs("div", {
			className: "mt-12 rounded-[2rem] bg-paper px-6 py-14 text-center sm:p-16",
			children: [
				/* @__PURE__ */ jsx(LemonMark, { className: "mx-auto mb-5 h-14 w-14" }),
				/* @__PURE__ */ jsx("h2", {
					className: "font-display text-3xl font-medium text-olive-900",
					children: "Your cart is empty"
				}),
				/* @__PURE__ */ jsx("p", {
					className: "mx-auto mt-3 max-w-md text-olive-700",
					children: "Add mezze, salads, wood-grilled mains, or our lemon olive-oil cake from the menu to start your order."
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "mt-8 flex flex-col justify-center gap-3 sm:flex-row",
					children: [/* @__PURE__ */ jsx("a", {
						href: "/menu",
						className: "rounded-full bg-olive-900 px-7 py-3.5 font-semibold text-cream transition hover:bg-olive-700",
						children: "Browse the menu"
					}), /* @__PURE__ */ jsx("a", {
						href: "/booking",
						className: "rounded-full border border-olive-900/20 px-7 py-3.5 font-semibold text-olive-900 hover:bg-cream",
						children: "Book a table instead"
					})]
				})
			]
		}) : /* @__PURE__ */ jsxs("div", {
			className: "mt-10 grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-start lg:gap-10",
			children: [/* @__PURE__ */ jsxs("section", {
				"aria-label": "Cart items",
				className: "space-y-4",
				children: [items.map((item) => /* @__PURE__ */ jsxs("article", {
					className: "flex flex-col gap-4 rounded-[1.5rem] border border-olive-900/10 bg-paper p-4 sm:flex-row sm:items-center sm:gap-5 sm:p-5",
					children: [/* @__PURE__ */ jsx("a", {
						href: `/menu/${item.slug}`,
						className: "aspect-[16/10] w-full shrink-0 overflow-hidden rounded-xl bg-olive-50 sm:aspect-square sm:h-24 sm:w-24",
						children: /* @__PURE__ */ jsx("img", {
							src: cdn(item.image, 400),
							alt: item.name,
							width: 400,
							height: 300,
							className: "h-full w-full object-cover"
						})
					}), /* @__PURE__ */ jsxs("div", {
						className: "min-w-0 flex-1",
						children: [
							/* @__PURE__ */ jsxs("div", {
								className: "flex items-baseline justify-between gap-3",
								children: [/* @__PURE__ */ jsx("h2", {
									className: "font-display text-xl font-medium text-olive-900",
									children: /* @__PURE__ */ jsx("a", {
										href: `/menu/${item.slug}`,
										className: "hover:text-terracotta",
										children: item.name
									})
								}), /* @__PURE__ */ jsx("span", {
									className: "shrink-0 font-semibold text-terracotta",
									children: formatPrice(item.price * item.quantity)
								})]
							}),
							/* @__PURE__ */ jsxs("p", {
								className: "mt-0.5 text-sm text-olive-500",
								children: [formatPrice(item.price), " each"]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "mt-4 flex flex-wrap items-center justify-between gap-3",
								children: [/* @__PURE__ */ jsxs("div", {
									className: "inline-flex items-center gap-1 rounded-full border border-olive-900/15 bg-white p-1",
									children: [
										/* @__PURE__ */ jsx("button", {
											type: "button",
											"aria-label": `Decrease quantity of ${item.name}`,
											onClick: () => updateQuantity(item.slug, item.quantity - 1),
											className: "flex h-9 w-9 items-center justify-center rounded-full text-base font-bold text-olive-900 hover:bg-olive-50",
											children: "−"
										}),
										/* @__PURE__ */ jsx("span", {
											className: "min-w-7 text-center text-sm font-semibold text-olive-900",
											children: item.quantity
										}),
										/* @__PURE__ */ jsx("button", {
											type: "button",
											"aria-label": `Increase quantity of ${item.name}`,
											onClick: () => updateQuantity(item.slug, item.quantity + 1),
											className: "flex h-9 w-9 items-center justify-center rounded-full text-base font-bold text-olive-900 hover:bg-olive-50",
											children: "+"
										})
									]
								}), /* @__PURE__ */ jsx("button", {
									type: "button",
									onClick: () => removeItem(item.slug),
									className: "min-h-[36px] text-sm font-semibold text-olive-500 underline decoration-olive-900/20 underline-offset-4 hover:text-terracotta",
									children: "Remove"
								})]
							})
						]
					})]
				}, item.slug)), /* @__PURE__ */ jsx("div", {
					className: "pt-2",
					children: /* @__PURE__ */ jsx("a", {
						href: "/menu",
						className: "inline-flex items-center gap-2 font-semibold text-olive-900 underline decoration-lemon decoration-2 underline-offset-8 hover:text-terracotta",
						children: "← Continue browsing menu"
					})
				})]
			}), /* @__PURE__ */ jsxs("aside", {
				className: "rounded-[2rem] bg-olive-900 p-6 text-cream sm:p-8",
				children: [
					/* @__PURE__ */ jsx("h2", {
						className: "font-display text-2xl font-medium",
						children: "Order summary"
					}),
					/* @__PURE__ */ jsx("div", {
						role: "radiogroup",
						"aria-label": "Order fulfillment",
						className: "mt-5 grid grid-cols-2 gap-2 rounded-full bg-white/10 p-1",
						children: [{
							id: "pickup",
							label: "Pickup (20m)"
						}, {
							id: "delivery",
							label: "Delivery"
						}].map((option) => /* @__PURE__ */ jsx("button", {
							type: "button",
							role: "radio",
							"aria-checked": fulfillment === option.id,
							onClick: () => handleFulfillmentChange(option.id),
							className: "min-h-[40px] rounded-full px-3 py-2 text-sm font-semibold transition aria-checked:bg-lemon aria-checked:text-olive-900",
							children: option.label
						}, option.id))
					}),
					/* @__PURE__ */ jsx("p", {
						className: "mt-4 text-sm text-olive-200",
						children: fulfillment === "pickup" ? `Ready in ~20 minutes at ${contact.street}, ${contact.city}.` : `Flat ${formatPrice(DELIVERY_FEE)} Chicago local courier delivery in 35–45 minutes.`
					}),
					/* @__PURE__ */ jsxs("dl", {
						className: "mt-6 space-y-3 border-t border-white/15 pt-5 text-sm",
						children: [
							/* @__PURE__ */ jsxs("div", {
								className: "flex justify-between text-olive-200",
								children: [/* @__PURE__ */ jsxs("dt", { children: [
									"Subtotal (",
									count,
									" ",
									count === 1 ? "item" : "items",
									")"
								] }), /* @__PURE__ */ jsx("dd", {
									className: "font-medium text-cream",
									children: formatPrice(totals.subtotal)
								})]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "flex justify-between text-olive-200",
								children: [/* @__PURE__ */ jsx("dt", { children: "Estimated Chicago tax" }), /* @__PURE__ */ jsx("dd", {
									className: "font-medium text-cream",
									children: formatPrice(totals.tax)
								})]
							}),
							fulfillment === "delivery" && /* @__PURE__ */ jsxs("div", {
								className: "flex justify-between text-olive-200",
								children: [/* @__PURE__ */ jsx("dt", { children: "Local delivery" }), /* @__PURE__ */ jsx("dd", {
									className: "font-medium text-cream",
									children: formatPrice(totals.deliveryFee)
								})]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "flex justify-between border-t border-white/15 pt-3 text-lg font-semibold text-lemon",
								children: [/* @__PURE__ */ jsx("dt", { children: "Total" }), /* @__PURE__ */ jsx("dd", { children: formatPrice(totals.total) })]
							})
						]
					}),
					/* @__PURE__ */ jsx("a", {
						href: "/checkout",
						className: "mt-7 block w-full rounded-full bg-lemon px-6 py-4 text-center font-semibold text-olive-900 transition hover:-translate-y-0.5 hover:bg-lemon-soft",
						children: "Proceed to checkout →"
					})
				]
			})]
		})]
	});
}
export { CartPage as component };
