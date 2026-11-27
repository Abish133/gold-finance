/**
 * The shop's letterhead on every print: logo, name, licence no, address and mobile numbers
 * (same as the loan bill and the desktop vouchers). Pure component - safe inside the print frame.
 *
 *   <PrintHeader company={company} right={<img src={qr} />} />
 *   <PrintHeader company={company} size="sm" title="Day Report" subtitle="01/11/2026 to 30/11/2026" />
 *
 * company is the letterhead (see lib/branchInfo letterhead()): the branch's licence and numbers when printed for a branch.
 */
const SIZES = {
  lg: { logo: 'max-h-[72px]', side: 'w-24', name: 'text-[22px]', line: 'text-[10.5px]', pad: 'px-3 py-1.5' },
  md: { logo: 'max-h-[60px]', side: 'w-20', name: 'text-[19px]', line: 'text-[10px]', pad: 'px-2.5 py-1.5' },
  sm: { logo: 'max-h-[46px]', side: 'w-16', name: 'text-[16px]', line: 'text-[9.5px]', pad: 'px-2 py-1' },
};

export const addressLines = (c = {}) => {
  const first = [c.address1, c.address2].filter(Boolean).join(', ');
  return [first, c.address3].filter(Boolean);
};
export const phoneList = (c = {}) => [c.mobile, c.phone].filter(Boolean).join(', ');

export function PrintHeader({ company = {}, right, title, subtitle, size = 'lg', border = true, className = '' }) {
  const s = SIZES[size] || SIZES.lg;
  const phones = phoneList(company);
  return (
    <div className={`${border ? 'border border-black' : ''} ${className}`}>
      <div className={`flex items-center gap-3 ${s.pad}`}>
        <div className={`${s.side} shrink-0`}>{company.logo_path && <img src={company.logo_path} alt="" className={`${s.logo} w-full object-contain`} />}</div>
        <div className="min-w-0 flex-1 text-center">
          <p className={`${s.name} leading-tight font-extrabold tracking-wide text-[#c0392b]`}>{company.name}</p>
          {company.licence_no && <p className="text-[11px] font-bold">Licence No.: {company.licence_no}</p>}
          {addressLines(company).map((l) => <p key={l} className={`${s.line} leading-snug`}>{l}</p>)}
          {phones && <p className={s.line}>Mobile Number: {phones}</p>}
        </div>
        {/* the right side keeps the name centred: QR code / ticket label, or an empty box the logo's width */}
        <div className={`${s.side} shrink-0 text-right`}>{right}</div>
      </div>
      {(title || subtitle) && (
        <div className="border-t border-black px-2 py-1 text-center">
          {title && <p className="text-[13px] font-bold uppercase">{title}</p>}
          {subtitle && <p className="text-[10.5px]">{subtitle}</p>}
        </div>
      )}
    </div>
  );
}
