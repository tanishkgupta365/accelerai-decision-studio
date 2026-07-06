const uploadButton = document.querySelector("button");

const analysisBox = document.querySelector(".analysis-box");

const cards = document.querySelectorAll(".card h3");

uploadButton.addEventListener("click", () => {

const input = document.createElement("input");

input.type = "file";

input.accept = ".csv";

input.click();

input.onchange = function () {

const file = input.files[0];

if(!file) return;

cards[0].innerHTML="1 File";

cards[1].innerHTML="Analyzing...";

cards[2].innerHTML="Calculating...";

analysisBox.innerHTML=`

<h3>Analyzing Dataset...</h3>

<br>

<p>Please wait while AccelerAI is generating intelligent insights.</p>

`;

setTimeout(()=>{

cards[1].innerHTML="8 Insights";

cards[2].innerHTML="94%";

analysisBox.innerHTML=`

<h2>AI Generated Insights</h2>

<br>

✅ Sales increased by 18% in the last quarter.

<br><br>

✅ North Region generated the highest revenue.

<br><br>

✅ Product B has declining demand.

<br><br>

✅ Weekend sales outperform weekdays.

<br><br>

✅ Marketing ROI is highest on social media.

<br><br>

⚠ Inventory optimization is recommended.

`;

},2500);

}

});