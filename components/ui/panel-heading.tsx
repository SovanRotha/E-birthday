export function PanelHeading({ title, text }: { title: string; text: string }) {
  return (
    <div className="mb-7">
      <h2 className="text-2xl">{title}</h2>
      <p className="mt-2 max-w-[60ch] text-muted">{text}</p>
    </div>
  );
}
