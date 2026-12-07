import js from "@eslint/js";
import react from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";
import jsxA11y from "eslint-plugin-jsx-a11y";
import importPlugin from "eslint-plugin-import";
import boundaries from "eslint-plugin-boundaries";
import tseslint from "typescript-eslint";
import globals from "globals";
import prettier from "eslint-config-prettier";

export default [
    js.configs.recommended,

    {
        files: ["**/*.{js,jsx,ts,tsx}"],

        languageOptions: {
            parser: tseslint.parser,
            ecmaVersion: 2020,
            sourceType: "module",
        },

        plugins: {
            react,
            "react-hooks": reactHooks,
            "jsx-a11y": jsxA11y,
            import: importPlugin,
            boundaries,
        },

        settings: {
            react: {
                version: "detect",
            },
            "boundaries/elements": [
                { type: "shared", pattern: "src/shared/*" },
                { type: "entities", pattern: "src/entities/*" },
                { type: "features", pattern: "src/features/*" },
                { type: "widgets", pattern: "src/widgets/*" },
                { type: "pages", pattern: "src/pages/*" },
                { type: "app", pattern: "src/app/*" },
            ],
        },

        rules: {
            "no-unused-vars": [
                "error",
                {
                    varsIgnorePattern: "^_",
                    argsIgnorePattern: "^_",
                    caughtErrorsIgnorePattern: "^_",
                    destructuredArrayIgnorePattern: "^_",
                },
            ],
            ...react.configs.recommended.rules,
            ...react.configs["jsx-runtime"].rules,
            ...reactHooks.configs.recommended.rules,
            ...jsxA11y.configs.recommended.rules,
            ...importPlugin.configs.recommended.rules,
            // TypeScript and Node resolve imports; the import plugin's Node resolver
            // reports false positives for packages with modern exports.
            "import/no-unresolved": "off",

            "boundaries/dependencies": [
                "error",
                {
                    default: "disallow",
                    policies: [
                        { from: { element: { type: "features" } }, allow: { to: { element: { types: ["shared", "entities"] } } } },
                        { from: { element: { type: "entities" } }, allow: { to: { element: { type: "shared" } } } },
                        { from: { element: { type: "widgets" } }, allow: { to: { element: { types: ["shared", "features", "entities"] } } } },
                        { from: { element: { type: "pages" } }, allow: { to: { element: { types: ["widgets", "features", "entities", "shared"] } } } },
                    ],
                },
            ],
        },
    },
    {
        files: ["src/**/*.{js,jsx,ts,tsx}"],
        languageOptions: {
            globals: globals.browser,
        },
    },
    prettier,
];
