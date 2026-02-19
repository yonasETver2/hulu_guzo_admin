"use client";
import React from "react";

export default function ResultsTable({ results, status }: any) {
  if (!Array.isArray(results) || results.length === 0) return null;

  const firstRow = results[0];
  if (!firstRow || typeof firstRow !== "object") return null;

  return (
    <table className="min-w-full border border-gray-300 text-sm">
      <thead>
        <tr
          className={`${
            status.setting?.theme === "light" ? "bg-gray-200" : "bg-gray-600"
          }`}
        >
          {Object.keys(firstRow).map((key) => (
            <th key={key} className="border px-2 py-1 text-left">
              {key}
            </th>
          ))}
        </tr>
      </thead>

      <tbody>
        {results.map((row: any, idx: number) => (
          <tr key={idx} className="border-t">
            {Object.values(row).map((val: any, i: number) => (
              <td key={i} className="border px-2 py-1">
                {val === null ? "-" : String(val)}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
