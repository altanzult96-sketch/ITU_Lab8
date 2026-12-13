function digitSum(n) {
    let sum = 0;
    while (n > 0) {
        sum += (n % 10);
        n = Math.floor(n / 10);
    }
    return sum;
}

function isPalindrome(n) {
    let original = n;
    let reversed = 0;
    while (n > 0) {
        reversed = reversed * 10 + (n % 10);
        n = Math.floor(n / 10);
    }
    return original === reversed;
}

const resultMessage = x => {
    const sum = digitSum(x);
    const answer = isPalindrome(sum) ? "мөн" : "биш";
    return `${x} тооны цифрүүдийн нийлбэр болох ${sum} нь палиндром тоо ${answer} байна.`;
}

function checkSumPalindrome() {
    const input = prompt("Сөрөг биш бүхэл тоо оруулна уу:");
    // "Cancel" дарвал null буцна
    if (input === null) return;

    // Юу ч оруулалгүй OK дарвал
    if (input === "") {
        alert("Тоо оруулаагүй байна!");
        return;
    }

    const n = Number(input);

    // Тоо биш, сөрөг, бутархай утга эсэхийг шалгана
    if (isNaN(n) || n < 0 || n % 1 !== 0) {
        alert("Сөрөг биш бүхэл тоо оруулна уу!");
        return;
    }

    alert(resultMessage(n));
}

/* 
// Functional Programming style (Method chain)

// "123" -> ["1","2","3"] -> [1,2,3] -> 6
const digitSum = n =>
  String(n)
    .split("")
    .map(Number)
    .reduce((acc, cur) => acc + cur, 0);

const isPalindrome = n =>
  String(n) === String(n).split("").reverse().join("");

const resultMessage = n => {
    const sum = digitSum(n);
    return `${n} тооны цифрүүдийн нийлбэр болох ${sum} нь палиндром тоо ${isPalindrome(sum) ? "мөн" : "биш"} байна.`;
};

const checkSumPalindrome = () => {
    const input = prompt("Сөрөг биш бүхэл тоо оруулна уу:");

    // "Cancel" дарвал null буцна
    if (input === null) return;

    // Юу ч оруулалгүй OK дарвал
    if (input === "") {
        alert("Тоо оруулаагүй байна!");
        return;
    }

    const n = Number(input);

    // Тоо биш, сөрөг, бутархай эсэхийг шалгана
    if (isNaN(n) || n < 0 || n % 1 !== 0) {
        alert("Сөрөг биш бүхэл тоо оруулна уу!");
        return;
    }

    alert(resultMessage(n));
}; 
*/