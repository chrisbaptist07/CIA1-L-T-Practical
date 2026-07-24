let patients = [
    { id: 1, name: "Ramesh Kumar", age: 34, disease: "Fever", admitted: true },
    { id: 2, name: "Sita Sharma", age: 45, disease: "Diabetes", admitted: false },
    { id: 3, name: "Arjun Verma", age: 17, disease: "Fracture", admitted: true },
    { id: 4, name: "Meena Iyer", age: 60, disease: "Hypertension", admitted: true }
];

for (let i = 0; i < patients.length; i++) {
    console.log(
        `ID: ${patients[i].id}, Name: ${patients[i].name}, Age: ${patients[i].age}, ` +
        `Disease: ${patients[i].disease}, Admitted: ${patients[i].admitted}`
    );
}

/*
Output:

ID: 1, Name: Ramesh Kumar, Age: 34, Disease: Fever, Admitted: true
ID: 2, Name: Sita Sharma, Age: 45, Disease: Diabetes, Admitted: false
ID: 3, Name: Arjun Verma, Age: 17, Disease: Fracture, Admitted: true
ID: 4, Name: Meena Iyer, Age: 60, Disease: Hypertension, Admitted: true
*/