import { useState } from "react";

import Header from "./components/Header";
import InputSection from "./components/InputSection";
import ResultCard from "./components/ResultCard";
import ComplexityTable from "./components/ComplexityTable";
import TimeChart from "./components/TimeChart";

import { bubbleSort } from "./algorithms/bubbleSort";
import { mergeSort } from "./algorithms/mergeSort";

export default function App() {

  const [input, setInput] =
    useState("5,2,8,1,9,3");

  const [result, setResult] =
    useState(null);

  const compareAlgorithms = () => {

    const numbers = input
      .split(",")
      .map((n) => Number(n.trim()));

    let start = performance.now();

    bubbleSort(numbers);

    let bubbleTime =
      performance.now() - start;

    start = performance.now();

    const sorted =
      mergeSort(numbers);

    let mergeTime =
      performance.now() - start;

    setResult({
      bubbleTime,
      mergeTime,
      sorted,
      winner:
        mergeTime < bubbleTime
          ? "Merge Sort"
          : "Bubble Sort"
    });
  };

  return (
    <div className="container">

      <Header />

      <InputSection
        input={input}
        setInput={setInput}
        compareAlgorithms={
          compareAlgorithms
        }
      />

      {result && (
        <>
          <div className="cards">

            <ResultCard
              title="Bubble Sort"
              time={result.bubbleTime}
              complexity={{
                best: "O(n)",
                avg: "O(n²)",
                worst: "O(n²)"
              }}
            />

            <ResultCard
              title="Merge Sort"
              time={result.mergeTime}
              complexity={{
                best: "O(n log n)",
                avg: "O(n log n)",
                worst: "O(n log n)"
              }}
            />

          </div>

          <div className="winner">
            🏆 Winner:
            {result.winner}
          </div>

          <TimeChart
            bubbleTime={
              result.bubbleTime
            }
            mergeTime={
              result.mergeTime
            }
          />

          <ComplexityTable />

          <div className="output">
            <h3>Sorted Output</h3>

            {result.sorted.join(", ")}
          </div>
        </>
      )}

    </div>
  );
}