const parent = document.getElementById('parent');
const text = document.getElementById('displayText');

parent.addEventListener('click', (e) => {

    // if clicked area is NOT a button, stop
    if (e.target.tagName !== "BUTTON") return;

    const child = e.target;
    const body = document.querySelector('body');

    // Change background color
    body.style.backgroundColor = child.id;

    // Change text based on which button is clicked
    const messages = {
        red: "Red Selected — bold and powerful!",
        blue: "Blue Selected — calm and cool!",
        orange: "Orange Selected — bright and energetic!",
        green: "Green Selected — fresh and peaceful!"
    };

    text.textContent = messages[child.id];
});
