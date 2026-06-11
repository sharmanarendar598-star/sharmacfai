export default function ResultCard({
  title,
  time,
  complexity
}) {

  return (
    <div className="card">

      <h2>{title}</h2>

      <h3>
        {time.toFixed(6)} ms
      </h3>

      <p>Best : {complexity.best}</p>

      <p>Average : {complexity.avg}</p>

      <p>Worst : {complexity.worst}</p>

    </div>
  );
}