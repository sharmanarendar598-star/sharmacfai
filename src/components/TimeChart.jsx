export default function TimeChart({
  bubbleTime,
  mergeTime
}) {

  const max = Math.max(
    bubbleTime,
    mergeTime
  );

  return (
    <div
      style={{
        marginTop: "30px"
      }}
    >
      <h2>Performance Comparison</h2>

      <div
        style={{
          background: "#ef4444",
          width: `${
            (bubbleTime / max) * 100
          }%`,
          padding: "12px",
          marginTop: "15px",
          borderRadius: "10px"
        }}
      >
        Bubble Sort :
        {" "}
        {bubbleTime.toFixed(6)}
        ms
      </div>

      <div
        style={{
          background: "#22c55e",
          width: `${
            (mergeTime / max) * 100
          }%`,
          padding: "12px",
          marginTop: "15px",
          borderRadius: "10px"
        }}
      >
        Merge Sort :
        {" "}
        {mergeTime.toFixed(6)}
        ms
      </div>
    </div>
  );
}