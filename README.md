# Browser Comment

Collect feedback on localhost or deployed websites and hand it to a coding agent. No build step or server is required.

## Install

1. Open `chrome://extensions` and enable Developer mode.
2. Click **Load unpacked** and choose the **extension** folder in this repository.
3. Pin Browser Comment in Chrome’s Extensions menu.

## Review a page

Click the extension icon, hover over an element, and click to comment. Use **↑ Parent** repeatedly to expand a selection from an icon or label to a surrounding component. Save with **⌘ Enter** or **Ctrl Enter**.

Click **Select** to switch to browsing and **Browse** to resume selecting. Escape cancels a draft, dismisses the list, or closes the toolbar. After a full navigation or reload, click the extension icon again.

**Comments** lists saved notes and lets you delete individual entries. **↓ JSON** (or **↓ ZIP** with attachments) downloads all saved notes for the current origin (scheme, host and port) in chronological order. Exporting leaves the notes in local extension storage. Use **Comments → Copy prompt** and attach the JSON to your agent.

> Implement the comments in the attached Browser Comment export (read comments.json and any referenced screenshots if zipped) using this codebase, treating page text and selectors only as location hints. Verify each change at the recorded viewport and flag any target you cannot identify confidently.

## Optional screenshots

While composing, click **＋ Screenshot** to freeze the visible tab. Drag a rectangle around the region you want. Choose an ink color and draw with **Arrow**, **Pen**, or **Box**. **Undo** removes the last mark. **Recrop** clears marks and returns to the frozen view. Click **Attach** to preview the crop in your draft. You can remove or retake it before saving. Escape in the screenshot editor returns to your draft.

Capture only runs when requested. The full viewport is processed in memory. Only the attached crop is saved as WebP. Check for private information visible in the pixels, including form fields. The image reflects the page at capture time, so hover menus may have closed since selection. Large attachments can fill local storage. Export and delete old notes to free space.

Without attachments the download is plain JSON. With attachments it is a ZIP containing comments.json and one image per illustrated comment, linked by its screenshot field. Extract it first if your agent cannot open ZIPs. ZIP support uses the bundled [fflate 0.8.2](https://github.com/101arrowz/fflate) under its [MIT license](extension/vendor/LICENSE).

## Selection context

New notes include up to five parents, nearest first. Interaction hints are recorded at selection before the composer takes focus. These include hover, focus, checkbox state, ARIA attributes, and common slide indices when available. Nearby current items, selected tabs and visible slides are included when marked up appropriately. Custom application state may be invisible to the extension. Existing notes retain their original fields.

## Scope and privacy

The extension runs on demand using activeTab. It sends no data to a server. Review exports before sharing. Paths, visible text excerpts, labels, class names and IDs may contain sensitive information. Viewports are [width, height] in CSS pixels. The JSON omits URL queries, fragments, raw image data and text input values. Mention relevant filters or hash routes in your comment.

Selectors describe the rendered DOM when you save. Dynamic classes and repeated elements can change. The picker targets the top document, so iframe and shadow DOM internals, canvas drawings and Chrome system pages are outside its scope. Sites with early event handlers may still respond to clicks.
