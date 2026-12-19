import React from 'react';

interface ComparisonTableProps {
  headers: string[];
  alignments: Array<'left' | 'right' | 'center'>;
  rows: string[][];
  renderCell: (text: string) => React.ReactNode;
}

const COLUMN_HEADER_ACCENTS = [
  'text-[#93C5FD]',
  'text-[#8B5CF6]',
  'text-[#60A5FA]',
  'text-[#34D399]',
  'text-[#F59E0B]',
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
    <div className="my-5 min-w-0 max-w-full rounded-xl border border-[#273449] overflow-hidden bg-[#0B1120]">
      <div className="max-w-full overflow-x-auto">
        <table className="w-full text-left border-collapse text-[14px] sm:text-[15px]">
          <thead>
            <tr className="bg-[#111827] border-b border-[#273449]">
              {headers.map((head, hIdx) => {
                const headerColor =
                  COLUMN_HEADER_ACCENTS[hIdx % COLUMN_HEADER_ACCENTS.length];
                return (
                  <th
                    key={hIdx}
                    className={`px-4 py-3 font-mono text-[11.5px] sm:text-[12px] font-medium uppercase tracking-wide ${headerColor} ${alignments[hIdx] === 'right'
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

          <tbody className="divide-y divide-[#273449]/90">
            {rows.map((row, rIdx) => (
              <tr
                key={rIdx}
                className={`${rIdx % 2 === 0 ? 'bg-[#0B1120]' : 'bg-[#0F172A]'
                  } hover:bg-[#172033] transition-colors`}
              >
                {row.map((cell, cIdx) => {
                  const isNumericCell =
                    alignments[cIdx] === 'right' ||
                    /^\d+(?:\.\d+)?(?:\s*(?:ms|s|%))?$/.test(cell.trim());

                  return (
                    <td
                      key={cIdx}
                      className={`px-4 py-3 leading-[1.6] ${cIdx === 0 ? 'font-medium text-[#F8FAFC]' : 'text-[#94A3B8]'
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

