const svgContents = require("eleventy-plugin-svg-contents");
module.exports = function (eleventyConfig) {
  //svg Plugin
  eleventyConfig.addPlugin(svgContents);

  // This will stop the default behaviour of foo.html being turned into foo/index.html
  eleventyConfig.addGlobalData("permalink", "{{ page.filePathStem }}.html");

  // This will copy this folder to the output without modifying it at all
  eleventyConfig.addPassthroughCopy("content/assets");

  // This defines which files will be copied
  eleventyConfig.setTemplateFormats(["html", "njk", "txt", "js", "css", "xml", "json"]);
  
  return {
    dir: {
      input: "content",
      output: "public",
    },
  };
};