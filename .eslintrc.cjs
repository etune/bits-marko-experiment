module.exports = {
    root: true,
    env: {
        node: true,
        browser: true,
        es2024: true
    },
    extends: [
        "eslint:recommended",
        "plugin:marko/recommended"
    ],
    parserOptions: {
        ecmaVersion: "latest",
        sourceType: "module"
    },
    rules: {
        "marko/no-deprecated-tags": "warn",
        "no-unused-vars": ["warn", {
            "argsIgnorePattern": "^_",
            "varsIgnorePattern": "^_"
        }]
    }
};
