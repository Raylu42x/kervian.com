const markdownIt = require('markdown-it');
const md = markdownIt();

// Files with no `date:` front matter all get their file-creation time, which is
// identical after a fresh clone. Eleventy then breaks ties by file-discovery
// order, which varies between builds, so cards shuffled on every build.
// Sort by date, then by path, so the order is the same every time.
const byDateThenPath = (a, b) => (a.date - b.date) || a.inputPath.localeCompare(b.inputPath);

module.exports = function(eleventyConfig) {
  eleventyConfig.addFilter('markdown', (content) => md.render(content || ''));

  // Projects collection
  eleventyConfig.addCollection("projects", function(collectionApi) {
    return collectionApi.getAll().filter(item => (item.data.tags || []).includes("project")).sort(byDateThenPath);
  });

  // Tutorials collection
  eleventyConfig.addCollection("tutorials", function(collectionApi) {
    return collectionApi.getAll().filter(item => (item.data.tags || []).includes("build")).sort(byDateThenPath);
  });

  // Games collection
  eleventyConfig.addCollection("games", function(collectionApi) {
    return collectionApi.getAll().filter(item => {
      // Must be inside src/games/ AND not the index.md (Hub page)
      const isGameFolder = item.inputPath.includes("src/games/") &&
                          !item.inputPath.endsWith("index.md") &&
                          item.inputPath.endsWith("index.html");
      return isGameFolder;
    }).sort(byDateThenPath);
  });


  eleventyConfig.addGlobalData("year", () => new Date().getFullYear());

  // Passthrough copy for CSS
  eleventyConfig.addPassthroughCopy({"src/css": "css"});

  // Passthrough copy for games folder
  eleventyConfig.addPassthroughCopy({"src/games": "games"});

  // Passthrough copy for FLL 2025-26 site archive
  eleventyConfig.addPassthroughCopy({"src/projects/fll-2025-26/site": "projects/fll-2025-26/site"});

  // Passthrough copy for Balloon Bunch site archive
  eleventyConfig.addPassthroughCopy({"src/projects/balloon-bunch/site": "projects/balloon-bunch/site"});

  return {
    dir: {
      input: "src",        // your source files
      output: "docs",      // <-- change here
      includes: "_includes",
      pathPrefix: "/"
    },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
    dataTemplateEngine: "njk"
  };


};
