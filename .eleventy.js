import { parse } from 'csv-parse/sync'

export default async function(eleventyConfig) {
	eleventyConfig.addDataExtension("csv", (contents) => {
        const records = parse(contents, {
            columns: true,
            skip_empty_lines: true,
            relax_column_count: true,
            delimiter: ",",
            trim: true,
        })

        return records
    })

    eleventyConfig.addFilter("debug", (content) => `<pre>${JSON.stringify(content, null, 2)}</pre>`);
};