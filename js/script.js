SmoothScroll({
    // Scrolling Core
    animationTime: 800, // [ms]
    stepSize: 100, // [px]
  
    // Acceleration
    accelerationDelta: 50, // 50
    accelerationMax: 3, // 3
  
    // Keyboard Settings
    keyboardSupport: true, // option
    arrowScroll: 50, // [px]
  
    // Pulse (less tweakable)
    pulseAlgorithm: true,
    pulseScale: 4,
    pulseNormalize: 1,
  
    // Other
    touchpadSupport: true, // ignore touchpad by default
    fixedBackground: true,
  });
  


const amountInput = document.getElementById("amount-input");
const amountButtons = document.querySelectorAll(".btn-amount");
const customButton = document.querySelector(".btn-custom");

amountButtons.forEach(button => {
    button.addEventListener("click", () => {
        const amount = button.getAttribute("data-amount");
        amountInput.value = amount;  
    });
});

customButton.addEventListener("click", () => {
    amountInput.value = '';  
    amountInput.focus();  
});