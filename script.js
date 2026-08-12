// --- LOADING SCREEN ---
window.addEventListener('load', () => {
    const loadingScreen = document.getElementById('loadingScreen');

    // Wait 5 seconds then fade out
    setTimeout(() => {
        loadingScreen.classList.add('fade-out');

        // Remove from DOM after fade completes
        setTimeout(() => {
            loadingScreen.style.display = 'none';
        }, 500);
    }, 5000);
});

// --- TRANSLATIONS ---
const translations = {
    en: {
        mantra: "|| Om Shri Ganeshay Namah ||",
        desig: "Deputy Director, Astro, Vastu & Vedic Science Hub<br>President Of,<br>Shri Vedamritum Sansthnam Jaipur, Rajasthan | Odisha",
        name: "Dr. Biranchi Bihari Tripathy",
        bio: "Unlocking the secrets of your Karma through the divine lens of Parashara Hora Sastra.",
        cta: "Consult Now",
        scroll: "SCROLL TO JOURNEY",
        servTitle: "Divine Guidance",
        s1h: "✦ Vastu Shastra", s1p: "Harmonizing your home and office for prosperity and positive energy.",
        s2h: "✦ Birth Horoscope", s2p: "Complete life prediction based on your exact birth time and date.",
        s3h: "✦ Palm Reading", s3p: "Uncover your destiny and fortune through the lines of your hand.",
        s4h: "✦ Match Making", s4p: "Compatibility analysis (Gun Milan) for a harmonious marriage.",
        s5h: "✦ Aura Scanning", s5p: "Scientific detection of your energy field (Aura) to identify blockages and health issues.",
        galleryTitle: "Glimpses",
        videoTitle: "Vedic Wisdom",
        labh: "|| Shubh Labh ||",
        contTitle: "Connect with Us",
        off1Title: "Office 1:",
        off1Addr: "C3m/99, Backside of SBI Bank<br>Kalinga Vihar, Chhend Colony<br>Rourkela, Odisha",
        off2Title: "Office 2:",
        off2Addr: "Shop No. 14, C.T. Market<br>Sector 7, Rourkela, Odisha",
        mapBtn: "Get Directions →",
        seeMore: "See More Photos →",
    },
    hi: {
        mantra: "|| ॐ श्री गणेशाय नमः ||",
        desig: "उप निदेशक, एस्ट्रो, वास्तु और वैदिक विज्ञान केंद्र<br>अध्यक्ष,<br>श्री वेदामृतम संस्थानम जयपुर, हिंदी | ओडिशा",
        name: "डॉ. बिरंची बिहारी त्रिपाठी",
        bio: "पराशर होरा शास्त्र के दिव्य ज्ञान द्वारा आपके कर्मों के रहस्यों को जानें।",
        cta: "अभी परामर्श लें",
        scroll: "यात्रा आरंभ करें",
        servTitle: "दिव्य सेवाएँ",
        s1h: "✦ वास्तु शास्त्र", s1p: "सुख-समृद्धि और सकारात्मक ऊर्जा के लिए वास्तु दोष निवारण।",
        s2h: "✦ जन्म कुंडली", s2p: "जन्म विवरण के आधार पर संपूर्ण जीवन भविष्यवाणी और विश्लेषण।",
        s3h: "✦ हस्तरेखा विज्ञान", s3p: "हाथ की रेखाओं के माध्यम से अपना भाग्य और भविष्य जानें।",
        s4h: "✦ गुण मिलान", s4p: "सुखी वैवाहिक जीवन के लिए वर-वधु गुण मिलान और कुंडली मिलान।",
        s5h: "✦ आभामंडल (Aura) स्कैनिंग", s5p: "आपके ऊर्जा क्षेत्र (आभा) का वैज्ञानिक विश्लेषण और नकारात्मकता की पहचान।",
        galleryTitle: "झलकियाँ",
        videoTitle: "वैदिक ज्ञान",
        labh: "|| शुभ लाभ ||",
        contTitle: "संपर्क करें",
        off1Title: "कार्यालय 1:",
        off1Addr: "C3m/99, एसबीआई बैंक के पीछे<br>कलिंगा विहार, छेंड कॉलोनी<br>राउरकेला, ओडिशा",
        off2Title: "कार्यालय 2:",
        off2Addr: "दुकान नं 14, सी.टी. मार्केट<br>सेक्टर 7, राउरकेला, ओडिशा",
        mapBtn: "दिशा निर्देश →",
        seeMore: "और तस्वीरें देखें →",
    },
    or: {
        mantra: "|| ଓଁ ଶ୍ରୀ ଗଣେଶାୟ ନମଃ ||",
        desig: "ଉପ ନିର୍ଦ୍ଦେଶକ, ଆଷ୍ଟ୍ରୋ, ବାସ୍ତୁ ଏବଂ ବୈଦିକ ବିଜ୍ଞାନ ହବ୍<br>ଅଧ୍ୟକ୍ଷ,<br>ଶ୍ରୀ ବେଦାମୃତମ ସଂସ୍ଥାନମ୍ ଜୟପୁର, ରାଜସ୍ଥାନ | ଓଡ଼ିଶା",
        name: "ଡ଼ଃ ବିରଞ୍ଚି ବିହାରୀ ତ୍ରିପାଠୀ",
        bio: "ପରାଶର ହୋରା ଶାସ୍ତ୍ର ମାଧ୍ୟମରେ ଆପଣଙ୍କ କର୍ମ ଏବଂ ଭାଗ୍ୟର ରହସ୍ୟ ଜାଗନ୍ତୁ ।",
        cta: "ବର୍ତ୍ତମାନ ପରାମର୍ଶ କରନ୍ତୁ",
        scroll: "ତଳକୁ ଯାଆନ୍ତୁ",
        servTitle: "ଦିବ୍ୟ ସେବା",
        s1h: "✦ ବାସ୍ତୁ ଶାସ୍ତ୍ର", s1p: "ଘର ଏବଂ କାର୍ଯ୍ୟାଳୟ ପାଇଁ ବାସ୍ତୁ ପରାମର୍ଶ ଏବଂ ସମାଧାନ ।",
        s2h: "✦ ଜନ୍ମ କୁଣ୍ଡଳୀ", s2p: "ଜନ୍ମ ସମୟ ଆଧାରରେ ସମ୍ପୂର୍ଣ୍ଣ ଭବିଷ୍ୟବାଣୀ ଏବଂ ଜୀବନ ବିଶ୍ଳେଷଣ ।",
        s3h: "✦ ହସ୍ତରେଖା ବିଚାର", s3p: "ହାତ ପାପୁଲିର ରେଖା ଦେଖି ନିଜର ଭାଗ୍ୟ ଏବଂ ଭବିଷ୍ୟତ ଜାଣନ୍ତୁ ।",
        s4h: "✦ ରାଶି ନକ୍ଷତ୍ର ମେଳକ", s4p: "ବିବାହ ପାଇଁ ଉପଯୁକ୍ତ ଯୋଡି ମିଳନ ଏବଂ ଗୁଣ ମେଳକ ।",
        s5h: "✦ ଆଭା ମଣ୍ଡଳ (Aura) ପରୀକ୍ଷଣ", s5p: "ଶରୀରର ଉର୍ଜା କ୍ଷେତ୍ର (Aura) ର ବୈଜ୍ଞାନିକ ପରୀକ୍ଷଣ ଏବଂ ସମାଧାନ।",
        galleryTitle: "ଝଲକ",
        videoTitle: "ବୈଦିକ ଜ୍ଞାନ",
        labh: "|| ଶୁଭ ଲାଭ ||",
        contTitle: "ଯୋଗାଯୋଗ କରନ୍ତୁ",
        off1Title: "କାର୍ଯ୍ୟାଳୟ 1:",
        off1Addr: "C3m/99, ଏସବିଆଇ ବ୍ୟାଙ୍କ ପଛପାଖ<br>କଳିଙ୍ଗ ବିହାର, ଛେଣ୍ଡ କଲୋନୀ<br>ରାଉରକେଲା, ଓଡ଼ିଶା",
        off2Title: "କାର୍ଯ୍ୟାଳୟ 2:",
        off2Addr: "ଦୋକାନ ନଂ 14, ସି.ଟି. ମାର୍କେଟ<br>ସେକ୍ଟର 7, ରାଉରକେଲା, ଓଡ଼ିଶା",
        mapBtn: "ଦିଗ ନିର୍ଦ୍ଦେଶ →",
        seeMore: "ଅଧିକ ଫଟୋ ଦେଖନ୍ତୁ →",
    }
};

function toggleLang() { document.getElementById('langDropdown').classList.toggle('show'); }

window.onclick = function(e) { 
    if (!e.target.matches('.lang-btn') && !e.target.matches('.lang-btn *')) {
        document.getElementById('langDropdown').classList.remove('show'); 
    }
}

function changeLanguage(lang) {
    const t = translations[lang];
    document.getElementById('t-mantra').innerText = t.mantra;
    document.getElementById('t-desig').innerHTML = t.desig;
    document.getElementById('t-name').innerText = t.name;
    document.getElementById('t-bio').innerText = t.bio;
    document.getElementById('t-cta').innerText = t.cta;
    document.getElementById('t-scroll').innerHTML = t.scroll + "<br>▼";
    document.getElementById('t-serv-title').innerText = t.servTitle;

    document.getElementById('t-see-more').innerText = t.seeMore;
    
    document.getElementById('t-s1-h').innerText = t.s1h; document.getElementById('t-s1-p').innerText = t.s1p;
    document.getElementById('t-s2-h').innerText = t.s2h; document.getElementById('t-s2-p').innerText = t.s2p;
    document.getElementById('t-s3-h').innerText = t.s3h; document.getElementById('t-s3-p').innerText = t.s3p;
    document.getElementById('t-s4-h').innerText = t.s4h; document.getElementById('t-s4-p').innerText = t.s4p;
    document.getElementById('t-s5-h').innerText = t.s5h; document.getElementById('t-s5-p').innerText = t.s5p;
    
    document.getElementById('t-gallery-title').innerText = t.galleryTitle;
    document.getElementById('t-video-title').innerText = t.videoTitle;
    document.getElementById('t-labh').innerText = t.labh;
    document.getElementById('t-cont-title').innerText = t.contTitle;
    
    // Updating Address
    document.getElementById('t-off1-title').innerText = t.off1Title;
    document.getElementById('t-off1-addr').innerHTML = t.off1Addr;
    document.getElementById('t-off2-title').innerText = t.off2Title;
    document.getElementById('t-off2-addr').innerHTML = t.off2Addr;
    document.getElementById('t-map-btn').innerText = t.mapBtn;

    document.getElementById('langBtnText').innerText = lang === 'en' ? 'English' : (lang === 'hi' ? 'हिंदी' : 'ଓଡ଼ିଆ');
}

// --- CHAKRA ROTATION ---
function animateChakra() {
    const scroll = window.scrollY;
    const time = performance.now() * 0.005;
    const r1 = time + (scroll * 0.15);
    const r2 = -time + (scroll * -0.1);
    const r3 = time + (scroll * 0.05);
    document.getElementById('ring1').style.transform = `rotate(${r1}deg)`;
    document.getElementById('ring2').style.transform = `rotate(${r2}deg)`;
    document.getElementById('ring3').style.transform = `rotate(${r3}deg)`;
    requestAnimationFrame(animateChakra);
}
animateChakra();

// --- CURSOR LOGIC ---
const cursorDot = document.getElementById('cursorDot');
const cursorOutline = document.getElementById('cursorOutline');
let mouseX = 0, mouseY = 0;
let outlineX = 0, outlineY = 0;

window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX; mouseY = e.clientY;
    cursorDot.style.left = mouseX + 'px'; cursorDot.style.top = mouseY + 'px';
});

function animateCursor() {
    let distX = mouseX - outlineX; let distY = mouseY - outlineY;
    outlineX += distX * 0.25; 
    outlineY += distY * 0.25;
    cursorOutline.style.left = outlineX + 'px'; cursorOutline.style.top = outlineY + 'px';
    requestAnimationFrame(animateCursor);
}
animateCursor();

// Scroll Reveal
const reveals = document.querySelectorAll('.scroll-reveal');
window.addEventListener('scroll', () => {
    const trigger = window.innerHeight * 0.85;
    reveals.forEach(card => {
        if(card.getBoundingClientRect().top < trigger) card.classList.add('visible');
    });
});

// --- SCROLL-DRIVEN VIDEO ---
const scrollVideo = document.getElementById('scrollVideo');
const scrollVideoBackground = document.getElementById('scrollVideoBackground');

if (scrollVideo && scrollVideoBackground) {
    let videoReady = false;

    // Wait for video metadata to load
    scrollVideo.addEventListener('loadedmetadata', () => {
        videoReady = true;
        console.log('Video loaded, duration:', scrollVideo.duration);
    });

    scrollVideo.addEventListener('error', (e) => {
        console.error('Video loading error:', e);
    });

    // Scroll handler with RAF for smooth performance
    let ticking = false;

    function updateVideoTime() {
        if (!videoReady) return;

        const scrollPosition = window.scrollY;
        const documentHeight = document.documentElement.scrollHeight - window.innerHeight;

        // Calculate scroll progress from 0 to 1
        const scrollProgress = Math.max(0, Math.min(1, scrollPosition / documentHeight));

        // Map scroll progress to video time
        const videoDuration = scrollVideo.duration;
        const targetTime = scrollProgress * videoDuration;

        // Update video currentTime based on scroll
        if (!isNaN(targetTime) && isFinite(targetTime)) {
            scrollVideo.currentTime = targetTime;
        }

        ticking = false;
    }

    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(updateVideoTime);
            ticking = true;
        }
    });

    // Ensure video is ready
    scrollVideo.load();
}

