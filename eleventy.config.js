import { processImages } from "./scripts/images.js";

export default function (eleventyConfig) {
  // Process photos before every build. Already-processed photos are
  // skipped, so this is quick after the first run.
  eleventyConfig.on("eleventy.before", async () => {
    await processImages({
      srcDir: "content/images",
      outDir: ".cache/img",
      metaDir: ".cache/meta",
      manifestFile: ".cache/data/images.json",
    });
  });
  eleventyConfig.addWatchTarget("content/images/");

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
