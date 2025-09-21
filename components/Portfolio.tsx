// components/PortfolioForm.tsx
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { usePortfolioStore } from "../store/usePortfolioStore";
import { v4 as uuidv4 } from "uuid";

const PortfolioSchema = z.object({
  firstName: z.string().min(1, "กรุณากรอกชื่อ"),
  lastName: z.string().min(1, "กรุณากรอกนามสกุล"),
  address: z.string().min(1, "กรุณากรอกที่อยู่"),
  phone: z.string().regex(/^[0-9]{10}$/, "เบอร์โทรต้องมี 10 หลัก"),
  school: z.string().min(1, "กรุณากรอกโรงเรียน"),
  gpa: z
    .string()
    .refine((val) => !isNaN(Number(val)) && Number(val) >= 0 && Number(val) <= 4, {
      message: "GPA ต้องอยู่ระหว่าง 0.00 - 4.00",
    }),
  talent: z.string().min(1, "กรุณากรอกความสามารถพิเศษ"),
  reason: z.string().min(1, "กรุณากรอกเหตุผลในการสมัคร"),
  major: z.string().min(1, "กรุณากรอกสาขา"),
  university: z.string().min(1, "กรุณากรอกมหาวิทยาลัย"),
});

type PortfolioFormData = z.infer<typeof PortfolioSchema>;

export default function PortfolioForm() {
  const { addPortfolio } = usePortfolioStore();
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<PortfolioFormData>({
    resolver: zodResolver(PortfolioSchema),
  });

  const onSubmit = (data: PortfolioFormData) => {
    addPortfolio({ ...data, id: uuidv4(), gpa: Number(data.gpa) });
    reset();
    alert("บันทึกข้อมูลสำเร็จ!");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-3 max-w-lg mx-auto">
      <input {...register("firstName")} placeholder="ชื่อ" className="border p-2 w-full" />
      {errors.firstName && <p className="text-red-500">{errors.firstName.message}</p>}

      <input {...register("lastName")} placeholder="นามสกุล" className="border p-2 w-full" />
      <input {...register("address")} placeholder="ที่อยู่" className="border p-2 w-full" />
      <input {...register("phone")} placeholder="หมายเลขโทรศัพท์" className="border p-2 w-full" />
      <input {...register("school")} placeholder="โรงเรียน" className="border p-2 w-full" />
      <input {...register("gpa")} placeholder="GPA" className="border p-2 w-full" />
      <input {...register("talent")} placeholder="ความสามารถพิเศษ" className="border p-2 w-full" />
      <textarea {...register("reason")} placeholder="เหตุผลในการสมัคร" className="border p-2 w-full" />
      <input {...register("major")} placeholder="สาขาที่เลือก" className="border p-2 w-full" />
      <input {...register("university")} placeholder="มหาวิทยาลัย" className="border p-2 w-full" />

      <button type="submit" className="bg-blue-500 text-white px-4 py-2">บันทึก</button>
    </form>
  );
}
