// student ობიექტი
const student = {
  name: "გიორგი",
  surname: "ბერიძე",
  age: 20,
  academy: "Goal-Oriented Academy",

  // ინფორმაციის გამოტანის მეთოდი: getInfo()
  getInfo() {
    console.log(
      `მე ვარ ${this.name} ${this.surname}, ვარ ${this.age} წლის და ვსწავლობ ${this.academy}-ში`,
    );
  },

  // ასაკის შეცვლის მეთოდი: changeAge(newAge)
  changeAge(newAge) {
    this.age = newAge;
  },
};

// მეთოდის გამოძახება ობიექტიდან
student.getInfo();

// ასაკის შეცვლა
student.changeAge(21);

// ასაკის შეცვლის შემდეგ თავიდან გამოძახება
student.getInfo();

// results:
// მე ვარ გიორგი ბერიძე, ვარ 20 წლის და ვსწავლობ Goal-Oriented Academy-ში
// მე ვარ გიორგი ბერიძე, ვარ 21 წლის და ვსწავლობ Goal-Oriented Academy-ში
