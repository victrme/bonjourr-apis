interface FontSourceList {
    /*id: string,*/
    family: string,
    lastModified: string
}

using file = Deno.openSync("services/assets/font_popularity.txt", { write: true });
const response = await fetch('https://api.fontsource.org/v1/fonts')
const fontSourceList = await response.json() as FontSourceList;

const fonts = fontSourceList
/* lastModified string .sort() codes are from https://stackoverflow.com/questions/40472548/typescript-sort-strings-descending */
/* Both of these lines of .sort() codes work and should produce the same output, so I'm not sure which coding style will suit best for you. */
/*.sort((a, b) => (a.lastModified > b.lastModified ? -1 : 1))*/
.sort((a, b) => b.lastModified.localeCompare(a.lastModified))
.map(font => font.family)
.join(',')

const encoder = new TextEncoder();
const data = encoder.encode(fonts);

file.writeSync(data);
