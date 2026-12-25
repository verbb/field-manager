<!-- feature-intro -->
See every field on your Craft site, where each one is used and how often it's filled in. Find the fields worth tidying up, clone a setup instead of rebuilding it, and move fields to another project with a preview of every change before it happens.
<!-- feature-intro-end -->

<!-- feature-section media-size="large" -->
## See every field and where it's used

A few years and a Craft upgrade or two in, most sites have fields nobody can vouch for. Field Manager lists every field in one table, with the layouts it's placed in and the share of elements that have a value for it. Click a field's layouts to see each one, the tab the field sits on, any label or handle it has there and whether it's required.

Every field layout is also a source in the sidebar, so you can open an entry type, volume or global set and see its fields in the order authors see them. Layouts that belong to Neo, Vizy and Hyper are counted too, so a field that only lives inside a block type isn't mistaken for an unused one.

![Every field on one page, with the layouts each is used in, its fill rate and Health findings, and sources for tags and field layouts.](../screenshots/fields.png)
<!-- feature-section-end -->

<!-- feature-media -->
## Find the fields worth tidying up

Health checks the whole site for fields that look like duplicates, fields no layout uses, fields nobody has ever filled in, relation fields without a limit, entry types nothing uses and fields without instructions for authors. Each finding sits beside its usual fix, and nothing changes until you choose it.

Field Manager groups duplicate fields, tells you whether Craft can merge each group, and gives you the `fields/merge` command to run, so the content and layouts move across to the field you keep.

![The Health page listing duplicate fields and fields not in any layout, each with the button for its fix.](../screenshots/health.png)
<!-- feature-media-end -->

<!-- feature-section -->
## Check production without changing it

Fill rates count real content, which lives on production, where admin changes are usually turned off. There, Field Manager opens on Health in read-only mode. Calculate fill rates in a queue job, see which fields have never been filled in, and export field definitions, all without touching a setting.
<!-- feature-section-end -->

<!-- feature-media -->
## Move fields between projects and see every change first

Export fields as JSON, including the fields a Matrix field's entry types and a Neo field's block types use, so their layouts arrive intact on the other site. When you import, Field Manager compares the file with what's already there before anything changes. Each field is marked as new, the same as here, different here or using a taken handle. Compare a changed field's settings side by side, then create it, update the existing field, keep what's there or leave it out.

Export files get shared around, so settings that look like credentials, such as API keys, are left out unless they point to an environment variable. Any code a field would add to the other site, like a CKEditor config script or Twig in an entry type's title format, is shown for you to check and confirm before it's imported.

![The import review comparing a changed field's settings on this site and in the file.](../screenshots/import-diff.png)
<!-- feature-media-end -->

<!-- feature-media -->
## Clone a field instead of rebuilding it

A carefully configured field is a terrible thing to rebuild from memory. Clone opens Craft's own field editor filled in from the original, so you can change any setting before the copy is saved. Copy a Matrix field's entry types to change them freely, or share them with the original. Neo fields come with copies of their block types.

When you're already in Craft's field editor, **Save as a new field** saves your changes as a copy and leaves the original alone.

![Craft's field editor cloning a Page Builder Matrix field, with the choice to copy or share its entry types.](../screenshots/clone-matrix.png)
<!-- feature-media-end -->

<!-- feature-grid -->
- :icon[tags] **Tags for organising fields** Group fields with coloured tags, each one a source on the Fields page. Tags are saved in project config, so they deploy with your fields.
- :icon[edit] **Edit fields in bulk** Change the translation method, searchable setting or instructions of many fields at once.
- :icon[replace] **Replace a field in every layout** Put another field in a field's place in every entry type that uses it, keeping its label and handle there. Values that entries already have are kept, but Matrix and other nested content isn't, so merge the fields when you need that too.
- :icon[alert-triangle] **Know what a change affects** See how many elements hold a value before you delete fields or change how they're translated.
- :icon[terminal-2] **Console commands** Export fields, dry-run an import, or fail a CI build when a field isn't in any layout.
- :icon[puzzle] **Room for your own field types** Plugins can teach Field Manager to export, import and clone their field types, and report layouts they store outside Craft.
<!-- feature-grid-end -->

<!-- feature-section -->
## Works with Craft's own field tools

Field Manager edits fields in Craft's field editor, hands duplicates to Craft's merge command and saves its tags and settings in project config. It fits the way you already build and deploy fields, and covers what Craft doesn't, from the site-wide overview to moving fields between projects.
<!-- feature-section-end -->
