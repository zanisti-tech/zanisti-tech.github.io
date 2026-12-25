/* قەبارەی فایلی وانەکان بۆ پەڕەی ئۆفلاین */
const fs = require('fs');
const sizes = {};
fs.readdirSync('courses').filter(f => f.endsWith('.md') && f !== 'FORMAT.md').forEach(f => { sizes['courses/' + f] = fs.statSync('courses/' + f).size; });
fs.writeFileSync('courses/sizes.json', JSON.stringify(sizes));
