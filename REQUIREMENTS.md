# Requirements

## Runtime requirements

- Joplin 3.7 or later
- Desktop Joplin plugins enabled
- Permission for the plugin to add Tools menu commands and register settings

## Development requirements

- Node.js
- npm
- The dependencies listed in `package.json`

## Functional requirements

- The plugin must be enabled by default.
- The plugin settings page must allow users to enable or disable Sidebar Declutter.
- When enabled, the plugin must hide the Joplin sidebar synchronise button.
- When enabled, the plugin must hide the sync report controls.
- The plugin must provide **Start Sync** and **Stop Sync** commands in the Tools menu.
- The plugin must apply setting changes after Joplin is restarted.
