// --- 1. Anime Data Object ---
// --- 1. Anime Data Object (Updated with Real Images, GIFs & Shorter Summaries) ---
const animeData = {
    "your-name": {
        title: "Your Name",
        tagline: "A story of miracles and love.",
        genre: "Romance/Supernatural",
        year: 2016,
        rating: "8.8/10",
        summary: "Two teenagers magically swap bodies and must unravel the mystery to find each other before a cosmic disaster strikes.",
        poster: "https://image.tmdb.org/t/p/w600_and_h900_bestv2/q719jXXEzOoYaps6babgKnONONX.jpg",
        banner: "https://i.pinimg.com/736x/70/81/b3/7081b38aa759f9c00d1ab0ee294d3fd0.jpg",
        characters: [
            { name: "Taki Tachibana", desc: "A high school boy living in Tokyo.", img: "https://m.media-amazon.com/images/M/MV5BYTU2ZTAwZDctZjFkMy00ZGM0LTgzMDUtMGFkMDJmZjM1OTliXkEyXkFqcGdeQXRoaXJkLXBhcnR5LXZpZGVvLXVwZGF0ZXI@._V1_QL75_UX500_CR0,47,500,281_.jpg" },
            { name: "Mitsuha Miyamizu", desc: "A shrine maiden from a rural town.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQaShL6rpLfXNQbvcO9X-Y0_xwd3CV47cke6Q&s" }
        ],
        gallery: [
            "https://filmdaze.net/wp-content/uploads/2018/06/vlcsnap-2018-06-13-16h56m12s456.png",
            "https://files.tofugu.com/articles/japan/2017-10-03-your-name-locations/header-5120x.jpg"
        ]
    },
    "a-silent-voice": {
        title: "A Silent Voice",
        tagline: "Redemption and understanding.",
        genre: "Drama/Slice of Life",
        year: 2016,
        rating: "8.9/10",
        summary: "A former bully seeks redemption by reaching out to the deaf girl he once tormented, learning about forgiveness and self-worth.",
        poster: "https://m.media-amazon.com/images/M/MV5BOTFiNzRiOWEtYTQwNy00NmRiLWE0ZWYtNTE0YjExZjFmZjkwXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
        banner: "https://m.media-amazon.com/images/M/MV5BOTFiNzRiOWEtYTQwNy00NmRiLWE0ZWYtNTE0YjExZjFmZjkwXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
        characters: [
            { name: "Shoya Ishida", desc: "Seeks redemption for his past.", img: "https://static.tvtropes.org/pmwiki/pub/images/kazuki_shimada.jpg" },
            { name: "Shoko Nishimiya", desc: "A gentle girl who is deaf.", img: "https://img.wattpad.com/a31415d26c8cb7ad38426821f4d73d8dd7195dfb/68747470733a2f2f73332e616d617a6f6e6177732e636f6d2f776174747061642d6d656469612d736572766963652f53746f7279496d6167652f312d386d62536845553252376e513d3d2d313133323233353630362e313661366334623565613536646231613836383032313037373038332e6a7067?s=fit&w=720&h=720" }
        ],
        gallery: [
            "https://images.static-bluray.com/reviews/21373_1.jpg",
            "https://rantingpenguin.com/wp-content/uploads/2019/06/a-silent-voice-koe-no-katachi-41589922-2560-1440.png?w=2560&h=1440"
        ]
    },
    "spirited-away": {
        title: "Spirited Away",
        tagline: "Lost in a realm of spirits.",
        genre: "Fantasy/Adventure",
        year: 2001,
        rating: "8.6/10",
        summary: "A young girl wanders into a magical realm and must work in a mystical bathhouse for spirits to free her parents from a curse.",
        poster: "https://cdn.shopify.com/s/files/1/0182/2915/files/NoFace_Reg_1024x1024.png?v=1744141183",
        banner: "https://image.tmdb.org/t/p/original/bSXfU4dwZyBA1vMmXvejdRXBvuF.jpg",
        characters: [
            { name: "Chihiro", desc: "A brave 10-year-old girl.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3n0LuZrFWQD0t4i7L1oDU6n9_U58IfTyDsg&s" },
            { name: "Haku", desc: "A mysterious boy and river spirit.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQfWxbK1pB4ghOFeWdao14lwCKQU9r5I7r5Ig&s" }
        ],
        gallery: [
            "https://cdn.theatlantic.com/thumbor/3UCk1uNc6gh5-HlkAoAxyzweTWw=/0x0:4800x2700/960x540/media/img/mt/2022/09/spirited_away_anniversary_2/original.jpg",
            "https://geekireland.com/wp-content/uploads/2023/09/Spirited-Away-5-1024x576.jpg"
        ]
    },
    "demon-slayer": {
        title: "Demon Slayer",
        tagline: "A blade to sever despair.",
        genre: "Action/Dark Fantasy",
        year: 2019,
        rating: "8.7/10",
        summary: "Tanjiro joins the elite Demon Slayer Corps to avenge his slaughtered family and find a cure for his sister, who has been turned into a demon.",
        poster: "https://posterwa.com/cdn/shop/files/KNYB69_d678801e-04df-4521-9a0d-284a475d7128.jpg?v=1714198391&width=600",
        banner: "https://posterwa.com/cdn/shop/files/KNYB69_d678801e-04df-4521-9a0d-284a475d7128.jpg?v=1714198391&width=600",
        characters: [
            { name: "Tanjiro Kamado", desc: "A kind-hearted demon slayer.", img: "https://variety.com/wp-content/uploads/2025/09/Demon-Slayer-Infinity-Castle1.jpg?w=1000&h=667&crop=1" },
            { name: "Nezuko Kamado", desc: "Tanjiro's demonized sister.", img: "https://static0.colliderimages.com/wordpress/wp-content/uploads/2024/07/demon-slayer-season-4-muzan-1.jpg?w=1600&h=900&fit=crop" }
        ],
        gallery: [
            "https://bloody-disgusting.com/wp-content/uploads/2025/09/demonslayer-header.jpg",
            "https://fwmedia.fandomwire.com/wp-content/uploads/2025/06/11133746/nezuko-demon-slayer.jpg"
        ]
    },
    "attack-on-titan": {
        title: "Attack on Titan",
        tagline: "Humanity's fight for survival.",
        genre: "Action/Drama",
        year: 2013,
        rating: "9.1/10",
        summary: "Young Eren Yeager vows to eradicate the giant man-eating Titans after they breach his city's walls and destroy his hometown.",
        poster: "https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p10701949_b_v9_ah.jpg",
        banner: "https://imgsrv.crunchyroll.com/cdn-cgi/image/fit=cover,format=auto,quality=85,width=1920/keyart/GR751KNZY-backdrop_wide",
        characters: [
            { name: "Eren Yeager", desc: "Vows to destroy all Titans.", img: "https://s.yimg.com/ny/api/res/1.2/FydD21JLghuXKoOQH.y5tQ--/YXBwaWQ9aGlnaGxhbmRlcjt3PTIwNDg7aD0xMTUyO2NmPXdlYnA-/https://media.zenfs.com/en/comingsoon_net_477/0ba3492333637fd911d24bcb3b7e52de" },
            { name: "Levi Ackerman", desc: "Humanity's strongest soldier.", img: "https://static0.cbrimages.com/wordpress/wp-content/uploads/2020/09/Attack-on-titan-Captain-Levi.jpg" }
        ],
        gallery: [
            "https://static0.gamerantimages.com/wordpress/wp-content/uploads/2025/10/the-survey-corps-in-attack-on-titan.jpg?w=1600&h=900&fit=crop",
            "https://images.immediate.co.uk/production/volatile/sites/3/2023/11/attack-on-titan-watch-order-664c3eb.jpg"
        ]
    },
    "death-note": {
        title: "Death Note",
        tagline: "The human whose name is written in this note shall die.",
        genre: "Psychological Thriller",
        year: 2006,
        rating: "8.9/10",
        summary: "A brilliant student uses a supernatural notebook to secretly execute criminals and become a god, sparking a high-stakes game of cat-and-mouse with a genius detective.",
        poster: "https://a.ltrbxd.com/resized/film-poster/6/0/6/8/3/4/606834-death-note-2006-0-230-0-345-crop.jpg?v=5a5d43ebbc",
        banner: "https://image.tmdb.org/t/p/original/cT8kHOrEVR1kPq1oXvD2H60N1k2.jpg",
        characters: [
            { name: "Light Yagami", desc: "The brilliant student known as Kira.", img: "https://media.tenor.com/GZ0Q8u2vN_oAAAAC/light-yagami-death-note.gif" },
            { name: "L Lawliet", desc: "The eccentric master detective.", img: "https://media.tenor.com/9C71J74X2y8AAAAC/l-lawliet-death-note.gif" }
        ],
        gallery: [
            "https://image.tmdb.org/t/p/original/drlyEQOFO85qE90T5oK2x3Ilyv.jpg",
            "https://image.tmdb.org/t/p/original/5lAMQMWpXMDHXk5mN9kK7k3B6jF.jpg"
        ]
    },
    "jujutsu-kaisen": {
        title: "Jujutsu Kaisen",
        tagline: "Curses must be exorcised.",
        genre: "Action/Supernatural",
        year: 2020,
        rating: "8.6/10",
        summary: "A high schooler swallows a legendary cursed finger and joins a secret school of sorcerers to locate the remaining pieces and exorcise deadly curses.",
        poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5XofaEnkUJtdIG4ajVU6GhKGFzvnwYuWOSg&s",
        banner: "https://image.tmdb.org/t/p/original/1zB0yW0SohXfX5B0yQ9r1E5hQ3K.jpg",
        characters: [
            { name: "Yuji Itadori", desc: "Vessel of Sukuna.", img: "https://media.tenor.com/R_x9e8y4_C4AAAAC/yuji-itadori-jujutsu-kaisen.gif" },
            { name: "Satoru Gojo", desc: "The strongest Jujutsu Sorcerer.", img: "https://media.tenor.com/5V3gQy0T1EAAAAAC/gojo-satoru-jujutsu-kaisen.gif" }
        ],
        gallery: [
            "https://image.tmdb.org/t/p/original/39wmItIWsg5sZMyRUHLkWW1VRq3.jpg",
            "https://image.tmdb.org/t/p/original/bSXfU4dwZyBA1vMmXvejdRXBvuF.jpg"
        ]
    },
    "naruto": {
        title: "Naruto",
        tagline: "Believe it!",
        genre: "Action/Shonen",
        year: 2002,
        rating: "8.4/10",
        summary: "An outcast teenage ninja strives for recognition from his peers and dreams of becoming the Hokage, his village's strongest leader.",
        poster: "https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p194893_b_v12_aa.jpg",
        banner: "https://image.tmdb.org/t/p/original/qZ4s1b-1Qj1_vH_g3U8jG8k.jpg",
        characters: [
            { name: "Naruto Uzumaki", desc: "Dreams of becoming Hokage.", img: "https://media.tenor.com/Z8z3J1R-3yEAAAAC/naruto.gif" },
            { name: "Sasuke Uchiha", desc: "Driven by revenge.", img: "https://media.tenor.com/uR6B-sS3CygAAAAC/sasuke-uchiha.gif" },
            { name: "Sakura Haruno", desc: "A talented medical ninja.", img: "https://media.tenor.com/yFqG_nB6x4EAAAAC/sakura-haruno.gif" }
        ],
        gallery: [
            "https://image.tmdb.org/t/p/original/xUfRZu2mi8jH6SnxUTHn56I4Z2Z.jpg",
            "https://image.tmdb.org/t/p/original/nTvM4mhqNlHIvUkI1gVnW6XP7B0.jpg"
        ]
    },
    "one-piece": {
        title: "One Piece",
        tagline: "The King of the Pirates!",
        genre: "Adventure/Comedy",
        year: 1999,
        rating: "8.9/10",
        summary: "Monkey D. Luffy and his quirky pirate crew sail the Grand Line searching for the ultimate treasure to become the next Pirate King.",
        poster: "https://upload.wikimedia.org/wikipedia/en/9/90/One_Piece%2C_Volume_61_Cover_%28Japanese%29.jpg",
        banner: "https://image.tmdb.org/t/p/original/x2Lsrgl2zR3hxO7lG1i2i1i1L1R.jpg",
        characters: [
            { name: "Monkey D. Luffy", desc: "The rubber-man captain.", img: "https://media.tenor.com/w8qX1Xk3Z8kAAAAC/luffy-gear-5.gif" },
            { name: "Roronoa Zoro", desc: "Three-sword style swordsman.", img: "https://media.tenor.com/b9J-yUu2sDkAAAAC/zoro-one-piece.gif" }
        ],
        gallery: [
            "https://image.tmdb.org/t/p/original/hTP1DtLGFamjTEX81gxg1O1X8T.jpg",
            "https://image.tmdb.org/t/p/original/1RIfpWw71Q7PkyP3S2b6rGFT1E3.jpg"
        ]
    },
    "tokyo-ghoul": {
        title: "Tokyo Ghoul",
        tagline: "Unravel the world.",
        genre: "Horror/Action",
        year: 2014,
        rating: "7.8/10",
        summary: "A college student is turned into a half-ghoul after surviving a deadly attack. He must learn to navigate the hidden society of flesh-eating monsters.",
        poster: "https://www.dontpanicgames.com/wp-content/uploads/2025/04/tokyoghouldistrictbattle-home.jpg",
        banner: "https://image.tmdb.org/t/p/original/zF9eR5w6n56V8Bw2i3yvM-1Qj1.jpg",
        characters: [
            { name: "Ken Kaneki", desc: "The tragic half-ghoul.", img: "https://media.tenor.com/4z82K1_sXkYAAAAC/kaneki-ken-tokyo-ghoul.gif" },
            { name: "Touka Kirishima", desc: "Waitress at Anteiku.", img: "https://media.tenor.com/3N4p6vL3mXIAAAAC/touka-kirishima-tokyo-ghoul.gif" }
        ],
        gallery: [
            "https://image.tmdb.org/t/p/original/tC0w7qD0W8S646P4uYk2B4cDBx2.jpg",
            "https://image.tmdb.org/t/p/original/cT8kHOrEVR1kPq1oXvD2H60N1k2.jpg"
        ]
    }
};

// --- 2. Core Logic ---
document.addEventListener("DOMContentLoaded", () => {
    // Remove loading screen after slight delay
    setTimeout(() => {
        document.getElementById('loader').style.opacity = '0';
        setTimeout(() => document.getElementById('loader').style.display = 'none', 500);
        
        // Trigger scroll animations for items already in view
        initScrollAnimations();
    }, 800);

    // Routing Logic
    const gridContainer = document.getElementById('anime-grid');
    const detailsContainer = document.getElementById('anime-details-container');

    if (gridContainer) {
        renderHomePage(gridContainer);
    } else if (detailsContainer) {
        renderDetailsPage();
    }
});

// --- 3. Render Home Page ---
function renderHomePage(container) {
    Object.keys(animeData).forEach((key, index) => {
        const anime = animeData[key];
        const card = document.createElement('div');
        card.className = 'glass-card hidden';
        // Stagger entrance animation based on index
        card.style.transitionDelay = `${index * 0.1}s`;
        
        card.innerHTML = `
            <img src="${anime.poster}" alt="${anime.title}" class="card-img" loading="lazy">
            <div class="card-content">
                <h3 class="card-title">${anime.title}</h3>
                <p class="card-tagline">${anime.tagline}</p>
                <a href="details.html?anime=${key}" class="btn-gradient" style="text-align:center;">View Details</a>
            </div>
        `;
        container.appendChild(card);
    });
}

// --- 4. Render Details Page ---
function renderDetailsPage() {
    const params = new URLSearchParams(window.location.search);
    const animeId = params.get('anime');
    
    if (animeId && animeData[animeId]) {
        const anime = animeData[animeId];
        
        // Show container
        document.getElementById('anime-details-container').style.display = 'block';

        // Populate Hero
        document.getElementById('detail-banner').style.backgroundImage = `url('${anime.banner}')`;
        document.getElementById('detail-title').textContent = anime.title;
        document.getElementById('detail-genre').textContent = anime.genre;
        document.getElementById('detail-year').textContent = anime.year;
        document.getElementById('detail-rating').textContent = `⭐ ${anime.rating}`;
        
        // Populate Summary
        document.getElementById('detail-summary').textContent = anime.summary;

        // Populate Characters
        const charGrid = document.getElementById('character-grid');
        anime.characters.forEach(char => {
            const charCard = document.createElement('div');
            charCard.className = 'character-card';
            charCard.innerHTML = `
                <img src="${char.img}" alt="${char.name}" class="char-img">
                <div>
                    <h4 style="font-family:'Orbitron', sans-serif;">${char.name}</h4>
                    <p style="font-size: 0.85rem; color: var(--text-muted);">${char.desc}</p>
                </div>
            `;
            charGrid.appendChild(charCard);
        });

        // Populate Gallery
        const galleryGrid = document.getElementById('gallery-grid');
        anime.gallery.forEach(imgSrc => {
            const img = document.createElement('img');
            img.src = imgSrc;
            img.className = 'gallery-img';
            img.alt = `${anime.title} scene`;
            galleryGrid.appendChild(img);
        });

    } else {
        // Show error state if URL parameter is missing or invalid
        document.getElementById('error-container').style.display = 'block';
    }
}

// --- 5. Scroll Animations (Intersection Observer) ---
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
                // Optional: Stop observing once shown
                // observer.unobserve(entry.target); 
            }
        });
    }, { threshold: 0.1 });

    const hiddenElements = document.querySelectorAll('.hidden');
    hiddenElements.forEach((el) => observer.observe(el));
}