// Frontend-only catalogue. The backend still receives its normal fields:
// category, area, address (service detail is added in front of it), scheduledAt, amount.
export const DOCTORS = [
  { name: "Dr. Ayesha Siddiqui", spec: "General Physician", area: "Clifton", fee: 1500, slots: ["10:00 AM", "12:30 PM", "5:00 PM"] },
  { name: "Dr. Farhan Qureshi", spec: "Child Specialist", area: "DHA", fee: 2000, slots: ["11:00 AM", "3:30 PM", "6:00 PM"] },
  { name: "Dr. Sana Malik", spec: "Gynaecologist", area: "Gulshan-e-Iqbal", fee: 2500, slots: ["9:30 AM", "1:00 PM", "4:30 PM"] },
  { name: "Dr. Imran Baig", spec: "Dermatologist", area: "North Nazimabad", fee: 2200, slots: ["12:00 PM", "2:30 PM", "7:00 PM"] },
];

export const OPTIONS = {
  "Home Services": [
    { name: "AC servicing", price: 2500, note: "Service, gas check, filter cleaning" },
    { name: "Plumbing", price: 1200, note: "Leaks, geysers, blocked drains" },
    { name: "Electrician", price: 1000, note: "Wiring, fans, UPS, switches" },
    { name: "Deep cleaning", price: 3500, note: "Flat or house, kitchen and bathrooms" },
  ],
  Health: [
    ...DOCTORS.map((d) => ({ name: d.name, price: d.fee, note: `${d.spec} · ${d.area}`, slots: d.slots, doctor: true })),
    { name: "Lab test at home", price: 1800, note: "Sample pickup, report online" },
    { name: "Nurse visit", price: 2500, note: "Injection, dressing, elderly care" },
    { name: "Physiotherapy", price: 2200, note: "Home session, licensed therapist" },
  ],
  Bills: [
    { name: "Electricity bill", price: null, note: "K-Electric, we pay and send the receipt" },
    { name: "Gas bill", price: null, note: "SSGC" },
    { name: "Water bill", price: null, note: "KWSB" },
    { name: "Internet bill", price: null, note: "PTCL, Nayatel, StormFiber" },
  ],
  Tutoring: [
    { name: "Matric tutor", price: 1500, note: "Per session, all subjects" },
    { name: "O / A Levels tutor", price: 2500, note: "Per session" },
    { name: "Quran teacher", price: 1200, note: "Per session" },
    { name: "English speaking", price: 1500, note: "Per session" },
  ],
};
