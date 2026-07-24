let patientName = "Anjali Nair";

// Record the appointment date using the Date object
let appointmentDate = new Date(2026, 6, 28); // Month is 0-indexed, so 6 = July

console.log(`Patient Name: ${patientName}`);
console.log("Appointment Date: " + appointmentDate.toDateString());
console.log("Appointment Date (full): " + appointmentDate.toString());

/* Output:
Patient Name: Anjali Nair
Appointment Date: Tue Jul 28 2026
Appointment Date (full): Tue Jul 28 2026 00:00:00 GMT+0000 (Coordinated Universal Time)
*/