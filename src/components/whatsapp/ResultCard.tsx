/** O cartão central das páginas de retorno ao WhatsApp (pagamento, contrato e redes sociais). */
export default function ResultCard({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center rounded-[24px] border border-line bg-surface px-6 py-10 text-center shadow-[0_18px_50px_rgba(24,27,38,0.06)]">
      {icon}
      <h2 className="mt-5 text-[24px] font-black tracking-[-0.02em] text-ink text-balance">{title}</h2>
      {children}
    </div>
  );
}
