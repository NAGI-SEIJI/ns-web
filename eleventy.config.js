import { processImages } from "./scripts/images.js";
import { buildProducts } from "./scripts/products.js";

export default function (eleventyConfig) {
  // Process photos and the product sheet before every build.
  // Already-processed photos are skipped, so this is quick after the first run.
  eleventyConfig.on("eleventy.before", async () => {
    const images = await processImages({
      srcDir: "content/images",
      outDir: ".cache/img",
      metaDir: ".cache/meta",
      manifestFile: ".cache/data/images.json",
    });
    await buildProducts({
      productsFile: "content/products.csv",
      settingsFile: "content/settings.csv",
      images,
      outFile: ".cache/data/products.json",
    });
  });
  eleventyConfig.addWatchTarget("content/");

  eleventyConfig.addPassthroughCopy("src/assets");
  eleventyConfig.addPassthroughCopy({ ".cache/img": "img", ".cache/data": "data" });

  return {
    dir: {
      input: "src",
      includes: "_includes",
      output: "_site",
    },
  };
}
