type Props = {
  title: string;
  intro?: string;
  id?: string;
};

/** Shared H2 block: big heading, optional intro line. */
export default function SectionHeading({ title, intro, id }: Props) {
  return (
    <div data-reveal className="max-w-3xl">
      <h2 id={id} className="text-h2">
        {title}
      </h2>
      {intro ? <p className="mt-5 text-lead text-body">{intro}</p> : null}
    </div>
  );
}
