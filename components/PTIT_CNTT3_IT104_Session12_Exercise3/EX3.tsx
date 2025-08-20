import React from "react";

type User = {
  fullName: string;
  gender: "Nam" | "Nữ" | "Khác";
  dob: string;
  email: string;
  address: string;
};

export default function UserInfo() {
  const user: User = {
    fullName: "Nguyễn Văn A",
    gender: "Nam",
    dob: "06/03/2024",
    email: "nva@gmail.com",
    address: "Thanh Xuân, Hà Nội",
  };

  return (
    <div>
      <h2>Thông tin cá nhân</h2>
      <ul>
        <li>Họ và tên: <strong>{user.fullName}</strong></li>
        <li>Giới tính: {user.gender}</li>
        <li>Ngày sinh: {user.dob}</li>
        <li>Email: <a href={`mailto:${user.email}`}><strong>{user.email}</strong></a></li>
        <li>Địa chỉ: <strong>{user.address}</strong></li>
      </ul>
    </div>
  );
}
