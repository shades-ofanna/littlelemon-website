import { i as hours, n as contact, t as cdn } from "./site-D7ZZUSTx.js";
import { useState } from "react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
// src/components/booking-form.tsx
var timeSlots = [
	"11:30 AM",
	"12:30 PM",
	"1:30 PM",
	"5:30 PM",
	"6:15 PM",
	"7:00 PM",
	"7:45 PM",
	"8:30 PM"
];
var seatingOptions = [
	"Main dining room",
	"Sunlit patio",
	"Chef’s counter",
	"Private back room"
];
var occasions = [
	"Casual dining",
	"Birthday",
	"Anniversary",
	"Date night",
	"Business meal"
];
var field = "mt-1.5 block w-full rounded-xl border border-olive-900/15 bg-white px-4 py-3 text-base text-olive-900 placeholder:text-olive-500/70 transition focus:border-olive-700 focus:ring-2 focus:ring-lemon focus:outline-none";
var label = "block text-sm font-semibold text-olive-900";
function todayIso() {
	return (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
}
function BookingForm() {
	const [state, setState] = useState("idle");
	const [time, setTime] = useState("7:00 PM");
	const [seating, setSeating] = useState(seatingOptions[0]);
	const [guests, setGuests] = useState(2);
	const [date, setDate] = useState(todayIso);
	const [occasion, setOccasion] = useState(occasions[0]);
	const [confirmed, setConfirmed] = useState(null);
	async function submit(event) {
		event.preventDefault();
		if (state === "pending") return;
		const form = event.currentTarget;
		const formData = new FormData(form);
		const body = new URLSearchParams();
		formData.forEach((value, key) => body.append(key, String(value)));
		const summary = {
			reference: `RES-${Math.floor(1e3 + Math.random() * 9e3)}`,
			name: String(formData.get("name") ?? ""),
			date: String(formData.get("date") ?? date),
			time: String(formData.get("time") ?? time),
			guests: String(formData.get("guests") ?? guests),
			seating: String(formData.get("seating") ?? seating),
			occasion: String(formData.get("occasion") ?? occasion)
		};
		setState("pending");
		try {
			const response = await fetch("/booking-form.html", {
				method: "POST",
				headers: { "Content-Type": "application/x-www-form-urlencoded" },
				body: body.toString(),
				signal: AbortSignal.timeout(15e3)
			});
			if (!response.ok) throw new Error("Submission failed");
			if (/\bdata-netlify\s*=/i.test(await response.text())) throw new Error("Booking form handling is unavailable");
			setConfirmed(summary);
			form.reset();
			setState("success");
		} catch {
			setState("error");
		}
	}
	if ((state === "success" || state === "preview") && confirmed) return /* @__PURE__ */ jsxs("div", {
		className: "rounded-[2rem] bg-paper p-6 shadow-[0_1px_0_rgba(38,45,26,.08)] sm:p-10",
		children: [
			/* @__PURE__ */ jsx("span", {
				className: "inline-block rounded-full bg-lemon px-4 py-1.5 text-xs font-bold tracking-wider text-olive-900 uppercase",
				children: state === "preview" ? "Local preview confirmation" : "Table requested"
			}),
			/* @__PURE__ */ jsxs("h2", {
				className: "font-display mt-4 text-3xl font-medium text-olive-900 sm:text-4xl",
				children: [
					"See you soon, ",
					confirmed.name,
					"!"
				]
			}),
			/* @__PURE__ */ jsx("p", {
				className: "mt-2 text-olive-700",
				children: state === "preview" ? "Running in local dev mode — on a deployed Netlify site this sends directly to our host stand via Netlify Forms." : "We have received your reservation request and our host team will confirm shortly."
			}),
			/* @__PURE__ */ jsxs("dl", {
				className: "mt-6 grid gap-4 rounded-2xl border border-olive-900/10 bg-white p-5 sm:grid-cols-2",
				children: [
					/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("dt", {
						className: "text-xs font-semibold tracking-wider text-olive-500 uppercase",
						children: "Reference"
					}), /* @__PURE__ */ jsx("dd", {
						className: "mt-1 font-semibold text-olive-900",
						children: confirmed.reference
					})] }),
					/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("dt", {
						className: "text-xs font-semibold tracking-wider text-olive-500 uppercase",
						children: "Party size"
					}), /* @__PURE__ */ jsxs("dd", {
						className: "mt-1 font-semibold text-olive-900",
						children: [
							confirmed.guests,
							" ",
							Number(confirmed.guests) === 1 ? "guest" : "guests"
						]
					})] }),
					/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("dt", {
						className: "text-xs font-semibold tracking-wider text-olive-500 uppercase",
						children: "Date & time"
					}), /* @__PURE__ */ jsxs("dd", {
						className: "mt-1 font-semibold text-olive-900",
						children: [
							confirmed.date,
							" at ",
							confirmed.time
						]
					})] }),
					/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("dt", {
						className: "text-xs font-semibold tracking-wider text-olive-500 uppercase",
						children: "Seating & occasion"
					}), /* @__PURE__ */ jsxs("dd", {
						className: "mt-1 font-semibold text-olive-900",
						children: [
							confirmed.seating,
							" · ",
							confirmed.occasion
						]
					})] })
				]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "mt-8 flex flex-col gap-3 sm:flex-row",
				children: [/* @__PURE__ */ jsx("button", {
					type: "button",
					onClick: () => {
						setConfirmed(null);
						setState("idle");
					},
					className: "rounded-full bg-olive-900 px-6 py-3 font-semibold text-cream hover:bg-olive-700",
					children: "Make another reservation"
				}), /* @__PURE__ */ jsx("a", {
					href: "/menu",
					className: "rounded-full border border-olive-900/20 px-6 py-3 text-center font-semibold text-olive-900 hover:bg-cream",
					children: "Browse the menu →"
				})]
			})
		]
	});
	return /* @__PURE__ */ jsxs("form", {
		name: "booking",
		method: "POST",
		action: "/booking-form.html",
		"data-netlify": "true",
		"netlify-honeypot": "bot-field",
		onSubmit: submit,
		onChange: () => {
			if (state === "error") setState("idle");
		},
		className: "rounded-[2rem] bg-paper p-5 shadow-[0_1px_0_rgba(38,45,26,.08)] sm:p-10",
		children: [
			/* @__PURE__ */ jsx("input", {
				type: "hidden",
				name: "form-name",
				value: "booking"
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
						children: "Reserve your table"
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "grid gap-5 sm:grid-cols-2",
						children: [/* @__PURE__ */ jsxs("label", {
							className: label,
							children: ["Date", /* @__PURE__ */ jsx("input", {
								name: "date",
								type: "date",
								required: true,
								min: todayIso(),
								value: date,
								onChange: (e) => setDate(e.target.value),
								className: field
							})]
						}), /* @__PURE__ */ jsxs("label", {
							className: label,
							children: ["Number of guests", /* @__PURE__ */ jsx("select", {
								name: "guests",
								value: guests,
								onChange: (e) => setGuests(Number(e.target.value)),
								className: field,
								children: [
									1,
									2,
									3,
									4,
									5,
									6,
									7,
									8,
									10,
									12
								].map((count) => /* @__PURE__ */ jsxs("option", {
									value: count,
									children: [
										count,
										" ",
										count === 1 ? "guest" : "guests"
									]
								}, count))
							})]
						})]
					}),
					/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("span", {
						className: label,
						id: "time-slot-label",
						children: "Preferred seating time"
					}), /* @__PURE__ */ jsx("div", {
						role: "radiogroup",
						"aria-labelledby": "time-slot-label",
						className: "mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4",
						children: timeSlots.map((slot) => /* @__PURE__ */ jsxs("label", {
							className: "flex min-h-[44px] cursor-pointer items-center justify-center rounded-xl border border-olive-900/15 bg-white px-3 py-2 text-sm font-medium text-olive-700 transition has-checked:border-olive-900 has-checked:bg-olive-900 has-checked:text-cream has-focus-visible:ring-2 has-focus-visible:ring-lemon",
							children: [/* @__PURE__ */ jsx("input", {
								type: "radio",
								name: "time",
								value: slot,
								checked: time === slot,
								onChange: () => setTime(slot),
								className: "sr-only"
							}), slot]
						}, slot))
					})] }),
					/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("span", {
						className: label,
						id: "seating-label",
						children: "Seating preference"
					}), /* @__PURE__ */ jsx("div", {
						role: "radiogroup",
						"aria-labelledby": "seating-label",
						className: "mt-2 flex flex-wrap gap-2",
						children: seatingOptions.map((option) => /* @__PURE__ */ jsxs("label", {
							className: "min-h-[40px] cursor-pointer rounded-full border border-olive-900/15 bg-white px-4 py-2 text-sm font-medium text-olive-700 transition has-checked:border-olive-900 has-checked:bg-olive-900 has-checked:text-cream has-focus-visible:ring-2 has-focus-visible:ring-lemon",
							children: [/* @__PURE__ */ jsx("input", {
								type: "radio",
								name: "seating",
								value: option,
								checked: seating === option,
								onChange: () => setSeating(option),
								className: "sr-only"
							}), option]
						}, option))
					})] }),
					/* @__PURE__ */ jsxs("div", {
						className: "grid gap-5 sm:grid-cols-2",
						children: [
							/* @__PURE__ */ jsxs("label", {
								className: label,
								children: ["Occasion", /* @__PURE__ */ jsx("select", {
									name: "occasion",
									value: occasion,
									onChange: (e) => setOccasion(e.target.value),
									className: field,
									children: occasions.map((item) => /* @__PURE__ */ jsx("option", {
										value: item,
										children: item
									}, item))
								})]
							}),
							/* @__PURE__ */ jsxs("label", {
								className: label,
								children: ["Your name", /* @__PURE__ */ jsx("input", {
									name: "name",
									required: true,
									autoComplete: "name",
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
									required: true,
									autoComplete: "email",
									maxLength: 254,
									placeholder: "jane@example.com",
									className: field
								})]
							}),
							/* @__PURE__ */ jsxs("label", {
								className: label,
								children: ["Phone number", /* @__PURE__ */ jsx("input", {
									name: "phone",
									type: "tel",
									inputMode: "tel",
									required: true,
									autoComplete: "tel",
									maxLength: 30,
									placeholder: "(312) 555-0100",
									className: field
								})]
							})
						]
					}),
					/* @__PURE__ */ jsxs("label", {
						className: label,
						children: [
							"Dietary notes or special requests",
							" ",
							/* @__PURE__ */ jsx("span", {
								className: "font-normal text-olive-500",
								children: "(optional)"
							}),
							/* @__PURE__ */ jsx("textarea", {
								name: "notes",
								rows: 3,
								maxLength: 1e3,
								placeholder: "Allergies, high chair, celebration dessert…",
								className: field
							})
						]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4",
						children: [/* @__PURE__ */ jsx("button", {
							type: "submit",
							className: "min-h-[48px] rounded-full bg-olive-900 px-8 py-3.5 font-semibold text-cream transition hover:-translate-y-0.5 hover:bg-olive-700 disabled:translate-y-0 disabled:opacity-60",
							children: state === "pending" ? "Submitting…" : "Confirm table request"
						}), /* @__PURE__ */ jsx("p", {
							className: "text-sm text-olive-500",
							children: "Parties of 8+ or same-day tables: feel free to call too."
						})]
					})
				]
			}),
			state === "error" && /* @__PURE__ */ jsx("p", {
				role: "alert",
				className: "mt-6 rounded-xl border border-terracotta/30 bg-terracotta/10 px-4 py-3 text-sm text-olive-900",
				children: "We couldn’t send your reservation right now. Please try again or call our host stand at (312) 555-0147."
			})
		]
	});
}
// src/routes/booking.tsx?tsr-split=component
function BookingPage() {
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsxs("section", {
		className: "mx-auto max-w-6xl px-4 pt-14 pb-10 sm:px-6 sm:pt-20 sm:pb-12",
		children: [
			/* @__PURE__ */ jsx("p", {
				className: "rise rise-1 mb-3 text-sm font-bold tracking-[0.2em] text-terracotta uppercase",
				children: "Reservations"
			}),
			/* @__PURE__ */ jsxs("h1", {
				className: "font-display rise rise-2 max-w-3xl text-4xl leading-[1.06] font-medium text-olive-900 sm:text-5xl md:text-6xl",
				children: ["Save a table under ", /* @__PURE__ */ jsx("em", {
					className: "text-olive-500",
					children: "the lemon tree"
				})]
			}),
			/* @__PURE__ */ jsxs("p", {
				className: "rise rise-3 mt-4 max-w-xl text-base text-olive-700 sm:mt-5 sm:text-lg",
				children: [
					"Book lunch, dinner, or Sunday brunch online. Prefer to plan a private party or catering? Visit our",
					" ",
					/* @__PURE__ */ jsx("a", {
						href: "/contact",
						className: "font-semibold text-olive-900 underline decoration-lemon decoration-2 underline-offset-4 hover:text-terracotta",
						children: "contact page"
					}),
					"."
				]
			})
		]
	}), /* @__PURE__ */ jsxs("section", {
		className: "mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-[1.5fr_1fr] lg:items-start lg:gap-10",
		children: [/* @__PURE__ */ jsx(BookingForm, {}), /* @__PURE__ */ jsxs("aside", {
			className: "space-y-6",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "overflow-hidden rounded-[2rem] bg-olive-900 text-cream",
				children: [/* @__PURE__ */ jsx("img", {
					src: cdn("/img/interior.png", 800),
					alt: "The Little Lemon dining room with wooden tables and a lemon tree",
					width: 800,
					height: 500,
					className: "aspect-[16/10] w-full object-cover"
				}), /* @__PURE__ */ jsxs("div", {
					className: "p-6 sm:p-8",
					children: [
						/* @__PURE__ */ jsx("h2", {
							className: "text-xs font-bold tracking-[0.2em] text-lemon uppercase",
							children: "Dining notes"
						}),
						/* @__PURE__ */ jsx("p", {
							className: "mt-3 text-sm leading-relaxed text-olive-100",
							children: "We hold a third of our tables each night for walk-in guests. Running late? Give us a ring and we’ll hold your table for 15 minutes."
						}),
						/* @__PURE__ */ jsx("p", {
							className: "mt-4",
							children: /* @__PURE__ */ jsxs("a", {
								href: contact.phoneHref,
								className: "inline-block rounded-full bg-lemon px-5 py-2.5 text-sm font-semibold text-olive-900 hover:bg-lemon-soft",
								children: ["Call ", contact.phone]
							})
						})
					]
				})]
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
					/* @__PURE__ */ jsxs("p", {
						className: "mt-4 text-sm text-olive-500",
						children: [
							"Private back room seats up to 30 guests.",
							" ",
							/* @__PURE__ */ jsx("a", {
								href: "/contact",
								className: "font-semibold text-olive-900 underline decoration-lemon underline-offset-4",
								children: "Ask about private dining →"
							})
						]
					})
				]
			})]
		})]
	})] });
}
export { BookingPage as component };
