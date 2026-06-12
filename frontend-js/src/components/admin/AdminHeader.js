export function AdminHeader({ title, description, action }) {
  return (
    <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
      <div>
        <h1 className="font-[family-name:var(--font-poppins)] text-2xl font-bold text-[#2B3674]">{title}</h1>
        {description && <p className="mt-1 text-sm text-[#707EAE]">{description}</p>}
      </div>
      {action}
    </div>
  );
}
