import { Plugin, PluginSettingTab, Setting, App } from "obsidian";

interface PublicPathFixSettings {
	publicPrefix: string;
}

const DEFAULT_SETTINGS: PublicPathFixSettings = {
	publicPrefix: "public",
};

export default class PublicPathFixPlugin extends Plugin {
	settings: PublicPathFixSettings;

	async onload() {
		await this.loadSettings();
		this.addSettingTab(new PublicPathFixSettingTab(this.app, this));

		// 在 Reading View / Source Mode 中重写图片路径
		this.registerMarkdownPostProcessor((el) => {
			const prefix = this.settings.publicPrefix;
			if (!prefix) return;

			el.querySelectorAll("img[src]").forEach((img) => {
				const src = img.getAttribute("src")!;
				// 只处理以 / 开头、但不是 // 的本地路径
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
}

class PublicPathFixSettingTab extends PluginSettingTab {
	plugin: PublicPathFixPlugin;

	constructor(app: App, plugin: PublicPathFixPlugin) {
		super(app, plugin);
		this.plugin = plugin;
	}

	display(): void {
		const { containerEl } = this;
		containerEl.empty();
		containerEl.createEl("h2", { text: "Public Path Fix 设置" });

		new Setting(containerEl)
			.setName("Public 目录前缀")
			.setDesc(
				"图片路径以 / 开头时，自动在前面加上此前缀。默认 public 表示 /img.png → public/img.png",
			)
			.addText((text) =>
				text
					.setPlaceholder("public")
					.setValue(this.plugin.settings.publicPrefix)
					.onChange(async (value) => {
						this.plugin.settings.publicPrefix = value.trim();
						await this.plugin.saveSettings();
					}),
			);
	}
}
