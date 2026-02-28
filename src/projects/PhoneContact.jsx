import React from "react";

function PhoneContact() {
  const phoneContact = [
    {
      name: "vim",
      number: "xxxxxx",
      id: 1,
    },
    {
      name: "miso",
      number: "xxxxx",
      id: 2,
    },
    {
      name: "charlie",
      number: "cccccc",
      id: 3,
    },
  ];

  const renderPhoneList = phoneContact.map((items, id) => {
    return (
      <div>
        <h2>Name : {items.name}</h2>
        <h2>Number : {items.number}</h2>

        <h3>Id : {id}</h3>
      </div>
    );
  });

  return <div>{renderPhoneList}</div>;
}

export default PhoneContact;
