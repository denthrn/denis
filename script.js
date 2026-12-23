// 1. Фильтр: показать все машины 
function show() {
    document.getElementById('bmw').style.display = 'block';
    document.getElementById('toyota').style.display = 'block';
    document.getElementById('mercedes').style.display = 'block';
}
// Фильтр: только Германия
function showGermany() {
document.getElementById('bmw').style.display = 'block';
document.getElementById('mercedes').style.display = 'block';
document.getElementById('toyota').style.display = 'none';
}
// Фильтр: только Япония
function showJapan() {
document.getElementById('bmw').style.display = 'none';
document.getElementById('mercedes').style.display = 'none';
document.getElementById('toyota').style.display = 'block' ;
}
// 2. Сравнение машин и очистка списка
function compare(carInfo) {
    let text = document.getElementById('compare-text');
    if (text.innerText === 'Нажмите <<Сравнить>> на любой машине.'){
        text.innerHTML ='.' + carInfo;
    } else {
        text.innerHTML += '<br>.' +  carInfo;

    }
}
function clearCompare() {
    document.getElementById('compare-text').innerText = 'Нажмите <<Сравнить на любой машине.';
}
// 3. Показать и скрыть текст на странице истории
function toggleText(){
    let text = document.getElementById('more-text');
    if (text.style.display === 'none'){
        text.style.display = 'block';
    } else {
        text.style.display = 'none';

    }
}
// 4. Проверка формы (Form Validation)
function checkForm(){
    let name = document.getElementById('userName').value;
    let car = document.getElementById('carName').value;
    let result = document.getElementById('result');
    if (name =='' || car == ''){
        result. style.color = 'red';
        result.innerText = 'Ошибка: заполните оба поля!';
    } else{
        result.style.color = 'green';
        result.innerText = 'Спасибо,' + name + '! Вы предложили: ' + car;
        document.getElementById('userName').value = '';
        document.getElementById('carName').value = '';
    }
}
    function checkQuiz(isCorrect){
         const res = document.getElementById("quiz-result");
    if (isCorrect) {
        res.textContent ="Верно! В 1886 году появился Benz Patent-Motorqagen.";
        res.style.color ="#4caf50";
    } else{
        res.textContent = "Не совсем.Попробуйте другой вариант!";
        res.style.color ="#ff5252";
    }
}
function checkQuiz2(isCorrect) {
    const res = document.getElementById("quiz-result2");
    if (isCorrect) {
        res.textContent ="Верно! Генри Форд запустил конвейер в 1908 году.";
        res.style.color ="#4caf50";
    } else{
        res.textContent = "Не совсем.Попробуйте другой вариант!";
        res.style.color ="#ff5252";
    }
}
setInterval(() => {
    const s = document.createElement('div');
    s.className ='snow';
    s.textContent ='❄️';
    s.style.left = Math.random() * 100 + 'vw';
    document.body.appendChild(s);
    setTimeout(() =>s.remove(),5000);
},300);
function randomCar(){
    const list = ['bmw', 'toyota', 'mercedes'];
    const pick = list[Math.floor(Math.random()*list.length)];
    window.location.href = 'car.html?car='+ pick;
}