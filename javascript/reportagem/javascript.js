burguer = document.querySelector('.material-icons')


burguer.addEventListener('click', function() {
    console.log('Burger icon clicked');
    var nav = document.querySelector('nav');
    if (nav.style.display === 'block') {
        nav.style.display = 'none';
    } else {
        nav.style.display = 'block';
    }
})