import { a as navLinks, c as siteTagline, i as hours, n as contact, o as siteDescription, r as footerLinks, s as siteName } from "./site-D7ZZUSTx.js";
import { n as findMenuItem, r as formatPrice } from "./menu-Ea2FePw3.js";
import { a as allPosts_default, t as findPost } from "./blog-BbjH2GjG.js";
import { useEffect, useState } from "react";
import { HeadContent, Scripts, createFileRoute, createRootRoute, createRouter, lazyRouteComponent, useRouterState } from "@tanstack/react-router";
import { jsx, jsxs } from "react/jsx-runtime";
import { z } from "zod";
// \0rolldown/runtime.js
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
// src/lib/cart.ts
var CART_STORAGE_KEY = "little-lemon-cart-v1";
var FULFILLMENT_STORAGE_KEY = "little-lemon-fulfillment-v1";
var CART_UPDATED_EVENT = "little-lemon:cart-updated";
var TAX_RATE = .1025;
var DELIVERY_FEE = 4.99;
var cartItemSchema = z.object({
	slug: z.string().min(1),
	name: z.string().min(1),
	price: z.number().nonnegative(),
	image: z.string().min(1),
	quantity: z.number().int().positive()
});
var cartSchema = z.array(cartItemSchema);
function parseCart(raw) {
	if (!raw) return [];
	try {
		const parsed = cartSchema.safeParse(JSON.parse(raw));
		return parsed.success ? parsed.data : [];
	} catch {
		return [];
	}
}
function readCart() {
	if (typeof window === "undefined") return [];
	return parseCart(window.localStorage.getItem(CART_STORAGE_KEY));
}
function writeCart(items) {
	if (typeof window === "undefined") return;
	window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
	window.dispatchEvent(new CustomEvent(CART_UPDATED_EVENT));
}
function addItemToCartList(items, item, quantity = 1) {
	const safeQty = Math.max(1, Math.floor(quantity));
	if (items.find((entry) => entry.slug === item.slug)) return items.map((entry) => entry.slug === item.slug ? {
		...entry,
		quantity: entry.quantity + safeQty
	} : entry);
	return [...items, {
		...item,
		quantity: safeQty
	}];
}
function updateItemQuantityInList(items, slug, quantity) {
	const safeQty = Math.floor(quantity);
	if (safeQty <= 0) return items.filter((entry) => entry.slug !== slug);
	return items.map((entry) => entry.slug === slug ? {
		...entry,
		quantity: safeQty
	} : entry);
}
function addToCart(item, quantity = 1) {
	const next = addItemToCartList(readCart(), item, quantity);
	writeCart(next);
	return next;
}
function updateCartQuantity(slug, quantity) {
	const next = updateItemQuantityInList(readCart(), slug, quantity);
	writeCart(next);
	return next;
}
function removeFromCart(slug) {
	const next = readCart().filter((entry) => entry.slug !== slug);
	writeCart(next);
	return next;
}
function clearCart() {
	writeCart([]);
	return [];
}
function readFulfillment() {
	if (typeof window === "undefined") return "pickup";
	return window.localStorage.getItem("little-lemon-fulfillment-v1") === "delivery" ? "delivery" : "pickup";
}
function writeFulfillment(mode) {
	if (typeof window === "undefined") return;
	window.localStorage.setItem(FULFILLMENT_STORAGE_KEY, mode);
}
function getCartCount(items) {
	return items.reduce((sum, item) => sum + item.quantity, 0);
}
function getCartTotals(items, fulfillment = "pickup") {
	const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
	const tax = Math.round(subtotal * TAX_RATE * 100) / 100;
	const deliveryFee = fulfillment === "delivery" && subtotal > 0 ? DELIVERY_FEE : 0;
	const total = Math.round((subtotal + tax + deliveryFee) * 100) / 100;
	return {
		subtotal: Math.round(subtotal * 100) / 100,
		tax,
		deliveryFee,
		total
	};
}
// src/lib/use-cart.ts
function useCart() {
	const [items, setItems] = useState([]);
	const [hydrated, setHydrated] = useState(false);
	useEffect(() => {
		const sync = () => setItems(readCart());
		sync();
		setHydrated(true);
		const onStorage = (event) => {
			if (event.key === "little-lemon-cart-v1") sync();
		};
		window.addEventListener(CART_UPDATED_EVENT, sync);
		window.addEventListener("storage", onStorage);
		return () => {
			window.removeEventListener(CART_UPDATED_EVENT, sync);
			window.removeEventListener("storage", onStorage);
		};
	}, []);
	return {
		items,
		hydrated,
		count: getCartCount(items),
		addItem: addToCart,
		updateQuantity: updateCartQuantity,
		removeItem: removeFromCart,
		clear: clearCart
	};
}
// src/components/lemon-mark.tsx
function LemonMark({ className = "h-9 w-9" }) {
	return /* @__PURE__ */ jsxs("svg", {
		viewBox: "0 0 48 48",
		className,
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ jsx("path", {
				d: "M24 6c-3 0-5 1.6-6.4 3.4C11 10.6 6 16.8 6 24.6 6 33.6 13.8 42 24 42s18-8.4 18-17.4c0-7.8-5-14-11.6-15.2C29 7.6 27 6 24 6Z",
				fill: "var(--color-lemon)"
			}),
			/* @__PURE__ */ jsx("path", {
				d: "M24 6c1.4-2.6 4.6-4 8.6-3.2-.8 3.6-3.6 5.8-7.4 5.6",
				fill: "var(--color-olive-500)"
			}),
			/* @__PURE__ */ jsx("path", {
				d: "M15 22c1.6-4.4 5-7 9-7.6",
				stroke: "#fff",
				strokeOpacity: ".7",
				strokeWidth: "2.4",
				strokeLinecap: "round",
				fill: "none"
			})
		]
	});
}
// src/components/mobile-cart-bar.tsx
function MobileCartBar() {
	const { items, hydrated, count } = useCart();
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	if (!hydrated || count === 0 || pathname === "/cart" || pathname === "/checkout") return null;
	const { subtotal } = getCartTotals(items);
	return /* @__PURE__ */ jsx("div", {
		className: "pointer-events-none fixed inset-x-0 bottom-3 z-40 px-4 md:hidden",
		children: /* @__PURE__ */ jsxs("a", {
			href: "/cart",
			className: "pointer-events-auto mx-auto flex max-w-md items-center justify-between gap-4 rounded-full bg-olive-900 px-5 py-3.5 text-cream shadow-xl shadow-olive-900/25 ring-1 ring-white/10 transition active:scale-[0.99]",
			children: [/* @__PURE__ */ jsxs("span", {
				className: "flex items-center gap-2.5 text-sm font-semibold",
				children: [/* @__PURE__ */ jsx("span", {
					className: "inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-lemon px-1.5 text-xs font-bold text-olive-900",
					children: count
				}), /* @__PURE__ */ jsx("span", { children: count === 1 ? "1 item in cart" : `${count} items in cart` })]
			}), /* @__PURE__ */ jsxs("span", {
				className: "text-sm font-semibold text-lemon",
				children: [formatPrice(subtotal), " · View cart →"]
			})]
		})
	});
}
// src/routes/__root.tsx
function isActivePath(pathname, href) {
	if (href === "/") return pathname === "/";
	return pathname === href || pathname.startsWith(`${href}/`);
}
var Route$10 = createRootRoute({
	notFoundComponent: () => /* @__PURE__ */ jsxs("div", {
		className: "mx-auto max-w-2xl px-4 py-24 text-center sm:px-6 sm:py-28",
		children: [
			/* @__PURE__ */ jsx(LemonMark, { className: "mx-auto mb-6 h-16 w-16" }),
			/* @__PURE__ */ jsx("h1", {
				className: "font-display mb-4 text-4xl text-olive-900",
				children: "This table isn’t set"
			}),
			/* @__PURE__ */ jsx("p", {
				className: "mb-8 text-olive-700",
				children: "We couldn’t find the page you were looking for."
			}),
			/* @__PURE__ */ jsx("a", {
				href: "/",
				className: "inline-block rounded-full bg-olive-900 px-6 py-3 font-semibold text-cream hover:bg-olive-700",
				children: "Back to Little Lemon"
			})
		]
	}),
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: `${siteName} | ${siteTagline}` },
			{
				name: "description",
				content: siteDescription
			},
			{
				name: "theme-color",
				content: "#262d1a"
			},
			{
				property: "og:title",
				content: siteName
			},
			{
				property: "og:description",
				content: siteDescription
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				property: "og:image",
				content: "/img/hero.png"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700&family=Fraunces:ital,opsz,wght@0,9..144,300..700;1,9..144,300..700&display=swap"
			}
		]
	}),
	shellComponent: RootDocument
});
function RootDocument({ children }) {
	return /* @__PURE__ */ jsxs("html", {
		lang: "en",
		children: [/* @__PURE__ */ jsx("head", { children: /* @__PURE__ */ jsx(HeadContent, {}) }), /* @__PURE__ */ jsxs("body", {
			className: "flex min-h-screen flex-col",
			children: [
				/* @__PURE__ */ jsx("button", {
					type: "button",
					onClick: () => document.getElementById("main-content")?.focus(),
					className: "sr-only z-50 rounded bg-lemon px-4 py-2 font-semibold text-olive-900 focus:not-sr-only focus:fixed focus:top-3 focus:left-3",
					children: "Skip to content"
				}),
				/* @__PURE__ */ jsx(SiteHeader, {}),
				/* @__PURE__ */ jsx("main", {
					id: "main-content",
					tabIndex: -1,
					className: "flex-1 outline-none",
					children
				}),
				/* @__PURE__ */ jsx(SiteFooter, {}),
				/* @__PURE__ */ jsx(MobileCartBar, {}),
				/* @__PURE__ */ jsx(Scripts, {})
			]
		})]
	});
}
function CartIcon() {
	return /* @__PURE__ */ jsxs("svg", {
		viewBox: "0 0 24 24",
		className: "h-5 w-5",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "1.9",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ jsx("path", { d: "M6 6h15l-1.5 9h-12z" }),
			/* @__PURE__ */ jsx("path", { d: "M6 6 5 3H2" }),
			/* @__PURE__ */ jsx("circle", {
				cx: "9.5",
				cy: "20",
				r: "1.25"
			}),
			/* @__PURE__ */ jsx("circle", {
				cx: "17.5",
				cy: "20",
				r: "1.25"
			})
		]
	});
}
function SiteHeader() {
	const [open, setOpen] = useState(false);
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	const { hydrated, count } = useCart();
	return /* @__PURE__ */ jsxs("header", {
		className: "sticky top-0 z-40 border-b border-olive-900/10 bg-cream/90 backdrop-blur-md",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6",
			children: [
				/* @__PURE__ */ jsxs("a", {
					href: "/",
					className: "flex items-center gap-2.5",
					onClick: () => setOpen(false),
					children: [/* @__PURE__ */ jsx(LemonMark, { className: "h-8 w-8 sm:h-9 sm:w-9" }), /* @__PURE__ */ jsxs("span", {
						className: "leading-none",
						children: [/* @__PURE__ */ jsx("span", {
							className: "font-display block text-xl font-semibold tracking-tight text-olive-900 sm:text-2xl",
							children: "Little Lemon"
						}), /* @__PURE__ */ jsx("span", {
							className: "block text-[0.65rem] font-semibold tracking-[0.22em] text-olive-500 uppercase",
							children: "Chicago"
						})]
					})]
				}),
				/* @__PURE__ */ jsxs("nav", {
					"aria-label": "Main",
					className: "hidden items-center gap-1 lg:flex",
					children: [
						navLinks.map((link) => {
							const active = isActivePath(pathname, link.href);
							return /* @__PURE__ */ jsx("a", {
								href: link.href,
								"aria-current": active ? "page" : void 0,
								className: "rounded-full px-3.5 py-2 text-[0.95rem] font-medium text-olive-700 transition-colors hover:bg-olive-50 hover:text-olive-900 aria-[current=page]:text-olive-900 aria-[current=page]:underline aria-[current=page]:decoration-lemon aria-[current=page]:decoration-[3px] aria-[current=page]:underline-offset-8",
								children: link.label
							}, link.href);
						}),
						/* @__PURE__ */ jsxs("a", {
							href: "/cart",
							"aria-current": isActivePath(pathname, "/cart") ? "page" : void 0,
							className: "ml-2 inline-flex items-center gap-2 rounded-full border border-olive-900/15 bg-white/80 px-4 py-2 text-[0.9rem] font-semibold text-olive-900 transition hover:border-olive-900/40 hover:bg-white aria-[current=page]:border-olive-900 aria-[current=page]:bg-olive-50",
							children: [
								/* @__PURE__ */ jsx(CartIcon, {}),
								/* @__PURE__ */ jsx("span", { children: "Cart" }),
								hydrated && count > 0 && /* @__PURE__ */ jsx("span", {
									className: "inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-lemon px-1.5 text-xs font-bold text-olive-900",
									children: count
								})
							]
						}),
						/* @__PURE__ */ jsx("a", {
							href: "/booking",
							className: "ml-2 rounded-full bg-olive-900 px-5 py-2.5 text-[0.95rem] font-semibold text-cream transition hover:-translate-y-0.5 hover:bg-olive-700",
							children: "Reserve a table"
						})
					]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "flex items-center gap-2 lg:hidden",
					children: [/* @__PURE__ */ jsxs("a", {
						href: "/cart",
						"aria-label": hydrated && count > 0 ? `Cart (${count} items)` : "Cart",
						className: "relative inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-full border border-olive-900/15 bg-white/80 px-3 text-sm font-semibold text-olive-900",
						children: [/* @__PURE__ */ jsx(CartIcon, {}), hydrated && count > 0 && /* @__PURE__ */ jsx("span", {
							className: "inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-lemon px-1.5 text-xs font-bold text-olive-900",
							children: count
						})]
					}), /* @__PURE__ */ jsx("button", {
						type: "button",
						className: "inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full p-2 text-olive-900 hover:bg-olive-50",
						"aria-expanded": open,
						"aria-controls": "mobile-nav",
						"aria-label": open ? "Close menu" : "Open menu",
						onClick: () => setOpen((v) => !v),
						children: /* @__PURE__ */ jsx("svg", {
							viewBox: "0 0 24 24",
							className: "h-7 w-7",
							"aria-hidden": "true",
							children: open ? /* @__PURE__ */ jsx("path", {
								d: "M6 6l12 12M18 6L6 18",
								stroke: "currentColor",
								strokeWidth: "2",
								strokeLinecap: "round"
							}) : /* @__PURE__ */ jsx("path", {
								d: "M4 7h16M4 12h16M4 17h10",
								stroke: "currentColor",
								strokeWidth: "2",
								strokeLinecap: "round"
							})
						})
					})]
				})
			]
		}), open && /* @__PURE__ */ jsxs("nav", {
			id: "mobile-nav",
			"aria-label": "Mobile",
			className: "border-t border-olive-900/10 bg-cream px-4 pt-2 pb-6 sm:px-6 lg:hidden",
			children: [
				navLinks.map((link) => {
					const active = isActivePath(pathname, link.href);
					return /* @__PURE__ */ jsx("a", {
						href: link.href,
						"aria-current": active ? "page" : void 0,
						onClick: () => setOpen(false),
						className: "font-display block border-b border-olive-900/10 py-3.5 text-2xl text-olive-900 aria-[current=page]:text-terracotta",
						children: link.label
					}, link.href);
				}),
				/* @__PURE__ */ jsxs("a", {
					href: "/cart",
					"aria-current": isActivePath(pathname, "/cart") ? "page" : void 0,
					onClick: () => setOpen(false),
					className: "font-display flex items-center justify-between border-b border-olive-900/10 py-3.5 text-2xl text-olive-900 aria-[current=page]:text-terracotta",
					children: [/* @__PURE__ */ jsx("span", { children: "Cart" }), hydrated && count > 0 && /* @__PURE__ */ jsxs("span", {
						className: "rounded-full bg-lemon px-3 py-0.5 font-sans text-sm font-bold text-olive-900",
						children: [
							count,
							" ",
							count === 1 ? "item" : "items"
						]
					})]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "mt-5 grid gap-3 sm:grid-cols-2",
					children: [/* @__PURE__ */ jsx("a", {
						href: "/booking",
						onClick: () => setOpen(false),
						className: "block rounded-full bg-olive-900 px-5 py-3.5 text-center font-semibold text-cream",
						children: "Reserve a table"
					}), /* @__PURE__ */ jsxs("a", {
						href: contact.phoneHref,
						className: "block rounded-full border border-olive-900/20 px-5 py-3.5 text-center font-semibold text-olive-900",
						children: ["Call ", contact.phone]
					})]
				})
			]
		})]
	});
}
function SiteFooter() {
	return /* @__PURE__ */ jsxs("footer", {
		className: "mt-20 bg-olive-900 pb-20 text-olive-50 md:mt-24 md:pb-0",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:gap-12 lg:py-16",
			children: [
				/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("div", {
					className: "flex items-center gap-2.5",
					children: [/* @__PURE__ */ jsx(LemonMark, { className: "h-10 w-10" }), /* @__PURE__ */ jsx("span", {
						className: "font-display text-3xl font-semibold",
						children: "Little Lemon"
					})]
				}), /* @__PURE__ */ jsx("p", {
					className: "mt-4 max-w-xs text-olive-200",
					children: "A family-owned Mediterranean kitchen, cooking with the seasons since 2015."
				})] }),
				/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h2", {
					className: "mb-4 text-xs font-bold tracking-[0.2em] text-lemon uppercase",
					children: "Explore"
				}), /* @__PURE__ */ jsx("ul", {
					className: "space-y-1.5",
					children: footerLinks.map((link) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", {
						href: link.href,
						className: "inline-block py-1 text-olive-50 hover:text-lemon",
						children: link.label
					}) }, link.href))
				})] }),
				/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h2", {
					className: "mb-4 text-xs font-bold tracking-[0.2em] text-lemon uppercase",
					children: "Visit"
				}), /* @__PURE__ */ jsxs("address", {
					className: "space-y-1 text-olive-200 not-italic",
					children: [
						/* @__PURE__ */ jsx("p", { children: contact.street }),
						/* @__PURE__ */ jsx("p", { children: contact.city }),
						/* @__PURE__ */ jsx("p", {
							className: "pt-2",
							children: /* @__PURE__ */ jsx("a", {
								href: contact.phoneHref,
								className: "hover:text-lemon",
								children: contact.phone
							})
						}),
						/* @__PURE__ */ jsx("p", { children: /* @__PURE__ */ jsx("a", {
							href: `mailto:${contact.email}`,
							className: "hover:text-lemon",
							children: contact.email
						}) })
					]
				})] }),
				/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h2", {
					className: "mb-4 text-xs font-bold tracking-[0.2em] text-lemon uppercase",
					children: "Hours"
				}), /* @__PURE__ */ jsx("ul", {
					className: "space-y-2 text-sm text-olive-200",
					children: hours.map((h) => /* @__PURE__ */ jsxs("li", { children: [/* @__PURE__ */ jsx("span", {
						className: "block font-semibold text-olive-50",
						children: h.days
					}), h.time] }, h.days))
				})] })
			]
		}), /* @__PURE__ */ jsx("div", {
			className: "border-t border-white/10",
			children: /* @__PURE__ */ jsxs("p", {
				className: "mx-auto max-w-6xl px-4 py-6 text-sm text-olive-200 sm:px-6",
				children: [
					"© ",
					(/* @__PURE__ */ new Date()).getFullYear(),
					" Little Lemon Restaurant. Made with lemons in Chicago."
				]
			})
		})]
	});
}
// src/routes/index.tsx
var $$splitComponentImporter$9 = () => import("./routes-DIdYJv37.js");
var Route$9 = createFileRoute("/")({ component: lazyRouteComponent($$splitComponentImporter$9, "component") });
// src/routes/blog.tsx
var $$splitComponentImporter$8 = () => import("./blog-3MNyWyQ9.js");
var Route$8 = createFileRoute("/blog")({
	head: () => ({ meta: [{ title: `Journal | ${siteName}` }, {
		name: "description",
		content: "Recipes, people and stories from the Little Lemon kitchen in Chicago."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
// src/routes/booking.tsx
var $$splitComponentImporter$7 = () => import("./booking-DaQu96c5.js");
var Route$7 = createFileRoute("/booking")({
	head: () => ({ meta: [{ title: `Book a table | ${siteName}` }, {
		name: "description",
		content: "Reserve a table in the dining room, sunlit patio, or chef’s counter at Little Lemon in Chicago."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
// src/routes/cart.tsx
var $$splitComponentImporter$6 = () => import("./cart-DAFBrNZS.js");
var Route$6 = createFileRoute("/cart")({
	head: () => ({ meta: [{ title: `Cart | ${siteName}` }, {
		name: "description",
		content: "Review your Little Lemon takeaway or delivery order before checkout."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
// src/routes/checkout.tsx
var $$splitComponentImporter$5 = () => import("./checkout-Jm4iT-Pz.js");
var Route$5 = createFileRoute("/checkout")({
	head: () => ({ meta: [{ title: `Checkout | ${siteName}` }, {
		name: "description",
		content: "Complete your Little Lemon takeaway or delivery demo order."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
// src/routes/contact.tsx
var $$splitComponentImporter$4 = () => import("./contact-CROX66Hj.js");
var Route$4 = createFileRoute("/contact")({
	head: () => ({ meta: [{ title: `Contact | ${siteName}` }, {
		name: "description",
		content: "Get in touch with Little Lemon in Chicago for private events, catering, press, and general inquiries."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
// src/routes/category.$category.tsx
var $$splitComponentImporter$3 = () => import("./category._category-MDHz0R9R.js");
var Route$3 = createFileRoute("/category/$category")({
	component: lazyRouteComponent($$splitComponentImporter$3, "component"),
	loader: async ({ params }) => {
		const category = params.category;
		return {
			category,
			posts: allPosts_default.filter((post) => post.categories.includes(category))
		};
	},
	head: ({ loaderData }) => ({ meta: [{ title: `${loaderData?.category ?? "Category"} | ${siteName}` }, {
		name: "description",
		content: `Little Lemon journal stories filed under ${loaderData?.category ?? "this category"}.`
	}] })
});
// src/routes/menu.index.tsx
var $$splitComponentImporter$2 = () => import("./menu.index-CANfPTRT.js");
var Route$2 = createFileRoute("/menu/")({
	head: () => ({ meta: [{ title: `Menu | ${siteName}` }, {
		name: "description",
		content: "Starters, salads, grilled mains, desserts and drinks at Little Lemon, a Mediterranean restaurant in Chicago."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
// src/routes/menu.$slug.tsx
var $$splitComponentImporter$1 = () => import("./menu._slug-Bo82Ug2g.js");
var Route$1 = createFileRoute("/menu/$slug")({
	loader: async ({ params }) => {
		return findMenuItem(params.slug);
	},
	head: ({ loaderData: item }) => ({ meta: item ? [
		{ title: `${item.name} | Menu | ${siteName}` },
		{
			name: "description",
			content: item.story
		},
		{
			property: "og:title",
			content: `${item.name} | ${siteName}`
		},
		{
			property: "og:description",
			content: item.description
		},
		{
			property: "og:image",
			content: item.image
		}
	] : [] }),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
// src/routes/posts.$slug.tsx
var $$splitComponentImporter = () => import("./posts._slug-K1C8EfrB.js");
var Route = createFileRoute("/posts/$slug")({
	loader: async ({ params }) => {
		return findPost(allPosts_default, params.slug);
	},
	head: ({ loaderData: post }) => ({ meta: post ? [
		{ title: `${post.title} | ${siteName}` },
		{
			name: "description",
			content: post.summary
		},
		{
			property: "og:title",
			content: post.title
		},
		{
			property: "og:description",
			content: post.summary
		},
		{
			property: "og:type",
			content: "article"
		},
		...post.image ? [{
			property: "og:image",
			content: post.image
		}] : [],
		{
			property: "article:published_time",
			content: `${post.date}T00:00:00Z`
		},
		...post.categories.map((category) => ({
			property: "article:tag",
			content: category
		}))
	] : [] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
// src/routeTree.gen.ts
var IndexRoute = Route$9.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$10
});
var BlogRoute = Route$8.update({
	id: "/blog",
	path: "/blog",
	getParentRoute: () => Route$10
});
var BookingRoute = Route$7.update({
	id: "/booking",
	path: "/booking",
	getParentRoute: () => Route$10
});
var CartRoute = Route$6.update({
	id: "/cart",
	path: "/cart",
	getParentRoute: () => Route$10
});
var CheckoutRoute = Route$5.update({
	id: "/checkout",
	path: "/checkout",
	getParentRoute: () => Route$10
});
var ContactRoute = Route$4.update({
	id: "/contact",
	path: "/contact",
	getParentRoute: () => Route$10
});
var CategoryCategoryRoute = Route$3.update({
	id: "/category/$category",
	path: "/category/$category",
	getParentRoute: () => Route$10
});
var MenuIndexRoute = Route$2.update({
	id: "/menu/",
	path: "/menu/",
	getParentRoute: () => Route$10
});
var rootRouteChildren = {
	IndexRoute,
	BlogRoute,
	BookingRoute,
	CartRoute,
	CheckoutRoute,
	ContactRoute,
	CategoryCategoryRoute,
	MenuSlugRoute: Route$1.update({
		id: "/menu/$slug",
		path: "/menu/$slug",
		getParentRoute: () => Route$10
	}),
	PostsSlugRoute: Route.update({
		id: "/posts/$slug",
		path: "/posts/$slug",
		getParentRoute: () => Route$10
	}),
	MenuIndexRoute
};
var routeTree = Route$10._addFileChildren(rootRouteChildren)._addFileTypes();
// src/router.tsx
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
var getRouter = () => {
	return createRouter({
		routeTree,
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
export { LemonMark as a, getCartTotals as c, getRouter, Route$3 as i, readFulfillment as l, Route as n, useCart as o, Route$1 as r, DELIVERY_FEE as s, router_exports as t, writeFulfillment as u };
