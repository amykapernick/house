# Gifts

**Status:** built, one bug to check · [Index](../FEATURES.md)

## What's there

`/gifts` plans gifts on top of the separate family wishlist app: occasions, private ideas (one at a time or in bulk), wishlist claims, purchases, sizes and past gifts.

## Discussed and decided

- **No spoilers.** Anything about gifts for the signed-in person is removed by the API, so it never reaches their browser.
- **The wishlist app stays separate.** Its data is read live and not copied.
- **The API does the work.** Filtering, joining and totals all happen there, and this app only displays them.
- Birthdays and Christmas are created automatically, one occasion per year.
- Gifts go on the person's wishlist history only once the occasion has passed.
- **Kids' gifts follow a theme:** want, need, do, read, wear, share and from us, plus Santa. Each occasion shows what's still to get.

## Tried and changed

- Theme progress was first shown as pills. It's now a heading per theme with its gifts underneath.
- Bulk ideas first had one tag picker for the whole list. Now each line can have its own `#tag`.
- People were a dropdown, and are now pills.
- Always-wanted items could only be claimed every six months. That limit is gone.
- Details from a wishlist claim used to be lost when logging a purchase. The notes now carry through.
- Forms ask before closing with unsaved changes.

## What's left

- **Dropdowns inside pop-ups:** the shared `Select` ignored choices in the purchase form, so status became pills. Check that person and occasion can still be changed there. If not, fix `Select` itself.
