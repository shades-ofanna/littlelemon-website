import { a as allPosts_default, i as newestPosts, n as formatDate } from "./blog-BbjH2GjG.js";
import { t as cdn } from "./site-D7ZZUSTx.js";
import { t as CategoryLinks } from "./category-links-BIICLW3U.js";
import { n as Route } from "./router-kIyoYwgO.js";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
// src/routes/posts.$slug.tsx?tsr-split=component
function RouteComponent() {
	const post = Route.useLoaderData();
	const more = newestPosts(allPosts_default).filter((p) => p.slug !== post.slug).slice(0, 2);
	return /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsxs("article", {
			className: "mx-auto max-w-3xl px-4 pt-10 sm:px-6 sm:pt-16",
			children: [
				/* @__PURE__ */ jsx("a", {
					href: "/blog",
					className: "mb-8 inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-olive-700 hover:text-olive-900 sm:mb-10",
					children: "← Back to the journal"
				}),
				/* @__PURE__ */ jsx("time", {
					dateTime: post.date,
					className: "rise rise-1 block text-sm font-medium tracking-wide text-terracotta",
					children: formatDate(post.date)
				}),
				/* @__PURE__ */ jsx("h1", {
					className: "font-display rise rise-2 mt-3 text-3xl leading-[1.1] font-medium text-olive-900 sm:text-4xl md:text-5xl",
					children: post.title
				}),
				/* @__PURE__ */ jsx("p", {
					className: "rise rise-3 mt-4 text-lg leading-relaxed text-olive-700 sm:mt-5 sm:text-xl",
					children: post.summary
				}),
				/* @__PURE__ */ jsx("div", {
					className: "rise rise-4 mt-6",
					children: /* @__PURE__ */ jsx(CategoryLinks, { categories: post.categories })
				})
			]
		}),
		post.image && /* @__PURE__ */ jsx("div", {
			className: "mx-auto mt-8 max-w-5xl px-4 sm:mt-12 sm:px-6",
			children: /* @__PURE__ */ jsx("img", {
				src: cdn(post.image, 1400),
				srcSet: `${cdn(post.image, 800)} 800w, ${cdn(post.image, 1400)} 1400w`,
				sizes: "(min-width: 1024px) 1000px, 100vw",
				alt: post.imageAlt ?? post.title,
				width: 1400,
				height: 1050,
				className: "aspect-[16/10] w-full rounded-[1.5rem] object-cover sm:rounded-[2rem]"
			})
		}),
		/* @__PURE__ */ jsxs("div", {
			className: "mx-auto max-w-3xl px-4 sm:px-6",
			children: [/* @__PURE__ */ jsx("div", {
				className: "prose prose-base sm:prose-lg prose-headings:font-display prose-headings:font-medium prose-headings:text-olive-900 prose-p:text-olive-700 prose-li:text-olive-700 prose-strong:text-olive-900 prose-a:text-terracotta prose-a:decoration-lemon prose-a:underline-offset-4 prose-blockquote:border-lemon prose-blockquote:font-display prose-blockquote:text-xl sm:prose-blockquote:text-2xl prose-blockquote:font-light prose-blockquote:text-olive-900 prose-pre:overflow-x-auto prose-img:rounded-2xl mt-10 max-w-none break-words sm:mt-12",
				dangerouslySetInnerHTML: { __html: post.html }
			}), /* @__PURE__ */ jsxs("div", {
				className: "mt-12 flex flex-col items-start justify-between gap-4 rounded-[1.5rem] bg-paper p-6 sm:flex-row sm:items-center sm:p-8",
				children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("p", {
					className: "font-display text-2xl font-medium text-olive-900",
					children: "Hungry yet?"
				}), /* @__PURE__ */ jsx("p", {
					className: "mt-1 text-sm text-olive-700",
					children: "Order your favorites for pickup or save a table in our dining room."
				})] }), /* @__PURE__ */ jsxs("div", {
					className: "flex flex-wrap gap-3",
					children: [/* @__PURE__ */ jsx("a", {
						href: "/menu",
						className: "rounded-full bg-olive-900 px-5 py-2.5 text-sm font-semibold text-cream hover:bg-olive-700",
						children: "See the menu"
					}), /* @__PURE__ */ jsx("a", {
						href: "/booking",
						className: "rounded-full border border-olive-900/20 px-5 py-2.5 text-sm font-semibold text-olive-900 hover:bg-cream",
						children: "Book a table"
					})]
				})]
			})]
		}),
		more.length > 0 && /* @__PURE__ */ jsxs("aside", {
			className: "mx-auto mt-16 max-w-5xl px-4 sm:mt-20 sm:px-6",
			children: [/* @__PURE__ */ jsx("h2", {
				className: "text-sm font-bold tracking-[0.2em] text-terracotta uppercase",
				children: "Keep reading"
			}), /* @__PURE__ */ jsx("div", {
				className: "mt-6 grid gap-6 sm:grid-cols-2",
				children: more.map((p) => /* @__PURE__ */ jsxs("a", {
					href: `/posts/${p.slug}`,
					className: "group flex gap-4 rounded-[1.5rem] bg-paper p-4 transition hover:bg-lemon-soft/50 sm:gap-5",
					children: [p.image && /* @__PURE__ */ jsx("img", {
						src: cdn(p.image, 300),
						alt: "",
						loading: "lazy",
						width: 300,
						height: 300,
						className: "h-20 w-20 shrink-0 rounded-xl object-cover sm:h-24 sm:w-24"
					}), /* @__PURE__ */ jsxs("span", {
						className: "self-center",
						children: [/* @__PURE__ */ jsx("span", {
							className: "block text-sm text-olive-500",
							children: formatDate(p.date)
						}), /* @__PURE__ */ jsx("span", {
							className: "font-display mt-1 block text-lg leading-snug text-olive-900 group-hover:text-terracotta sm:text-xl",
							children: p.title
						})]
					})]
				}, p.slug))
			})]
		})
	] });
}
export { RouteComponent as component };
