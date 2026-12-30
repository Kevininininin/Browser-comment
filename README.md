# Browser Comment

Collect feedback on localhost or deployed websites and hand it to a coding agent. No build step or server is required.

## Install

1. Open `chrome://extensions` and enable Developer mode.
2. Click **Load unpacked** and choose the **extension** folder in this repository.
3. Pin Browser Comment in Chrome’s Extensions menu.

## Review a page

Click the extension icon or press **Alt+C** (**Option+C** on a Mac), hover over an element, and click to comment. The path at the top of the comment shows where the selection sits. Click any step to move up to a surrounding component or back down. Save with **⌘ Enter** or **Ctrl Enter**. You can change the shortcut at `chrome://extensions/shortcuts`.

Saved comments appear as numbered pins on the page. Click a pin, or a comment in the **Comments** list, to edit it. Deleting is immediate, with **Undo** for a few seconds. If an element can no longer be found, its comment stays in the list and its text can still be edited.

Click **Selecting** to switch to browsing and back. While the toolbar is open and you are not typing, **V** does the same and **L** opens the list. Escape cancels a draft, closes the export or the list, or closes the toolbar. After a full navigation or reload, open the extension again.

## Optional screenshots

While composing, click **Screenshot**. The view freezes and the pointer becomes a crosshair. Drag over any area, or choose **Whole screen**. The annotation tools then open: **Arrow**, **Pen**, **Box** and **Undo**. **Attach to comment** adds the result to your draft. **Crop again** starts over, and **Cancel** or Escape returns to the draft unchanged. **Edit**, **Retake** and **Remove** are available next to the thumbnail.

Capture only runs when requested. The full viewport stays in memory while you draft, so you can adjust the crop or marks. Only the attached crop is saved, as WebP. After saving, its marks are part of the image. Check for private information visible in the pixels, including form fields. The image reflects the page at capture time, so hover menus may have closed since selection. Large attachments can fill local storage. Export and delete old notes to free space.

## Export

**Export** covers all saved notes for the current origin (scheme, host and port) in chronological order. The overview shows each comment, its screenshot and the context your agent will receive. Click any file under **What’s included**, or the agent instructions, to see its contents. The **JSON** tab shows the exact file. Exporting leaves the notes in local extension storage.

- Without screenshots, **Copy for agent** copies the instructions and comments together. **Download JSON** saves the comments alone.
- With screenshots, **Download ZIP** contains comments.json and one image per illustrated comment, linked by its screenshot field. Extract it first if your agent cannot open ZIPs. **Copy instructions** copies the prompt to paste alongside the ZIP. The prompt is not in the ZIP by default. To add it as prompt.md, open **Agent instructions** and tick **Also include in the ZIP**.

If you attach the JSON yourself, use this prompt:

> Implement the comments in the attached comments.json using this codebase, treating page text and selectors only as location hints. Verify each change at the recorded viewport and flag any target you cannot identify confidently.

ZIP support uses the bundled [fflate 0.8.2](https://github.com/101arrowz/fflate) under its [MIT license](extension/vendor/LICENSE).

## Selection context

New notes include up to five parents, nearest first. Interaction hints are recorded at selection before the composer takes focus. These include hover, focus, checkbox state, ARIA attributes, and common slide indices when available. Nearby current items, selected tabs and visible slides are included when marked up appropriately. Custom application state may be invisible to the extension. Existing notes retain their original fields.

## Scope and privacy

The extension runs on demand using activeTab. It sends no data to a server. Review exports before sharing. Paths, visible text excerpts, labels, class names and IDs may contain sensitive information. Viewports are [width, height] in CSS pixels. The JSON omits URL queries, fragments, raw image data and text input values. Mention relevant filters or hash routes in your comment.

Selectors describe the rendered DOM when you save. Dynamic classes and repeated elements can change. The picker targets the top document, so iframe and shadow DOM internals, canvas drawings and Chrome system pages are outside its scope. Sites with early event handlers may still respond to clicks.
