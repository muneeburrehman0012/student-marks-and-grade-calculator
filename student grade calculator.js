const calculate = () => {
    let chemistry = document.querySelector("#chemistry").value;
    let urdu = document.querySelector("#urdu").value;
    let maths = document.querySelector("#maths").value; 
    let physice = document.querySelector("#phy").value;
    let computer = document.querySelector("#comp").value;
    let english = document.querySelector("#eng").value;
    let islamiyat = document.querySelector("#isl").value;
    let pakstudy = document.querySelector("#pst").value;
                 
    let grades = "";

    let totalgrades =
        parseFloat(chemistry) +
          parseFloat(urdu) +
        parseFloat(maths) +
          parseFloat(physice) +
          parseFloat(computer) +
          parseFloat(english) +  
        parseFloat(islamiyat) +
        parseFloat(pakstudy);

    let percentage = (totalgrades / 800) * 100;
    if (percentage <= 100 && percentage >= 70) {
        grades = "A";
    } else if (percentage <= 69 && percentage >= 50) {
        grades = "B";
    } else if (percentage <= 49 && percentage >= 40) {
        grades = "C";
    } else {
        grades = "F";
    }

      if (chemistry == "" || urdu == "" || maths == "" || phy == "" || comp == "" || eng == ""|| isl == "" || pst == "") {
        document.querySelector("#showdata").innerHTML = "Please enter all the fields";
    } else {
        if (percentage >= 39.5) {
            document.querySelector(
                "#showdata"
            ).innerHTML =
                ` Out of 800 your total is  ${totalgrades} 
          and percentage is ${percentage}%. <br> 
          Your grade is ${grades}. You are Pass. `;
        } else {
            document.querySelector(
                "#showdata"
            ).innerHTML =
                ` Out of 800 your total is  ${totalgrades} 
          and percentage is ${percentage}%. <br> 
          Your grade is ${grades}. You are Fail. `;
        }
    }
};
