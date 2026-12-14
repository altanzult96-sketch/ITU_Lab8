function calculateApartmentLocation(){
    const input=prompt("1-108 хүртэлх байрны тоот оруулна уу:");

    // "Cancel" дарвал null буцна
    if(input===null) return;

    // Юу ч оруулалгүй OK дарвал
    if(input=== "") {
        alert("Байрны тоог оруулаагүй байна!");
        return;
    }

    const apartmentNumber = Number(input);

    // Тоо биш, сөрөг, хязгаараас их утга эсэхийг шалгана
    if (isNaN(apartmentNumber) || apartmentNumber < 1 || apartmentNumber > 108 || !Number.isInteger(apartmentNumber)) {
        alert("1-108 хүртэлх бүхэл тоо оруулна уу!");
        return;
    }

    /* 
        Нэг давхарт 4 айл.
        Нэг орц 9 давхартай.
        Нэг орцонд нийт 36 айл. 
    */
    const unitsPerFloor = 4;
    const floorsPerEntrance = 9;
    const unitsPerEntrance = unitsPerFloor * floorsPerEntrance;

    /* 
    Ex: input=50
        entranceNumber = 50/36
        floorNumber = (50%36)/4
        doorNumber = 50%4 
    */
    const entranceNumber = Math.ceil(apartmentNumber / unitsPerEntrance);
    const floorNumber = Math.ceil((apartmentNumber % unitsPerEntrance || unitsPerEntrance) / unitsPerFloor);
    const doorNumber = apartmentNumber % unitsPerFloor || unitsPerFloor;

    alert(`${apartmentNumber} тоот нь ${entranceNumber}-р орцны ${floorNumber}-р давхрын ${doorNumber} дахь хаалга байна.`);
}