// these are the DOM elements
const instruction = document.getElementById('instruction');
const colorStep = document.getElementById('color-step');
const numberStep = document.getElementById('number-step');
const resultStep = document.getElementById('result-step');

const fortuneText = document.getElementById('fortune-text');
const resetBtn = document.getElementById('reset-btn');

const colorButtons = document.querySelectorAll('.color-btn');
const numberButtons = document.querySelectorAll('.number-btn');

// variables (color and number)
let selectedColor = '';
let selectedNumber = '';

// fortunes are decided by the user's choice of color and number
const fortunes = {
  red: {
    1: "You will find one of your missing socks in the laundry.",
    2: "Your favorite childhood TV show will get a bad reboot.",
    3: "A stray cat will follow you home.",
    4: "You will cook an amazing meal that you will never be able to recreate."
  },
  blue: {
    1: "2027 will be your best year ever.",
    2: "Your favorite TV show will be canceled.",
    3: "You will burn your toast tomorrow morning.",
    4: "The next time you leave your house, you will forget your keys."
  },
  green: {
    1: "You will do well on your next test.",
    2: "You will find a $20 bill on the ground.",
    3: "You will have to do all the work on your next group project.",
    4: "Your favorite snack will increase in price by 50%."
  },
  yellow: {
    1: "You will sit next to a crying baby the next time you take a flight.",
    2: "The next song your favorite artist releases will be mediocre.",
    3: "You will spill coffee on your shirt tomorrow morning.",
    4: "A rainbow will appear the next time it rains."
  }
};

  let isYellow = false; //Track the current background color state

        document.addEventListener("click", toggleBackgroundColor, false);

        function toggleBackgroundColor() {
            // Toggle the background color on single click
            if (isYellow){
                document.body.style.backgroundColor = "#FFFFFF";   //White
            } else {
                document.body.style.backgroundColor = "#fff9eb";   //Yellow
            }
            isYellow = !isYellow; //you need to flip the state
            
        }

// step 1: handle color click
colorButtons.forEach(button => {
  button.addEventListener('click', () => {
    selectedColor = button.dataset.color;

    // move on to step 2
    colorStep.classList.add('hidden');
    numberStep.classList.remove('hidden');
    instruction.textContent = `pick a number:`;
  });
});

// step 2: handle number click
numberButtons.forEach(button => {
  button.addEventListener('click', () => {
    selectedNumber = button.dataset.number;

    // retrieves the matching fortune based on color and number
    const fortune = fortunes[selectedColor][selectedNumber];

    // move on to step 3
    numberStep.classList.add('hidden');
    resultStep.classList.remove('hidden');
    instruction.textContent = "";
    fortuneText.textContent = fortune;
  });
});

// step 3: reset the game
resetBtn.addEventListener('click', () => {
  selectedColor = '';
  selectedNumber = '';

  resultStep.classList.add('hidden');
  numberStep.classList.add('hidden');
  colorStep.classList.remove('hidden');
  instruction.textContent = "pick a color:";
});
