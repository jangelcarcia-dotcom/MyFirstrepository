const btn = document.getElementById('btnColor');
btn.addEventListener('click', () => {
    const randomColor = `rgb(${Math.floor(Math.random() * 256)}, 
                             ${Math.floor(Math.random() * 256)}, 
                             ${Math.floor(Math.random() * 256)})`;
    document.body.style.backgroundColor = randomColor;
}
);
