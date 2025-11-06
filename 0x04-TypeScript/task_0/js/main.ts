interface Student {
  firstName: string;
  lastName: string;
  age: number;
  location: string;
}

const student1: Student = {
  firstName: "Jane",
  lastName: "Doe",
  age: 25,
  location: "Centurion",
};

const student2: Student = {
  firstName: "John",
  lastName: "Smith",
  age: 28,
  location: "Sandton",
};

const studentsList: Student[] = [student1, student2];


const renderTable = (students: Student[]): void => {
  // 1. Create the table element
  const table: HTMLTableElement = document.createElement('table');

  // 2. table header
  const thead: HTMLTableSectionElement = document.createElement('thead');
  const headerRow: HTMLTableRowElement = document.createElement('tr');
  
  const firstNameHeader: HTMLTableCellElement = document.createElement('th');
  firstNameHeader.textContent = 'First Name';
  
  const locationHeader: HTMLTableCellElement = document.createElement('th');
  locationHeader.textContent = 'Location';
  
  headerRow.appendChild(firstNameHeader);
  headerRow.appendChild(locationHeader);
  thead.appendChild(headerRow);
  table.appendChild(thead);

  // 3.table body
  const tbody: HTMLTableSectionElement = document.createElement('tbody');

  students.forEach((student: Student) => {
    //new row for each student
    const row: HTMLTableRowElement = document.createElement('tr');

    // a cell for the first name
    const firstNameCell: HTMLTableCellElement = document.createElement('td');
    firstNameCell.textContent = student.firstName;

    // a cell for the location
    const locationCell: HTMLTableCellElement = document.createElement('td');
    locationCell.textContent = student.location;

    // Append cells to the row
    row.appendChild(firstNameCell);
    row.appendChild(locationCell);

    // Append the row to the table body
    tbody.appendChild(row);
  });

  table.appendChild(tbody);

  // 4. Append the table to the document body
  document.body.appendChild(table);
};

// Execute the function when the script runs
renderTable(studentsList);
