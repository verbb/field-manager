# Console Commands

Field Manager includes console commands you can run from your Craft project’s directory.

## Export

::: reference
### `field-manager/export`

Exports fields to JSON, in the same format as the control panel's export. Name the fields by handle, or export them all.

| Option | Description | Default |
| --- | --- | --- |
| `--all` | Export every field. | `false` |
| `--nested` | Also export the fields that Matrix entry types and Neo block types use. | `true` |
| `--output` | A file to write the export to. Without it, the JSON is written to standard output. | |
| `--include-secrets` | Keep settings that look like credentials, such as API keys and passwords. They're left out by default; settings that refer to environment variables are always kept. | `false` |

```shell
php craft field-manager/export pageBuilder heroImage --output=fields.json
php craft field-manager/export --all > fields.json
```
:::

## Import

::: reference
### `field-manager/import`

Compares an export file with this site and lists what importing each field would do. Nothing is imported unless you pass `--apply`. Fields whose handle is used by a different field are always skipped, since choosing a new handle or overwriting another field needs a person to decide; use the control panel for those. Importing needs [admin changes](https://craftcms.com/docs/5.x/reference/config/general.html#allowadminchanges) to be allowed.

| Option | Description | Default |
| --- | --- | --- |
| `--apply` | Import the fields. Without it, the command only reports what it would do. | `false` |
| `--mode` | `add` creates new fields and leaves existing ones alone. `merge` also updates fields from this site whose settings differ. | `add` |
| `--allow-code` | Import fields whose settings run as code on this site, such as CKEditor config JavaScript or Twig in a title format. Without it they're skipped; the dry run lists their code so you can check it first. | `false` |
| `--interactive` | Ask before importing. Pass `--interactive=0` in scripts. | `true` |

```shell
php craft field-manager/import fields.json
php craft field-manager/import fields.json --apply --mode=merge --interactive=0
```
:::

## Audit

::: reference
### `field-manager/audit`

Lists fields that aren't placed in any field layout.

| Option | Description | Default |
| --- | --- | --- |
| `--json` | Write the report as JSON. | `false` |
| `--fail-on` | `unused` makes the command exit with an error when any field isn't in a layout, for use in CI. | |

```shell
php craft field-manager/audit --json
php craft field-manager/audit --fail-on=unused
```
:::
