/** biome-ignore-all lint/suspicious/noTemplateCurlyInString: Lodash template */

/** @type {import("semantic-release").GlobalConfig} */
export default {
	plugins: [
		"@semantic-release/commit-analyzer",
		"@semantic-release/release-notes-generator",
		"@semantic-release/npm",
		"@semantic-release/github",
		[
			"@semantic-release/exec",
			{
				prepareCmd: "scripts/release ${nextRelease.version}",
			},
		],
		[
			"@semantic-release/git",
			{
				assets: ["package.json", "skin.json", "steam_import.css"],
				message: "chore(release): ${nextRelease.version}",
			},
		],
	],
};
