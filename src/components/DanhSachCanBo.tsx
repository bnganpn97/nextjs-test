"use client";

import { CanBo } from "@/src/types/canbo";

type Props = {
  data: CanBo[];
  onEdit: (canBo: CanBo) => void;
  onDelete: (id: number) => void;
  onUpdateRole: (id: number) => void;
};

export default function CanBoTable({
  data,
  onEdit,
  onDelete,
  onUpdateRole,
}: Props) {
  return (
    <div className="table-wrap">
      <table className="canbo-table">
        <thead>
          <tr>
            <th>TT</th>
            <th>Họ và tên</th>
            <th>Nữ</th>
            <th>Địa chỉ</th>
            <th>Điện thoại</th>
            <th>Email</th>
            <th>Chức vụ</th>
            <th>Sửa</th>
            <th>Xóa</th>
            <th>Cập nhật chức vụ</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item, index) => (
            <tr key={item.id}>
              <td className="center">{index + 1}</td>
              <td>{item.hoTen}</td>
              <td className="center">{item.nu ? "x" : ""}</td>
              <td>{item.diaChi}</td>
              <td>{item.dienThoai}</td>
              <td>{item.email}</td>
              <td>{item.chucVu}</td>
              <td className="center">
                <button
                  className="action-icon"
                  type="button"
                  onClick={() => onEdit(item)}
                  aria-label="Sửa cán bộ"
                  title="Sửa"
                >
                  ✎
                </button>
              </td>

              <td className="center">
                <button
                  className="action-icon delete"
                  type="button"
                  onClick={() => onDelete(item.id)}
                  aria-label="Xóa cán bộ"
                  title="Xóa"
                >
                  ✖
                </button>
              </td>
              <td className="center">
                <button
                  className="action-btn"
                  type="button"
                  onClick={() => onUpdateRole(item.id)}
                >
                  Cập nhật
                </button>
              </td>
            </tr>
          ))}

          {data.length === 0 && (
            <tr>
              <td colSpan={10} className="empty-row">
                Chưa có dữ liệu
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
