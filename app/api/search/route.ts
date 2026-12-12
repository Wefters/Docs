/** Search endpoint for the site's search dialog, indexing every page of the four sections. */

import { createSearchAPI } from "fumadocs-core/search/server";
import { docsSource, pluginSource, cliSource, changelogSource } from "@/lib/source";

/** Search index entries for every page of a source. */
function toIndexes(source: typeof docsSource | typeof pluginSource | typeof cliSource | typeof changelogSource) {
  return source.getPages().map((page) => ({
    title: page.data.title,
    description: page.data.description,
    url: page.url,
    id: page.url,
    structuredData: page.data.structuredData,
  }));
}

export const { GET } = createSearchAPI("advanced", {
  indexes: [...toIndexes(docsSource), ...toIndexes(pluginSource), ...toIndexes(cliSource), ...toIndexes(changelogSource)],
});
