import joplin from 'api';
import { MenuItemLocation, SettingItemType } from 'api/types';

const settingSection = 'sidebarDeclutter';
const enabledSetting = 'enabled';
const startSyncCommand = 'sidebarDeclutter.startSync';
const stopSyncCommand = 'sidebarDeclutter.stopSync';

joplin.plugins.register({
	onStart: async () => {
		await joplin.settings.registerSection(settingSection, {
			label: 'Sidebar Declutter',
		});
		await joplin.settings.registerSettings({
			[enabledSetting]: {
				value: true,
				type: SettingItemType.Bool,
				public: true,
				section: settingSection,
				label: 'Enable Sidebar Declutter',
				description: 'Hide the sidebar Synchronise button and add sync commands to Tools. Restart Joplin after changing this setting.',
			},
		});

		const { [enabledSetting]: enabled } = await joplin.settings.values(enabledSetting);
		if (!enabled) return;

		const installDirectory = await joplin.plugins.installationDir();
		await joplin.window.loadChromeCssFile(`${installDirectory}/chrome.css`);

		await joplin.commands.register({
			name: startSyncCommand,
			label: 'Start Sync',
			enabledCondition: '!syncStarted',
			execute: async () => {
				try {
					await joplin.commands.execute('synchronize', false);
				} catch {}
			},
		});

		await joplin.commands.register({
			name: stopSyncCommand,
			label: 'Stop Sync',
			enabledCondition: 'syncStarted',
			execute: async () => {
				try {
					await joplin.commands.execute('synchronize', true);
				} catch {}
			},
		});

		await joplin.views.menus.create('sidebarDeclutterTools', 'Sidebar Declutter', [
			{ commandName: startSyncCommand },
			{ commandName: stopSyncCommand },
		], MenuItemLocation.Tools);
	},
});
