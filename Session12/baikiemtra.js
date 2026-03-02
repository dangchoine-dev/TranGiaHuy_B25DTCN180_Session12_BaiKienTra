let students = [
    { id: 1, name: "Nguyễn Văn A", score: 8.5, gender: "Nam" },
    { id: 2, name: "Trần Thị B", score: 4.2, gender: "Nữ" },
    { id: 3, name: "Lê Văn C", score: 9.0, gender: "Nam" },
    { id: 4, name: "Phạm Thị D", score: 5.5, gender: "Nữ" },
    { id: 5, name: "Hoàng Văn E", score: 3.8, gender: "Nam" },
];
function phanloaivasapxep(list) {
  var result = [];
  for (var i = 0; i < list.length; i++) {
    if (list[i].gender === "Nữ") {
      result.push(list[i]);
    }
  }
  result.sort(function(a, b) {
    return b.score - a.score;
  });
  return result;
}
console.log(phanloaivasapxep(students));
function trichxuatdanhsach(list) {
  var result = [];
  for (var i = 0; i < list.length; i++) {
    if (list[i].score >= 5) {
      result.push(list[i].name);
    }
  }
  return result;
}
console.log(trichxuatdanhsach(students));
