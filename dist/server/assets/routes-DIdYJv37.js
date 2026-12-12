import { a as allPosts_default, i as newestPosts, n as formatDate } from "./blog-BbjH2GjG.js";
import { r as formatPrice, t as featuredDishes } from "./menu-Ea2FePw3.js";
import { t as cdn } from "./site-D7ZZUSTx.js";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
// src/routes/index.tsx?tsr-split=component
var testimonials = [
	{
		quote: "The sea bream was the best fish I’ve had outside of Greece. We’ve already booked our next visit.",
		name: "Priya S.",
		detail: "Lincoln Park"
	},
	{
		quote: "Warm service, a lemonade I keep thinking about, and that cake. Little Lemon feels like a family dinner.",
		name: "Daniel R.",
		detail: "Regular since 2017"
	},
	{
		quote: "Perfect for our team lunch: big shared plates, plenty of vegan options and everyone left happy.",
		name: "Amara K.",
		detail: "Private dining guest"
	}
];
function Home() {
	const latest = newestPosts(allPosts_default).slice(0, 3);
	return /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsxs("section", {
			className: "relative overflow-hidden bg-olive-900 text-cream",
			children: [
				/* @__PURE__ */ jsx("img", {
					src: cdn("/img/hero.png", 1800),
					srcSet: `${cdn("/img/hero.png", 900)} 900w, ${cdn("/img/hero.png", 1400)} 1400w, ${cdn("/img/hero.png", 2e3)} 2000w`,
					sizes: "100vw",
					alt: "",
					fetchPriority: "high",
					className: "absolute inset-0 h-full w-full object-cover opacity-55"
				}),
				/* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-r from-olive-900 via-olive-900/80 to-olive-900/20" }),
				/* @__PURE__ */ jsx("div", {
					className: "relative mx-auto grid max-w-6xl gap-10 px-4 pt-16 pb-20 sm:px-6 md:grid-cols-[1.25fr_1fr] md:pt-32 md:pb-36",
					children: /* @__PURE__ */ jsxs("div", { children: [
						/* @__PURE__ */ jsxs("p", {
							className: "rise rise-1 mb-5 inline-flex items-center gap-2 rounded-full border border-lemon/40 bg-olive-900/40 px-4 py-1.5 text-xs font-semibold tracking-wide text-lemon sm:text-sm",
							children: [/* @__PURE__ */ jsx("span", { className: "h-2 w-2 rounded-full bg-lemon" }), " Open today from 11:30am"]
						}),
						/* @__PURE__ */ jsxs("h1", {
							className: "font-display rise rise-2 text-4xl leading-[1.04] font-medium tracking-tight sm:text-6xl lg:text-7xl",
							children: [
								"Sun-bright plates,",
								/* @__PURE__ */ jsx("br", {}),
								/* @__PURE__ */ jsx("em", {
									className: "text-lemon",
									children: "family recipes."
								})
							]
						}),
						/* @__PURE__ */ jsx("p", {
							className: "rise rise-3 mt-5 max-w-lg text-base leading-relaxed text-olive-50/90 sm:mt-6 sm:text-lg",
							children: "Little Lemon is a family-owned Mediterranean restaurant in the heart of Chicago. Traditional recipes, served with a modern twist and plenty of lemon."
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "rise rise-4 mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap",
							children: [/* @__PURE__ */ jsx("a", {
								href: "/booking",
								className: "rounded-full bg-lemon px-7 py-3.5 text-center font-semibold text-olive-900 shadow-lg shadow-black/20 transition hover:-translate-y-0.5 hover:bg-lemon-soft",
								children: "Reserve a table"
							}), /* @__PURE__ */ jsx("a", {
								href: "/menu",
								className: "rounded-full border border-cream/40 px-7 py-3.5 text-center font-semibold text-cream transition hover:border-cream hover:bg-cream/10",
								children: "See the menu"
							})]
						})
					] })
				})
			]
		}),
		/* @__PURE__ */ jsx("div", {
			className: "border-y border-olive-900/10 bg-lemon text-olive-900",
			children: /* @__PURE__ */ jsxs("div", {
				className: "mx-auto flex max-w-6xl flex-wrap justify-center gap-x-6 gap-y-2 px-4 py-3.5 text-xs font-semibold tracking-[0.15em] uppercase sm:gap-x-10 sm:px-6 sm:py-4 sm:text-sm",
				children: [
					/* @__PURE__ */ jsx("span", { children: "Dine in" }),
					/* @__PURE__ */ jsx("span", {
						"aria-hidden": "true",
						children: "✦"
					}),
					/* @__PURE__ */ jsx("span", { children: "Takeaway" }),
					/* @__PURE__ */ jsx("span", {
						"aria-hidden": "true",
						children: "✦"
					}),
					/* @__PURE__ */ jsx("span", { children: "Private events" }),
					/* @__PURE__ */ jsx("span", {
						"aria-hidden": "true",
						children: "✦"
					}),
					/* @__PURE__ */ jsx("span", { children: "Catering" })
				]
			})
		}),
		/* @__PURE__ */ jsxs("section", {
			className: "mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "flex flex-wrap items-end justify-between gap-6",
				children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("p", {
					className: "mb-3 text-sm font-bold tracking-[0.2em] text-terracotta uppercase",
					children: "This week’s specials"
				}), /* @__PURE__ */ jsx("h2", {
					className: "font-display max-w-xl text-3xl leading-tight font-medium text-olive-900 sm:text-4xl md:text-5xl",
					children: "Guests come back for these"
				})] }), /* @__PURE__ */ jsxs("a", {
					href: "/menu",
					className: "group font-semibold text-olive-900 underline decoration-lemon decoration-2 underline-offset-8",
					children: [
						"Full menu",
						" ",
						/* @__PURE__ */ jsx("span", {
							className: "inline-block transition group-hover:translate-x-1",
							children: "→"
						})
					]
				})]
			}), /* @__PURE__ */ jsx("div", {
				className: "mt-10 grid gap-6 sm:mt-12 sm:gap-8 md:grid-cols-3",
				children: featuredDishes.map((dish) => /* @__PURE__ */ jsxs("article", {
					className: "group overflow-hidden rounded-[1.75rem] bg-paper shadow-[0_1px_0_rgba(38,45,26,.08)] transition hover:-translate-y-1 hover:shadow-xl hover:shadow-olive-900/10",
					children: [/* @__PURE__ */ jsx("a", {
						href: `/menu/${dish.slug}`,
						className: "block aspect-[4/3] overflow-hidden",
						children: /* @__PURE__ */ jsx("img", {
							src: cdn(dish.image, 700),
							alt: dish.name,
							loading: "lazy",
							width: 700,
							height: 525,
							className: "h-full w-full object-cover transition duration-700 group-hover:scale-105"
						})
					}), /* @__PURE__ */ jsxs("div", {
						className: "p-6 sm:p-7",
						children: [
							/* @__PURE__ */ jsxs("div", {
								className: "flex items-baseline justify-between gap-4",
								children: [/* @__PURE__ */ jsx("h3", {
									className: "font-display text-2xl font-medium text-olive-900",
									children: /* @__PURE__ */ jsx("a", {
										href: `/menu/${dish.slug}`,
										className: "hover:text-terracotta",
										children: dish.name
									})
								}), /* @__PURE__ */ jsx("span", {
									className: "font-semibold text-terracotta",
									children: formatPrice(dish.price)
								})]
							}),
							/* @__PURE__ */ jsx("p", {
								className: "mt-3 leading-relaxed text-olive-700",
								children: dish.description
							}),
							/* @__PURE__ */ jsx("a", {
								href: `/menu/${dish.slug}`,
								className: "mt-5 inline-block text-sm font-semibold text-olive-900 underline decoration-lemon decoration-2 underline-offset-4 hover:text-terracotta",
								children: "View dish & order →"
							})
						]
					})]
				}, dish.slug))
			})]
		}),
		/* @__PURE__ */ jsx("section", {
			className: "bg-paper",
			children: /* @__PURE__ */ jsxs("div", {
				className: "mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:gap-14 sm:px-6 sm:py-24 md:grid-cols-2",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "relative",
					children: [/* @__PURE__ */ jsx("img", {
						src: cdn("/img/interior.png", 900),
						alt: "The Little Lemon dining room with wooden tables and a potted lemon tree",
						loading: "lazy",
						width: 900,
						height: 600,
						className: "aspect-[4/5] w-full rounded-[2rem] object-cover"
					}), /* @__PURE__ */ jsxs("div", {
						className: "absolute -right-4 -bottom-6 hidden h-36 w-36 items-center justify-center rounded-full bg-lemon text-center text-olive-900 shadow-xl sm:flex md:-right-8",
						children: [/* @__PURE__ */ jsxs("svg", {
							viewBox: "0 0 100 100",
							className: "spin-slow absolute inset-0",
							children: [/* @__PURE__ */ jsx("defs", { children: /* @__PURE__ */ jsx("path", {
								id: "circle",
								d: "M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0"
							}) }), /* @__PURE__ */ jsx("text", {
								fontSize: "9.5",
								fontWeight: "700",
								letterSpacing: "2.6",
								fill: "currentColor",
								children: /* @__PURE__ */ jsx("textPath", {
									href: "#circle",
									children: "FAMILY OWNED · SINCE 2015 · CHICAGO ·"
								})
							})]
						}), /* @__PURE__ */ jsx("span", {
							className: "font-display text-3xl font-semibold",
							children: "10"
						})]
					})]
				}), /* @__PURE__ */ jsxs("div", { children: [
					/* @__PURE__ */ jsx("p", {
						className: "mb-3 text-sm font-bold tracking-[0.2em] text-terracotta uppercase",
						children: "Our story"
					}),
					/* @__PURE__ */ jsx("h2", {
						className: "font-display text-3xl leading-tight font-medium text-olive-900 sm:text-4xl md:text-5xl",
						children: "Two brothers, one grandmother’s notebook"
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "mt-6 space-y-4 text-base leading-relaxed text-olive-700 sm:text-lg",
						children: [/* @__PURE__ */ jsx("p", { children: "Little Lemon was founded by brothers Mario and Adrian, who grew up cooking with their grandmother along the Aegean coast. When they moved to Chicago, they brought her recipes with them." }), /* @__PURE__ */ jsx("p", { children: "Ten years on, we still cook the same way: seasonal produce from local farms, olive oil from small producers, and a lemon tree in the dining room that never quite produces enough lemons." })]
					}),
					/* @__PURE__ */ jsx("dl", {
						className: "mt-8 grid grid-cols-3 gap-4 border-t border-olive-900/15 pt-8 sm:mt-10 sm:gap-6",
						children: [
							["10", "years in Chicago"],
							["14", "local farm partners"],
							["4.8★", "average guest rating"]
						].map(([value, label]) => /* @__PURE__ */ jsxs("div", { children: [
							/* @__PURE__ */ jsx("dt", {
								className: "sr-only",
								children: label
							}),
							/* @__PURE__ */ jsx("dd", {
								className: "font-display text-3xl font-medium text-olive-900 sm:text-4xl",
								children: value
							}),
							/* @__PURE__ */ jsx("dd", {
								className: "mt-1 text-xs text-olive-500 sm:text-sm",
								children: label
							})
						] }, label))
					})
				] })]
			})
		}),
		/* @__PURE__ */ jsxs("section", {
			className: "mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24",
			children: [
				/* @__PURE__ */ jsx("p", {
					className: "mb-3 text-sm font-bold tracking-[0.2em] text-terracotta uppercase",
					children: "What we offer"
				}),
				/* @__PURE__ */ jsx("h2", {
					className: "font-display max-w-2xl text-3xl leading-tight font-medium text-olive-900 sm:text-4xl md:text-5xl",
					children: "More than a dinner reservation"
				}),
				/* @__PURE__ */ jsx("div", {
					className: "mt-10 grid gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4",
					children: [
						{
							title: "Dine in",
							text: "Lunch, dinner and Sunday brunch in our sunlit dining room or on the patio.",
							icon: "M4 11h16M6 11V7a6 6 0 0 1 12 0v4M5 11l1 9h12l1-9",
							href: "/booking"
						},
						{
							title: "Takeaway",
							text: "Order online for pickup in 20 minutes, packed in compostable boxes.",
							icon: "M5 8h14l-1 12H6L5 8Zm4 0V6a3 3 0 0 1 6 0v2",
							href: "/menu"
						},
						{
							title: "Private dining",
							text: "Our back room seats up to 30 for birthdays, rehearsal dinners and team nights.",
							icon: "M8 21h8M12 17v4M7 4h10l-1 7a4 4 0 0 1-8 0L7 4Z",
							href: "/booking"
						},
						{
							title: "Catering",
							text: "Mezze platters and family-style trays delivered across the city.",
							icon: "M3 15h18M5 15a7 7 0 0 1 14 0M12 6V4M2 19h20",
							href: "/contact"
						}
					].map((s) => /* @__PURE__ */ jsxs("a", {
						href: s.href,
						className: "block rounded-[1.5rem] border border-olive-900/10 bg-cream p-6 transition hover:border-lemon hover:bg-lemon-soft/40 sm:p-7",
						children: [
							/* @__PURE__ */ jsx("span", {
								className: "flex h-12 w-12 items-center justify-center rounded-full bg-olive-900 text-lemon",
								children: /* @__PURE__ */ jsx("svg", {
									viewBox: "0 0 24 24",
									className: "h-6 w-6",
									"aria-hidden": "true",
									children: /* @__PURE__ */ jsx("path", {
										d: s.icon,
										fill: "none",
										stroke: "currentColor",
										strokeWidth: "1.8",
										strokeLinecap: "round",
										strokeLinejoin: "round"
									})
								})
							}),
							/* @__PURE__ */ jsx("h3", {
								className: "font-display mt-5 text-2xl font-medium text-olive-900",
								children: s.title
							}),
							/* @__PURE__ */ jsx("p", {
								className: "mt-2 leading-relaxed text-olive-700",
								children: s.text
							})
						]
					}, s.title))
				})
			]
		}),
		/* @__PURE__ */ jsx("section", {
			className: "bg-olive-900 text-cream",
			children: /* @__PURE__ */ jsxs("div", {
				className: "mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24",
				children: [
					/* @__PURE__ */ jsx("p", {
						className: "mb-3 text-sm font-bold tracking-[0.2em] text-lemon uppercase",
						children: "Kind words"
					}),
					/* @__PURE__ */ jsx("h2", {
						className: "font-display text-3xl font-medium sm:text-4xl md:text-5xl",
						children: "From our guests"
					}),
					/* @__PURE__ */ jsx("div", {
						className: "mt-10 grid gap-6 sm:mt-12 md:grid-cols-3",
						children: testimonials.map((t) => /* @__PURE__ */ jsxs("figure", {
							className: "flex flex-col justify-between rounded-[1.5rem] bg-white/5 p-6 ring-1 ring-white/10 sm:p-8",
							children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("p", {
								className: "text-lemon",
								"aria-label": "Rated 5 out of 5",
								children: "★★★★★"
							}), /* @__PURE__ */ jsxs("blockquote", {
								className: "font-display mt-4 text-xl leading-snug font-light italic",
								children: [
									"“",
									t.quote,
									"”"
								]
							})] }), /* @__PURE__ */ jsxs("figcaption", {
								className: "mt-8 text-sm",
								children: [/* @__PURE__ */ jsx("span", {
									className: "font-semibold",
									children: t.name
								}), /* @__PURE__ */ jsxs("span", {
									className: "text-olive-200",
									children: [" · ", t.detail]
								})]
							})]
						}, t.name))
					})
				]
			})
		}),
		latest.length > 0 && /* @__PURE__ */ jsxs("section", {
			className: "mx-auto max-w-6xl px-4 pt-16 sm:px-6 sm:pt-24",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "flex flex-wrap items-end justify-between gap-6",
				children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("p", {
					className: "mb-3 text-sm font-bold tracking-[0.2em] text-terracotta uppercase",
					children: "From the journal"
				}), /* @__PURE__ */ jsx("h2", {
					className: "font-display text-3xl font-medium text-olive-900 sm:text-4xl md:text-5xl",
					children: "Stories from our kitchen"
				})] }), /* @__PURE__ */ jsxs("a", {
					href: "/blog",
					className: "group font-semibold text-olive-900 underline decoration-lemon decoration-2 underline-offset-8",
					children: [
						"All stories",
						" ",
						/* @__PURE__ */ jsx("span", {
							className: "inline-block transition group-hover:translate-x-1",
							children: "→"
						})
					]
				})]
			}), /* @__PURE__ */ jsx("div", {
				className: "mt-10 grid gap-8 sm:mt-12 md:grid-cols-3",
				children: latest.map((post) => /* @__PURE__ */ jsxs("a", {
					href: `/posts/${post.slug}`,
					className: "group block",
					children: [
						post.image && /* @__PURE__ */ jsx("div", {
							className: "aspect-[4/3] overflow-hidden rounded-[1.5rem]",
							children: /* @__PURE__ */ jsx("img", {
								src: cdn(post.image, 700),
								alt: "",
								loading: "lazy",
								width: 700,
								height: 525,
								className: "h-full w-full object-cover transition duration-700 group-hover:scale-105"
							})
						}),
						/* @__PURE__ */ jsx("time", {
							dateTime: post.date,
							className: "mt-5 block text-sm font-medium text-olive-500",
							children: formatDate(post.date)
						}),
						/* @__PURE__ */ jsx("h3", {
							className: "font-display mt-2 text-2xl leading-snug font-medium text-olive-900 group-hover:text-terracotta",
							children: post.title
						})
					]
				}, post.slug))
			})]
		}),
		/* @__PURE__ */ jsx("section", {
			className: "mx-auto max-w-6xl px-4 pt-16 sm:px-6 sm:pt-24",
			children: /* @__PURE__ */ jsxs("div", {
				className: "relative overflow-hidden rounded-[2rem] bg-lemon px-6 py-12 text-center text-olive-900 sm:px-8 sm:py-16 md:px-16",
				children: [
					/* @__PURE__ */ jsx("div", {
						"aria-hidden": "true",
						className: "absolute -top-24 -left-16 h-64 w-64 rounded-full bg-lemon-soft/60"
					}),
					/* @__PURE__ */ jsx("div", {
						"aria-hidden": "true",
						className: "absolute -right-10 -bottom-28 h-72 w-72 rounded-full bg-olive-900/10"
					}),
					/* @__PURE__ */ jsx("h2", {
						className: "font-display relative text-3xl font-medium sm:text-4xl md:text-5xl",
						children: "Pull up a chair"
					}),
					/* @__PURE__ */ jsx("p", {
						className: "relative mx-auto mt-4 max-w-lg text-base sm:text-lg",
						children: "Save a table in our dining room or on the patio, or message our team about private events and catering."
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "relative mt-8 flex flex-col justify-center gap-3 sm:flex-row",
						children: [/* @__PURE__ */ jsx("a", {
							href: "/booking",
							className: "inline-block rounded-full bg-olive-900 px-8 py-4 font-semibold text-cream transition hover:-translate-y-0.5 hover:bg-olive-700",
							children: "Book a table"
						}), /* @__PURE__ */ jsx("a", {
							href: "/contact",
							className: "inline-block rounded-full border border-olive-900/25 px-8 py-4 font-semibold text-olive-900 transition hover:bg-olive-900/5",
							children: "Contact us"
						})]
					})
				]
			})
		})
	] });
}
export { Home as component };
