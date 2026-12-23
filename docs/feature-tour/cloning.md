# Cloning

Cloning copies a field's configuration so you can reuse a setup without entering every option again. The clone is a separate field: it has its own content, and it isn't added to the layouts that use the original.

## Clone From the Fields Page

Choose **Clone…** from a field's menu. Craft's field editor opens in a slideout, filled in from the original, with the name and handle ending in `Copy`. Change anything you like, including the field type's own settings, then choose **Clone field**.

![Craft's field editor open in a slideout to clone a Page Builder Matrix field, with the choice to copy or share its entry types](../../screenshots/clone-matrix.png)

When you clone a Matrix field, the editor also asks what happens to its entry types:

- **Copy them** creates a copy of each entry type, named like “Text Block Copy” with the handle `textBlockCopy`. The copies keep the original's field layout and settings, such as title, slug and status options, so you can change them without affecting the original.
- **Share them** uses the same entry types as the original. In Craft 5, entry types are designed to be shared, so changes to one show up in both fields.

Neo fields are cloned with copies of their block types and layouts.

## Save as a New Field

When you edit a field in Craft, Field Manager adds **Save as a new field** to the save button's menu. It saves your changes as a new field and leaves the original as it was. If you haven't changed the handle, the new field gets the original's handle with `Copy` on the end.

![Craft's field edit screen with the save menu open, showing Save as a new field](../../screenshots/save-as-new.png)
