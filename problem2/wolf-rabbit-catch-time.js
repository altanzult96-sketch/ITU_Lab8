function calculateCatchTime() {
    const input = prompt("Чоно, туулай хоёрын хоорондох зайг метрээр оруулна уу:");

    // "Cancel" дарвал null буцна
    if (input === null) return;

    // Юу ч оруулалгүй OK дарвал
    if (input === "") {
        alert("Зайг оруулаагүй байна!");
        return;
    }

    const distance = Number(input);

    // Тоо биш, сөрөг утга эсэхийг шалгана
    if (isNaN(distance) || distance <= 0) {
        alert("Эерэг тоо оруулна уу!");
        return;
    }

    const wolfSpeed = 25;
    const rabbitSpeed = 18;

    const speedDifference = wolfSpeed - rabbitSpeed;
    const speedDifferenceMps = speedDifference * 1000 / 3600;

    const totalSeconds = Math.round(distance / speedDifferenceMps);

    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;

    alert(`Чоно туулайг ${minutes} минут ${seconds} секундын дараа гүйцнэ.`);
}