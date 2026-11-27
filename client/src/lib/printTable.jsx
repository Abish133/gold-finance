import clsx from 'clsx';
import { printElement } from './print';
import { formatCell, date } from './format';
import { PrintHeader } from '@/features/print/PrintHeader';

/** A4 landscape-friendly table print used by registers and reports (Print Preview / PDF). */
export function PrintableTable({ title, subtitle, company, columns, rows, totals }) {
  // the shop's letterhead (logo, name, licence, address, mobile), then the report's title - branch name with it
  const sub = [company?.branch_name && `Branch: ${company.branch_name}`, subtitle].filter(Boolean).join(' · ');
  return (
    <div className="p-1 text-[10.5px] text-black">
      <PrintHeader company={company || {}} size="sm" title={title} subtitle={sub || undefined} className="mb-2" />
      <table className="w-full border-collapse">
        <thead><tr>{columns.map((c) => <th key={c.key} className="border border-black bg-gray-100 px-1 py-0.5 text-left">{c.label}</th>)}</tr></thead>
        <tbody>{rows.map((r, i) => <tr key={i}>{columns.map((c) => <td key={c.key} className={clsx('border border-black px-1 py-0.5', ['money', 'weight', 'number'].includes(c.type) && 'text-right')}>{c.print ? c.print(r, i) : formatCell(r[c.key], c.type)}</td>)}</tr>)}</tbody>
        {totals && (
          <tfoot><tr className="font-bold">{columns.map((c, i) => <td key={c.key} className="border border-black px-1 py-0.5 text-right">{i === 0 ? 'Total' : totals[c.key] !== undefined ? formatCell(totals[c.key], c.type) : ''}</td>)}</tr></tfoot>
        )}
      </table>
      <p className="mt-2 text-right text-[9px]">Printed on {date(new Date())}</p>
    </div>
  );
}

export const printTable = (props) => printElement(<PrintableTable {...props} />, { title: props.title });
