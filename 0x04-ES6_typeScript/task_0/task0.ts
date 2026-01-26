export interface Student {
  firstName: string;
  lastName: string;
  age: number;
  location: string;
}

const students: Student[] = [
  { firstName: "john", lastName: "doe", age: 30, location: "NYC" },
  { firstName: "yousef", lastName: "tag", age: 19, location: "mokattam" }
];

export function createStudentTable(): void {
  const table = document.createElement("table");

  const headRow = document.createElement("tr");
  headRow.insertAdjacentHTML("beforeend", "<th>FirstName</th>");
  headRow.insertAdjacentHTML("beforeend", "<th>Location</th>");
  table.appendChild(headRow);

  students.forEach((student) => {
    const tr = document.createElement("tr");

    const firstNameTd = document.createElement("td");
    const locationTd = document.createElement("td");

    firstNameTd.textContent = student.firstName;
    locationTd.textContent = student.location;

    tr.appendChild(firstNameTd);
    tr.appendChild(locationTd);
    table.appendChild(tr);
  });

  document.body.appendChild(table);
}
