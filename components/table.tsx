// components/PortfolioTable.tsx
import { Link } from "react-router-dom";
import { usePortfolioStore } from "../store/usePortfolioStore";

export default function PortfolioTable() {
  const { portfolios } = usePortfolioStore();

  return (
    <table className="table-auto border-collapse border w-full">
      <thead>
        <tr className="bg-gray-200">
          <th className="border px-4 py-2">ชื่อ - นามสกุล</th>
          <th className="border px-4 py-2">GPA</th>
          <th className="border px-4 py-2">ดูรายละเอียด</th>
        </tr>
      </thead>
      <tbody>
        {portfolios.map((p) => (
          <tr key={p.id}>
            <td className="border px-4 py-2">{p.firstName} {p.lastName}</td>
            <td className="border px-4 py-2">{p.gpa}</td>
            <td className="border px-4 py-2">
              <Link to={`/detail/${p.id}`} className="text-blue-500 underline">
                ดูรายละเอียด
              </Link>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
