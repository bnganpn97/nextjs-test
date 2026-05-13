"use client";

import React from "react";
import { FormErrors, RoleUpdateForm } from "@/src/types/canbo";

type Props = {
  open: boolean;
  form: RoleUpdateForm;
  errors: FormErrors<RoleUpdateForm>;
  onClose: () => void;
  onChange: (data: RoleUpdateForm) => void;
  onSubmit: () => void;
};

export default function RoleUpdateModal({
  open,
  form,
  errors,
  onClose,
  onChange,
  onSubmit,
}: Props) {
  if (!open) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box role-modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>Thêm/Cập nhật Chức vụ</h3>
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
                  <input className="text-input" value={form.hoTen} readOnly />
                </td>
              </tr>

              <tr>
                <td className="dialog-label">Chức vụ</td>
                <td className="dialog-input">
                  <select
                    className="text-input"
                    value={form.chucVu}
                    onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                      onChange({ ...form, chucVu: e.target.value })
                    }
                  >
                    <option value="">---- Chọn chức vụ ----</option>
                    <option value="Giám đốc">Giám đốc</option>
                    <option value="Phó giám đốc">Phó giám đốc</option>
                    <option value="Trưởng phòng">Trưởng phòng</option>
                    <option value="Phó phòng">Phó phòng</option>
                    <option value="Nhân viên">Nhân viên</option>
                  </select>
                  {errors.chucVu && <p className="error">{errors.chucVu}</p>}
                </td>
              </tr>

              <tr>
                <td className="dialog-label">Ngày bổ nhiệm</td>
                <td className="dialog-input">
                  <input
                    type="date"
                    className="text-input"
                    value={form.ngayBoNhiem}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      onChange({ ...form, ngayBoNhiem: e.target.value })
                    }
                  />
                  {errors.ngayBoNhiem && <p className="error">{errors.ngayBoNhiem}</p>}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="modal-footer">
          <button className="btn" type="button" onClick={onSubmit}>
            Cập nhật
          </button>
          <button className="btn" type="button" onClick={onClose}>
            Hủy bỏ
          </button>
        </div>
      </div>
    </div>
  );
}