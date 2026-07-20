"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/main.ts
var main_exports = {};
__export(main_exports, {
  default: () => PublicPathFixPlugin
});
module.exports = __toCommonJS(main_exports);
var import_obsidian = require("obsidian");
var DEFAULT_SETTINGS = {
  publicPrefix: "public"
};
var PublicPathFixPlugin = class extends import_obsidian.Plugin {
  settings;
  async onload() {
    await this.loadSettings();
    this.addSettingTab(new PublicPathFixSettingTab(this.app, this));
    this.registerMarkdownPostProcessor((el) => {
      const prefix = this.settings.publicPrefix;
      if (!prefix) return;
      el.querySelectorAll("img[src]").forEach((img) => {
        const src = img.getAttribute("src");
        if (src.startsWith("/") && !src.startsWith("//")) {
          img.setAttribute("src", prefix + src);
        }
      });
    });
  }
  async loadSettings() {
    this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData());
  }
  async saveSettings() {
    await this.saveData(this.settings);
  }
};
var PublicPathFixSettingTab = class extends import_obsidian.PluginSettingTab {
  plugin;
  constructor(app, plugin) {
    super(app, plugin);
    this.plugin = plugin;
  }
  display() {
    const { containerEl } = this;
    containerEl.empty();
    containerEl.createEl("h2", { text: "Public Path Fix \u8BBE\u7F6E" });
    new import_obsidian.Setting(containerEl).setName("Public \u76EE\u5F55\u524D\u7F00").setDesc(
      "\u56FE\u7247\u8DEF\u5F84\u4EE5 / \u5F00\u5934\u65F6\uFF0C\u81EA\u52A8\u5728\u524D\u9762\u52A0\u4E0A\u6B64\u524D\u7F00\u3002\u9ED8\u8BA4 public \u8868\u793A /img.png \u2192 public/img.png"
    ).addText(
      (text) => text.setPlaceholder("public").setValue(this.plugin.settings.publicPrefix).onChange(async (value) => {
        this.plugin.settings.publicPrefix = value.trim();
        await this.plugin.saveSettings();
      })
    );
  }
};
