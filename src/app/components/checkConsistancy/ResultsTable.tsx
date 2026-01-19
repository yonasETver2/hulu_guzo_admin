"use client";
import React from "react";

export default function ResultsTable({ results, status }: any) {
  if (!results || results.length === 0) return null;

  return (
    <table className="min-w-full border border-gray-300 text-sm">
      <thead>
        <tr
          className={`${
            status.setting?.theme === "light" ? "bg-gray-200" : "bg-gray-600"
          }`}
        >
          {Object.keys(results[0]).map((key) => (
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
                {String(val)}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
