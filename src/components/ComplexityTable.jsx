export default function ComplexityTable() {

  return (
    <table>

      <thead>
        <tr>
          <th>Algorithm</th>
          <th>Best</th>
          <th>Average</th>
          <th>Worst</th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td>Bubble Sort</td>
          <td>O(n)</td>
          <td>O(n²)</td>
          <td>O(n²)</td>
        </tr>

        <tr>
          <td>Merge Sort</td>
          <td>O(n log n)</td>
          <td>O(n log n)</td>
          <td>O(n log n)</td>
        </tr>
      </tbody>

    </table>
  );
}