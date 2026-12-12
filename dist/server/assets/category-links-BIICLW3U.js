import { jsx, jsxs } from "react/jsx-runtime";
// src/components/category-links.tsx
function CategoryLinks({ categories, selected, showAll = false }) {
	if (!categories.length) return null;
	const pill = "inline-flex min-h-[40px] items-center rounded-full border px-4 py-1.5 text-sm font-medium transition aria-[current=page]:border-olive-900 aria-[current=page]:bg-olive-900 aria-[current=page]:text-cream border-olive-900/15 text-olive-700 hover:border-olive-900/40 hover:text-olive-900";
	return /* @__PURE__ */ jsxs("nav", {
		"aria-label": "Categories",
		className: "flex flex-wrap gap-2",
		children: [showAll && /* @__PURE__ */ jsx("a", {
			href: "/blog",
			"aria-current": selected ? void 0 : "page",
			className: pill,
			children: "All stories"
		}), categories.map((category) => /* @__PURE__ */ jsx("a", {
			href: `/category/${encodeURIComponent(category)}`,
			"aria-current": selected === category ? "page" : void 0,
			className: pill,
			children: category
		}, category))]
	});
}
export { CategoryLinks as t };
