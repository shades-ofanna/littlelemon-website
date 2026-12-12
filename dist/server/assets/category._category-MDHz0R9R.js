import { a as allPosts_default, r as getCategories } from "./blog-BbjH2GjG.js";
import { t as BlogPosts } from "./blog-posts-HDcfbIRA.js";
import { i as Route } from "./router-kIyoYwgO.js";
import { jsx } from "react/jsx-runtime";
// src/routes/category.$category.tsx?tsr-split=component
function RouteComponent() {
	const { category, posts } = Route.useLoaderData();
	return /* @__PURE__ */ jsx(BlogPosts, {
		title: category,
		intro: `Stories from the Little Lemon kitchen filed under ${category}.`,
		posts,
		categories: getCategories(allPosts_default),
		selectedCategory: category
	});
}
export { RouteComponent as component };
