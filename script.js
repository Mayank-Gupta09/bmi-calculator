
document.querySelector('button').addEventListener('click', function(e) {
    e.preventDefault();
    // taking input 
    const height = document.getElementById('height').value;
    const weight = document.getElementById('weight').value;
    // check input are empty or not
    if (height === '' || weight === '') {
        document.getElementById('bmi-value').textContent= 'Please enter both height and weight!';
        return;
    }
    const heightInMeters = height / 100;
    const bmi = weight / (heightInMeters * heightInMeters);
    // rounding to 2 digit 
    const roundedBMI = bmi.toFixed(2);
    // display result in container
    document.getElementById('bmi-value').textContent = roundedBMI;



});