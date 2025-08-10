let mental_age = [15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30];

const suggestion1 = document.getElementById("suggestions1");
const suggestion2 = document.getElementById("suggestions2");
const suggestion3 = document.getElementById("suggestions3");
const score = document.getElementById("score");
const chrono_age = document.getElementById("age");
const show = document.getElementById("show");

function display_IQ() {
    // Get user inputs
    let text = parseInt(score.value);  // Quiz score
    let chro_age = parseInt(chrono_age.value);  // Chronological age

    // Validation
    if (isNaN(text) || isNaN(chro_age) || chro_age <= 0 || text <= 0) {
        alert("Please enter valid scores and age.");
        return;
    }

    suggestion1.style.display = "none";
    suggestion2.style.display = "none";
    suggestion3.style.display = "none";

    // Calculate brain age
    let idx = Math.floor(text / 7);
    if (idx >= mental_age.length) idx = mental_age.length - 1; // Prevent out-of-range
    let brain_age = mental_age[idx];

    // Calculate IQ
    let IQ = Math.floor((brain_age / chro_age) * 100);
    show.innerHTML = `Your IQ is <strong>${IQ}</strong>`;

    // Show relevant suggestions based on IQ
    if (IQ < 100) {
        showSuggestions(suggestion1, `
            <p>You look less effective. Let me help you with some interesting videos:</p>
            <iframe src="https://www.youtube.com/embed/5ryCb5jvx4Q" allowfullscreen></iframe>
            <iframe src="https://www.youtube.com/embed/1P0Uvh7ruC0" allowfullscreen></iframe>
            <iframe src="https://www.youtube.com/embed/C5OJJD3Eytk" allowfullscreen></iframe>
            <iframe src="https://www.youtube.com/embed/bSDprg24pEA" allowfullscreen></iframe>
        `);
    } 
    else if (IQ >= 100 && IQ < 170) {
        showSuggestions(suggestion2, `
            <p>You are an average student. Here are some videos to improve yourself:</p>
            <iframe src="https://www.youtube.com/embed/1P0Uvh7ruC0" allowfullscreen></iframe>
            <iframe src="https://www.youtube.com/embed/T4CB5RPbtCk" allowfullscreen></iframe>
            <iframe src="https://www.youtube.com/embed/cfiw3lwrkp0" allowfullscreen></iframe>
            <iframe src="https://www.youtube.com/embed/bSDprg24pEA" allowfullscreen></iframe>
        `);
    } 
    else if (IQ >= 170 && IQ < 250) {
        showSuggestions(suggestion3, `
            <p>You are an excellent student. Here are some videos to become more productive:</p>
            <iframe src="https://www.youtube.com/embed/3kKB6wYqP7Y" allowfullscreen></iframe>
            <iframe src="https://www.youtube.com/embed/bSDprg24pEA" allowfullscreen></iframe>
            <iframe src="https://www.youtube.com/embed/cfiw3lwrkp0" allowfullscreen></iframe>
            <iframe src="https://www.youtube.com/embed/a3YHEkci3P4" allowfullscreen></iframe>
        `);
    } 
    else {
        alert("Please enter valid values.");
    }
}

// Function to display with fade-in animation
function showSuggestions(element, content) {
    element.innerHTML = content;
    element.style.display = "block";
    element.style.animation = "fadeIn 0.6s ease forwards";
}
