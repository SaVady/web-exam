const validStudent = '{"name":"Ірина","group":"МІТ-21"}';
const missingFields = "{}";
const wrongType = '{"name":"Ірина","group":21}';
const blankName = '{"name":"   ","group":"МІТ-21"}';
const nullValue = "null";
const brokenJson = '{"name":';

function readStudent(jsonText) {
  let stud;
  try {
    stud = JSON.parse(jsonText);
  } catch (error) {
    if (error instanceof SyntaxError) {
      return null;
    }
    throw error;
  }
  if (
    stud === null || typeof stud !== "object" || Array.isArray(stud) || 
    typeof stud.name !== "string" || stud.name.trim().length === 0 ||
    typeof stud.group !== "string" || stud.group.trim().length === 0
  ) {
    return null;
  }

  return stud;
}

const student = readStudent(validStudent);
console.log("validStudent:", student);
console.log("missingFields:", readStudent(missingFields));
console.log("wrongType:", readStudent(wrongType));
console.log("blankName:", readStudent(blankName));
console.log("nullValue:", readStudent(nullValue));
console.log("brokenJson:", readStudent(brokenJson));
if (student !== null) {
  const updatedStudent = { ...student, group: "МІТ-22" };
  console.log("Копія студента:", JSON.stringify(updatedStudent));
  console.log("Початкова група:", student.group);
}