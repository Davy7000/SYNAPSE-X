// Copyright (C) 2021-2026 Sourav K (Twilight)
//
// Part of 𝐒𝐘𝐍𝐀𝐏𝐒𝐄-𝐗 모-MD, free software under version 3 of the GNU General Public
// License with additional terms. See the LICENSE and NOTICE files.

const { derived } = require("../../config/derived");

const blockedChatList = derived("BLOCK_CHAT", (raw) => (raw || "")?.split(","));
const blockedJidList = derived("RG", (raw) => (raw || "")?.split(","));

module.exports = async function blocklist(env, next) {
  if (blockedChatList().includes(env.jid) || blockedJidList().includes(env.jid))
    return;
  await next();
};
