// Copyright (C) 2021-2026 Sourav K (Twilight)
//
// Part of 𝐒𝐘𝐍𝐀𝐏𝐒𝐄-𝐗 모-MD, free software under version 3 of the GNU General Public
// License with additional terms. See the LICENSE and NOTICE files.

const config = require("../../config");

function derived(key, parse) {
  let primed = false;
  let lastRaw;
  let value;
  return () => {
    const raw = config[key];
    if (!primed || raw !== lastRaw) {
      value = parse(raw);
      lastRaw = raw;
      primed = true;
    }
    return value;
  };
}

module.exports = { derived };
