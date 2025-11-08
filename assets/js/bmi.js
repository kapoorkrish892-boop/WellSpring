function calcBMI(weightKg, heightM){
    if (heightM <= 0 || weightKg <= 0) return null;
    return +(weightKg / (heightM * heightM)).toFixed(1);
  }
  function category(bmi){
    if (bmi < 18.5) return "Underweight";
    if (bmi < 25)   return "Normal";
    if (bmi < 30)   return "Overweight";
    return "Obese";
  }
  document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("bmi-form");
    const out  = document.getElementById("bmi-output");
    if (!form) return;
  
    form.addEventListener("submit", e => {
      e.preventDefault();
      const h = parseFloat(form.height.value);
      const w = parseFloat(form.weight.value);
      const unit = form["heightUnit"].value;
  
      const heightM = unit === "cm" ? h / 100 : h;
      const bmi = calcBMI(w, heightM);
      if (!bmi){
        out.textContent = "Please enter valid height and weight.";
        return;
      }
      out.textContent = `Your BMI is ${bmi} — ${category(bmi)}.`;
    });
  });
  