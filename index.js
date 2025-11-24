const content = document.querySelector('.content');
const submited = document.querySelector('.submited');
const btnSubmit = document.querySelector('.btn-submit');
const ratings = document.querySelectorAll('.btn');
const userRate = document.getElementById('rating');

let selectedRate = null;

ratings.forEach((rating) => {
    rating.addEventListener('click', () => {
    userRate.innerHTML = rating.innerHTML   
    selectedRate = rating.innerHTML;
    });
});

btnSubmit.addEventListener('click', () => {

if (selectedRate) {
    userRate.innerHTML = selectedRate;
    
    submited.classList.remove('hide');
    content.classList.add('hide');    
} else{
    alert("Please select a rating before submitting.");
      }
    });
