export function AdvisorCardSkeleton() {
  return (
    <article className="advisor advisor--skeleton" aria-hidden="true">
      <div className="advisor__avatar">
        <span className="sk sk--avatar" />
      </div>
      <div className="sk sk--name" />
      <div className="advisor__actions">
        <span className="sk sk--price" />
        <span className="sk sk--btn" />
        <span className="sk sk--btn" />
      </div>
    </article>
  );
}
