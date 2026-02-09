function calculate() {
  let table = document.getElementById("marksTable");
  let students = [];

  for (let i = 1; i < table.rows.length; i++) {
    let row = table.rows[i];
    let name = row.cells[0].children[0].value;
    let math = Number(row.cells[1].children[0].value);
    let eng = Number(row.cells[2].children[0].value);
    let sci = Number(row.cells[3].children[0].value);

    let total = math + eng + sci;
    row.cells[4].innerHTML = total;

    let result = total >= 240 ? "Pass" : "Fail";
    row.cells[5].innerHTML = result;

    students.push({ row, total });
  }

  students.sort((a,b)=> b.total - a.total);

  students.forEach((s, index)=>{
    s.row.cells[6].innerHTML = index + 1;
  });
}