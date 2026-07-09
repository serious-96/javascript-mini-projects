function updateClock() {
  const now = new Date();
  
  let hours = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();
  let amPm = hours >= 12 ? 'PM' : 'AM';

  // Convert to 12-hour format
  hours = hours % 12;
  hours = hours ? hours : 12; // The hour '0' should be '12'

  // Add leading zeros if numbers are less than 10
  hours = hours < 10 ? '0' + hours : hours;
  minutes = minutes < 10 ? '0' + minutes : minutes;
  seconds = seconds < 10 ? '0' + seconds : seconds;

  // Format the time string
  const timeString = `${hours}:${minutes}:${seconds} ${amPm}`;
  
  // Display the string on the webpage
  document.getElementById('clock').textContent = timeString;
}

// Run immediately once so the page doesn't show 00:00:00 initially
updateClock();

// Refresh the clock every 1 second (1000 milliseconds)
setInterval(updateClock, 1000);
