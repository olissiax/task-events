/*
   1. Создайте функцию createButton(). Необходимо, чтобы эта функция осуществила вставку в body тег button с текстом: "Удали меня".
      При клике по button удалить этот button.
*/
export function createButton() {
   const button = document.createElement('button');
   button.textContent = 'Удали меня';
   
   // Добавляем обработчик клика для удаления кнопки
   button.addEventListener('click', function() {
       this.remove(); // Удаляем саму кнопку
   });
   
   // Вставляем кнопку в body
   document.body.appendChild(button);
}

/*
   2. Создайте функцию createArrList(arr), в которую передается 1 параметр: arr - массив строк.
      Функция выводит этот массив в виде маркированного списка внутри тега body.
      При наведении курсора мыши на элемент списка у этого элемента создается атрибут title, в котором записан его текст.
*/
export function createArrList(arr) {
   // Проверяем, что передан массив
   if (!Array.isArray(arr)) return;
   
   // Создаем маркированный список
   const ul = document.createElement('ul');
   
   // Для каждого элемента массива создаем пункт списка
   arr.forEach(item => {
       const li = document.createElement('li');
       li.textContent = item;
       
       ul.appendChild(li);
   });

   // Вставляем список в body
   document.body.appendChild(ul);

   // Обработчик для пунктов (делегирование)
   ul.addEventListener('mouseover', function(event) {
      if (event.target.tagName === 'LI') {
          event.target.setAttribute('title', event.target.textContent);
      }
  });
}

/*
   3. Создайте функцию createLink(), которая сгенерирует следующую разметку и вставит ее в body:

      <a href="https://tensor.ru/">tensor</a>

      При первом клике по ссылке в конец ее текста через пробел дописывается ее href.
      При следующем клике происходит действие по умолчанию (переход по ссылке в текущей вкладке).
*/
export function createLink() {
   // Создаем ссылку
   const link = document.createElement('a');
   link.href = 'https://tensor.ru/';
   link.textContent = 'tensor';
   
   // Флаг для отслеживания первого клика
   let isFirstClick = true;
   
   // Добавляем обработчик клика
   link.addEventListener('click', function(event) {
       if (isFirstClick) {
           // Первый клик - добавляем href к тексту
           event.preventDefault(); // Отменяем переход
           this.textContent += ' ' + this.href;
           isFirstClick = false;
       }
       // Второй и последующие клики - обычный переход
   });
   
   // Вставляем ссылку в body
   document.body.appendChild(link);
}

/*
   4. Создайте функцию createList(), которая сгенерирует следующую разметку и вставит ее в body:

      <ul>
         <li>Пункт</li>
      </ul>
      <button>Добавить пункт</button>

      При клике по элементу li ему в конец текста добавляется восклицательный знак.
      При клике по button в конец списка добавляется новый элемент li с текстом: "Пункт".
      Клик по новому li также добавляет восклицательный знак в конец текста.
*/
export function createList() {
   // Создаем список
   const ul = document.createElement('ul');
    
   // Создаем первый пункт
   const firstLi = document.createElement('li');
   firstLi.textContent = 'Пункт';
   
   // Создаем кнопку
   const button = document.createElement('button');
   button.textContent = 'Добавить пункт';
   
   // Функция для добавления восклицательного знака
   function addExclamation(li) {
       if (!li.textContent.endsWith('!')) {
           li.textContent += '!';
       }
   }
   
   // Функция для добавления нового пункта
   function addNewItem() {
       const newLi = document.createElement('li');
       newLi.textContent = 'Пункт';
       
       // Добавляем обработчик клика для нового пункта
       newLi.addEventListener('click', function(event) {
           // Чтобы клик не всплывал на ul
           event.stopPropagation();
           addExclamation(this);
       });
       
       ul.appendChild(newLi);
   }

   // Обработчик клика для первого пункта
   firstLi.addEventListener('click', function(event) {
      event.stopPropagation();
      addExclamation(this);
  });
  
  // Обработчик клика для кнопки
  button.addEventListener('click', function(event) {
      event.stopPropagation();
      addNewItem();
  });
  
  // Добавляем элементы в DOM
  ul.appendChild(firstLi);
  document.body.appendChild(ul);
  document.body.appendChild(button);
}
