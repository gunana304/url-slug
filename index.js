#!/usr/bin/env node
function urlSlug(str) {
  return str.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}
if (require.main === module) {
  const input = process.argv.slice(2).join(' ');
  console.log(urlSlug(input));
}
module.exports = urlSlug;
// unicode
