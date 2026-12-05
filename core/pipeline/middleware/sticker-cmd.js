// Copyright (C) 2021-2026 Sourav K (Twilight)
//
// Part of 𝐒𝐘𝐍𝐀𝐏𝐒𝐄-𝐗 모-MD, free software under version 3 of the GNU General Public
// License with additional terms. See the LICENSE and NOTICE files.

const { stickcmd } = require("../../db/models/schedules");

module.exports = async function stickerCmd(env, next) {
  if (env.stickerPending) {
    const stickers = await stickcmd.get();
    const inside = env.msg.message.stickerMessage.fileSha256.toString();
    const found = stickers.find((e) => e.dataValues.file === inside);
    if (found) env.text = found.command;
  }
  await next();
};
