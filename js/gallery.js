
document.addEventListener('DOMContentLoaded', function () {
    var big = document.getElementById('big-photo');
    var thumbs = document.querySelectorAll('.thumbs img');

    thumbs.forEach(function (t) {
        t.addEventListener('click', function () {
            big.src = t.getAttribute('data-full');
            big.alt = t.alt;
        });
    });
});
