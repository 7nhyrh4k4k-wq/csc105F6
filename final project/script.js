const tip_button = document.getElementById("tip-button");
const travel_tip = document.getElementById("travel-tip");

tip_button.addEventListener("click", function() {
  travel_tip.innerText = tip_button.getAttribute("data-tip");
});
