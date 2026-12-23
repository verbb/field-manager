// ==========================================================================

// Field Manager Plugin for Craft CMS
// Author: Verbb - https://verbb.io/

// ==========================================================================

// Every Plugin Kit component Field Manager uses, registered once. Screens that use them (app.js)
// depend on this bundle rather than bundling their own copy, so no page registers a component twice.
import '@verbb/plugin-kit-web/plugin-kit.css';
import '@verbb/plugin-kit-web/components/alert/pk-alert.js';
import '@verbb/plugin-kit-web/components/button/pk-button.js';
import '@verbb/plugin-kit-web/components/checkbox/pk-checkbox.js';
import '@verbb/plugin-kit-web/components/dialog/pk-dialog.js';
import '@verbb/plugin-kit-web/components/input/pk-input.js';
import '@verbb/plugin-kit-web/components/radio-group/pk-radio.js';
import '@verbb/plugin-kit-web/components/radio-group/pk-radio-group.js';
import '@verbb/plugin-kit-web/components/state-panel/pk-state-panel.js';
import '@verbb/plugin-kit-web/components/wizard/pk-wizard.js';
import '@verbb/plugin-kit-web/components/wizard/pk-wizard-step.js';
import '@verbb/plugin-kit-web/components/code-block/pk-code-block.js';
import '@verbb/plugin-kit-web/components/spinner/pk-spinner.js';
import '@verbb/plugin-kit-web/components/select/pk-select.js';
import '@verbb/plugin-kit-web/components/select/pk-option.js';
import '@verbb/plugin-kit-web/components/combobox/pk-combobox.js';
import '@verbb/plugin-kit-web/components/data-table.js';
import '@verbb/plugin-kit-web/components/status/pk-status.js';
import '@verbb/plugin-kit-web/components/textarea/pk-textarea.js';
import '@verbb/plugin-kit-web/components/field/pk-field.js';
import '@verbb/plugin-kit-web/components/dropdown-menu.js';
import '@verbb/plugin-kit-web/components/icon.js';
import '@verbb/plugin-kit-web/components/popover.js';
import '@verbb/plugin-kit-web/components/tooltip.js';

import { registerIcons, gear } from '@verbb/plugin-kit-icons';

registerIcons({ gear });
