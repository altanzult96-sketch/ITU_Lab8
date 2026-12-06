// 1. Цифрүүдийн нийлбэр ба палиндром

// Тооны цифрүүдийн нийлбэрийг давталтаар олно
function digitSum(n) {
  let sum = 0;
  while (n > 0) {
    sum += n % 10;            // хамгийн сүүлийн цифрийг авна
    n = Math.floor(n / 10);   // сүүлийн цифрийг хасна
  }
  return sum;
}

// Тоог урвуулж, анхны тоотой нь харьцуулна
function isPalindrome(n) {
  let original = n;
  let reversed = 0;
  while (n > 0) {
    reversed = reversed * 10 + (n % 10);
    n = Math.floor(n / 10);
  }
  return original === reversed;
}

function task1() {
  const text = document.getElementById("t1-input").value.trim();
  const out = document.getElementById("t1-out");
  // Зөвхөн цифрүүдээс бүрдсэн эсэхийг шалгана (сөрөг тэмдэг, бутархай байж болохгүй)
  if (!/^\d+$/.test(text)) {
    out.textContent = "Алдаа: сөрөг биш бүхэл тоо оруулна уу.";
    return;
  }
  const n = Number(text);
  const sum = digitSum(n);
  out.textContent = `Цифрүүдийн нийлбэр = ${sum}. ` +
    (isPalindrome(sum) ? "Палиндром тоо мөн." : "Палиндром тоо биш.");
}

// 2. Чоно туулайг гүйцэх хугацаа
const WOLF_SPEED = 25;   // км/ц
const RABBIT_SPEED = 18; // км/ц

function catchTime(distanceMeters) {
  // Ойртох хурд = хурдны ялгавар, км/ц-ийг м/с болгоно
  const relativeSpeed = (WOLF_SPEED - RABBIT_SPEED) * 1000 / 3600; // м/с
  const totalSeconds = Math.round(distanceMeters / relativeSpeed);
  return {
    minutes: Math.floor(totalSeconds / 60),
    seconds: totalSeconds % 60
  };
}

function task2() {
  const d = Number(document.getElementById("t2-input").value);
  const out = document.getElementById("t2-out");
  if (isNaN(d) || d < 0) {
    out.textContent = "Алдаа: зайг сөрөг биш тоогоор оруулна уу.";
    return;
  }
  const t = catchTime(d);
  out.textContent = `Чоно туулайг ${t.minutes} минут ${t.seconds} секундын дараа гүйцнэ.`;
}

// 3. Байрны тоотоор байршлыг олох
const FLOORS = 9, ENTRANCES = 3, DOORS_PER_FLOOR = 4;
const PER_ENTRANCE = FLOORS * DOORS_PER_FLOOR;   // 36
const TOTAL = PER_ENTRANCE * ENTRANCES;          // 108

function findApartment(num) {
  const i = num - 1; // 0-ээс эхэлсэн индекс болгох нь тооцоог хялбар болгоно
  return {
    entrance: Math.floor(i / PER_ENTRANCE) + 1,
    floor: Math.floor((i % PER_ENTRANCE) / DOORS_PER_FLOOR) + 1,
    door: (i % DOORS_PER_FLOOR) + 1
  };
}

function task3() {
  const num = Number(document.getElementById("t3-input").value);
  const out = document.getElementById("t3-out");
  if (!Number.isInteger(num) || num < 1 || num > TOTAL) {
    out.textContent = `Алдаа: тоот 1-${TOTAL} хооронд бүхэл тоо байх ёстой.`;
    return;
  }
  const a = findApartment(num);
  out.textContent = `${num} тоот: ${a.entrance}-р орц, ${a.floor}-р давхар, ${a.door}-р хаалга.`;
}

// 4. Таван тооны ХБЕК

// Евклидийн алгоритм: ХИЕХ (хамгийн их ерөнхий хуваагч)
function gcd(a, b) {
  while (b !== 0) {
    const r = a % b;
    a = b;
    b = r;
  }
  return a;
}

// ХБЕК(a, b) = a * b / ХИЕХ(a, b)
function lcm(a, b) {
  return a / gcd(a, b) * b; // эхлээд хуваах нь тоо хэт томрохоос сэргийлнэ
}

// Массивын бүх элементийн ХБЕК
function lcmArray(arr) {
  let result = arr[0];
  for (let i = 1; i < arr.length; i++) {
    result = lcm(result, arr[i]);
  }
  return result;
}

function task4() {
  const numbers = [];
  for (let i = 1; i <= 5; i++) {
    const v = Number(document.getElementById("t4-n" + i).value);
    if (!Number.isInteger(v) || v <= 0) {
      document.getElementById("t4-out").textContent =
        `Алдаа: ${i}-р тоо эерэг бүхэл тоо биш байна.`;
      return;
    }
    numbers.push(v);
  }
  document.getElementById("t4-out").textContent =
    `[${numbers.join(", ")}] тоонуудын ХБЕК = ${lcmArray(numbers)}`;
}

// 5. Цагаас хамааран тооцоолох
function calcByHour(x, hour) {
  if (hour >= 6 && hour < 12) {
    return `Өглөө: ${x}² = ${x * x}`;
  } else if (hour >= 18 && hour < 24) {
    if (x < 0) return "Сөрөг тоо бодит тоон утгатай квадрат язгуургүй.";
    return `Орой: √${x} = ${Math.sqrt(x)}`;
  } else {
    return "Тооцоолол хийх цаг болоогүй байна";
  }
}

function task5() {
  const text = document.getElementById("t5-input").value.trim();
  const out = document.getElementById("t5-out");
  const x = Number(text);
  if (text === "" || isNaN(x)) {
    out.textContent = "Алдаа: тоо оруулна уу.";
    return;
  }
  const now = new Date();       // хэрэглэгчийн төхөөрөмжийн цаг
  const hour = now.getHours();  // 0-23
  out.textContent = `(Одоо ${now.toLocaleTimeString()}) ` + calcByHour(x, hour);
}