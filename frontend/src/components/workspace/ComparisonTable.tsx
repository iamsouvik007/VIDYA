import React from 'react';

interface ComparisonTableProps {
  headers: string[];
  alignments: Array<'left' | 'right' | 'center'>;
  rows: string[][];
  renderCell: (text: string) => React.ReactNode;
}

const COLUMN_HEADER_ACCENTS = [
  'text-[#5EEAD4]',
  'text-[#C4B5FD]',
  'text-[#7DD3FC]',
  'text-[#6EE7B7]',
  'text-[#F4A261]',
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
    <div className="my-5 rounded-xl border border-white/[0.08] overflow-hidden bg-[#050606]">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-[14px] sm:text-[15px]">
          <thead>
            <tr className="bg-[#0B0E0F] border-b border-white/[0.08]">
              {headers.map((head, hIdx) => {
                const headerColor =
                  COLUMN_HEADER_ACCENTS[hIdx % COLUMN_HEADER_ACCENTS.length];
                return (
                  <th
                    key={hIdx}
                    className={`px-4 py-3 font-mono text-[11.5px] sm:text-[12px] font-medium uppercase tracking-wide whitespace-nowrap ${headerColor} ${
                      alignments[hIdx] === 'right'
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

          <tbody className="divide-y divide-white/[0.06]">
            {rows.map((row, rIdx) => (
              <tr
                key={rIdx}
                className={`${
                  rIdx % 2 === 0 ? 'bg-[#050606]' : 'bg-[#090C0D]'
                } hover:bg-white/[0.03] transition-colors`}
              >
                {row.map((cell, cIdx) => {
                  const isNumericCell =
                    alignments[cIdx] === 'right' ||
                    /^\d+(?:\.\d+)?(?:\s*(?:ms|s|%))?$/.test(cell.trim());

                  return (
                    <td
                      key={cIdx}
                      className={`px-4 py-3 leading-[1.6] ${
                        cIdx === 0 ? 'font-medium text-[#F1F6F5]' : 'text-[#C8D4D3]'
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

