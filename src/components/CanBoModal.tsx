"use client";

import React from "react";
import { CanBoFormData, FormErrors } from "@/src/types/canbo";

type Props = {
  open: boolean;
  isEdit: boolean;
  form: CanBoFormData;
  errors: FormErrors<CanBoFormData>;
  onClose: () => void;
  onChange: (data: CanBoFormData) => void;
  onSubmit: () => void;
  onReset: () => void;
};

export default function CanBoModal({
  open,
  isEdit,
  form,
  errors,
  onClose,
  onChange,
  onSubmit,
  onReset,
}: Props) {
  if (!open) return null;

  const onInputChange =
    (field: keyof CanBoFormData) =>
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = field === "nu" ? e.target.checked : e.target.value;
      onChange({ ...form, [field]: value } as CanBoFormData);
    };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>{isEdit ? "Sửa cán bộ" : "Thêm mới cán bộ"}</h3>
          <button className="icon-close" type="button" onClick={onClose}>
            ×
          </button>
        </div>

        <div className="modal-body">
          <table className="dialog-table">
            <tbody>
              <tr>
                <td className="dialog-label">Họ và tên</td>
                <td className="dialog-input">
                  <input
                    className="text-input"
                    value={form.hoTen}
                    onChange={onInputChange("hoTen")}
                  />
                  {errors.hoTen && <p className="error">{errors.hoTen}</p>}
                </td>
              </tr>

              <tr>
                <td className="dialog-label">Giới tính</td>
                <td className="dialog-input">
                  <div className="radio-row">
                    <label>
                      <input
                        type="radio"
                        name="gioiTinh"
                        checked={!form.nu}
                        onChange={() => onChange({ ...form, nu: false })}
                      />
                      Nam
                    </label>
                    <label>
                      <input
                        type="radio"
                        name="gioiTinh"
                        checked={form.nu}
                        onChange={() => onChange({ ...form, nu: true })}
                      />
                      Nữ
                    </label>
                  </div>
                </td>
              </tr>

              <tr>
                <td className="dialog-label">Địa chỉ</td>
                <td className="dialog-input">
                  <input
                    className="text-input"
                    value={form.diaChi}
                    onChange={onInputChange("diaChi")}
                  />
                  {errors.diaChi && <p className="error">{errors.diaChi}</p>}
                </td>
              </tr>

              <tr>
                <td className="dialog-label">Điện thoại</td>
                <td className="dialog-input">
                  <input
                    className="text-input"
                    value={form.dienThoai}
                    onChange={onInputChange("dienThoai")}
                  />
                  {errors.dienThoai && (
                    <p className="error">{errors.dienThoai}</p>
                  )}
                </td>
              </tr>

              <tr>
                <td className="dialog-label">Email</td>
                <td className="dialog-input">
                  <input
                    className="text-input"
                    value={form.email}
                    onChange={onInputChange("email")}
                  />
                  {errors.email && <p className="error">{errors.email}</p>}
                </td>
              </tr>

              <tr>
                <td className="dialog-label">Chức vụ</td>
                <td className="dialog-input">
                  <input
                    className="text-input"
                    value={form.chucVu}
                    onChange={onInputChange("chucVu")}
                  />
                  {errors.chucVu && <p className="error">{errors.chucVu}</p>}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="modal-footer">
          <button className="btn" type="button" onClick={onReset}>
            Làm lại
          </button>
          <button className="btn" type="button" onClick={onSubmit}>
            {isEdit ? "Cập nhật" : "Thêm"}
          </button>
        </div>
      </div>
    </div>
  );
}
