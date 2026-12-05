// Copyright (C) 2021-2026 Sourav K (Twilight)
//
// Part of 𝐒𝐘𝐍𝐀𝐏𝐒𝐄-𝐗 모, free software under version 3 of the GNU General Public
// License with additional terms. See the LICENSE and NOTICE files.

// only keys already used as booleans/numbers are typed; the rest stay raw strings because
// their readers (and gist plugins) compare or split them as strings.

const legacyBool = (raw) => raw === "true" || raw === "on";

const entries = {
  ALIVE: {
    type: "string",
    default: "_Ah boss je fonctionne je sais pas tu cherche quoi tu as faim?_",
  },
  BLOCK_CHAT: { type: "string", default: "" },
  // bool, but the default has always been the empty string
  PM_ANTISPAM: { type: "bool", default: "" },
  ALWAYS_ONLINE: { type: "bool", default: false },
  MANGLISH_CHATBOT: { type: "bool", default: false },
  ADMIN_ACCESS: { type: "bool", default: false },
  ADMIN_ACCESS_GROUPS: { type: "string", default: "" },
  AUTOMUTE_MSG: {
    type: "string",
    default: "_Group automuted!_\n_(edit AUTOMUTE_MSG)_",
  },
  ANTIWORD_WARN: { type: "string", default: "" },
  ANTI_SPAM: { type: "string", default: "919074309534-1632403322@g.us" },
  MULTI_HANDLERS: { type: "bool", default: false },
  AUTO_LIKE_STATUS: { type: "bool", default: false },
  STATUS_LIKE_EMOJI: { type: "string", default: "❤️" },
  DISABLE_START_MESSAGE: { type: "bool", default: true },
  DISABLE_EVAL: { type: "bool", default: "" },
  BUTTONS: { type: "bool", default: false },
  NOLOG: { type: "string", default: false, scope: "global" },
  DISABLED_COMMANDS: {
    type: "string",
    default: [],
    env: (raw) => (raw ? raw.split(",") : []),
  },
  ALIASES: { type: "string", default: "" },
  ANTI_BOT: { type: "string", default: "" },
  ANTISPAM_COUNT: { type: "string", default: "6/10" },
  AUTOUNMUTE_MSG: {
    type: "string",
    default: "_Group auto unmuted!_\n_(edit AUTOUNMUTE_MSG)_",
  },
  AUTO_READ_STATUS: { type: "bool", default: false },
  READ_MESSAGES: { type: "bool", default: false },
  PMB_VAR: { type: "bool", default: false },
  DIS_PM: { type: "bool", default: false },
  REJECT_CALLS: { type: "bool", default: false },
  ALLOWED_CALLS: { type: "string", default: "" },
  CALL_REJECT_MESSAGE: { type: "string", default: "" },
  CALL_AI_VOICE: { type: "string", default: "" },
  CALL_VOICEMAIL: { type: "bool", default: false },
  CALL_VOICEMAIL_DELAY: { type: "string", default: "15" },
  CALL_VOICEMAIL_SECONDS: { type: "string", default: "60" },
  CALL_VOICEMAIL_GREETING: { type: "string", default: "" },
  CALL_VOICEMAIL_AI: { type: "bool", default: false },
  CALL_VOICEMAIL_NOTE: { type: "string", default: "" },
  PMB: { type: "string", default: "_Personal messages not allowed, BLOCKED!_" },
  READ_COMMAND: { type: "bool", default: true },
  RG: {
    type: "string",
    default: "919074309534-1632403322@g.us,120363116963909366@g.us",
  },
  BOT_INFO: {
    type: "string",
    default: "𝐒𝐘𝐍𝐀𝐏𝐒𝐄-𝐗 모;T W I L I G H T  X;default",
  },
  RBG_KEY: { type: "string", default: "" },
  ALLOWED: { type: "string", default: "91,94,2" },
  NOT_ALLOWED: { type: "string", default: "852" },
  CHATBOT: { type: "string", default: "off" },
  HANDLERS: { type: "string", default: "!" },
  STICKER_DATA: { type: "string", default: "𝐒𝐘𝐍𝐀𝐏𝐒𝐄-𝐗 모" },
  FORCE_STICKER_DATA: { type: "bool", default: false },
  BOT_NAME: { type: "string", default: "𝐒𝐘𝐍𝐀𝐏𝐒𝐄-𝐗 모" },
  AUDIO_DATA: {
    type: "string",
    default: "default",
    env: (raw) => (raw === undefined || raw === "private" ? "default" : raw),
  },
  TAKE_KEY: { type: "string", default: "" },
  CMD_REACTION: { type: "string", default: false, env: legacyBool },
  MODE: {
    type: "string",
    default: "private",
    normalize: (v) => v.trim().toLowerCase(),
  },
  WARN: { type: "string", default: "3" },
  ANTILINK_WARN: { type: "string", default: "" },
  ANTI_DELETE: { type: "string", default: false, env: legacyBool },
  SUDO: { type: "string", default: "242050336960" },
  LANGUAGE: {
    type: "string",
    default: "french",
    scope: "global",
    restart: true,
  },
  AUTO_UPDATE: { type: "bool", default: true, scope: "global" },
  SUPPORT_GROUP: { type: "string", default: "https://t.me/synapsex242" },
  MAX_RECONNECT_ATTEMPTS: { type: "int", default: 10, scope: "global" },
  CMD_CONCURRENCY: { type: "int", default: 8, scope: "global" },
  CMD_TIMEOUT: { type: "int", default: 300, scope: "global" },

  DEBUG: {
    type: "string",
    default: false,
    scope: "global",
    env: (raw) => (raw === "frame" ? "frame" : legacyBool(raw)),
    external: true,
  },
  DATABASE_URL: { type: "string", scope: "global", external: true },
  SESSION: { type: "string", scope: "global", external: true },
  LOG_LEVEL: {
    type: "string",
    default: "warn",
    scope: "global",
    external: true,
  },
  RENDER_API_KEY: {
    type: "string",
    default: "",
    scope: "global",
    external: true,
  },
};

const FALLBACK = Object.freeze({
  type: "string",
  scope: "session",
  restart: false,
});

const schema = new Map(
  Object.entries(entries).map(([key, entry]) => [
    key,
    Object.freeze({ scope: "session", restart: false, ...entry }),
  ]),
);

function entryFor(key) {
  return schema.get(key) || FALLBACK;
}

module.exports = {
  schema,
  entryFor,
  has: (key) => schema.has(key),
  typeOf: (key) => entryFor(key).type,
  scopeOf: (key) => entryFor(key).scope,
  needsRestart: (key) => entryFor(key).restart === true,
};
