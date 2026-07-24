let patients = [
    { id: 1, name: "Ramesh Kumar", age: 34, disease: "Fever", admitted: true },
    { id: 2, name: "Sita Sharma", age: 45, disease: "Diabetes", admitted: false },
    { id: 3, name: "Arjun Verma", age: 17, disease: "Fracture", admitted: true },
    { id: 4, name: "Meena Iyer", age: 60, disease: "Hypertension", admitted: true }
];

// Add a new patient using push()
patients.push({ id: 5, name: "Kavita Rao", age: 52, disease: "Asthma", admitted: false });
console.log("New patient added. Updated patient count: " + patients.length);

// Find the patient with the highest age using a loop
let oldestPatient = patients[0];
for (let i = 1; i < patients.length; i++) {
    if (patients[i].age > oldestPatient.age) {
        oldestPatient = patients[i];
    }
}
console.log(`Oldest Patient: ${oldestPatient.name}, Age: ${oldestPatient.age}`);

/*
Output:

New patient added. Updated patient count: 5
Oldest Patient: Meena Iyer, Age: 60
*/