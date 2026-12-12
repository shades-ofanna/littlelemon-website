import { i as newestPosts, n as formatDate } from "./blog-BbjH2GjG.js";
import { t as cdn } from "./site-D7ZZUSTx.js";
import { t as CategoryLinks } from "./category-links-BIICLW3U.js";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
// src/components/blog-posts.tsx
function BlogPosts({ title, intro, posts, categories, selectedCategory }) {
	const [lead, ...rest] = newestPosts(posts);
	return /* @__PURE__ */ jsxs("div", {
		className: "mx-auto max-w-6xl px-4 pt-14 sm:px-6 sm:pt-20",
		children: [
			/* @__PURE__ */ jsx("p", {
				className: "rise rise-1 mb-3 text-sm font-bold tracking-[0.2em] text-terracotta uppercase",
				children: selectedCategory ? "Journal · Category" : "Journal"
			}),
			/* @__PURE__ */ jsx("h1", {
				className: "font-display rise rise-2 max-w-3xl text-4xl leading-[1.06] font-medium text-olive-900 sm:text-5xl md:text-6xl",
				children: title
			}),
			intro && /* @__PURE__ */ jsx("p", {
				className: "rise rise-3 mt-4 max-w-xl text-base text-olive-700 sm:mt-5 sm:text-lg",
				children: intro
			}),
			/* @__PURE__ */ jsx("div", {
				className: "rise rise-4 mt-7 sm:mt-8",
				children: /* @__PURE__ */ jsx(CategoryLinks, {
					categories,
					selected: selectedCategory,
					showAll: true
				})
			}),
			!lead && /* @__PURE__ */ jsxs("div", {
				className: "mt-12 rounded-[1.5rem] bg-paper p-8 text-olive-700 sm:mt-16 sm:p-10",
				children: [/* @__PURE__ */ jsx("p", { children: selectedCategory ? `No stories in ${selectedCategory} yet.` : "No stories published yet. Check back soon." }), selectedCategory && /* @__PURE__ */ jsx("a", {
					href: "/blog",
					className: "mt-4 inline-block font-semibold underline decoration-lemon underline-offset-4",
					children: "Browse all stories"
				})]
			}),
			lead && /* @__PURE__ */ jsxs("article", {
				className: "group mt-12 grid items-center gap-6 sm:mt-14 sm:gap-8 md:grid-cols-[1.3fr_1fr] md:gap-12",
				children: [lead.image && /* @__PURE__ */ jsx("a", {
					href: `/posts/${lead.slug}`,
					tabIndex: -1,
					"aria-hidden": "true",
					className: "block aspect-[4/3] overflow-hidden rounded-[1.5rem] sm:rounded-[2rem]",
					children: /* @__PURE__ */ jsx("img", {
						src: cdn(lead.image, 1100),
						alt: "",
						width: 1100,
						height: 825,
						className: "h-full w-full object-cover transition duration-700 group-hover:scale-105"
					})
				}), /* @__PURE__ */ jsxs("div", { children: [
					/* @__PURE__ */ jsx(PostMeta, { post: lead }),
					/* @__PURE__ */ jsx("h2", {
						className: "font-display mt-3 text-3xl leading-tight font-medium text-olive-900 md:text-4xl",
						children: /* @__PURE__ */ jsx("a", {
							href: `/posts/${lead.slug}`,
							className: "hover:text-terracotta",
							children: lead.title
						})
					}),
					/* @__PURE__ */ jsx("p", {
						className: "mt-4 text-base leading-relaxed text-olive-700 sm:text-lg",
						children: lead.summary
					}),
					/* @__PURE__ */ jsx("a", {
						href: `/posts/${lead.slug}`,
						className: "mt-6 inline-block font-semibold text-olive-900 underline decoration-lemon decoration-2 underline-offset-8",
						"aria-label": `Read ${lead.title}`,
						children: "Read the story →"
					})
				] })]
			}),
			rest.length > 0 && /* @__PURE__ */ jsx("div", {
				className: "mt-14 grid gap-x-8 gap-y-12 border-t border-olive-900/15 pt-12 sm:mt-20 sm:grid-cols-2 sm:gap-y-14 sm:pt-14 lg:grid-cols-3",
				children: rest.map((post) => /* @__PURE__ */ jsxs("article", {
					className: "group",
					children: [
						post.image && /* @__PURE__ */ jsx("a", {
							href: `/posts/${post.slug}`,
							tabIndex: -1,
							"aria-hidden": "true",
							className: "block aspect-[4/3] overflow-hidden rounded-[1.5rem]",
							children: /* @__PURE__ */ jsx("img", {
								src: cdn(post.image, 700),
								alt: "",
								loading: "lazy",
								width: 700,
								height: 525,
								className: "h-full w-full object-cover transition duration-700 group-hover:scale-105"
							})
						}),
						/* @__PURE__ */ jsx("div", {
							className: "mt-5",
							children: /* @__PURE__ */ jsx(PostMeta, { post })
						}),
						/* @__PURE__ */ jsx("h2", {
							className: "font-display mt-2 text-2xl leading-snug font-medium text-olive-900",
							children: /* @__PURE__ */ jsx("a", {
								href: `/posts/${post.slug}`,
								className: "hover:text-terracotta",
								children: post.title
							})
						}),
						/* @__PURE__ */ jsx("p", {
							className: "mt-2 leading-relaxed text-olive-700",
							children: post.summary
						})
					]
				}, post.slug))
			})
		]
	});
}
function PostMeta({ post }) {
	return /* @__PURE__ */ jsxs("p", {
		className: "flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium text-olive-500",
		children: [/* @__PURE__ */ jsx("time", {
			dateTime: post.date,
			children: formatDate(post.date)
		}), post.categories.length > 0 && /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("span", {
			"aria-hidden": "true",
			children: "·"
		}), /* @__PURE__ */ jsx("span", { children: post.categories.join(", ") })] })]
	});
}
export { BlogPosts as t };
