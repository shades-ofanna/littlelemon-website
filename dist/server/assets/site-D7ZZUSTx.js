// src/lib/site.ts
var siteName = "Little Lemon";
var siteTagline = "Mediterranean kitchen & bar";
var siteDescription = "Little Lemon is a family-owned Mediterranean restaurant serving bright, seasonal dishes made from recipes passed down for generations.";
var contact = {
	street: "128 Lemon Grove Avenue",
	city: "Chicago, IL 60614",
	phone: "(312) 555-0147",
	phoneHref: "tel:+13125550147",
	email: "hello@littlelemon.com"
};
var hours = [
	{
		days: "Monday – Thursday",
		time: "11:30am – 9:30pm"
	},
	{
		days: "Friday – Saturday",
		time: "11:30am – 11:00pm"
	},
	{
		days: "Sunday",
		time: "10:00am – 9:00pm"
	}
];
var navLinks = [
	{
		href: "/",
		label: "Home"
	},
	{
		href: "/menu",
		label: "Menu"
	},
	{
		href: "/blog",
		label: "Journal"
	},
	{
		href: "/booking",
		label: "Reservations"
	},
	{
		href: "/contact",
		label: "Contact"
	}
];
var footerLinks = [
	{
		href: "/",
		label: "Home"
	},
	{
		href: "/menu",
		label: "Menu"
	},
	{
		href: "/cart",
		label: "Cart"
	},
	{
		href: "/blog",
		label: "Journal"
	},
	{
		href: "/booking",
		label: "Book a table"
	},
	{
		href: "/contact",
		label: "Contact"
	}
];
/** Serve a public image through the Netlify Image CDN at a given width. */
function cdn(src, width) {
	if (src.startsWith("https://")) return src;
	return `/.netlify/images?url=${encodeURIComponent(src)}&w=${width}&fm=webp&q=78`;
}
export { navLinks as a, siteTagline as c, hours as i, contact as n, siteDescription as o, footerLinks as r, siteName as s, cdn as t };
