import { readFile } from "node:fs/promises";
import { join } from "node:path";
import postcssSassPlugin from "@csstools/postcss-sass";
import removeEmpty from "postcss-discard-empty";
import postcssFunctions from "postcss-functions";
import postcssSassParser from "postcss-scss";
import {
	appendImportantPlugin,
	selectorReplacementPlugin,
} from "web-app-class-maps/postcss-plugins";

const unquote = (str) => str.replace(/"/g, "");

/**
 * @typedef {"mono" | "normal"} IconType
 */

const functions = {
	/**
	 * Output: `file("name"[, "type"])` => `url("data:image/png;base64,${base64}")`
	 *
	 * @param {string} name File name without the extension.
	 * @param {IconType} type
	 */
	file: async (name, type = "normal") => {
		const fileName = `${unquote(name)}.png`;
		const file = join("assets", "icons", unquote(type), fileName);
		const base64 = await readFile(file, "base64");
		return `url("data:image/png;base64,${base64}")`;
	},

	/**
	 * Output: `icon("name"[, "type"])` => `var(--icon-${type}-${name})`
	 *
	 * @param {string} name File name without the extension.
	 * @param {IconType} type
	 */
	icon: (name, type = "normal") => {
		return `var(--icon-${unquote(type)}-${unquote(name)})`;
	},
};

/** @type {import("postcss-load-config").Config} */
export default {
	map: false,
	parser: postcssSassParser,
	plugins: [
		postcssFunctions({ functions }),
		postcssSassPlugin({
			includePaths: ["src"],
			silenceDeprecations: ["legacy-js-api", "mixed-decls", "moz-document"],
		}),
		selectorReplacementPlugin({
			ignore: [
				"steam/client/desktop/millennium/s",
				"steam/client/popups/contextmenus/friendsui",
			],
		}),
		appendImportantPlugin({
			filter: [/^(:where\()?:root/],
		}),
		removeEmpty(),
	],
};
