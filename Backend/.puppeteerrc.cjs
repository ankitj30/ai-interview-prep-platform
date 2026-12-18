const { join } = require("path")

/**
 * Store Puppeteer's Chrome binary inside the project directory on Render
 * so the browser downloaded during build remains available at runtime.
 * @type {import("puppeteer").Configuration}
 */
module.exports = process.env.RENDER
    ? { cacheDirectory: join(__dirname, ".cache", "puppeteer") }
    : {}
