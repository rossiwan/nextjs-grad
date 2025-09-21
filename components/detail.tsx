// components/PortfolioDetail.tsx
import { useParams } from "react-router-dom";
import { usePortfolioStore } from "./Store/page.tsx";

export default function PortfolioDetail() {
  const { id } = useParams();
  const { portfolios } = usePortfolioStore();
  const student = portfolios.find((s) => s.id === id);

  if (!student) return <p>ไม่พบข้อมูล</p>;

  return (
    <div className="max-w-lg mx-auto border p-4 rounded">
      <h2 className="text-xl font-bold mb-4">รายละเอียดนักศึกษา</h2>
      <p><b>ชื่อ-นามสกุล:</b> {student.firstName} {student.lastName}</p>
      <p><b>ที่อยู่:</b> {student.address}</p>
      <p><b>โทรศัพท์:</b> {student.phone}</p>
      <p><b>โรงเรียน:</b> {student.school}</p>
      <p><b>GPA:</b> {student.gpa}</p>
      <p><b>ความสามารถพิเศษ:</b> {student.talent}</p>
      <p><b>เหตุผลในการสมัคร:</b> {student.reason}</p>
      <p><b>สาขาที่เลือก:</b> {student.major}</p>
      <p><b>มหาวิทยาลัย:</b> {student.university}</p>
    </div>
  );
}
