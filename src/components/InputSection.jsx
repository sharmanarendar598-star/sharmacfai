export default function InputSection({
  input,
  setInput,
  compareAlgorithms
}) {

  return (
    <>
      <textarea
        value={input}
        onChange={(e) =>
          setInput(e.target.value)
        }
      />

      <button onClick={compareAlgorithms}>
        Compare Algorithms
      </button>
    </>
  );
}