import { a as allPosts_default, r as getCategories } from "./blog-BbjH2GjG.js";
import { t as BlogPosts } from "./blog-posts-HDcfbIRA.js";
import { jsx } from "react/jsx-runtime";
// src/routes/blog.tsx?tsr-split=component
function BlogIndex() {
	return /* @__PURE__ */ jsx(BlogPosts, {
		title: "The Little Lemon Journal",
		intro: "Recipes, the people behind them, and notes from the market. Pour a lemonade and stay a while.",
		posts: allPosts_default,
		categories: getCategories(allPosts_default)
	});
}
export { BlogIndex as component };
