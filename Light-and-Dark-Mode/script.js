const toggleButton = document.getElementById('togglebutton');

function toggleMode() {
    const body = document.body;
    const header = document.querySelector('header');

    body.classList.toggle('dark_mode');
    header.classList.toggle('dark_mode');
    toggleButton.classList.toggle('dark_mode');
    console.log ('toggled')

    if (body.classList.contains('dark_mode')) {
        toggleButton.textContent = 'Switch to light mode';

    }   else {
        toggleButton.textContent = 'Switch to dark mode'
    }
}

toggleButton.addEventListener('click', toggleMode);