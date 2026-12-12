import { a as LemonMark, c as getCartTotals, l as readFulfillment, o as useCart, u as writeFulfillment } from "./router-kIyoYwgO.js";
import { r as formatPrice } from "./menu-Ea2FePw3.js";
import { n as contact, t as cdn } from "./site-D7ZZUSTx.js";
import { useEffect, useState } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
// src/routes/checkout.tsx?tsr-split=component
var fieldClass = "mt-1.5 block w-full rounded-xl border border-olive-900/15 bg-white px-4 py-3 text-base text-olive-900 placeholder:text-olive-500/70 transition focus:border-olive-700 focus:ring-2 focus:ring-lemon focus:outline-none";
var labelClass = "block text-sm font-semibold text-olive-900";
function CheckoutPage() {
	const { items, hydrated, count, clear } = useCart();
	const [fulfillment, setFulfillment] = useState("pickup");
	const [customerName, setCustomerName] = useState("");
	const [email, setEmail] = useState("");
	const [phone, setPhone] = useState("");
	const [address, setAddress] = useState("");
	const [notes, setNotes] = useState("");
	const [cardNumber, setCardNumber] = useState("");
	const [expiry, setExpiry] = useState("");
	const [cvv, setCvv] = useState("");
	const [placedOrder, setPlacedOrder] = useState(null);
	useEffect(() => {
		setFulfillment(readFulfillment());
	}, []);
	function handleFulfillment(mode) {
		setFulfillment(mode);
		writeFulfillment(mode);
	}
	function fillDemoDetails() {
		setCustomerName("Alex Papadopoulos");
		setEmail("alex@example.com");
		setPhone("(312) 555-0192");
		if (fulfillment === "delivery") setAddress("2140 N Halsted St, Apt 3B, Chicago, IL 60614");
		setNotes("Extra lemon wedges and napkins please.");
		setCardNumber("4242 •••• •••• 4242");
		setExpiry("08/28");
		setCvv("424");
	}
	function handleSubmit(event) {
		event.preventDefault();
		if (items.length === 0) return;
		const totals = getCartTotals(items, fulfillment);
		const orderNumber = `LL-${Math.floor(1e3 + Math.random() * 9e3)}`;
		setPlacedOrder({
			orderNumber,
			fulfillment,
			customerName: customerName.trim(),
			email: email.trim(),
			address: fulfillment === "delivery" ? address.trim() : void 0,
			notes: notes.trim() || void 0,
			items: [...items],
			...totals
		});
		clear();
	}
	const totals = getCartTotals(items, fulfillment);
	if (placedOrder) return /* @__PURE__ */ jsx("div", {
		className: "mx-auto max-w-3xl px-4 pt-12 sm:px-6 sm:pt-20",
		children: /* @__PURE__ */ jsxs("div", {
			className: "rounded-[2rem] bg-paper p-6 shadow-sm sm:p-10",
			children: [
				/* @__PURE__ */ jsx("div", {
					className: "inline-flex items-center gap-2 rounded-full bg-lemon px-4 py-1.5 text-xs font-bold tracking-wider text-olive-900 uppercase",
					children: "Demo order confirmed"
				}),
				/* @__PURE__ */ jsxs("h1", {
					className: "font-display mt-4 text-3xl font-medium text-olive-900 sm:text-5xl",
					children: [
						"Thank you, ",
						placedOrder.customerName,
						"!"
					]
				}),
				/* @__PURE__ */ jsxs("p", {
					className: "mt-3 text-base leading-relaxed text-olive-700 sm:text-lg",
					children: [
						"Order",
						" ",
						/* @__PURE__ */ jsx("strong", {
							className: "text-olive-900",
							children: placedOrder.orderNumber
						}),
						" ",
						"is queued in this local demo.",
						" ",
						placedOrder.fulfillment === "pickup" ? `In a live order, your dishes would be ready for pickup in ~20 minutes at ${contact.street}.` : `In a live order, our courier would deliver to ${placedOrder.address} in 35–45 minutes.`
					]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "mt-8 rounded-[1.5rem] border border-olive-900/10 bg-white p-5 sm:p-6",
					children: [
						/* @__PURE__ */ jsx("h2", {
							className: "text-xs font-bold tracking-[0.2em] text-terracotta uppercase",
							children: "Receipt summary"
						}),
						/* @__PURE__ */ jsx("ul", {
							className: "mt-4 divide-y divide-olive-900/10",
							children: placedOrder.items.map((item) => /* @__PURE__ */ jsxs("li", {
								className: "flex items-center justify-between gap-4 py-3 text-sm sm:text-base",
								children: [/* @__PURE__ */ jsxs("span", {
									className: "text-olive-900",
									children: [
										item.quantity,
										" × ",
										item.name
									]
								}), /* @__PURE__ */ jsx("span", {
									className: "font-semibold text-olive-900",
									children: formatPrice(item.price * item.quantity)
								})]
							}, item.slug))
						}),
						/* @__PURE__ */ jsxs("dl", {
							className: "mt-4 space-y-2 border-t border-olive-900/15 pt-4 text-sm",
							children: [
								/* @__PURE__ */ jsxs("div", {
									className: "flex justify-between text-olive-700",
									children: [/* @__PURE__ */ jsx("dt", { children: "Subtotal" }), /* @__PURE__ */ jsx("dd", { children: formatPrice(placedOrder.subtotal) })]
								}),
								/* @__PURE__ */ jsxs("div", {
									className: "flex justify-between text-olive-700",
									children: [/* @__PURE__ */ jsx("dt", { children: "Estimated tax" }), /* @__PURE__ */ jsx("dd", { children: formatPrice(placedOrder.tax) })]
								}),
								placedOrder.deliveryFee > 0 && /* @__PURE__ */ jsxs("div", {
									className: "flex justify-between text-olive-700",
									children: [/* @__PURE__ */ jsx("dt", { children: "Delivery" }), /* @__PURE__ */ jsx("dd", { children: formatPrice(placedOrder.deliveryFee) })]
								}),
								/* @__PURE__ */ jsxs("div", {
									className: "flex justify-between pt-1 text-base font-bold text-olive-900",
									children: [/* @__PURE__ */ jsx("dt", { children: "Demo total" }), /* @__PURE__ */ jsx("dd", { children: formatPrice(placedOrder.total) })]
								})
							]
						}),
						placedOrder.notes && /* @__PURE__ */ jsxs("p", {
							className: "mt-4 rounded-xl bg-olive-50 px-4 py-3 text-sm text-olive-700",
							children: [
								/* @__PURE__ */ jsx("strong", {
									className: "text-olive-900",
									children: "Kitchen note:"
								}),
								" ",
								placedOrder.notes
							]
						})
					]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "mt-8 flex flex-col gap-3 sm:flex-row",
					children: [/* @__PURE__ */ jsx("a", {
						href: "/menu",
						className: "rounded-full bg-olive-900 px-7 py-3.5 text-center font-semibold text-cream hover:bg-olive-700",
						children: "Back to menu"
					}), /* @__PURE__ */ jsx("a", {
						href: "/",
						className: "rounded-full border border-olive-900/20 px-7 py-3.5 text-center font-semibold text-olive-900 hover:bg-cream",
						children: "Return home"
					})]
				})
			]
		})
	});
	return /* @__PURE__ */ jsxs("div", {
		className: "mx-auto max-w-6xl px-4 pt-10 sm:px-6 sm:pt-16",
		children: [
			/* @__PURE__ */ jsx("a", {
				href: "/cart",
				className: "mb-6 inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-olive-700 hover:text-olive-900",
				children: "← Back to cart"
			}),
			/* @__PURE__ */ jsx("p", {
				className: "rise rise-1 mb-3 text-sm font-bold tracking-[0.2em] text-terracotta uppercase",
				children: "Dummy checkout"
			}),
			/* @__PURE__ */ jsx("h1", {
				className: "font-display rise rise-2 text-4xl font-medium text-olive-900 sm:text-5xl",
				children: "Review & place order"
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "mt-4 rounded-2xl border border-lemon bg-lemon-soft/70 px-4 py-3 text-sm text-olive-900",
				children: [/* @__PURE__ */ jsx("strong", { children: "Demo mode:" }), " This is a dummy checkout for testing the Little Lemon ordering experience. No real payment is charged or sent to a processor."]
			}),
			!hydrated ? /* @__PURE__ */ jsx("div", {
				className: "mt-10 rounded-[2rem] bg-paper p-8 text-olive-700",
				children: "Loading checkout…"
			}) : count === 0 ? /* @__PURE__ */ jsxs("div", {
				className: "mt-10 rounded-[2rem] bg-paper px-6 py-14 text-center sm:p-16",
				children: [
					/* @__PURE__ */ jsx(LemonMark, { className: "mx-auto mb-5 h-14 w-14" }),
					/* @__PURE__ */ jsx("h2", {
						className: "font-display text-3xl font-medium text-olive-900",
						children: "Nothing to check out yet"
					}),
					/* @__PURE__ */ jsx("p", {
						className: "mx-auto mt-3 max-w-md text-olive-700",
						children: "Your cart is empty. Pick a few dishes from our menu first."
					}),
					/* @__PURE__ */ jsx("a", {
						href: "/menu",
						className: "mt-8 inline-block rounded-full bg-olive-900 px-7 py-3.5 font-semibold text-cream hover:bg-olive-700",
						children: "Browse the menu"
					})
				]
			}) : /* @__PURE__ */ jsxs("div", {
				className: "mt-10 grid gap-8 lg:grid-cols-[1.45fr_1fr] lg:items-start lg:gap-10",
				children: [/* @__PURE__ */ jsxs("form", {
					onSubmit: handleSubmit,
					className: "space-y-8 rounded-[2rem] bg-paper p-5 sm:p-9",
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: "flex flex-wrap items-center justify-between gap-3",
							children: [/* @__PURE__ */ jsx("h2", {
								className: "font-display text-2xl font-medium text-olive-900",
								children: "1. Fulfillment & contact"
							}), /* @__PURE__ */ jsx("button", {
								type: "button",
								onClick: fillDemoDetails,
								className: "rounded-full border border-olive-900/20 bg-white px-4 py-2 text-xs font-semibold text-olive-900 hover:border-olive-900",
								children: "Fill demo details"
							})]
						}),
						/* @__PURE__ */ jsx("div", {
							role: "radiogroup",
							"aria-label": "Order fulfillment method",
							className: "grid gap-3 sm:grid-cols-2",
							children: [{
								id: "pickup",
								title: "Restaurant pickup",
								detail: `Ready in ~20 min · ${contact.street}`
							}, {
								id: "delivery",
								title: "Local delivery",
								detail: "Chicago delivery in 35–45 min (+$4.99)"
							}].map((option) => /* @__PURE__ */ jsxs("button", {
								type: "button",
								role: "radio",
								"aria-checked": fulfillment === option.id,
								onClick: () => handleFulfillment(option.id),
								className: "rounded-2xl border border-olive-900/15 bg-white p-4 text-left transition aria-checked:border-olive-900 aria-checked:bg-olive-900 aria-checked:text-cream",
								children: [/* @__PURE__ */ jsx("span", {
									className: "block font-semibold",
									children: option.title
								}), /* @__PURE__ */ jsx("span", {
									className: "mt-1 block text-xs opacity-80",
									children: option.detail
								})]
							}, option.id))
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "grid gap-5 sm:grid-cols-2",
							children: [
								/* @__PURE__ */ jsxs("label", {
									className: labelClass,
									children: ["Full name", /* @__PURE__ */ jsx("input", {
										required: true,
										value: customerName,
										onChange: (e) => setCustomerName(e.target.value),
										placeholder: "Alex Papadopoulos",
										autoComplete: "name",
										className: fieldClass
									})]
								}),
								/* @__PURE__ */ jsxs("label", {
									className: labelClass,
									children: ["Email for receipt", /* @__PURE__ */ jsx("input", {
										required: true,
										type: "email",
										value: email,
										onChange: (e) => setEmail(e.target.value),
										placeholder: "alex@example.com",
										autoComplete: "email",
										className: fieldClass
									})]
								}),
								/* @__PURE__ */ jsxs("label", {
									className: labelClass,
									children: ["Mobile phone", /* @__PURE__ */ jsx("input", {
										required: true,
										type: "tel",
										inputMode: "tel",
										value: phone,
										onChange: (e) => setPhone(e.target.value),
										placeholder: "(312) 555-0192",
										autoComplete: "tel",
										className: fieldClass
									})]
								}),
								fulfillment === "delivery" && /* @__PURE__ */ jsxs("label", {
									className: labelClass,
									children: ["Delivery street address", /* @__PURE__ */ jsx("input", {
										required: true,
										value: address,
										onChange: (e) => setAddress(e.target.value),
										placeholder: "2140 N Halsted St, Apt 3B",
										autoComplete: "street-address",
										className: fieldClass
									})]
								})
							]
						}),
						/* @__PURE__ */ jsxs("label", {
							className: labelClass,
							children: [
								"Kitchen or delivery notes",
								" ",
								/* @__PURE__ */ jsx("span", {
									className: "font-normal text-olive-500",
									children: "(optional)"
								}),
								/* @__PURE__ */ jsx("textarea", {
									rows: 2,
									value: notes,
									onChange: (e) => setNotes(e.target.value),
									placeholder: "Allergies, extra pita, buzzer code…",
									className: fieldClass
								})
							]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "border-t border-olive-900/15 pt-6",
							children: [
								/* @__PURE__ */ jsx("h2", {
									className: "font-display text-2xl font-medium text-olive-900",
									children: "2. Demo payment details"
								}),
								/* @__PURE__ */ jsx("p", {
									className: "mt-1 text-sm text-olive-500",
									children: "Enter any placeholder values (or tap “Fill demo details” above)."
								}),
								/* @__PURE__ */ jsxs("div", {
									className: "mt-5 grid gap-5 sm:grid-cols-2",
									children: [
										/* @__PURE__ */ jsxs("label", {
											className: `${labelClass} sm:col-span-2`,
											children: ["Test card number", /* @__PURE__ */ jsx("input", {
												required: true,
												inputMode: "numeric",
												value: cardNumber,
												onChange: (e) => setCardNumber(e.target.value),
												placeholder: "4242 4242 4242 4242",
												className: fieldClass
											})]
										}),
										/* @__PURE__ */ jsxs("label", {
											className: labelClass,
											children: ["Expiry (MM/YY)", /* @__PURE__ */ jsx("input", {
												required: true,
												value: expiry,
												onChange: (e) => setExpiry(e.target.value),
												placeholder: "08/28",
												className: fieldClass
											})]
										}),
										/* @__PURE__ */ jsxs("label", {
											className: labelClass,
											children: ["Security code (CVV)", /* @__PURE__ */ jsx("input", {
												required: true,
												inputMode: "numeric",
												maxLength: 4,
												value: cvv,
												onChange: (e) => setCvv(e.target.value),
												placeholder: "424",
												className: fieldClass
											})]
										})
									]
								})
							]
						}),
						/* @__PURE__ */ jsxs("button", {
							type: "submit",
							className: "min-h-[52px] w-full rounded-full bg-olive-900 px-8 py-4 text-base font-semibold text-cream transition hover:-translate-y-0.5 hover:bg-olive-700",
							children: ["Place demo order · ", formatPrice(totals.total)]
						})
					]
				}), /* @__PURE__ */ jsxs("aside", {
					className: "rounded-[2rem] bg-olive-900 p-6 text-cream sm:p-8",
					children: [
						/* @__PURE__ */ jsx("h2", {
							className: "font-display text-2xl font-medium",
							children: "In your bag"
						}),
						/* @__PURE__ */ jsx("ul", {
							className: "mt-5 divide-y divide-white/10",
							children: items.map((item) => /* @__PURE__ */ jsxs("li", {
								className: "flex items-center gap-3.5 py-3.5",
								children: [
									/* @__PURE__ */ jsx("img", {
										src: cdn(item.image, 160),
										alt: item.name,
										width: 64,
										height: 64,
										className: "h-14 w-14 shrink-0 rounded-xl object-cover"
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "min-w-0 flex-1",
										children: [/* @__PURE__ */ jsx("p", {
											className: "truncate font-medium text-cream",
											children: item.name
										}), /* @__PURE__ */ jsxs("p", {
											className: "text-xs text-olive-200",
											children: [
												"Qty ",
												item.quantity,
												" × ",
												formatPrice(item.price)
											]
										})]
									}),
									/* @__PURE__ */ jsx("span", {
										className: "shrink-0 font-semibold text-olive-50",
										children: formatPrice(item.price * item.quantity)
									})
								]
							}, item.slug))
						}),
						/* @__PURE__ */ jsxs("dl", {
							className: "mt-5 space-y-2.5 border-t border-white/15 pt-5 text-sm",
							children: [
								/* @__PURE__ */ jsxs("div", {
									className: "flex justify-between text-olive-200",
									children: [/* @__PURE__ */ jsx("dt", { children: "Subtotal" }), /* @__PURE__ */ jsx("dd", { children: formatPrice(totals.subtotal) })]
								}),
								/* @__PURE__ */ jsxs("div", {
									className: "flex justify-between text-olive-200",
									children: [/* @__PURE__ */ jsx("dt", { children: "Estimated tax" }), /* @__PURE__ */ jsx("dd", { children: formatPrice(totals.tax) })]
								}),
								fulfillment === "delivery" && /* @__PURE__ */ jsxs("div", {
									className: "flex justify-between text-olive-200",
									children: [/* @__PURE__ */ jsx("dt", { children: "Local delivery" }), /* @__PURE__ */ jsx("dd", { children: formatPrice(totals.deliveryFee) })]
								}),
								/* @__PURE__ */ jsxs("div", {
									className: "flex justify-between border-t border-white/15 pt-3 text-lg font-semibold text-lemon",
									children: [/* @__PURE__ */ jsx("dt", { children: "Total" }), /* @__PURE__ */ jsx("dd", { children: formatPrice(totals.total) })]
								})
							]
						})
					]
				})]
			})
		]
	});
}
export { CheckoutPage as component };
