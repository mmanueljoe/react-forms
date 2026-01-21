export function FormRow({
  id,
  label,
  children,
  error,
  type,
  className,
  ...props
}) {
  return (
    <div className="flex flex-col items-start justify-start gap-2 w-full">
      <label htmlFor={id} className="text-black text-2">
        {label}
      </label>
      <div className="&>*:p-2 w-full">
        {!children && type?.trim() && (
          <input
            id={id}
            type={type}
            {...props}
            className={`border w-full rounded-sm p-2 w-full ${className}`}
          />
        )}
        {children}
      </div>
      {error && <span className="text-sm text-red-500">{error}</span>}
    </div>
  );
}
