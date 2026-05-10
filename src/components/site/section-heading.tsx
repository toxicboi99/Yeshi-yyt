type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="max-w-3xl space-y-4">
      {eyebrow ? <div className="eyebrow">{eyebrow}</div> : null}
      <h2 className="text-balance text-3xl font-semibold tracking-tight text-emerald-950 sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="text-lg leading-8 text-emerald-950/64">{description}</p>
      ) : null}
    </div>
  );
}
