// элементы в DOM можно получить при помощи функции querySelector
const fruitsList = document.querySelector('.fruits__list');
const shuffleButton = document.querySelector('.shuffle__btn');
const filterButton = document.querySelector('.filter__btn');
const sortKindLabel = document.querySelector('.sort__kind');
const sortTimeLabel = document.querySelector('.sort__time');
const sortChangeButton = document.querySelector('.sort__change__btn');
const sortActionButton = document.querySelector('.sort__action__btn');
const kindInput = document.querySelector('.kind__input');
const colorInput = document.querySelector('.color__input');
const weightInput = document.querySelector('.weight__input');
const addActionButton = document.querySelector('.add__action__btn');
const maxWeightInput = document.querySelector('.maxweight__input')
const minWeightInput = document.querySelector('.minweight__input')

let fruitsJSON = `[
  {"kind": "Мангустин", "color": "фиолетовый", "weight": 13},
  {"kind": "Дуриан", "color": "зеленый", "weight": 35},
  {"kind": "Личи", "color": "розово-красный", "weight": 17},
  {"kind": "Карамбола", "color": "желтый", "weight": 28},
  {"kind": "Тамаринд", "color": "светло-коричневый", "weight": 22}
]`;

let fruits = JSON.parse(fruitsJSON);

/*** ОТОБРАЖЕНИЕ ***/

const display = () => {
  const list = document.querySelectorAll("ul li");
    list.forEach(item => {
      fruitsList.removeChild(item);
  });
  for (let i = 0; i < fruits.length; i++) {
    let itemFruit = document.createElement('li');
    itemFruit.className = 'fruit__item';
    itemFruit.innerHTML = `<div class=\"fruit__info\"><div>index: ${i}</div><div>kind: ${fruits[i].kind}</div><div>color: ${fruits[i].color}</div><div>weight: ${fruits[i].weight}</div></div>`;
    let color = russianColorToRgb(fruits[i].color);
    itemFruit.style.background = color;
    fruitsList.appendChild(itemFruit);
  }
};

display();

/*** ПЕРЕМЕШИВАНИЕ ***/

const getRandomInt = (min, max) => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

const shuffleFruits = () => {
  let result = [];
  let index = 0;
  while (fruits.length > 0) {
    let randIndex = getRandomInt(0, fruits.length - 1)
    let item = fruits[randIndex];
    result[index] = item;
    fruits.splice(randIndex, 1);
    index++;
  }
  fruits = result;
};

shuffleButton.addEventListener('click', () => {
  shuffleFruits();
  display();
});

/*** ФИЛЬТРАЦИЯ ***/

const filterFruits = (fruits) => {
  const min = parseInt(minWeightInput.value) || 0;
  const max = parseInt(maxWeightInput.value) || Infinity;
  return fruits
    .filter(item => item.weight > min && item.weight < max)
    .map(item => ({
      kind: item.kind,
      weight: item.weight,
      color: item.color,
    }));
};

filterButton.addEventListener('click', () => {
  fruits = filterFruits(fruits);
  display();
});

/*** СОРТИРОВКА ***/

let sortKind = 'bubbleSort';
let sortTime = '-';

const comparationColor = (a, b) => {
  const rgbValueA = a.match(/\d+/g).map(Number);
  const rgbValueB = b.match(/\d+/g).map(Number);
  return (rgbValueA[0] > rgbValueB[0]) ? true : false;
};

const sortAPI = {
  bubbleSort(arr, comparation) {
    const n = arr.length;
    for (let i = 0; i < n-1; i++) { 
        for (let j = 0; j < n-1-i; j++) { 
            if (comparation(russianColorToRgb(arr[j].color), russianColorToRgb(arr[j+1].color))) { 
                let temp = arr[j+1]; 
                arr[j+1] = arr[j]; 
                arr[j] = temp; 
            }
        }
    }
  },

  quickSort(arr, comparation) {
    for (let i = 0, l = arr.length, k = l - 1; i < k; i++) {
      let indexMin = i;
      for (let j = i + 1; j < l; j++) {
          if (comparation(russianColorToRgb(arr[indexMin].color), russianColorToRgb(arr[j].color))) {
              indexMin = j;
          }
      }
      if (indexMin !== i) {
          [arr[i], arr[indexMin]] = [arr[indexMin], arr[i]];
        }
    }
    return arr;
  },

  startSort(sort, arr, comparation) {
    const start = new Date().getTime();
    sort(arr, comparation);
    const end = new Date().getTime();
    return sortTime = `${end - start} ms`;
  },
};

let isActive = false;

function toggle() {
  isActive = !isActive;
  return isActive ? true : false;
};

// инициализация полей
sortKindLabel.textContent = sortKind;
sortTimeLabel.textContent = sortTime;

sortChangeButton.addEventListener('click', () => {
  let toggleSwitch = toggle();
  if (toggleSwitch) {
    sortKindLabel.textContent = 'quickSort';
    sortKind = 'quickSort';
  } else {
    sortKindLabel.textContent = 'bubbleSort';
    sortKind = 'bubbleSort';
  }
});

sortActionButton.addEventListener('click', () => {
  sortTimeLabel.textContent = 'sorting...';
  const sort = sortAPI[sortKind];
  sortTimeLabel.textContent = `${sortAPI.startSort(sort, fruits, comparationColor)}`;
  display();
});

/*** ДОБАВИТЬ ФРУКТ ***/

addActionButton.addEventListener('click', () => {
  if (kindInput.value != '' && colorInput.value != '' && weightInput.value != '') {
    let newItem ={kind: kindInput.value,color: colorInput.value, weight: weightInput.value};
    let color = russianColorToRgb(colorInput.value);
    if (color) {
      fruits.push(newItem);
        kindInput.value = '';
        colorInput.value = '';
        weightInput.value = '';
    } else {
      alert('Данного цвета не существует или он введен некорректно!');
    }
  } else {
    alert(`Заполните все поля!`)
  }
  display();
});

function russianColorToRgb(russianColor) {
  const color = russianColor.toLowerCase().trim();
  if (color.includes('-')) {
    const [firstPart, secondPart] = color.split('-');
    switch(`${firstPart}-${secondPart}`) {
      case 'розово-красный': return 'rgb(220, 20, 60)';
      case 'красно-оранжевый': return 'rgb(255, 69, 0)';
      case 'желто-зелёный': return 'rgb(154, 205, 50)';
      case 'желто-зеленый': return 'rgb(154, 205, 50)';
      case 'сине-зелёный': return 'rgb(0, 128, 128)';
      case 'сине-зеленый': return 'rgb(0, 128, 128)';
      case 'фиолетово-красный': return 'rgb(199, 21, 133)';
      case 'голубовато-зелёный': return 'rgb(95, 158, 160)';
      case 'голубовато-зеленый': return 'rgb(95, 158, 160)';
      case 'зеленовато-голубой': return 'rgb(64, 224, 208)';
      case 'сине-фиолетовый': return 'rgb(138, 43, 226)';
      case 'красно-фиолетовый': return 'rgb(186, 85, 211)';
      case 'желто-оранжевый': return 'rgb(218, 165, 32)';
      case 'красно-коричневый': return 'rgb(165, 42, 42)';
      case 'желто-коричневый': return 'rgb(205, 133, 63)';
    }
    if (firstPart === 'светло' || firstPart === 'тёмно' || firstPart === 'темно') {
      const baseColorRgb = russianColorToRgb(secondPart);
      if (!baseColorRgb) return null;
      const rgbValues = baseColorRgb.match(/\d+/g).map(Number);
      const modifier = firstPart === 'светло' ? 1.4 : 0.6;
      const modified = rgbValues.map(v => 
        Math.round(firstPart === 'светло' ? 255 - (255 - v) / modifier : v * modifier)
      );
      
      return `rgb(${modified[0]}, ${modified[1]}, ${modified[2]})`;
    }
  }

  switch(color) {
    case 'красный': return 'rgba(255, 0, 0, 1)';
    case 'алый': return 'rgb(255, 36, 0)';
    case 'малиновый': return 'rgb(220, 20, 60)';
    case 'кармин': return 'rgb(150, 0, 24)';
    case 'рубиновый': return 'rgb(224, 17, 95)';
    
    case 'синий': return 'rgb(0, 0, 255)';
    case 'лазурный': return 'rgb(0, 127, 255)';
    case 'ультрамарин': return 'rgb(18, 10, 143)';
    case 'кобальт': return 'rgb(0, 71, 171)';
    case 'голубой': return 'rgb(135, 206, 235)';
    
    case 'зелёный': return 'rgb(0, 128, 0)';
    case 'зеленый': return 'rgb(0, 128, 0)';
    case 'изумрудный': return 'rgb(80, 200, 120)';
    case 'малахитовый': return 'rgb(11, 218, 81)';
    case 'оливковый': return 'rgb(128, 128, 0)';
    
    case 'жёлтый': return 'rgb(255, 255, 0)';
    case 'желтый': return 'rgb(255, 255, 0)';
    case 'лимонный': return 'rgb(255, 250, 205)';
    case 'золотой': return 'rgb(255, 215, 0)';
    
    case 'фиолетовый': return 'rgb(128, 0, 128)';
    case 'сиреневый': return 'rgb(200, 162, 200)';
    case 'лавандовый': return 'rgb(230, 230, 250)';
    case 'аметистовый': return 'rgb(153, 102, 204)';

    case 'коричневый': return 'rgb(165, 42, 42)';
    case 'тёмно-коричневый': return 'rgb(101, 67, 33)';
    case 'светло-коричневый': return 'rgb(196, 164, 132)';
    case 'каштановый': return 'rgb(128, 64, 0)';
    case 'шоколадный': return 'rgb(210, 105, 30)';
    case 'кофе': return 'rgb(111, 78, 55)';
    case 'песочный': return 'rgb(244, 164, 96)';
    case 'терракотовый': return 'rgb(204, 78, 92)';
    
    case 'розовый': return 'rgb(255, 192, 203)';
    case 'фуксия': return 'rgb(255, 0, 255)';
    case 'персиковый': return 'rgb(255, 218, 185)';
    
    case 'бежевый': return 'rgb(245, 245, 220)';
    case 'кремовый': return 'rgb(255, 253, 208)';
    case 'песочный': return 'rgb(244, 164, 96)';
    case 'терракотовый': return 'rgb(204, 78, 92)';
    
    case 'серебристый': return 'rgb(192, 192, 192)';
    case 'бронзовый': return 'rgb(205, 127, 50)';
    case 'медный': return 'rgb(184, 115, 51)';
    case 'платиновый': return 'rgb(229, 228, 226)';
    case 'коричневый': return 'rgb(165, 42, 42)';

    case 'черный': return 'rgb(0, 0, 0)';
    case 'белый': return 'rgb(255, 255, 255)';
    case 'оранжевый': return 'rgb(255, 165, 0)';
    default: return null;
  }
}