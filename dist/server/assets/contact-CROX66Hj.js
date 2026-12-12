import { i as hours, n as contact } from "./site-D7ZZUSTx.js";
import { useState } from "react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
// src/components/contact-form.tsx
var topics = [
	"General question",
	"Private event",
	"Catering",
	"Table reservation"
];
var field = "mt-1.5 block w-full rounded-xl border border-olive-900/15 bg-white px-4 py-3 text-base text-olive-900 placeholder:text-olive-500/70 transition focus:border-olive-700 focus:ring-2 focus:ring-lemon focus:outline-none";
var label = "block text-sm font-semibold text-olive-900";
function ContactForm() {
	const [state, setState] = useState("idle");
	const [topic, setTopic] = useState(topics[0]);
	async function submit(event) {
		event.preventDefault();
		if (state === "pending") return;
		const form = event.currentTarget;
		const body = new URLSearchParams();
		new FormData(form).forEach((value, key) => body.append(key, String(value)));
		setState("pending");
		try {
			const response = await fetch("/contact-form.html", {
				method: "POST",
				headers: { "Content-Type": "application/x-www-form-urlencoded" },
				body: body.toString(),
				signal: AbortSignal.timeout(15e3)
			});
			if (!response.ok) throw new Error("Submission failed");
			if (/\bdata-netlify\s*=/i.test(await response.text())) throw new Error("Form handling is unavailable");
			form.reset();
			setTopic(topics[0]);
			setState("success");
		} catch {
			setState("error");
		}
	}
	const wantsDate = topic !== "General question";
	return /* @__PURE__ */ jsxs("form", {
		name: "contact",
		method: "POST",
		action: "/contact-form.html",
		"data-netlify": "true",
		"netlify-honeypot": "bot-field",
		onSubmit: submit,
		onChange: () => {
			if (state === "error" || state === "success") setState("idle");
		},
		className: "rounded-[2rem] bg-paper p-5 shadow-[0_1px_0_rgba(38,45,26,.08)] sm:p-10",
		children: [
			/* @__PURE__ */ jsx("input", {
				type: "hidden",
				name: "form-name",
				value: "contact"
			}),
			/* @__PURE__ */ jsx("p", {
				hidden: true,
				children: /* @__PURE__ */ jsxs("label", { children: ["Leave empty", /* @__PURE__ */ jsx("input", {
					name: "bot-field",
					tabIndex: -1,
					autoComplete: "off"
				})] })
			}),
			/* @__PURE__ */ jsxs("fieldset", {
				disabled: state === "pending",
				className: "space-y-6",
				children: [
					/* @__PURE__ */ jsx("legend", {
						className: "font-display mb-2 text-2xl font-medium text-olive-900 sm:text-3xl",
						children: "Send us a note"
					}),
					/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("span", {
						className: label,
						id: "topic-label",
						children: "What can we help with?"
					}), /* @__PURE__ */ jsx("div", {
						role: "radiogroup",
						"aria-labelledby": "topic-label",
						className: "mt-2 flex flex-wrap gap-2",
						children: topics.map((t) => /* @__PURE__ */ jsxs("label", {
							className: "min-h-[40px] cursor-pointer rounded-full border border-olive-900/15 bg-white px-4 py-2 text-sm font-medium text-olive-700 transition has-checked:border-olive-900 has-checked:bg-olive-900 has-checked:text-cream has-focus-visible:ring-2 has-focus-visible:ring-lemon",
							children: [/* @__PURE__ */ jsx("input", {
								type: "radio",
								name: "topic",
								value: t,
								checked: topic === t,
								onChange: () => setTopic(t),
								className: "sr-only"
							}), t]
						}, t))
					})] }),
					/* @__PURE__ */ jsxs("div", {
						className: "grid gap-5 sm:grid-cols-2",
						children: [
							/* @__PURE__ */ jsxs("label", {
								className: label,
								children: ["Your name", /* @__PURE__ */ jsx("input", {
									name: "name",
									autoComplete: "name",
									required: true,
									maxLength: 100,
									placeholder: "Jane Doe",
									className: field
								})]
							}),
							/* @__PURE__ */ jsxs("label", {
								className: label,
								children: ["Email", /* @__PURE__ */ jsx("input", {
									name: "email",
									type: "email",
									autoComplete: "email",
									required: true,
									maxLength: 254,
									placeholder: "jane@example.com",
									className: field
								})]
							}),
							/* @__PURE__ */ jsxs("label", {
								className: label,
								children: [
									"Phone ",
									/* @__PURE__ */ jsx("span", {
										className: "font-normal text-olive-500",
										children: "(optional)"
									}),
									/* @__PURE__ */ jsx("input", {
										name: "phone",
										type: "tel",
										inputMode: "tel",
										autoComplete: "tel",
										maxLength: 30,
										placeholder: "(312) 555-0100",
										className: field
									})
								]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "grid grid-cols-[1.4fr_1fr] gap-3",
								children: [/* @__PURE__ */ jsxs("label", {
									className: label,
									children: ["Date", /* @__PURE__ */ jsx("input", {
										name: "date",
										type: "date",
										required: wantsDate,
										className: field
									})]
								}), /* @__PURE__ */ jsxs("label", {
									className: label,
									children: ["Guests", /* @__PURE__ */ jsx("input", {
										name: "guests",
										type: "number",
										inputMode: "numeric",
										min: 1,
										max: 60,
										defaultValue: 2,
										className: field
									})]
								})]
							})
						]
					}),
					/* @__PURE__ */ jsxs("label", {
						className: label,
						children: ["Message", /* @__PURE__ */ jsx("textarea", {
							name: "message",
							required: true,
							maxLength: 2e3,
							rows: 5,
							placeholder: topic === "Catering" ? "Event date, neighborhood, dietary needs, estimated headcount…" : "Tell us a little about what you have in mind.",
							className: field
						})]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4",
						children: [/* @__PURE__ */ jsx("button", {
							type: "submit",
							className: "min-h-[48px] rounded-full bg-olive-900 px-8 py-3.5 font-semibold text-cream transition hover:-translate-y-0.5 hover:bg-olive-700 disabled:translate-y-0 disabled:opacity-60",
							children: state === "pending" ? "Sending…" : "Send message"
						}), /* @__PURE__ */ jsx("p", {
							className: "text-sm text-olive-500",
							children: "We usually reply within one business day."
						})]
					})
				]
			}),
			state === "error" && /* @__PURE__ */ jsx("p", {
				role: "alert",
				className: "mt-6 rounded-xl border border-terracotta/30 bg-terracotta/10 px-4 py-3 text-sm text-olive-900",
				children: "Your message wasn’t sent. Your details are still here, so please try again, or call us at (312) 555-0147."
			}),
			state === "success" && /* @__PURE__ */ jsx("p", {
				role: "status",
				className: "mt-6 rounded-xl bg-lemon-soft px-4 py-3 text-sm font-medium text-olive-900",
				children: "Thank you! Your message is with our team and we’ll be in touch soon."
			})
		]
	});
}
// src/routes/contact.tsx?tsr-split=component
function ContactPage() {
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsxs("section", {
		className: "mx-auto max-w-6xl px-4 pt-14 pb-10 sm:px-6 sm:pt-20 sm:pb-12",
		children: [
			/* @__PURE__ */ jsx("p", {
				className: "rise rise-1 mb-3 text-sm font-bold tracking-[0.2em] text-terracotta uppercase",
				children: "Contact us"
			}),
			/* @__PURE__ */ jsxs("h1", {
				className: "font-display rise rise-2 max-w-3xl text-4xl leading-[1.06] font-medium text-olive-900 sm:text-5xl md:text-6xl",
				children: ["We’d love to ", /* @__PURE__ */ jsx("em", {
					className: "text-olive-500",
					children: "hear from you"
				})]
			}),
			/* @__PURE__ */ jsxs("p", {
				className: "rise rise-3 mt-4 max-w-xl text-base text-olive-700 sm:mt-5 sm:text-lg",
				children: [
					"Send us a note about catering, private dining, allergies, or anything else. Looking to reserve a table?",
					" ",
					/* @__PURE__ */ jsx("a", {
						href: "/booking",
						className: "font-semibold text-olive-900 underline decoration-lemon decoration-2 underline-offset-4 hover:text-terracotta",
						children: "Book on our reservations page →"
					})
				]
			})
		]
	}), /* @__PURE__ */ jsxs("section", {
		className: "mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-[1.5fr_1fr] lg:items-start lg:gap-10",
		children: [/* @__PURE__ */ jsx(ContactForm, {}), /* @__PURE__ */ jsxs("aside", {
			className: "space-y-6",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "rounded-[2rem] bg-olive-900 p-6 text-cream sm:p-8",
				children: [
					/* @__PURE__ */ jsx("h2", {
						className: "text-xs font-bold tracking-[0.2em] text-lemon uppercase",
						children: "Find us"
					}),
					/* @__PURE__ */ jsxs("address", {
						className: "font-display mt-3 text-2xl leading-snug not-italic",
						children: [
							contact.street,
							/* @__PURE__ */ jsx("br", {}),
							contact.city
						]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "mt-6 space-y-2 text-olive-50",
						children: [/* @__PURE__ */ jsx("p", { children: /* @__PURE__ */ jsx("a", {
							href: contact.phoneHref,
							className: "font-semibold underline decoration-lemon underline-offset-4",
							children: contact.phone
						}) }), /* @__PURE__ */ jsx("p", { children: /* @__PURE__ */ jsx("a", {
							href: `mailto:${contact.email}`,
							className: "underline decoration-lemon/60 underline-offset-4",
							children: contact.email
						}) })]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "mt-6 flex flex-wrap gap-3",
						children: [/* @__PURE__ */ jsx("a", {
							href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${contact.street}, ${contact.city}`)}`,
							target: "_blank",
							rel: "noreferrer",
							className: "inline-block rounded-full bg-lemon px-5 py-2.5 text-sm font-semibold text-olive-900 hover:bg-lemon-soft",
							children: "Get directions ↗"
						}), /* @__PURE__ */ jsx("a", {
							href: "/booking",
							className: "inline-block rounded-full border border-cream/30 px-5 py-2.5 text-sm font-semibold text-cream hover:bg-white/10",
							children: "Book a table"
						})]
					})
				]
			}), /* @__PURE__ */ jsxs("div", {
				className: "rounded-[2rem] border border-olive-900/10 p-6 sm:p-8",
				children: [
					/* @__PURE__ */ jsx("h2", {
						className: "text-xs font-bold tracking-[0.2em] text-terracotta uppercase",
						children: "Opening hours"
					}),
					/* @__PURE__ */ jsx("ul", {
						className: "mt-4 divide-y divide-olive-900/10",
						children: hours.map((h) => /* @__PURE__ */ jsxs("li", {
							className: "flex flex-wrap justify-between gap-2 py-3 text-sm text-olive-900 sm:text-base",
							children: [/* @__PURE__ */ jsx("span", {
								className: "font-semibold",
								children: h.days
							}), /* @__PURE__ */ jsx("span", {
								className: "text-olive-700",
								children: h.time
							})]
						}, h.days))
					}),
					/* @__PURE__ */ jsx("p", {
						className: "mt-4 text-sm text-olive-500",
						children: "Sunday brunch is served until 2pm. The kitchen closes 30 minutes before we do."
					})
				]
			})]
		})]
	})] });
}
export { ContactPage as component };
