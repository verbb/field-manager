# Health

The Health page finds fields worth tidying up: duplicates, fields nothing uses, fields nobody fills in, and settings that don't match how they're used. Nothing changes on its own. Each check that finds something lists what it found, worst first, with a button for the usual fix, such as **Delete…**, **Edit field** or **Merge…**. Click a field's name to open it in Craft's field editor. Checks that pass, and checks waiting for fill rates, are listed briefly underneath.

![The Health page listing duplicate fields and fields not in any layout, each with buttons for their fixes, and the other checks collapsed below](../../screenshots/health.png)

## Fill Rates

Fill rates show how many entries and other elements have a value for each field. Counting them can take a while on a big site, so choose **Calculate fill rates** to run it as a queue job, then reload the page when the job finishes. The results stay until you recalculate them or clear Craft's data caches. The Fields page shows them in its **Filled In** column, and a field's [Used In list](fields.md#where-a-field-is-used) shows them for each layout it's in.

Fill rates count the content of the site you calculate them on, so they're most accurate on production, where the real content is. Where admin changes are turned off, such as on production, Field Manager opens on this page, and calculating fill rates still works because it changes nothing.

Fill rates count one value per element, across all its sites, and skip drafts, revisions and deleted elements. Fields whose values Field Manager can't read show no fill rate.

## Duplicate Fields

Field Manager lists fields that look like duplicates. Fields of the same type with identical settings count when they also share a name or handle apart from a number at the end, or have the same instructions. Identical settings alone aren't enough, because every field left on its defaults would match. Fields of the same type with the same name apart from a number at the end count whatever their settings. For each group Field Manager says whether Craft can merge them, and **Merge…** shows the command to run:

```shell
php craft fields/merge summary summary2
```

![The Merge dialog for Summary and Summary 2, showing the fields/merge command with a copy button](../../screenshots/merge.png)

Craft's merge asks which field to keep, moves every layout to it, copies the other fields' content into it, and writes a content migration. Commit that migration and your project config, then run them on your other environments. To change the layouts without a migration, use **Replace in layouts…** instead. Matrix and other nested content isn't kept.

## Checks

| Check | What it finds |
| --- | --- |
| Fields not in any layout | Fields no field layout uses. Your templates might still refer to them. |
| Fields never filled in | Fields in a layout that no element has a value for. Needs fill rates. |
| Duplicate fields | As above. |
| Missing field types | Fields whose type comes from a plugin that isn't installed. |
| Relation fields without a limit | Relation fields with no maximum, where no element relates to more than one item. Needs fill rates. |
| Unused entry types | Entry types no section or field uses. |
| Fields without instructions | Fields in a layout with no instructions for authors. |
| Handles not in camelCase | Handles with underscores or a leading capital, where most of the site uses camelCase. |

Choose **Turn off** on a check to stop running it, and **Turn on** under **Turned Off** to run it again. The choice is saved in project config, so it's shared with your other environments.
