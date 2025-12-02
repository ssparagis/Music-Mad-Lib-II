// 🎵 Prompt the user for musical words and numbers
let musician = prompt("Enter the name of a musician or band:");
let instrument = prompt("Enter your favorite musical instrument:");
let adjective = prompt("Enter an adjective to describe music:");
let genre = prompt("Enter a music genre:");
let venue = prompt("Enter a concert venue or place:");
let number = prompt("Enter a number (how many fans were at the show?):");

// Validate number input
while (isNaN(number) || number.trim() === "") {
  number = prompt("That’s not a valid number! Please enter a number:");
}

number = Number(number);
let volumeLevel = number * 2; // Compute a fun value based on number of fans

// 🎶 Build the music-themed story
let story = `
  <div class="story">
    <h2>🎧 Your Musical Mad Lib 🎸</h2>
    <p>
      Last night, <strong>${musician}</strong> took the stage at <strong>${venue}</strong> for an unforgettable 
      <strong>${genre}</strong> concert! The crowd of <strong>${number}</strong> fans screamed as the first note
      from the <strong>${instrument}</strong> echoed through the air. The sound was so <strong>${adjective}</strong>,
      it could be heard from outside! The energy level was <strong>${volumeLevel}</strong>,
      and by the end, everyone was in awe.
    </p>
    <p>
      As the final encore ended, <strong>${musician}</strong> promised to return next summer — 
      and fans are already tuning up their <strong>${instrument}</strong> in excitement!
    </p>
  </div>
`;

// 🎤 Write the story to the page
document.write(story);

// 🎵 Prompt the user for musical words and number
// s