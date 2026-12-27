# Sidebar Declutter: Requirements

## Plugin controls

- The plugin must hide the **Synchronise** button and sync report (including its completion summary and chevron toggle) shown in the sidebar when the plugin is enabled.
- Provide a persistent plugin setting to enable or disable this behavior. When disabled, the plugin must not hide the button or add its sync controls. Restart Joplin after changing the setting so the CSS and menu entries can be reloaded.

## Sync controls

- Add **Start Sync** and **Stop Sync** commands to Joplin's **Tools** menu.
- **Start Sync** must start Joplin synchronisation without showing synchronization status or notifications.
- **Stop Sync** must be available only while synchronisation is in progress and must stop the active synchronisation.

## Sync status

- Do not show a synchronization status section, completion summary, or sync notifications.

## Acceptance criteria

- With the plugin enabled, the sidebar's **Synchronise** button is hidden and the sync commands are available from **Tools**.
- Starting or stopping sync does not display status or notifications.
- With the plugin disabled, its button-hiding behavior and sync controls are inactive.

For information on building or publishing the plugin, see [GENERATOR_DOC.md](./GENERATOR_DOC.md)
