const js = require("@eslint/js");
const globals = require("globals");

const extensionConfig = {
	languageOptions: {
		ecmaVersion: 2017,
		sourceType: "commonjs",
		globals: {
			...globals.es2017,
			...globals.commonjs,
			Dialog: "readonly",
			File: "readonly",
			FileInfo: "readonly",
			MapObject: "readonly",
			ObjectGroup: "readonly",
			TextFile: "readonly",
			TileLayer: "readonly",
			TileMap: "readonly",
			Tile: "readonly",
			tiled: "readonly"
		}
	},
	rules: {
		indent: ["error", "tab"],
		"linebreak-style": ["error", "unix"],
		semi: ["error", "always"]
	}
};

module.exports = [
	js.configs.recommended,
	{
		files: ["**/*.js", "**/*.mjs"],
		...extensionConfig
	},
	{
		files: ["**/*.mjs"],
		languageOptions: {
			sourceType: "module"
		}
	},
	{
		files: ["eslint.config.js"],
		languageOptions: {
			ecmaVersion: "latest",
			globals: globals.node
		}
	}
];
