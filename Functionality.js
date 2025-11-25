
const btn1 = document.getElementById("btn1");
const message = document.getElementById("message");
const btn2 = document.getElementById("btn2");

function startGame() {
	btn1.classList.remove("green");
	btn1.textContent = "Wait...";
	message.classList.remove("used");
	message.textContent = "Wait for it...";
	btn2.style.display = "none";

	let startTime;
	const delay = Math.floor(Math.random() * 2000) + 1000;

	const timer = setTimeout(() => {
		btn1.classList.add("green");
		btn1.textContent = "Click!";
		message.textContent = "Click!";
		startTime = Date.now();
	}, delay);

	btn1.onclick = () => {
		if (btn1.classList.contains("green")) {
			if (!(message.classList.contains("used"))) {
				message.classList.add("used");
				const reactionTime = (Date.now() - startTime) / 1000;
				message.textContent = `Your reaction time is: ${reactionTime.toFixed(3)} seconds!`;
				btn2.style.display = "inline-block";
			}
		} 
		else {
			clearTimeout(timer);
			message.textContent = "Too soon! Try again.";
			btn2.style.display = "inline-block";
		}
	};

	btn2.onclick = () => {
		startGame();
	}

}

startGame();