function calculateBMI() {
    var height = parseFloat(document.getElementById('height').value);
    var weight = parseFloat(document.getElementById('weight').value);

    if (isNaN(height) || isNaN(weight) || height <= 0 || weight <= 0) {
        document.getElementById('result').innerHTML = "Please enter valid height and weight values.";
        return;
    }

    var bmi = weight / ((height/100) * (height/100));
    var result = "Your BMI is " + bmi.toFixed(2) + ". ";

    if (bmi < 18.5) {
        result += "You are underweight.";
    } else if (bmi >= 18.5 && bmi < 24.9) {
        result += "You have a normal weight.";
    } else {
        result += "You are overweight.";
    }

    document.getElementById('result').innerHTML = result;
}
