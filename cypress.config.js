const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: "https://www.saucedemo.com",
    chromeWebSecurity: false,
    screenshotsFolder: "evidencias/automatizados/screenshots",
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
