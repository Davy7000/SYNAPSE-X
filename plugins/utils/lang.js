// Copyright (C) 2021-2026 Sourav K (Twilight)
//
// Part of 𝐒𝐘𝐍𝐀𝐏𝐒𝐄-𝐗 모-MD, free software under version 3 of the GNU General Public
// License with additional terms. See the LICENSE and NOTICE files.

const { LANGUAGE } = require("../../config");
const { existsSync, readFileSync } = require("fs");
const path = require("path");
require("../../core/string-format");
const load = (name) =>
  JSON.parse(readFileSync(path.join(__dirname, "lang", name + ".json")));
const english = load("english");
const wanted =
  /^[a-z_-]+$/i.test(LANGUAGE || "") &&
  existsSync(path.join(__dirname, "lang", LANGUAGE + ".json"))
    ? load(LANGUAGE)
    : english;
// missing keys fall back to english so a partial translation never prints undefined
const json = { ...wanted, STRINGS: {} };
for (const section of new Set([
  ...Object.keys(english.STRINGS),
  ...Object.keys(wanted.STRINGS || {}),
]))
  json.STRINGS[section] = {
    ...english.STRINGS[section],
    ...(wanted.STRINGS || {})[section],
  };
function getString(file) {
  return json["STRINGS"][file];
}
module.exports = { language: json, getString: getString };
