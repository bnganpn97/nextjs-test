import { CanBoFormData, FormErrors, RoleUpdateForm } from "@/src/types/canbo";

export const validateCanBoForm = (data: CanBoFormData): FormErrors<CanBoFormData> => {
  const e: FormErrors<CanBoFormData> = {};

  if (!data.hoTen.trim()) e.hoTen = "Họ và tên không được bỏ trống";
  if (!data.diaChi.trim()) e.diaChi = "Địa chỉ không được bỏ trống";
  if (!/^\d{9,11}$/.test(data.dienThoai)) e.dienThoai = "Điện thoại phải 9-11 số";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) e.email = "Email không hợp lệ";
  if (!data.chucVu.trim()) e.chucVu = "Chức vụ không được bỏ trống";

  return e;
};

export const validateRoleForm = (data: RoleUpdateForm): FormErrors<RoleUpdateForm> => {
  const e: FormErrors<RoleUpdateForm> = {};

  if (!data.chucVu.trim()) e.chucVu = "Vui lòng chọn chức vụ";
  if (!data.ngayBoNhiem.trim()) e.ngayBoNhiem = "Vui lòng chọn ngày bổ nhiệm";

  return e;
};