export type CanBo = {
  id: number;
  hoTen: string;
  nu: boolean;
  diaChi: string;
  dienThoai: string;
  email: string;
  chucVu: string;
};

export type CanBoFormData = Omit<CanBo, "id">;

export type RoleUpdateForm = {
  idCanBo: number | null;
  hoTen: string;
  chucVu: string;
  ngayBoNhiem: string;
};

export type FormErrors<T> = Partial<Record<keyof T, string>>;