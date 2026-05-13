"use client";

import { useMemo, useState } from "react";
import CanBoTable from "@/src/components/DanhSachCanBo";
import CanBoModal from "@/src/components/CanBoModal";
import RoleUpdateModal from "@/src/components/CapNhatChucVu";
import {
  CanBo,
  CanBoFormData,
  FormErrors,
  RoleUpdateForm,
} from "@/src/types/canbo";
import { validateCanBoForm, validateRoleForm } from "@/src/utils/validation";

const danhSachMau: CanBo[] = [
  {
    id: 1,
    hoTen: "Nguyễn Văn A",
    nu: false,
    diaChi: "Cần Thơ",
    dienThoai: "0123456789",
    email: "nva@gmail.com",
    chucVu: "Giám đốc",
  },
  {
    id: 2,
    hoTen: "Nguyễn Thị B",
    nu: true,
    diaChi: "Hậu Giang",
    dienThoai: "0123456799",
    email: "ntb@gmail.com",
    chucVu: "Trưởng phòng",
  },
  {
    id: 3,
    hoTen: "Nguyễn Văn C",
    nu: false,
    diaChi: "Vĩnh Long",
    dienThoai: "0123456700",
    email: "nvc@gmail.com",
    chucVu: "Nhân viên",
  },
];

const formMacDinh: CanBoFormData = {
  hoTen: "",
  nu: false,
  diaChi: "",
  dienThoai: "",
  email: "",
  chucVu: "",
};

const roleFormMacDinh: RoleUpdateForm = {
  idCanBo: null,
  hoTen: "",
  chucVu: "",
  ngayBoNhiem: "",
};

export default function Page() {
  const [danhSach, setDanhSach] = useState<CanBo[]>(danhSachMau);

  const [showCanBoModal, setShowCanBoModal] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [idDangSua, setIdDangSua] = useState<number | null>(null);
  const [form, setForm] = useState<CanBoFormData>(formMacDinh);
  const [errors, setErrors] = useState<FormErrors<CanBoFormData>>({});

  const [showRoleModal, setShowRoleModal] = useState(false);
  const [roleForm, setRoleForm] = useState<RoleUpdateForm>(roleFormMacDinh);
  const [roleErrors, setRoleErrors] = useState<FormErrors<RoleUpdateForm>>({});

  const nextId = useMemo(
    () => (danhSach.length ? Math.max(...danhSach.map((x) => x.id)) + 1 : 1),
    [danhSach]
  );

  const openCreate = () => {
    setIsEdit(false);
    setIdDangSua(null);
    setForm(formMacDinh);
    setErrors({});
    setShowCanBoModal(true);
  };

  const openEdit = (canBo: CanBo) => {
    setIsEdit(true);
    setIdDangSua(canBo.id);
    setForm({
      hoTen: canBo.hoTen,
      nu: canBo.nu,
      diaChi: canBo.diaChi,
      dienThoai: canBo.dienThoai,
      email: canBo.email,
      chucVu: canBo.chucVu,
    });
    setErrors({});
    setShowCanBoModal(true);
  };

  const handleSaveCanBo = () => {
    const e = validateCanBoForm(form);
    setErrors(e);
    if (Object.keys(e).length > 0) return;

    if (isEdit && idDangSua !== null) {
      setDanhSach((prev) =>
        prev.map((item) =>
          item.id === idDangSua ? { ...item, ...form } : item
        )
      );
    } else {
      setDanhSach((prev) => [...prev, { id: nextId, ...form }]);
    }

    setShowCanBoModal(false);
  };

  const handleDelete = (id: number) => {
    if (!window.confirm("Bạn chắc chắn muốn xóa cán bộ này?")) return;
    setDanhSach((prev) => prev.filter((item) => item.id !== id));
  };

  const openRoleModal = (id: number) => {
    const canBo = danhSach.find((x) => x.id === id);
    if (!canBo) return;

    setRoleForm({
      idCanBo: canBo.id,
      hoTen: canBo.hoTen,
      chucVu: canBo.chucVu,
      ngayBoNhiem: "",
    });
    setRoleErrors({});
    setShowRoleModal(true);
  };

  const handleUpdateRole = () => {
    const e = validateRoleForm(roleForm);
    setRoleErrors(e);
    if (Object.keys(e).length > 0) return;

    setDanhSach((prev) =>
      prev.map((item) =>
        item.id === roleForm.idCanBo
          ? { ...item, chucVu: roleForm.chucVu }
          : item
      )
    );
    setShowRoleModal(false);
  };

  return (
    <main className="page-wrap">
      <h2 className="page-title">DANH SÁCH CÁN BỘ</h2>

      <div className="toolbar">
        <button className="btn" type="button" onClick={openCreate}>
          Thêm mới cán bộ
        </button>
      </div>

      <CanBoTable
        data={danhSach}
        onEdit={openEdit}
        onDelete={handleDelete}
        onUpdateRole={openRoleModal}
      />

      <CanBoModal
        open={showCanBoModal}
        isEdit={isEdit}
        form={form}
        errors={errors}
        onClose={() => setShowCanBoModal(false)}
        onChange={setForm}
        onSubmit={handleSaveCanBo}
        onReset={() => {
          setForm(formMacDinh);
          setErrors({});
        }}
      />

      <RoleUpdateModal
        open={showRoleModal}
        form={roleForm}
        errors={roleErrors}
        onClose={() => setShowRoleModal(false)}
        onChange={setRoleForm}
        onSubmit={handleUpdateRole}
      />
    </main>
  );
}
