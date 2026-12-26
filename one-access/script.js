/* VEHICLE FLEET */

const cars=[

["Suzuki Alto","Economy",4500,"economy","https://avatars.avto.ru/get-autoru-vos/1986206/d42508b5fe83218288a876c35de9b87d/1200x900"],

["Suzuki Cultus","Economy",5000,"economy","https://upload.wikimedia.org/wikipedia/commons/thumb/4/48/Suzuki_Celerio_1.0_Club_%E2%80%93_Frontansicht%2C_26._Juli_2015%2C_D%C3%BCsseldorf.jpg/960px-Suzuki_Celerio_1.0_Club_%E2%80%93_Frontansicht%2C_26._Juli_2015%2C_D%C3%BCsseldorf.jpg"],

["Suzuki Wagon R","Economy",5000,"economy","https://img.pxst.ru/QzRPTG5JQjhjYnItMXZfWXlPX1VGV0h4UTM4PS9maXQtaW4vOTQweDcwNS9maWx0ZXJzOmZvcm1hdChqcGcpLyNzMy1pbWFnZXMvaXRlbXMvYTFhL2QyODcwYjU3OC82YjllZjQxOTVjZGIuanBnP2drPTE3OQ"],

["Toyota Yaris New Model","Sedan",7000,"sedan","https://clickpetroleoegas.com.br/wp-content/uploads/2025/05/Novo-Toyota-Yaris-Sedan-XLS-2025-motor-1.5-consumo-ate-149-kml-G-e-novidade-na-multimidia.jpg"],

["Honda City","Sedan",6500,"sedan","https://s.auto.drom.ru/d24316/foreignimport/1413289812/gen580_1559987044.jpg"],

["Toyota Corolla GLi","Sedan",7000,"sedan","https://i.ytimg.com/vi/QaV1o1BF048/maxresdefault.jpg"],

["Toyota Corolla Altis","Sedan",8000,"sedan","https://i.pinimg.com/originals/99/7a/2e/997a2e34f1524b686a1ef0088e08a8e8.jpg"],

["Toyota Corolla Grande","Sedan",8500,"sedan","https://i.pinimg.com/originals/2c/00/33/2c0033b56f4db531438217ce57077479.jpg"],

["Honda Civic X","Premium Sedan",10000,"sedan","https://i.gaw.to/content/photos/23/65/236511_2016_Honda_Civic.jpg"],

["Honda BR-V","Family",9000,"family","https://i.ytimg.com/vi/pv70J6HjopM/maxresdefault.jpg"],

["Kia Sportage","SUV",13000,"suv","https://avatars.avto.ru/get-autoru-vos/1932996/75e77f49335a140eb73f9510e65854ec/1200x900"],

["Hyundai Tucson","SUV",13000,"suv","https://avatars.avto.ru/get-autoru-vos/4297133/946a88824a4dc6d1bdf1a6a5fcdd3d28/1200x900"],

["Toyota Fortuner","Luxury SUV",20000,"suv","https://carfinance-msk.ru/wp-content/uploads/lots-uae/toyota-fortuner-2020-211507/toyota-fortuner-2020-211507-1.jpg"],

["Toyota Prado","Luxury SUV",25000,"suv","https://www.saharamotorsuae.com/uploads/car-slider/22100560358DSC_0959.webp"],

["Toyota Land Cruiser 2026","Flagship SUV",35000,"suv","https://pic.rtbcdn.ru/video/2026-06-28/7e/cf/7ecfd760540774399a575a8dec6f3f6b.jpg"]

];

const grid=document.getElementById("fleetgrid");

function render(filter="all"){

    const filtered=cars.filter(car=>filter==="all"||car[3]===filter);

    grid.innerHTML=filtered.map(car=>`

    <article class="car-card reveal">

        <div class="car-img">

            <img
                loading="lazy"
                src="${car[4]}"
                alt="${car[0]}"
                onerror="this.onerror=null;this.parentElement.innerHTML='<div class=&quot;fallback&quot;>${car[0]}</div>'"
            >

        </div>

        <div class="car-info">

            <div class="car-type">${car[1]}</div>

            <h3>${car[0]}</h3>

            <div class="rate">
                <strong>PKR ${car[2].toLocaleString()}</strong>
                <span>/ day</span>
            </div>

            <div class="card-bottom">

                <small>Rental inquiry · Lahore</small>

                <a
                    class="book"
                    target="_blank"
                    rel="noopener"
                    href="https://wa.me/923244490408?text=${encodeURIComponent('Hello ONE ACCESS Car Rental Service, I want to book '+car[0]+' at PKR '+car[2]+' per day. Please confirm availability, driver/self-drive options and rental terms.')}">

                    BOOK ↗

                </a>

            </div>

        </div>

    </article>

    `).join("");

    observe();

}

/* FLEET FILTER */

document.querySelectorAll(".filter").forEach(button=>{

    button.addEventListener("click",()=>{

        document.querySelectorAll(".filter").forEach(b=>b.classList.remove("active"));

        button.classList.add("active");

        render(button.dataset.filter);

    });

});

/* THEME TOGGLE */

document.getElementById("theme").addEventListener("click",()=>{

    const dark=document.body.dataset.theme==="dark";

    document.body.dataset.theme=dark?"light":"dark";

    document.getElementById("theme").textContent=dark?"☾":"☀";

});

/* MOBILE MENU */

document.getElementById("menu").addEventListener("click",()=>{

    document.getElementById("navlinks").classList.toggle("open");

});

document.querySelectorAll(".navlinks a").forEach(link=>{

    link.addEventListener("click",()=>{

        document.getElementById("navlinks").classList.remove("open");

    });

});

/* HERO SLIDER */

const slides=document.querySelectorAll(".hero-slide");

const dots=document.querySelectorAll(".hero-dots button");

const heroName=document.getElementById("heroCarName");

const heroNames=[
    "Toyota Fortuner",
    "Toyota Prado",
    "Toyota Land Cruiser",
    "Toyota Yaris",
    "Honda City"
];

let currentSlide=0;

function showSlide(index){

    slides.forEach((slide,i)=>{

        slide.classList.toggle("active",i===index);

        dots[i].classList.toggle("active",i===index);

    });

    heroName.textContent=heroNames[index];

    currentSlide=index;

}

dots.forEach((dot,index)=>{

    dot.addEventListener("click",()=>showSlide(index));

});

setInterval(()=>{

    showSlide((currentSlide+1)%slides.length);

},4500);

/* SCROLL REVEAL */

function observe(){

    const io=new IntersectionObserver(entries=>{

        entries.forEach(entry=>{

            if(entry.isIntersecting){

                entry.target.classList.add("show");

                io.unobserve(entry.target);

            }

        });

    },{threshold:.1});

    document.querySelectorAll(".reveal:not(.show)").forEach(el=>io.observe(el));

}

render();

observe();
