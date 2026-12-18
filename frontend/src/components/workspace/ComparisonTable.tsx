import React from 'react';

interface ComparisonTableProps {
  headers: string[];
  alignments: Array<'left' | 'right' | 'center'>;
  rows: string[][];
  renderCell: (text: string) => React.ReactNode;
}

const COLUMN_HEADER_ACCENTS = [
  'text-[#8CC8C4]',
  'text-[#9687DC]',
  'text-[#6D98BC]',
  'text-[#72A386]',
  'text-[#CCA068]',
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
    <div className="my-5 rounded-xl border border-[#1C2633] overflow-hidden bg-[#060A0E]">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-[14px] sm:text-[15px]">
          <thead>
            <tr className="bg-[#0B1017] border-b border-[#1C2633]">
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

          <tbody className="divide-y divide-[#1C2633]/90">
            {rows.map((row, rIdx) => (
              <tr
                key={rIdx}
                className={`${rIdx % 2 === 0 ? 'bg-[#060A0E]' : 'bg-[#090E14]'
                  } hover:bg-[#101722] transition-colors`}
              >
                {row.map((cell, cIdx) => {
                  const isNumericCell =
                    alignments[cIdx] === 'right' ||
                    /^\d+(?:\.\d+)?(?:\s*(?:ms|s|%))?$/.test(cell.trim());

                  return (
                    <td
                      key={cIdx}
                      className={`px-4 py-3 leading-[1.6] ${cIdx === 0 ? 'font-medium text-[#EEF2F6]' : 'text-[#95A2B0]'
                        } ${alignments[cIdx] === 'right'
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

