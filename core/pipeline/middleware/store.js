// Copyright (C) 2021-2026 Sourav K (Twilight)
//
// Part of 𝐒𝐘𝐍𝐀𝐏𝐒𝐄-𝐗 모-MD, free software under version 3 of the GNU General Public
// License with additional terms. See the LICENSE and NOTICE files.

const { storeMessage } = require("../../store");

module.exports = async function store(env, next) {
  await storeMessage(env.msg);
  await next();
};
