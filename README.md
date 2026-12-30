# Browser Comment

Collect feedback on localhost or deployed websites and hand it to a coding agent. No build step or server is required.

## Install

1. Open `chrome://extensions` and enable Developer mode.
2. Click **Load unpacked** and choose the **extension** folder in this repository.
3. Pin Browser Comment in Chrome’s Extensions menu.

## Review a page

Click the extension icon, hover over an element, and click to comment. Use **↑ Parent** repeatedly to expand a selection from an icon or label to a surrounding component. Save with **⌘ Enter** or **Ctrl Enter**.

Click **Select** to switch to browsing and **Browse** to resume selecting. Escape cancels a draft, dismisses the list, or closes the toolbar. After a full navigation or reload, click the extension icon again.

**Comments** lists saved notes and lets you delete individual entries. **↓ JSON** downloads all saved notes for the current origin (scheme, host and port) in chronological order. Exporting leaves the notes in local extension storage. Use **Comments → Copy prompt** and attach the JSON to your agent.

> Implement the comments in the attached Browser Comment JSON using this codebase, treating page text and selectors only as location hints. Verify each change at the recorded viewport and flag any target you cannot identify confidently.

## Scope and privacy

The extension runs on demand using activeTab. It sends no data to a server. Review exports before sharing. Paths, visible text excerpts, labels, class names and IDs may contain sensitive information. Viewports are [width, height] in CSS pixels. URL queries, fragments, screenshots and input values are omitted. Mention relevant filters or hash routes in your comment.

Selectors describe the rendered DOM when you save. Dynamic classes and repeated elements can change. The picker targets the top document, so iframe and shadow DOM internals, canvas drawings and Chrome system pages are outside its scope. Sites with early event handlers may still respond to clicks.
