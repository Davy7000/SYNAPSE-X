// Copyright (C) 2021-2026 Sourav K (Twilight)
//
// Part of 𝐒𝐘𝐍𝐀𝐏𝐒𝐄-𝐗 모-MD, free software under version 3 of the GNU General Public
// License with additional terms. See the LICENSE and NOTICE files.

const config = require("../../../config");

module.exports = {
  inSpamScope: (env) => env.jid.endsWith("us") || Boolean(config.PM_ANTISPAM),
};
