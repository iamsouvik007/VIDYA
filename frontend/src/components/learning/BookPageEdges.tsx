import React from 'react';

/**
 * Thin layered hardcover page-edge effect giving books restrained physical volume.
 */
export default function BookPageEdges() {
  return (
    <>
      {/* Right vertical page block */}
      <span
        aria-hidden="true"
        className="vidya-book-pages-right pointer-events-none absolute top-[6px] -right-[7px] bottom-[8px] w-[7px] rounded-r-[3px] border-y border-r border-black/35 opacity-85"
      />
      {/* Bottom horizontal page block */}
      <span
        aria-hidden="true"
        className="vidya-book-pages-bottom pointer-events-none absolute left-[10px] right-[2px] -bottom-[6px] h-[6px] rounded-b-[3px] border-x border-b border-black/40 opacity-80"
      />
    </>
  );
}
