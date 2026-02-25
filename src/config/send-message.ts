import { adminContact } from "@/lib/admin-contact";

// rent car
export const handleRentNow = (car: any) => {
  const message = `Hello transpasific i want to rent ${car.name_service}\n
    details:\n
    name car: ${car.name_service}\n
    category: ${car.type_service}`;
  const encodedMessage = encodeURIComponent(message);
  const waUrl = `https://wa.me/${adminContact.phone}?text=${encodedMessage}`; // Ganti dengan nomor WA tujuan
  window.open(waUrl, "_blank");
};

// chat with admin
export const handleChatWithAdmin = () => {
  const message = `Hello transpasific i want to ask about your service and fleet`;
  const encodedMessage = encodeURIComponent(message);
  const waUrl = `https://wa.me/${adminContact.phone}?text=${encodedMessage}`; // Ganti dengan nomor WA tujuan
  window.open(waUrl, "_blank");
};
