import React from "react";

type Account = {
  id: number;
  name: string;
  dob: string;
  gender: string;
  address: string;
};

export default function AccountList() {
  const accounts: Account[] = [
    { id: 1, name: "Malcolim Lockyer", dob: "21/03/1991", gender: "Nam", address: "New York" },
    { id: 2, name: "Maria", dob: "11/02/1990", gender: "Nữ", address: "London" },
  ];

  return (
    <div style={{ padding: 20 }}>
      <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
        <thead style={{ backgroundColor: "#f5f7fa" }}>
          <tr>
            <th style={{ padding: "10px", border: "1px solid #ddd" }}>STT</th>
            <th style={{ padding: "10px", border: "1px solid #ddd" }}>Họ và tên</th>
            <th style={{ padding: "10px", border: "1px solid #ddd" }}>Ngày sinh</th>
            <th style={{ padding: "10px", border: "1px solid #ddd" }}>Giới tính</th>
            <th style={{ padding: "10px", border: "1px solid #ddd" }}>Địa chỉ</th>
            <th style={{ padding: "10px", border: "1px solid #ddd" }}>Hành động</th>
          </tr>
        </thead>
        <tbody>
          {accounts.map((acc, index) => (
            <tr key={acc.id}>
              <td style={{ padding: "10px", border: "1px solid #ddd" }}>{index + 1}</td>
              <td style={{ padding: "10px", border: "1px solid #ddd" }}>{acc.name}</td>
              <td style={{ padding: "10px", border: "1px solid #ddd" }}>{acc.dob}</td>
              <td style={{ padding: "10px", border: "1px solid #ddd" }}>{acc.gender}</td>
              <td style={{ padding: "10px", border: "1px solid #ddd" }}>{acc.address}</td>
              <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                <button style={{ marginRight: 5, padding: "5px 10px", backgroundColor: "#3498db", color: "white", border: "none", borderRadius: 3 }}>
                  Sửa
                </button>
                <button style={{ padding: "5px 10px", backgroundColor: "#e74c3c", color: "white", border: "none", borderRadius: 3 }}>
                  Xóa
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
