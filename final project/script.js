const tip_button = document.getElementById("tip-button");
const travel_tip = document.getElementById("travel-tip");

tip_button.addEventListener("click", function() {
  travel_tip.innerText = "Wear comfortable shoes because Venice has a lot of bridges and walking paths.";
});
