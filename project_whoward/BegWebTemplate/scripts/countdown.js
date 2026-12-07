const eventDate = new Date("December 18, 2027 18:00:00").getTime();

const timer = setInterval(function() {
	
	const now = new Date().getTime();
	const difference = eventDate - now;
	
	if (difference <= 0) {
		clearInterval(timer);
		
		document.getElementById("countdown").style.display = "none";
		document.getElementById("countdown-message").textContent =
			"The Winter Lights Celebration has begun!";
	} else {
		const days = Math.floor(difference / (1000 * 60 * 60 * 24));
		const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
		const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 *60));
		const seconds = Math.floor((difference % (1000 * 60)) / 1000);
		
		document.getElementById("days").textContent = days;
		document.getElementById("hours").textContent = hours;
		document.getElementById("minutes").textContent = minutes;
		document.getElementById("seconds").textContent = seconds;
	}
	
}, 1000);