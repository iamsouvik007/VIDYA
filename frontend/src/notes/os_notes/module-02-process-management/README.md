# VIDYA — Module 2: Process Management

This package contains four rewritten MDX lessons in the sequence shown in the supplied VIDYA Learning Workspace screenshot.

## Files

1. `process-basics.mdx`
2. `program-vs-process-vs-thread.mdx`
3. `process-states-and-process-control-block.mdx`
4. `process-creation-and-termination.mdx`

`module.json` contains the lesson order and slugs.

## Images

- `images/process-basics-why-processes.png` is cropped from the user-provided Learning Workspace screenshot and is referenced by `process-basics.mdx`.
- The original image URLs supplied with the other three note sets are preserved as Markdown image references.
- The Process Basics notes mentioned additional numbered images but did not include their URLs or separate image files. Those missing images have not been fabricated.

## Integration notes

These are content files, not React components. Use the project's existing MDX loader/renderer and route structure. Confirm that the renderer supports Markdown tables and local relative image paths. If it does not, adapt the image import convention to the existing build setup rather than changing the project architecture.
