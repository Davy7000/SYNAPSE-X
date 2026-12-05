// Copyright (C) 2021-2026 Sourav K (Twilight)
//
// Part of 𝐒𝐘𝐍𝐀𝐏𝐒𝐄-𝐗 모-MD, free software under version 3 of the GNU General Public
// License with additional terms. See the LICENSE and NOTICE files.

// kept for plugins that require("../core/sudo"); the code lives in core/identity.js
const { getSudoMap, getSudoList, isSudo } = require("./identity");

module.exports = { getSudoMap, getSudoList, isSudo };
