const dobInput = document.getElementById('dob');
const resultDiv = document.getElementById('result');
const totalsDiv = document.getElementById('totals');

dobInput.max = new Date().toISOString().split('T')[0];

document.getElementById('calcBtn').addEventListener('click', () => {
    const dobValue = dobInput.value;
    resultDiv.innerText = '';
    totalsDiv.innerHTML = '';

    if (!dobValue) {
        resultDiv.innerText = '⚠ Please select a valid birth date.';
        return;
    }

    const dob = new Date(dobValue);
    const today = new Date();

    if (dob > today) {
        resultDiv.innerText = '⚠ Birth date cannot be in the future!';
        return;
    }

    let years = today.getFullYear() - dob.getFullYear();
    let months = today.getMonth() - dob.getMonth();
    let days = today.getDate() - dob.getDate();

    if (days < 0) {
        months--;
        days += new Date(today.getFullYear(), today.getMonth(), 0).getDate();
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    resultDiv.innerText = `Your Age: ${years} years, ${months} months, ${days} days`;

    const msPerDay = 1000 * 60 * 60 * 24;
    const totalDays = Math.floor((today - dob) / msPerDay);
    const totalMonths = Math.floor(totalDays / 30.44);
    const totalWeeks = Math.floor(totalDays / 7);
    const totalHours = totalDays * 24;
    const totalMinutes = totalHours * 60;
    const totalSeconds = totalMinutes * 60;

    totalsDiv.innerHTML = `
        <p><strong>Total Days:</strong> ${totalDays}</p>
        <p><strong>Total Months:</strong> ${totalMonths}</p>
        <p><strong>Total Weeks:</strong> ${totalWeeks}</p>
        <p><strong>Total Hours:</strong> ${totalHours}</p>
        <p><strong>Total Minutes:</strong> ${totalMinutes}</p>
        <p><strong>Total Seconds:</strong> ${totalSeconds}</p>
    `;
});