import React from 'react';

interface ComparisonTableProps {
  headers: string[];
  alignments: Array<'left' | 'right' | 'center'>;
  rows: string[][];
  renderCell: (text: string) => React.ReactNode;
}

const COLUMN_HEADER_ACCENTS = [
  'text-[#63BFB2]',
  'text-[#9B8AE5]',
  'text-[#75A8CC]',
  'text-[#78AE8D]',
  'text-[#D9A66C]',
];

/**
 * Clean, responsive educational comparison & scheduling matrix table
 * with subtle colour-coded header anchors and balanced alternation.
 */
export default function ComparisonTable({
  headers,
  alignments,
  rows,
  renderCell,
}: ComparisonTableProps) {
  return (
    <div className="my-5 rounded-xl border border-[#293A48] overflow-hidden bg-[#0A1118]">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-[14px] sm:text-[15px]">
          <thead>
            <tr className="bg-[#131E29] border-b border-[#293A48]">
              {headers.map((head, hIdx) => {
                const headerColor =
                  COLUMN_HEADER_ACCENTS[hIdx % COLUMN_HEADER_ACCENTS.length];
                return (
                  <th
                    key={hIdx}
                    className={`px-4 py-3 font-mono text-[11.5px] sm:text-[12px] font-medium uppercase tracking-wide whitespace-nowrap ${headerColor} ${alignments[hIdx] === 'right'
                      ? 'text-right'
                      : alignments[hIdx] === 'center'
                        ? 'text-center'
                        : 'text-left'
                      }`}
                  >
                    {renderCell(head)}
                  </th>
                );
              })}
            </tr>
          </thead>

          <tbody className="divide-y divide-[#293A48]/80">
            {rows.map((row, rIdx) => (
              <tr
                key={rIdx}
                className={`${
                  rIdx % 2 === 0 ? 'bg-[#0C151D]' : 'bg-[#101B25]'
                } hover:bg-[#182735] transition-colors`}
              >
                {row.map((cell, cIdx) => {
                  const isNumericCell =
                    alignments[cIdx] === 'right' ||
                    /^\d+(?:\.\d+)?(?:\s*(?:ms|s|%))?$/.test(cell.trim());

                  return (
                    <td
                      key={cIdx}
                      className={`px-4 py-3 leading-[1.6] ${
                        cIdx === 0 ? 'font-medium text-[#E8EEF2]' : 'text-[#AEBBC5]'
                      } ${
                        alignments[cIdx] === 'right'
                          ? 'text-right font-mono tabular-nums'
                          : alignments[cIdx] === 'center'
                            ? 'text-center'
                            : isNumericCell
                              ? 'font-mono tabular-nums'
                              : 'text-left'
                        }`}
                    >
                      {renderCell(cell)}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

