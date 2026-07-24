function getPatientCategory(name, age) {
    if (age < 18) {
        return `${name} is a Minor patient.`;
    } else {
        return `${name} is an Adult patient.`;
    }
}

console.log(getPatientCategory("Arjun Verma", 17));
console.log(getPatientCategory("Ramesh Kumar", 34));

/*
Output:

Arjun Verma is a Minor patient.
Ramesh Kumar is an Adult patient.
*/