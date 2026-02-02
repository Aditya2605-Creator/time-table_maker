function generateTimetable() {
  const n = parseInt(document.getElementById("teachers").value);
  const x = parseInt(document.getElementById("divisions").value);
  const mappingInput = document.getElementById("teacherSubject").value;
  const output = document.getElementById("output");

  if (x > n) {
    alert("Divisions must be less than or equal to teachers");
    return;
  }

  // Parse mapping
  teacherSubjectMap = mappingInput.split(",").map(item => {
    const parts = item.split("-");
    return {
      teacher: parts[0].trim(),
      subject: parts[1].trim()
    };
  });

  if (teacherSubjectMap.length !== n) {
    alert("Teacher count must match teacher-subject mappings");
    return;
  }

  divisionsCount = x;

  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
  const periods = teacherSubjectMap.length;

  timetableData = {};
  output.innerHTML = "";

  days.forEach((day, dayIndex) => {
    timetableData[day] = [];

    let table = `<h2>${day}</h2><table>`;
    table += `<tr><th>Period</th>`;

    for (let d = 1; d <= x; d++) {
      table += `<th>Division ${d}</th>`;
    }
    table += `</tr>`;

    for (let p = 0; p < periods; p++) {
      table += `<tr><td>Period ${p + 1}</td>`;
      let usedTeachers = new Set();
      let row = [];

      for (let d = 0; d < x; d++) {
        let index = (dayIndex + p + d) % n;

        while (usedTeachers.has(teacherSubjectMap[index].teacher)) {
          index = (index + 1) % n;
        }

        usedTeachers.add(teacherSubjectMap[index].teacher);

        let entry = {
          teacher: teacherSubjectMap[index].teacher,
          subject: teacherSubjectMap[index].subject
        };

        row.push(entry);

        table += `<td>
                    <b>${entry.subject}</b><br>
                    <small>${entry.teacher}</small>
                  </td>`;
      }

      timetableData[day].push(row);
      table += `</tr>`;
    }

    table += `</table>`;
    output.innerHTML += table;
  });
}

function filterTimetable() {
  const search = document.getElementById("searchValue").value.toLowerCase();
  const output = document.getElementById("output");
  output.innerHTML = "";

  for (let day in timetableData) {
    let table = `<h2>${day}</h2><table>`;
    table += `<tr><th>Period</th>`;

    for (let d = 1; d <= divisionsCount; d++) {
      table += `<th>Division ${d}</th>`;
    }
    table += `</tr>`;

    timetableData[day].forEach((row, pIndex) => {
      table += `<tr><td>Period ${pIndex + 1}</td>`;

      row.forEach(cell => {
        if (
          cell.teacher.toLowerCase().includes(search) ||
          cell.subject.toLowerCase().includes(search)
        ) {
          table += `<td style="background:#c8e6c9">
                      <b>${cell.subject}</b><br>
                      <small>${cell.teacher}</small>
                    </td>`;
        } else {
          table += `<td>--</td>`;
        }
      });

      table += `</tr>`;
    });

    table += `</table>`;
    output.innerHTML += table;
  }
}
