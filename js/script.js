console.log('Lets Write JavaScript');

const howItWorks = [
    {
        title: "Create Your Secure Wallet",
        description: "Start by setting up your crypto wallet, which protects your digital assets with strong security and encryption.",
        image: "assets/working/image1.png"
    },
    {
        title: "Add Your Digital Assets",
        description: "Safely deposit the cryptocurrencies you want to hold or trade inside your wallet.",
        image: "assets/working/image2.png"
    },
    {
        title: "Track Your Real-Time Portfolio",
        description: "Monitor the live value, performance, and movement of your crypto assets in one simple dashboard.",
        image: "assets/working/image3.png"
    },
    {
        title: "Trade Instantly with Low Fees",
        description: "Buy or sell cryptocurrencies instantly with fast processing and minimal transaction costs.",
        image: "assets/working/image4.png"
    },
    {
        title: "Withdraw or Store Safely",
        description: "Choose to keep your assets securely in the wallet or withdraw them anytime you need.",
        image: "assets/working/image5.png"
    }
];

const featureBoxes = [
    {
        title: "Trading Platform",
        description: "Trade with a fast, user-friendly interface that puts important information front and center.",
        cta: "Explore More →",
        image: "assets/features-box/image 1.png"
    },
    {
        title: "Transparent Pricing",
        description: "No hidden fees. See all charges clearly before confirming a transaction.",
        cta: "Explore More →",
        image: "assets/features-box/image 2.png"
    },
    {
        title: "Trusted Security",
        description: "Your assets are protected using strong encryption and secure account controls.",
        cta: "Explore More →",
        image: "assets/features-box/image 3.svg"
    }
];

const cryptoMarketData = [
    {
        currency: "Bitcoin",
        symbol: "BTC",
        usdPrice: 39000,
        change1h: "+0.60%",
        change24h: "-3.20%",
        change7d: "-7.50%",
        image: "https://logos-world.net/wp-content/uploads/2020/08/Bitcoin-Logo.png"
    },
    {
        currency: "Ethereum",
        symbol: "ETH",
        usdPrice: 2350,
        change1h: "-0.60%",
        change24h: "+1.40%",
        change7d: "-8.90%",
        image: "https://tse3.mm.bing.net/th/id/OIP.xH6B20wxKqiUGjoxzWG1jwHaFj?pid=Api&P=0&h=180"
    },
    {
        currency: "Tether",
        symbol: "USDT",
        usdPrice: 1.00,
        change1h: "+0.01%",
        change24h: "+0.01%",
        change7d: "-0.02%",
        image: "https://tse3.mm.bing.net/th/id/OIP.1Xt97GF7Yfwtyw6zH25qDgHaHa?pid=Api&P=0&h=180"
    },
    {
        currency: "USD Coin",
        symbol: "USDC",
        usdPrice: 1.00,
        change1h: "+0.01%",
        change24h: "+0.02%",
        change7d: "+0.05%",
        image: "https://tse3.mm.bing.net/th/id/OIP.mnbmM4Ka1qY1EC_iCNfYvAHaHa?pid=Api&P=0&h=180"
    },
    {
        currency: "XRP",
        symbol: "XRP",
        usdPrice: 0.62,
        change1h: "-0.30%",
        change24h: "-5.70%",
        change7d: "+1.80%",
        image: "https://tse3.mm.bing.net/th/id/OIP.aKMKVCQuvlQ-EsOfvAS4KAHaHa?pid=Api&P=0&h=180"
    },
    {
        currency: "Solana",
        symbol: "SOL",
        usdPrice: 98.4,
        change1h: "+1.20%",
        change24h: "-6.40%",
        change7d: "-9.10%",
        image: "https://tse3.mm.bing.net/th/id/OIP.hnScG3zE2G41YaH7Iir9zAHaHa?pid=Api&P=0&h=180"
    },
    {
        currency: "Cardano",
        symbol: "ADA",
        usdPrice: 0.54,
        change1h: "-0.90%",
        change24h: "+2.10%",
        change7d: "-6.80%",
        image: "https://tse1.mm.bing.net/th/id/OIP.l-9KAkkAm31NKyOASzJ0tAHaHa?pid=Api&P=0&h=180"
    },
    {
        currency: "Terra",
        symbol: "LUNA",
        usdPrice: 0.89,
        change1h: "-1.50%",
        change24h: "-7.90%",
        change7d: "+3.40%",
        image: "https://tse2.mm.bing.net/th/id/OIP.0_Tg_qM_gN2-3YmDs7H7OwHaFD?pid=Api&P=0&h=180"
    },
    {
        currency: "Avalanche",
        symbol: "AVAX",
        usdPrice: 36.2,
        change1h: "+0.80%",
        change24h: "-5.20%",
        change7d: "-10.60%",
        image: "https://tse1.mm.bing.net/th/id/OIP.YJMUFJakhOz0QevAxpHnRwHaHa?pid=Api&P=0&h=180"
    }
];


const userResponses = [
    {
        name: "Daniel Okoye",
        rating: 4,
        message: "The website feels very clean and modern.\nI found the layout easy to understand even as a beginner.",
        image: "assets/responses/person 1.jpeg"
    },
    {
        name: "Ananya Sharma",
        rating: 5,
        message: "Everything is explained clearly and simply.\nThe design makes crypto feel less confusing.",
        image: "assets/responses/person 2.jpeg"
    },
    {
        name: "Emily Johnson",
        rating: 4,
        message: "I liked how smooth and fast the interface is.\nPrices and data are easy to read at a glance.",
        image: "assets/responses/person 3.jpeg"
    },
];

const howItAllStartedData = [
  {
    description:
      "We began with a simple goal: to make cryptocurrency easy to understand and accessible for everyone, without confusion or complexity.",
    image: "assets/starting/image 1.png"
  },
  {
    description:
      "From the start, we built a global-friendly platform with a clean interface that works smoothly for both beginners and experienced users.",
    image: "assets/starting/image 2.png"
  },
  {
    description:
      "Our focus is on real crypto needs, helping users track prices and market trends clearly without complicated charts or terms.",
    image: "assets/starting/image 3.png"
  },
  {
    description:
      "Using modern, secure technology, we deliver fast performance, strong protection, and a smooth experience across all devices.",
    image: "assets/starting/image 4.png"
  }
];




window.addEventListener('scroll', () => {
    let header = document.querySelector('header');
    if (window.scrollY > 10) {
        header.style.backgroundColor = "#1E1E1E";
        header.style.position = 'fixed';
        header.style.top = 0;
        header.style.left = 0;
        document.querySelector('.whole-first').style.alignItems = 'flex-end'
    } else {
        header.style.backgroundColor = "transparent";
    };
});

for (let index = 0; index < howItWorks.length; index++) {
    const work = howItWorks[index];

    let workStr = `<div class="point">
                            <img src="${work.image}" alt="">
                            <div class="text">
                                <h2>${work.title}</h2>
                                <p>${work.description}</p>
                            </div>
                        </div>`

    document.querySelector('.points').innerHTML += workStr;
};

document.querySelector('.working-btn').addEventListener('click', () => {
    document.querySelector('.main-working').style.display = 'flex';
});

document.querySelector('.cross-working').addEventListener('click', () => {
    console.log('clicked')
    document.querySelector('.main-working').style.display = 'none';
});

for (let index = 0; index < featureBoxes.length; index++) {
    const secBox = featureBoxes[index];

    let secScript = `<div class="box">
                    <div class="box-content">
                        
                        <div class="box-img">
                            <img src="${secBox.image}" alt="">
                        </div>

                        <h1>${secBox.title}</h1>
                        <p>${secBox.description}</p>

                        <button class="transition">${secBox.cta}</button>
                    </div>
                </div>`

    document.querySelector('.sec-container').innerHTML += secScript;
};

for (let index = 0; index < cryptoMarketData.length; index++) {
    const currentCrypto = cryptoMarketData[index];
    let logo1h;
    let logo24h;
    let logo7d;

    if (parseFloat(currentCrypto.change1h) < 0) {
        logo1h = 'assets/img/down.svg'
    } else {
        logo1h = 'assets/img/up.svg'
    }

    if (parseFloat(currentCrypto.change24h) < 0) {
        logo24h = 'assets/img/down.svg'
    } else {
        logo24h = 'assets/img/up.svg'
    }

    if (parseFloat(currentCrypto.change7d) < 0) {
        logo7d = 'assets/img/down.svg'
    } else {
        logo7d = 'assets/img/up.svg'
    }

    let fourthString = `
                    <tr>   
                        <td>
                            <div class="main-currency">
                                <img width="50" src="${currentCrypto.image}" alt="">
                                <div class="currency-info">
                                    <h4>${currentCrypto.currency}</h4>
                                    <h6>${currentCrypto.symbol}</h6>
                                </div>
                            </div>
                        </td>

                        <td>${currentCrypto.usdPrice}</td>
                        <td><div class="centered"><img src="${logo1h}" alt="down">${currentCrypto.change1h}</div></td>
                        <td><div class="centered"><img src="${logo24h}" alt="up">${currentCrypto.change24h}</div></td>
                        <td><div class="centered"><img src="${logo7d}" alt="down">${currentCrypto.change7d}</div></td>
                    </tr>
                    
                    <div class="line"></div>`

    document.querySelector('tbody').innerHTML += fourthString;
};

for (let i = 0; i < userResponses.length; i++) {
    const response = userResponses[i];

    let starsHTML = '';
    for (let j = 0; j < response.rating; j++) {
        starsHTML += `<img src="assets/img/star.svg" alt="">`;
    }

    let responseString = `
        <div class="response-box">
            <div class="profile">
                <img src="${response.image}" alt="">
                <h3>${response.name}</h3>
            </div>
            <div class="response">
                <div class="stars">
                    ${starsHTML}
                </div>
                <div class="feedback">
                    <p>${response.message}</p>
                </div>
            </div>
        </div>
    `;

    document.querySelector('.responses').innerHTML += responseString;
};

document.querySelector('.reviews').addEventListener('click', () => {
    document.querySelector('.responses-container').style.display = 'flex';
});

document.querySelector('.cross-response').addEventListener('click', () => {
    document.querySelector('.responses-container').style.display = 'none';
});

for (let index = 0; index < howItAllStartedData.length; index++) {
    const startElement = howItAllStartedData[index];
    
    let starting = `
                <div class="starting-box">
                    <div class="box-img">
                        <img src="${startElement.image}" alt="">
                    </div>

                    <p>${startElement.description}</p>
                </div>`;

    document.querySelector('.starting-boxes').innerHTML += starting;
};



function initMobileMenu() {
    const isMobile = window.innerWidth <= 767;
    
    const hamburgerContainer = document.querySelector('.hamburger-container');
    if (!hamburgerContainer) return;
    
    hamburgerContainer.innerHTML = '';

    const existingSidebar = document.querySelector('.sidebar');
    const existingOverlay = document.querySelector('.sidebar-overlay');
    if (existingSidebar) existingSidebar.remove();
    if (existingOverlay) existingOverlay.remove();
    
    if (isMobile) {
        hamburgerContainer.innerHTML = `
            <div class="hamburger-menu">
                <img class="hamburger-icon" src="assets/img/hamburger.svg" alt="Menu">
                <img class="cross-icon" src="assets/img/cross.svg" alt="Close" style="display: none;">
            </div>
        `;
        
        const sidebar = document.createElement('div');
        sidebar.className = 'sidebar';
        sidebar.innerHTML = `
            <div class="sidebar-content">
                <nav class="sidebar-nav">
                    <ul>
                        <li class="transition">Home</li>
                        <li class="transition">Services</li>
                        <li class="transition">Resources</li>
                        <li class="transition">Pricing</li>
                        <li class="transition">Company</li>
                    </ul>
                </nav>
                <div class="sidebar-buttons">
                    <button class="sign-in transition">Sign In</button>
                    <button class="get-started">Get Started</button>
                </div>
            </div>
        `;
        
        const overlay = document.createElement('div');
        overlay.className = 'sidebar-overlay';
        
        document.body.appendChild(sidebar);
        document.body.appendChild(overlay);
        
        const hamburgerMenu = document.querySelector('.hamburger-menu');
        const hamburgerIcon = document.querySelector('.hamburger-icon');
        const crossIcon = document.querySelector('.cross-icon');
        const sidebarLinks = document.querySelectorAll('.sidebar-nav li');
        const sidebarButtons = document.querySelectorAll('.sidebar-buttons button');
        
        function toggleMenu(show) {
            if (show) {
                sidebar.classList.add('active');
                overlay.classList.add('active');
                hamburgerIcon.style.display = 'none';
                crossIcon.style.display = 'block';
                document.body.style.overflow = 'hidden';
            } else {
                sidebar.classList.remove('active');
                overlay.classList.remove('active');
                hamburgerIcon.style.display = 'block';
                crossIcon.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        }
        
        hamburgerMenu.addEventListener('click', function(e) {
            e.stopPropagation();
            e.preventDefault();
            toggleMenu(!sidebar.classList.contains('active'));
        });
        
        sidebarLinks.forEach(link => {
            link.addEventListener('click', () => toggleMenu(false));
        });
        
        sidebarButtons.forEach(btn => {
            btn.addEventListener('click', () => toggleMenu(false));
        });
        
        overlay.addEventListener('click', () => toggleMenu(false));
        
        document.addEventListener('keydown', function(event) {
            if (event.key === 'Escape' && sidebar.classList.contains('active')) {
                toggleMenu(false);
            }
        });
    }
}

initMobileMenu();

window.addEventListener('resize', function() {
    initMobileMenu();
    if (window.innerWidth > 767) {
        document.body.style.overflow = 'auto';
    }
});

initMobileMenu();

window.addEventListener('resize', function() {
    initMobileMenu();
    if (window.innerWidth > 767) {
        document.body.style.overflow = 'auto';
    }
});