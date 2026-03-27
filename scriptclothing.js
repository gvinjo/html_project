function topsmenu(){
    var img1 = document.getElementById('img1');
    img1.src = './photos/black.jpg';
    var img2 = document.getElementById('img2');
    img2.src = './photos/knitsweater.jpg';
    var img3 = document.getElementById('img3');
    img3.src = './photos/puffer.jpg';
    var img4 = document.getElementById('img4');
    img4.src = './photos/knithoodie.jpg';
    var img5 = document.getElementById('img5');
    img5.src = './photos/shirt.jpg';
    var img6 = document.getElementById('img6');
    img6.src = './photos/shirtwhite.jpg';

    document.getElementById("price1").innerHTML = "$45";
    document.getElementById("price2").innerHTML = "$90";
    document.getElementById("price3").innerHTML = "$120";
    document.getElementById("price4").innerHTML = "$90";
    document.getElementById("price5").innerHTML = "$30";
    document.getElementById("price6").innerHTML = "$45";


    document.getElementById("desc1").innerHTML = "BLACK LONG SLEEVE SHIRT";
    document.getElementById("desc2").innerHTML = "BLUE KNIT SWEATER";
    document.getElementById("desc3").innerHTML = "PUFFER BLACK JACKET";
    document.getElementById("desc4").innerHTML = "KNIT HOODIE WITH ZIPPER";
    document.getElementById("desc5").innerHTML = "T-SHIRT WITH PRINT";
    document.getElementById("desc6").innerHTML = "WHITE LONG SLEEVE SHIRT";

}
function pantsmenu(){
    var img1 = document.getElementById('img1');
    img1.src = './photos/jeans.jpg';
    var img2 = document.getElementById('img2');
    img2.src = './photos/jeans2.jpg';
    var img3 = document.getElementById('img3');
    img3.src = './photos/jeans3.jpg';
    var img4 = document.getElementById('img4');
    img4.src = './photos/jeans4.jpg';
    var img5 = document.getElementById('img5');
    img5.src = './photos/jeans5.jpg';
    var img6 = document.getElementById('img6');
    img6.src = './photos/jeans6.jpg';

    document.getElementById("price1").innerHTML = "$75";
    document.getElementById("price2").innerHTML = "$70";
    document.getElementById("price3").innerHTML = "$100";
    document.getElementById("price4").innerHTML = "$80";
    document.getElementById("price5").innerHTML = "$75";
    document.getElementById("price6").innerHTML = "$75";

    document.getElementById("desc1").innerHTML = "BLACK DENIM PANTS";
    document.getElementById("desc2").innerHTML = "BAGGY JEANS";
    document.getElementById("desc3").innerHTML = "GREEN STAINED JEANS";
    document.getElementById("desc4").innerHTML = "GRAY CREASED JEANS";
    document.getElementById("desc5").innerHTML = "BLUE CARPENTER PANTS";
    document.getElementById("desc6").innerHTML = "BLACK JEANS WITH PRINT ";


    
}
function shoesmenu(){
    var img1 = document.getElementById('img1');
    img1.src = './photos/shoes.jpg';
    var img2 = document.getElementById('img2');
    img2.src = './photos/shoes2.jpg';
    var img3 = document.getElementById('img3');
    img3.src = './photos/shoes3.jpg';
    var img4 = document.getElementById('img4');
    img4.src = './photos/shoes4.jpg';
    var img5 = document.getElementById('img5');
    img5.src = './photos/shoes5.jpg';
    var img6 = document.getElementById('img6');
    img6.src = './photos/shoes6.jpg';

    document.getElementById("price1").innerHTML = "$150";
    document.getElementById("price2").innerHTML = "$170";
    document.getElementById("price3").innerHTML = "$200";
    document.getElementById("price4").innerHTML = "$90";
    document.getElementById("price5").innerHTML = "$150";
    document.getElementById("price6").innerHTML = "$190";

    document.getElementById("desc1").innerHTML = "TOWER ANKLE BOOTS";
    document.getElementById("desc2").innerHTML = "SCAR REACTOR BOOTS";
    document.getElementById("desc3").innerHTML = "ENGINE BOOTS";
    document.getElementById("desc4").innerHTML = "DERBY SHOES";
    document.getElementById("desc5").innerHTML = "MACHINA BOOT";
    document.getElementById("desc6").innerHTML = "BOOT IN BACK";
}
function buy(){
    alert("ITEM ADDED TO THE CART");
}