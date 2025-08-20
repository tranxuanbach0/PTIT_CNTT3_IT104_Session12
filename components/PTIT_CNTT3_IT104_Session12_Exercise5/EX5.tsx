import React from "react";

type User = {
  firstName: string;
  lastName: string;
};

function formatName(user: User) {
  return `${user.firstName} ${user.lastName}`;
}

export default function FormatName() {
  const user: User = {
    firstName: "Nguyễn Văn",
    lastName: "Nam",
  };

  return (
    <div>
      <h2>Họ và tên: {formatName(user)}</h2>
    </div>
  );
}
