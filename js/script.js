/*ВЫбирать эелементы на страницу */
//1.1 - Выбирать элемент по id
let header = document.getElementById('title');
console.log(header);
//1.2 - Выбрать один элемент по селектору
const container = document.querySelector('.container');
console.log(container);
//1.3 - Выбрать несколько элементов по селектору
const paragraphs = document.gueryselectorAll('p');
console.log(paragraphs);


/**2 - работа с контентом */
console.log(header.textContent);//извлекаем текст без тегов 

console.log(header.innerHTML);//извлекаем и текст и теги
console.log(header.outerHTML);//извлекаем сам элекмент+текст и теги
console.log(header.innerText);//извлекаем текст без тегов
console.log(header.outerText);//извлекаем текст без тегов
//теги воспринимаются как текст
header.textContent = 'Новый заголовок <i class="bi bi-arrow-right-square"></i>';
//меняем html (теги вопспринимаются как теги )
header.innerHTML = "Новый заголовок <i class="bi bi-arrow-right-square"
></i>';
//меняем содержание и сам тег
header.outerHTMLHTML = "Новый заголовок <i class="bi bi-arrow-right-square"></i>";

/*3 - Работа склассами (с атрибутом class) */
const h2 = document.querySelector('h2');
//добавление классов
h2.classList.add('big');
h2.classList.add('red');
h2.classList.add('title');
//удаление классов 
h2.classList.remove('bid');
//проверить есь ли он у элемента
console.log(h2.classList.contains('red'));
const btn = document.querySelector('inpu[type=sumbit]');
console.log(btn);
//добавление стилей
btn.style.color - 'red';
btn.style.background = 'yellow';
btn.style.font-size = '24px';
btn.style.border = '1px solid red';
//удаление стилей
/*5 - Работа с атрибутами */
let link = document.querySelector('li:nth-child(i) a')
console.log(link);
//считаваем атрибут
console.log(link.getAttribute('href'));
//УТСНОВИТЬ\ИЗМЕНИТЬ ПТРИБУТ
link.setAttribute('href', 'https://getbootstrap.com/')
link.setAttribute('target', '_blank');
//удалить атрибут
btn.removeAttribute('style');
/*6 - Создание нового элемента(тега)*/
const block = document.createElement('div');
block.classList.add('block');
block.innerHTML = 'новый блок';
container.append(block);

cost Image = document.createElement('img');
Image.setAttribute('src', 'img/1.')
container.append(Image);
const loremsInContent = content.querySelectorALL('p');
console.log(loremsInContent);

/*8 - Выбор предков */
let for = btn.closest('#form');
form.style.border = '2px dotted orange';

/*9 - Обработка событий(клик по кнопки) */
btn.addEventListener('click', function()(
    console.log('click');
));