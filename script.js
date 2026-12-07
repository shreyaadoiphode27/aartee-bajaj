
/* BASIC RESET */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

html {
    scroll-behavior: smooth;
}

body {
    background-color: #F9F6F1;
    font-family: 'Lato', sans-serif;
    color: #3D3A36;
}

/* HEADER */
.header {
    width: 100%;
    min-height: 85px;
    padding: 12px 5%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    background-color: #F9F6F1;
    border-bottom: 1px solid #E9DFD2;
    position: sticky;
    top: 0;
    z-index: 1000;
}

/* LOGO */
.logo {
    display: flex;
    align-items: center;
    gap: 10px;
}

.logo-symbol {
    font-size: 37px;
    color: #B8975B;
}

.logo h2 {
    font-family: 'Cormorant Garamond', serif;
    font-size: 23px;
    font-weight: 700;
    letter-spacing: 1px;
}

.logo p {
    font-size: 10px;
    letter-spacing: 2px;
    text-align: center;
    margin-top: 3px;
}

/* NAVIGATION */
.navbar {
    display: flex;
    align-items: center;
    gap: 25px;
}

.navbar a {
    text-decoration: none;
    color: #3D3A36;
    font-size: 13px;
    transition: color 0.3s ease;
}

.navbar a:hover {
    color: #B8975B;
}

/* BOOK BUTTON */
.book-button {
    background-color: #B8975B;
    color: white;
    text-decoration: none;
    padding: 12px 23px;
    border-radius: 30px;
    font-size: 13px;
    transition: 0.3s ease;
}

.book-button:hover {
    background-color: #927344;
}

/* MOBILE MENU BUTTON */
.menu-toggle {
    display: none;
    border: none;
    background: none;
    font-size: 26px;
    color: #3D3A36;
    cursor: pointer;
}

/* RESPONSIVE HEADER */
@media (max-width: 900px) {

    .navbar {
        gap: 12px;
    }

    .navbar a {
        font-size: 11px;
    }

    .logo h2 {
        font-size: 18px;
    }

    .book-button {
        padding: 10px 14px;
    }
}

@media (max-width: 700px) {

    .header {
        min-height: 75px;
    }

    .menu-toggle {
        display: block;
    }

    .navbar {
        display: none;
        position: absolute;
        top: 75px;
        left: 0;
        width: 100%;
        background-color: #F9F6F1;
        flex-direction: column;
        padding: 25px;
        gap: 22px;
        box-shadow: 0 5px 10px rgba(0,0,0,0.08);
    }

    .navbar.active {
        display: flex;
    }

    .book-button {
        display: none;
    }
}


/* =========================
   HERO SECTION
========================= */

.hero {
    width: 100%;
    min-height: 570px;
    display: grid;
    grid-template-columns: 1fr 1fr;
    align-items: center;
    background: linear-gradient(
        110deg,
        #F9F6F1,
        #F0E6D9
    );
    overflow: hidden;
}

/* LEFT CONTENT */

.hero-content {
    padding: 65px 8% 65px 10%;
}

.hero-subtitle {
    font-size: 11px;
    line-height: 1.9;
    letter-spacing: 1.7px;
    color: #927344;
    font-weight: 600;
    margin-bottom: 23px;
}

.hero-content h1 {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(38px, 4.1vw, 61px);
    font-weight: 500;
    line-height: 1.05;
    color: #3D3A36;
    margin-bottom: 25px;
}

.hero-description {
    font-size: 14px;
    line-height: 1.9;
    color: #5D5750;
    max-width: 510px;
    margin-bottom: 25px;
}

.hero-location {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 13px;
    font-size: 12px;
    color: #514B44;
    margin-bottom: 28px;
}

.location-divider {
    color: #B8975B;
}

/* HERO BUTTONS */

.hero-buttons {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 13px;
    margin-bottom: 22px;
}

.primary-button,
.secondary-button {
    display: inline-block;
    padding: 14px 23px;
    border-radius: 30px;
    text-decoration: none;
    font-size: 13px;
    transition: all 0.3s ease;
}

.primary-button {
    background-color: #B8975B;
    color: white;
}

.primary-button:hover {
    background-color: #927344;
    transform: translateY(-2px);
}

.secondary-button {
    border: 1px solid #B8975B;
    color: #66553B;
    background-color: transparent;
}

.secondary-button:hover {
    background-color: #B8975B;
    color: white;
}

.hero-instagram {
    color: #927344;
    font-size: 12px;
    text-decoration: none;
}

/* RIGHT PHOTO AREA */


/* RIGHT PHOTO AREA */

.hero-image {
    width: 100%;
    height: 570px;
    padding: 22px 35px 22px 0;
    overflow: hidden;
}

.hero-image img {
    width: 100%;
    height: 100%;
    display: block;
    object-fit: cover;
    object-position: center 25%;
}


/* MOBILE HERO */

@media (max-width: 700px) {

    .hero {
        grid-template-columns: 1fr;
    }

    .hero-content {
        padding: 45px 7% 35px;
    }

    .hero-content h1 {
        font-size: 43px;
    }

    .hero-description {
        font-size: 13px;
    }

    .hero-image {
        height: 390px;
        padding: 0 20px 25px;
    }

    .hero-buttons {
        gap: 10px;
    }

    .primary-button,
    .secondary-button {
        padding: 13px 17px;
        font-size: 12px;
    }
}

/* =========================
   ABOUT AARTEE SECTION
========================= */

.about-section {
    display: grid;
    grid-template-columns: 28% 42% 30%;
    align-items: center;
    background-color: #F9F6F1;
    padding: 35px 4%;
    gap: 30px;
}

/* ABOUT IMAGE */

.about-image {
    width: 100%;
    height: 320px;
    overflow: hidden;
    border-radius: 3px;
}

.about-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center 25%;
}

/* ABOUT TEXT */

.about-content {
    padding: 15px 5px;
}

.section-label {
    color: #B8975B;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 2px;
    margin-bottom: 12px;
}

.about-content h2 {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(30px, 3vw, 43px);
    font-weight: 500;
    line-height: 1.05;
    color: #3D3A36;
    margin-bottom: 18px;
}

.about-content p:not(.section-label) {
    font-size: 12px;
    line-height: 1.8;
    color: #5D5750;
    margin-bottom: 12px;
}

/* QUOTATION */

.about-quote {
    border-left: 1px solid #D8C6A7;
    padding: 20px 10px 20px 30px;
    text-align: left;
}

.quote-symbol {
    font-family: 'Cormorant Garamond', serif;
    font-size: 55px;
    color: #B8975B;
    line-height: 0.8;
}

.about-quote blockquote {
    font-family: 'Cormorant Garamond', serif;
    font-size: 21px;
    font-style: italic;
    line-height: 1.35;
    color: #51483D;
}

.quote-decoration {
    font-size: 37px;
    color: #B8975B;
    text-align: center;
    margin-top: 15px;
}

/* ABOUT MOBILE RESPONSIVENESS */

@media (max-width: 900px) {

    .about-section {
        grid-template-columns: 1fr 1fr;
        gap: 25px;
    }

    .about-quote {
        grid-column: 1 / -1;
        border-left: none;
        border-top: 1px solid #D8C6A7;
        padding: 20px 10px;
        text-align: center;
    }

}

@media (max-width: 600px) {

    .about-section {
        grid-template-columns: 1fr;
        padding: 30px 7%;
        gap: 20px;
    }

    .about-image {
        height: 350px;
    }

    .about-content h2 {
        font-size: 36px;
    }

    .about-content p:not(.section-label) {
        font-size: 13px;
    }

    .about-quote {
        grid-column: auto;
    }

    .about-quote blockquote {
        font-size: 22px;
    }

}

/* =========================
   SERVICES SECTION
========================= */

.services-section {
    background-color: #F1E8DD;
    padding: 65px 5%;
    scroll-margin-top: 90px;
}

.services-heading {
    text-align: center;
    max-width: 750px;
    margin: 0 auto 40px;
}

.services-heading h2 {
    font-family: 'Cormorant Garamond', serif;
    font-size: 43px;
    font-weight: 500;
    color: #3D3A36;
    margin-bottom: 13px;
}

.services-heading > p:last-child {
    font-size: 14px;
    line-height: 1.8;
    color: #655D54;
}

/* SERVICE GRID */

.services-container {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 22px;
    max-width: 1450px;
    margin: auto;
}

/* SERVICE CARD */

.service-card {
    background-color: #FCFAF6;
    border: 1px solid #E6D9C8;
    border-radius: 13px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    box-shadow: 0 5px 18px rgba(82, 63, 39, 0.06);
    transition: transform 0.3s ease,
                box-shadow 0.3s ease;
}

.service-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 25px rgba(82, 63, 39, 0.12);
}

/* TEMPORARY VISUAL AREAS */

.service-visual {
    height: 175px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    color: #806B4D;
    text-align: center;
    gap: 10px;
}

.service-visual span {
    font-family: 'Cormorant Garamond', serif;
    font-size: 65px;
}

.service-visual p {
    font-size: 10px;
    letter-spacing: 2px;
    font-weight: 600;
}

.vastu-visual {
    background: linear-gradient(135deg, #E7D9C6, #D3BEA4);
}

.floor-visual {
    background: linear-gradient(135deg, #EDE4D8, #D5C5B0);
}

.remedial-visual {
    background: linear-gradient(135deg, #D9C9B1, #C1A982);
}

.astrology-visual {
    background: linear-gradient(135deg, #E8DDCE, #CDBB9E);
}

.coaching-visual {
    background: linear-gradient(135deg, #E9E0D4, #D0C2AC);
}

/* CARD CONTENT */

.service-card-content {
    padding: 23px 21px 22px;
    display: flex;
    flex-direction: column;
    flex: 1;
}

.service-number {
    color: #A18451;
    font-size: 10px;
    letter-spacing: 1.6px;
    font-weight: 700;
    margin-bottom: 12px;
}

.service-card-content h3 {
    font-family: 'Cormorant Garamond', serif;
    font-size: 27px;
    line-height: 1.08;
    font-weight: 600;
    color: #39352F;
    margin-bottom: 10px;
}

.service-card-content h4 {
    font-family: 'Cormorant Garamond', serif;
    font-size: 19px;
    line-height: 1.2;
    font-weight: 600;
    color: #806B4D;
    margin-bottom: 12px;
}

.service-card-content > p:not(.service-number) {
    font-size: 12px;
    line-height: 1.75;
    color: #655D54;
    margin-bottom: 15px;
}

.service-card-content h5 {
    font-size: 12px;
    color: #403B34;
    margin-bottom: 9px;
}

.service-card-content ul {
    padding-left: 17px;
    margin-bottom: 18px;
}

.service-card-content li {
    font-size: 11px;
    line-height: 1.65;
    color: #655D54;
    margin-bottom: 5px;
}

.service-card-content .service-note {
    font-size: 11px;
    font-style: italic;
    color: #8A7657;
}

/* INVESTMENT */

.service-investment {
    border-top: 1px solid #E6D9C8;
    padding-top: 16px;
    margin-top: auto;
    margin-bottom: 17px;
    display: flex;
    flex-direction: column;
    gap: 5px;
}

.service-investment span {
    color: #8A7657;
    font-size: 10px;
    letter-spacing: 1.5px;
}

.service-investment strong {
    font-family: 'Cormorant Garamond', serif;
    font-size: 23px;
    font-weight: 600;
    color: #39352F;
}

/* SERVICE BUTTON */

.service-button {
    display: block;
    text-align: center;
    text-decoration: none;
    color: white;
    background-color: #A88A53;
    padding: 12px 10px;
    border-radius: 25px;
    font-size: 11px;
    transition: 0.3s ease;
}

.service-button:hover {
    background-color: #80663C;
}

/* TABLET */

@media (max-width: 1000px) {

    .services-container {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

}

/* MOBILE */

@media (max-width: 600px) {

    .services-section {
        padding: 45px 6%;
    }

    .services-heading h2 {
        font-size: 35px;
    }

    .services-heading > p:last-child {
        font-size: 13px;
    }

    .services-container {
        grid-template-columns: 1fr;
        gap: 20px;
    }

    .service-visual {
        height: 190px;
    }

    .service-card-content {
        padding: 22px;
    }

}

/* =========================
   TESTIMONIALS SECTION
========================= */

.testimonials-section {
    padding: 65px 5%;
    background: linear-gradient(
        135deg,
        #F3E9DD,
        #F9F6F1
    );
    scroll-margin-top: 90px;
}

.testimonials-heading {
    text-align: center;
    max-width: 700px;
    margin: 0 auto 35px;
}

.testimonials-heading h2 {
    font-family: 'Cormorant Garamond', serif;
    font-size: 43px;
    font-weight: 500;
    color: #3D3A36;
    margin-bottom: 12px;
}

.testimonials-heading > p:last-child {
    font-size: 13px;
    line-height: 1.8;
    color: #655D54;
}

/* CAROUSEL */

.testimonial-wrapper {
    position: relative;
    max-width: 1150px;
    margin: auto;
    display: flex;
    align-items: center;
    gap: 15px;
}

.testimonial-track {
    display: flex;
    gap: 20px;
    overflow-x: auto;
    scroll-behavior: smooth;
    scrollbar-width: none;
    flex: 1;
    padding: 10px 3px 20px;
    scroll-snap-type: x mandatory;
}

.testimonial-track::-webkit-scrollbar {
    display: none;
}

/* TESTIMONIAL CARD */

.testimonial-card {
    flex: 0 0 calc((100% - 40px) / 3);
    min-height: 240px;
    padding: 25px;
    background-color: #FCFAF6;
    border: 1px solid #E9DDCD;
    border-radius: 15px;
    box-shadow: 0 5px 18px rgba(80, 62, 40, 0.06);
    scroll-snap-align: start;
    display: flex;
    flex-direction: column;
}

.testimonial-quote {
    font-family: 'Cormorant Garamond', serif;
    font-size: 55px;
    color: #B8975B;
    line-height: 0.8;
}

.testimonial-placeholder {
    font-family: 'Cormorant Garamond', serif;
    font-size: 20px;
    line-height: 1.4;
    color: #51483D;
    margin: 15px 0 20px;
}

.testimonial-author {
    margin-top: auto;
    display: flex;
    flex-direction: column;
    gap: 5px;
}

.testimonial-author strong {
    font-size: 12px;
    color: #403B34;
}

.testimonial-author span {
    font-size: 11px;
    color: #A18451;
}

/* ARROW BUTTONS */

.testimonial-arrow {
    width: 40px;
    height: 40px;
    flex-shrink: 0;
    border-radius: 50%;
    border: 1px solid #D8C6A7;
    background: #FCFAF6;
    color: #806B4D;
    font-size: 20px;
    cursor: pointer;
    transition: 0.3s;
}

.testimonial-arrow:hover {
    background: #B8975B;
    color: white;
}

/* DOTS */

.testimonial-dots {
    display: flex;
    justify-content: center;
    gap: 9px;
    margin-top: 15px;
}

.testimonial-dot {
    width: 9px;
    height: 9px;
    padding: 0;
    border: none;
    border-radius: 50%;
    background: #D6C5AA;
    cursor: pointer;
}

.testimonial-dot.active {
    background: #A18451;
}

/* TABLET */

@media (max-width: 900px) {

    .testimonial-card {
        flex-basis: calc((100% - 20px) / 2);
    }

}

/* MOBILE */

@media (max-width: 600px) {

    .testimonials-section {
        padding: 45px 5%;
    }

    .testimonials-heading h2 {
        font-size: 35px;
    }

    .testimonial-card {
        flex-basis: 100%;
        min-height: 220px;
    }

    .testimonial-wrapper {
        gap: 8px;
    }

    .testimonial-arrow {
        width: 32px;
        height: 32px;
        font-size: 17px;
    }

}


/* =========================
   INSTAGRAM SECTION
========================= */

.instagram-section {
    padding: 70px 6%;
    background-color: #F9F6F1;
    scroll-margin-top: 90px;
}

.instagram-heading {
    text-align: center;
    max-width: 720px;
    margin: 0 auto 38px;
}

.instagram-heading h2 {
    font-family: 'Cormorant Garamond', serif;
    font-size: 43px;
    font-weight: 500;
    color: #3D3A36;
    margin-bottom: 15px;
}

.instagram-heading > p:not(.section-label) {
    color: #655D54;
    font-size: 13px;
    line-height: 1.8;
    margin-bottom: 15px;
}

.instagram-handle {
    color: #A18451;
    text-decoration: none;
    font-size: 13px;
    font-weight: 600;
}

/* GALLERY GRID */

.instagram-gallery {
    max-width: 1100px;
    margin: auto;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 15px;
}

.instagram-item {
    position: relative;
    display: block;
    aspect-ratio: 1 / 1;
    overflow: hidden;
    background-color: #E8DDCE;
    text-decoration: none;
}

.instagram-item img {
    width: 100%;
    height: 100%;
    display: block;
    object-fit: cover;
    transition: transform 0.5s ease;
}

.instagram-item:hover img {
    transform: scale(1.06);
}

.instagram-item > span {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    padding: 14px;
    color: white;
    font-size: 12px;
    background: linear-gradient(transparent, rgba(0,0,0,0.5));
}

/* TEMPORARY CONTENT PANELS */

.instagram-placeholder {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 12px;
    color: #806B4D;
    background: linear-gradient(
        135deg,
        #E9DED0,
        #D4C2AA
    );
    transition: transform 0.5s ease;
}

.instagram-item:hover .instagram-placeholder {
    transform: scale(1.05);
}

.instagram-placeholder span {
    font-family: 'Cormorant Garamond', serif;
    font-size: 65px;
}

.instagram-placeholder p {
    font-size: 10px;
    letter-spacing: 1.5px;
    text-align: center;
    padding: 0 10px;
}

/* FOLLOW BUTTON */

.instagram-follow {
    text-align: center;
    margin-top: 35px;
}

.instagram-follow p {
    color: #655D54;
    font-size: 13px;
    margin-bottom: 17px;
}

.instagram-follow-button {
    display: inline-block;
    background-color: #B8975B;
    color: white;
    padding: 14px 27px;
    border-radius: 30px;
    text-decoration: none;
    font-size: 13px;
    transition: 0.3s ease;
}

.instagram-follow-button:hover {
    background-color: #927344;
    transform: translateY(-2px);
}

/* MOBILE */

@media (max-width: 600px) {

    .instagram-section {
        padding: 48px 5%;
    }

    .instagram-heading h2 {
        font-size: 35px;
    }

    .instagram-gallery {
        grid-template-columns: repeat(2, 1fr);
        gap: 9px;
    }

    .instagram-placeholder span {
        font-size: 48px;
    }

    .instagram-placeholder p {
        font-size: 8px;
    }

}

/* =========================
   FAQ SECTION
========================= */

.faq-section {
    padding: 70px 6%;
    background-color: #F1E8DD;
    scroll-margin-top: 90px;
}

.faq-heading {
    text-align: center;
    max-width: 700px;
    margin: 0 auto 35px;
}

.faq-heading h2 {
    font-family: 'Cormorant Garamond', serif;
    font-size: 43px;
    font-weight: 500;
    color: #3D3A36;
    margin-bottom: 12px;
}

.faq-heading > p:last-child {
    color: #655D54;
    font-size: 13px;
}

.faq-container {
    max-width: 850px;
    margin: auto;
}

.faq-item {
    border-bottom: 1px solid #D8C6A7;
}

.faq-question {
    width: 100%;
    padding: 21px 5px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 15px;
    border: none;
    background: transparent;
    color: #403B34;
    font-family: 'Lato', sans-serif;
    font-size: 14px;
    text-align: left;
    cursor: pointer;
}

.faq-question span {
    color: #A18451;
    font-size: 23px;
    flex-shrink: 0;
    transition: transform 0.3s ease;
}

.faq-answer {
    display: grid;
    grid-template-rows: 0fr;
    transition: grid-template-rows 0.3s ease;
}

.faq-answer p {
    overflow: hidden;
    color: #655D54;
    font-size: 13px;
    line-height: 1.8;
    padding: 0 30px 0 5px;
    margin: 0;
}

.faq-item.active .faq-answer {
    grid-template-rows: 1fr;
}

.faq-item.active .faq-answer p {
    padding-bottom: 20px;
}

.faq-item.active .faq-question span {
    transform: rotate(45deg);
}

@media (max-width: 600px) {

    .faq-section {
        padding: 45px 6%;
    }

    .faq-heading h2 {
        font-size: 35px;
    }

    .faq-question {
        font-size: 13px;
        line-height: 1.6;
    }

}

/* CONTACT & BOOKING SECTION */

.contact-section {
    padding: 100px 20px;
    background: #eee7dc;
    text-align: center;
}

.contact-content {
    max-width: 750px;
    margin: auto;
}

.contact-section .section-label {
    color: #a17b45;
    letter-spacing: 3px;
    font-size: 12px;
    margin-bottom: 20px;
}

.contact-section h2 {
    font-family: 'Cormorant Garamond', serif;
    font-size: 48px;
    font-weight: 500;
    line-height: 1.2;
    color: #40372e;
    margin-bottom: 25px;
}

.contact-section h2 span {
    display: block;
    color: #a17b45;
}

.contact-description {
    font-size: 16px;
    line-height: 1.8;
    color: #70665b;
    margin-bottom: 35px;
}

.contact-button {
    display: inline-block;
    padding: 16px 35px;
    background: #a17b45;
    color: white;
    text-decoration: none;
    letter-spacing: 1px;
    font-size: 14px;
    transition: 0.3s;
}

.contact-button:hover {
    background: #806039;
    transform: translateY(-3px);
}

.contact-note {
    margin-top: 20px;
    font-size: 13px;
    color: #80766b;
}

@media (max-width: 600px) {
    .contact-section {
        padding: 70px 20px;
    }

    .contact-section h2 {
        font-size: 36px;
    }
}

/* PREMIUM FOOTER */

.site-footer {
    background: #39332c;
    color: #f5eee4;
    padding: 65px 8% 20px;
}

.footer-content {
    display: grid;
    grid-template-columns: 2fr 1fr 1fr;
    gap: 50px;
    max-width: 1200px;
    margin: auto;
    padding-bottom: 45px;
}

.footer-brand h2 {
    font-family: 'Cormorant Garamond', serif;
    font-size: 35px;
    font-weight: 500;
    margin-bottom: 5px;
}

.footer-brand p {
    color: #d2b58b;
    margin-bottom: 15px;
}

.footer-brand span {
    font-size: 13px;
    color: #c9beb0;
}

.site-footer h3 {
    color: #d2b58b;
    font-size: 15px;
    margin-bottom: 20px;
}

.footer-links,
.footer-contact {
    display: flex;
    flex-direction: column;
    gap: 13px;
}

.footer-links a,
.footer-contact a {
    color: #e7ded2;
    text-decoration: none;
    font-size: 14px;
    transition: 0.3s;
}

.footer-links a:hover,
.footer-contact a:hover {
    color: #d2b58b;
}

.footer-bottom {
    border-top: 1px solid #62594e;
    padding-top: 20px;
    display: flex;
    justify-content: space-between;
    gap: 15px;
    font-size: 12px;
    color: #c9beb0;
}

@media (max-width: 700px) {
    .footer-content {
        grid-template-columns: 1fr;
        gap: 35px;
    }

    .footer-bottom {
        flex-direction: column;
        text-align: center;
    }
}
/* SERVICE IMAGES */

.service-image {
    width: 100%;
    height: 230px;
    overflow: hidden;
}

.service-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    transition: transform 0.5s ease;
}

.service-card:hover .service-image img {
    transform: scale(1.05);
}

/* CLIENT REVIEW SCREENSHOTS */

.testimonial-card {
    overflow: hidden;
    padding: 18px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.testimonial-review-image {
    width: 100%;
    height: 250px;
    object-fit: contain;
    object-position: center;
    display: block;
    border-radius: 6px;
    background: #f8f3ec;
}

.testimonial-label {
    font-size: 11px;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    color: #a88950;
    text-align: center;
    margin: 14px 0 0;
    font-weight: 600;
}

/* FIX INSTAGRAM GALLERY */

/* INSTAGRAM GALLERY */


/* INSTAGRAM GALLERY */

.instagram-section .instagram-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 18px;
    width: 100%;
    max-width: 1250px;
    margin: 40px auto;
}

.instagram-section .instagram-item {
    position: relative;
    display: block;
    width: 100%;
    aspect-ratio: 1 / 1;
    overflow: hidden;
    background: #e8dccb;
    text-decoration: none;
}

.instagram-section .instagram-item img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center;
    transition: transform 0.4s ease;
}

.instagram-section .instagram-item:hover img {
    transform: scale(1.04);
}

.instagram-section .instagram-item span {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    padding: 15px;
    color: white;
    background: linear-gradient(
        transparent,
        rgba(0, 0, 0, 0.6)
    );
    font-size: 13px;
    letter-spacing: 0.5px;
}

@media (max-width: 768px) {
    .instagram-section .instagram-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 12px;
    }
}

@media (max-width: 480px) {
    .instagram-section .instagram-grid {
        grid-template-columns: 1fr;
    }
}

/* ==========================================
   PREMIUM MOBILE RESPONSIVE DESIGN
   KEEP THIS AT THE VERY BOTTOM OF style.css
========================================== */

* {
    box-sizing: border-box;
}

html {
    width: 100%;
    overflow-x: clip;
    scroll-behavior: smooth;
}

body {
    width: 100%;
    max-width: 100%;
    margin: 0;
    overflow-x: clip;
}

/* IMAGES */

img {
    max-width: 100%;
    display: block;
}

/* HEADER */

.header {
    width: 100%;
    min-height: 76px;
    padding: 10px 6%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 15px;
}

.logo img {
    width: 115px;
    height: 58px;
    object-fit: contain;
}

.menu-toggle {
    display: none;
}

/* HERO SECTION */

.hero {
    width: 100%;
    min-height: auto;
    display: grid;
    grid-template-columns: 1.1fr 0.9fr;
    align-items: center;
    gap: 20px;
    padding: 55px 6%;
}

.hero-content {
    width: 100%;
    padding: 20px;
}

.hero-content h1 {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(42px, 5vw, 65px);
    line-height: 1.05;
    font-weight: 500;
}

.hero-description {
    max-width: 520px;
    font-size: 15px;
    line-height: 1.9;
}

.hero-image {
    width: 100%;
    max-width: 430px;
    height: 480px;
    margin: auto;
    position: relative;
    overflow: visible;
    border-radius: 48% 48% 8px 8px;
}

.hero-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center 25%;
    border-radius: inherit;
}

/* ABOUT SECTION */

.about-section {
    width: 100%;
    padding: 85px 7%;
    gap: 45px;
}

.about-image {
    width: 100%;
    max-width: 460px;
    height: 540px;
    margin: auto;
    overflow: hidden;
    border-radius: 220px 220px 8px 8px;
}

.about-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center 25%;
}

/* SERVICES */

.services-section {
    width: 100%;
    padding: 80px 6%;
}

.services-container {
    width: 100%;
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 25px;
}

.service-card {
    min-width: 0;
    overflow: hidden;
}

.service-image {
    width: 100%;
    height: 260px;
    overflow: hidden;
}

.service-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform .5s ease;
}

.service-card:hover .service-image img {
    transform: scale(1.04);
}

/* TABLET AND MOBILE */

@media (max-width: 820px) {

    /* HEADER */

    .header {
        min-height: 70px;
        padding: 8px 20px;
    }

    .logo img {
        width: 105px;
        height: 52px;
    }

    .menu-toggle {
        display: block;
        font-size: 27px;
        padding: 8px;
        border: none;
        background: transparent;
        color: #3D3A36;
        cursor: pointer;
    }

    .navbar {
        display: none;
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        width: 100%;
        background: #F9F6F1;
        padding: 22px 25px;
        flex-direction: column;
        align-items: center;
        gap: 20px;
        box-shadow: 0 12px 22px rgba(0,0,0,.08);
        z-index: 999;
    }

    .navbar.active {
        display: flex;
    }

    .navbar a {
        font-size: 15px;
        padding: 5px;
    }

    .book-button {
        display: none;
    }

    /* HERO */

    .hero {
        display: flex;
        flex-direction: column;
        align-items: stretch;
        gap: 25px;
        padding: 35px 22px 45px;
        min-height: auto;
    }

    .hero-content {
        width: 100%;
        padding: 10px 0;
        text-align: left;
    }

    .hero-subtitle {
        font-size: 9px;
        line-height: 1.8;
        letter-spacing: 1.2px;
        margin-bottom: 17px;
    }

    .hero-content h1 {
        font-size: clamp(38px, 9vw, 52px);
        line-height: 1.04;
        margin-bottom: 20px;
        letter-spacing: -.5px;
    }

    .hero-description {
        width: 100%;
        max-width: 100%;
        font-size: 14px;
        line-height: 1.8;
        margin-bottom: 20px;
    }

    .hero-location {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        font-size: 11px;
        margin-bottom: 22px;
    }

    .hero-buttons {
        display: flex;
        flex-direction: column;
        align-items: stretch;
        width: 100%;
        gap: 11px;
    }

    .primary-button,
    .secondary-button {
        width: 100%;
        text-align: center;
        padding: 15px 12px;
    }

    .hero-instagram {
        display: inline-block;
        margin-top: 18px;
    }

    .hero-image {
        width: 78%;
        max-width: 330px;
        height: 330px;
        min-height: 0;
        margin: 5px auto 10px;
        border-radius: 48% 48% 8px 8px;
    }

    .hero-image img {
        width: 100%;
        height: 100%;
        min-height: 0;
        object-fit: cover;
        object-position: center 25%;
    }

    /* ABOUT */

    .about-section {
        display: flex;
        flex-direction: column;
        padding: 65px 24px;
        gap: 30px;
    }

    .about-image {
        width: 85%;
        max-width: 340px;
        height: 390px;
        margin: 0 auto;
    }

    .about-content {
        width: 100%;
    }

    .about-content h2 {
        font-size: 39px;
        line-height: 1.1;
    }

    .about-content p {
        font-size: 14px;
        line-height: 1.85;
    }

    .about-quote {
        width: 100%;
        margin-top: 10px;
    }

    /* SERVICES */

    .services-section {
        padding: 65px 22px;
    }

    .services-heading {
        width: 100%;
        margin-bottom: 30px;
    }

    .services-heading h2 {
        font-size: 38px;
        line-height: 1.1;
    }

    .services-heading p {
        font-size: 14px;
        line-height: 1.8;
    }

    .services-container {
        display: grid;
        grid-template-columns: 1fr;
        gap: 25px;
    }

    .service-card {
        width: 100%;
    }

    .service-image {
        height: 270px;
    }

    /* TESTIMONIALS */

    .testimonials-section {
        padding: 60px 20px;
    }

    .testimonial-wrapper {
        width: 100%;
    }

    .testimonial-track {
        width: 100%;
        overflow-x: auto;
        scroll-snap-type: x mandatory;
        -webkit-overflow-scrolling: touch;
    }

    .testimonial-card {
        min-width: 100%;
        scroll-snap-align: start;
    }

    /* INSTAGRAM */

    .instagram-section {
        padding: 60px 20px;
    }

    .instagram-section .instagram-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 10px;
    }

    .instagram-item {
        min-width: 0;
    }

    /* FAQ */

    .faq-section {
        padding: 60px 20px;
    }

    .faq-container {
        width: 100%;
    }

    .faq-question {
        font-size: 14px;
        text-align: left;
    }

    .faq-answer {
        font-size: 13px;
        line-height: 1.8;
    }

    /* CONTACT */

    .contact-section {
        padding: 65px 22px;
    }

    .contact-section h2 {
        font-size: 38px;
        line-height: 1.1;
    }

    .contact-section p {
        font-size: 14px;
        line-height: 1.8;
    }

    /* FOOTER */

    footer {
        padding: 35px 20px;
        text-align: center;
    }
}

/* SMALL PHONES */

@media (max-width: 380px) {

    .hero {
        padding: 28px 18px 35px;
    }

    .hero-content h1 {
        font-size: 36px;
    }

    .hero-subtitle {
        font-size: 8px;
        letter-spacing: .9px;
    }

    .hero-image {
        width: 82%;
        height: 290px;
    }

    .about-image {
        height: 330px;
    }

    .services-heading h2,
    .contact-section h2 {
        font-size: 33px;
    }
}

/* ACCESSIBILITY */

@media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
        scroll-behavior: auto !important;
        animation-duration: .01ms !important;
        transition-duration: .01ms !important;
    }
}

/* =====================================
   MOBILE SERVICE CARD REFINEMENTS
===================================== */

@media (max-width: 820px) {

    /* SERVICE SECTION */
    .services-section {
        padding: 40px 18px;
    }

    .services-container {
        display: grid;
        grid-template-columns: 1fr;
        gap: 18px;
    }

    /* SMALLER SERVICE CARDS */
    .service-card {
        width: 100%;
        max-width: 420px;
        margin: 0 auto;
        border-radius: 12px;
        overflow: hidden;
    }

    /* REDUCE IMAGE HEIGHT */
    .service-card img {
        width: 100%;
        height: 190px;
        min-height: 0;
        object-fit: cover;
        object-position: center 15%;
        display: block;
    }

    .service-image {
        width: 100%;
        height: 190px;
        min-height: 0;
        overflow: hidden;
    }

    .service-image img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: center 12%;
    }

    /* REDUCE EMPTY IMAGE SPACE */
    .service-card .service-image:empty {
        display: none;
        height: 0;
    }

    /* CARD CONTENT */
    .service-card-content {
        padding: 17px 18px;
    }

    .service-card h3 {
        font-size: 23px;
        line-height: 1.2;
        margin: 8px 0;
    }

    .service-card p {
        font-size: 13px;
        line-height: 1.65;
    }

    /* PRICE AND SESSION CHARGES */
    .service-price,
    .service-card .price,
    .service-card .service-price,
    .service-card .pricing,
    .service-card .session-price {
        font-size: 12px;
        line-height: 1.4;
        font-weight: 500;
        margin-top: 8px;
        letter-spacing: 0.2px;
    }

    /* SERVICE NUMBER / LABEL */
    .service-card .service-number,
    .service-card .service-label {
        font-size: 10px;
        letter-spacing: 1.2px;
    }

    /* SERVICE BUTTON */
    .service-card a {
        font-size: 12px;
    }

    /* SMALLER SECTION HEADING */
    .services-heading h2 {
        font-size: 34px;
        line-height: 1.15;
    }

    .services-heading p {
        font-size: 13px;
        line-height: 1.7;
    }
}

/* SMALLER MOBILE SCREENS */

@media (max-width: 480px) {

    .service-card {
        max-width: 100%;
    }

    .service-image,
    .service-card img {
        height: 165px;
    }

    .service-image img {
        object-position: center 10%;
    }

    .service-card-content {
        padding: 14px 15px;
    }

    .service-card h3 {
        font-size: 21px;
    }

    .service-card p {
        font-size: 12px;
    }

    .service-price,
    .service-card .price,
    .service-card .service-price,
    .service-card .pricing,
    .service-card .session-price {
        font-size: 11px;
    }
}

/* =========================================
   COMPACT LUXURY SERVICE CARDS
   MOBILE + TABLET
========================================= */

@media screen and (max-width: 1100px) {

    /* Service section */
    .services-section {
        padding: 45px 16px !important;
    }

    .services-container {
        display: grid !important;
        grid-template-columns: 1fr !important;
        gap: 20px !important;
        justify-items: center;
        width: 100%;
    }

    /* Reduce overall card size */
    .service-card {
        width: 100% !important;
        max-width: 410px !important;
        margin: 0 auto !important;
        border-radius: 12px !important;
        overflow: hidden;
    }

    /* Smaller image area */
    .service-card img,
    .service-image img {
        width: 100% !important;
        height: 150px !important;
        min-height: 0 !important;
        object-fit: cover !important;
        object-position: center 25% !important;
    }

    .service-image {
        width: 100% !important;
        height: 150px !important;
        min-height: 0 !important;
        overflow: hidden;
    }

    /* Compact card content */
    .service-card-content,
    .service-content,
    .service-info {
        padding: 16px 17px !important;
    }

    /* Service title */
    .service-card h3 {
        font-size: 21px !important;
        line-height: 1.2 !important;
        margin: 8px 0 10px !important;
    }

    /* Description */
    .service-card p {
        font-size: 12px !important;
        line-height: 1.65 !important;
        margin-bottom: 10px !important;
    }

    /* Lists inside cards */
    .service-card ul {
        padding-left: 18px !important;
        margin: 8px 0 14px !important;
    }

    .service-card li {
        font-size: 12px !important;
        line-height: 1.5 !important;
        margin-bottom: 5px !important;
    }

    /* Investment label */
    .service-card .price-label,
    .service-card .investment-label {
        font-size: 9px !important;
        letter-spacing: 1.5px !important;
    }

    /* Prices and session charges */
    .service-card .price,
    .service-card .service-price,
    .service-card .session-price,
    .service-card .pricing {
        font-size: 17px !important;
        line-height: 1.3 !important;
        margin: 5px 0 12px !important;
    }

    /* Buttons */
    .service-card a {
        font-size: 11px !important;
        padding: 11px 14px !important;
    }
}

/* =========================================
   SMALL MOBILE PHONES
========================================= */

@media screen and (max-width: 480px) {

    .services-section {
        padding: 35px 14px !important;
    }

    .services-container {
        gap: 16px !important;
    }

    .service-card {
        max-width: 100% !important;
        border-radius: 10px !important;
    }

    .service-card img,
    .service-image img,
    .service-image {
        height: 125px !important;
        min-height: 0 !important;
    }

    .service-card-content,
    .service-content,
    .service-info {
        padding: 13px 14px !important;
    }

    .service-card h3 {
        font-size: 19px !important;
        margin: 6px 0 8px !important;
    }

    .service-card p,
    .service-card li {
        font-size: 11px !important;
        line-height: 1.55 !important;
    }

    .service-card li {
        margin-bottom: 4px !important;
    }

    .service-card .price,
    .service-card .service-price,
    .service-card .session-price,
    .service-card .pricing {
        font-size: 15px !important;
    }

    .service-card a {
        font-size: 10px !important;
        padding: 10px 12px !important;
    }
}

/* ==========================================
   TWO-COLUMN SERVICE CARDS ON MOBILE
========================================== */

@media screen and (max-width: 820px) {

    .services-section {
        padding: 35px 12px !important;
    }

    /* TWO CARDS SIDE BY SIDE */
    .services-container {
        display: grid !important;
        grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
        gap: 12px !important;
        width: 100% !important;
        align-items: stretch;
    }

    /* COMPACT CARD */
    .service-card {
        width: 100% !important;
        max-width: none !important;
        min-width: 0 !important;
        margin: 0 !important;
        border-radius: 10px !important;
        overflow: hidden;
        height: 100%;
    }

    /* SMALLER IMAGE */
    .service-card img,
    .service-image img {
        width: 100% !important;
        height: 110px !important;
        min-height: 0 !important;
        object-fit: cover !important;
        object-position: center 20% !important;
        display: block;
    }

    .service-image {
        width: 100% !important;
        height: 110px !important;
        min-height: 0 !important;
        overflow: hidden;
    }

    /* LESS SPACE INSIDE CARDS */
    .service-card-content,
    .service-content,
    .service-info {
        padding: 10px !important;
    }

    /* SERVICE NUMBER */
    .service-card .service-number,
    .service-card .service-label {
        font-size: 8px !important;
        letter-spacing: 1px !important;
    }

    /* TITLE */
    .service-card h3 {
        font-size: 16px !important;
        line-height: 1.2 !important;
        margin: 6px 0 !important;
    }

    /* SUBTITLE */
    .service-card h4 {
        font-size: 13px !important;
        line-height: 1.3 !important;
        margin: 5px 0 !important;
    }

    /* DESCRIPTION */
    .service-card p {
        font-size: 10px !important;
        line-height: 1.5 !important;
        margin: 6px 0 !important;
    }

    /* INCLUDED FEATURES */
    .service-card ul {
        padding-left: 13px !important;
        margin: 7px 0 !important;
    }

    .service-card li {
        font-size: 9px !important;
        line-height: 1.4 !important;
        margin-bottom: 4px !important;
    }

    /* PRICE LABEL */
    .service-card .price-label,
    .service-card .investment-label {
        font-size: 8px !important;
        letter-spacing: 1px !important;
    }

    /* PRICE */
    .service-card .price,
    .service-card .service-price,
    .service-card .session-price,
    .service-card .pricing {
        font-size: 14px !important;
        line-height: 1.3 !important;
        margin: 5px 0 9px !important;
    }

    /* BUTTON */
    .service-card a {
        display: block;
        width: 100% !important;
        padding: 9px 5px !important;
        font-size: 9px !important;
        text-align: center;
        white-space: normal;
        line-height: 1.3;
    }

    /* SECTION HEADING */
    .services-heading h2 {
        font-size: 32px !important;
    }

    .services-heading p {
        font-size: 12px !important;
        line-height: 1.6 !important;
    }
}

/* VERY SMALL PHONES */

@media screen and (max-width: 380px) {

    .services-container {
        grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
        gap: 9px !important;
    }

    .service-image,
    .service-card img {
        height: 95px !important;
    }

    .service-card-content,
    .service-content,
    .service-info {
        padding: 8px !important;
    }

    .service-card h3 {
        font-size: 14px !important;
    }

    .service-card p,
    .service-card li {
        font-size: 9px !important;
    }

    .service-card .price,
    .service-card .service-price,
    .service-card .session-price,
    .service-card .pricing {
        font-size: 12px !important;
    }
}

/* ==========================================
   LUXURY INSTAGRAM GALLERY
========================================== */

.instagram-section {
    padding: 75px 7%;
    background: #F9F6F1;
    overflow: hidden;
}

.instagram-section .instagram-heading {
    text-align: center;
    max-width: 650px;
    margin: 0 auto 35px;
}

.instagram-section .instagram-heading h2 {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(32px, 4vw, 46px);
    font-weight: 500;
    color: #3D3A36;
    margin-bottom: 12px;
}

.instagram-section .instagram-heading p {
    font-size: 14px;
    line-height: 1.8;
    color: #77716A;
}

/* GALLERY GRID */

.instagram-section .instagram-grid {
    width: 100%;
    max-width: 950px;
    margin: 0 auto;
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 17px;
}

/* INDIVIDUAL IMAGE TILES */

.instagram-section .instagram-grid a {
    position: relative;
    display: block;
    width: 100%;
    aspect-ratio: 1 / 1;
    overflow: hidden;
    border-radius: 10px;
    background: #EDE5D9;
    border: 1px solid rgba(184, 151, 91, 0.22);
    text-decoration: none;
    transition: transform .35s ease,
                box-shadow .35s ease;
}

/* SHOW THE COMPLETE IMAGE */

.instagram-section .instagram-grid img {
    width: 100%;
    height: 100%;
    display: block;
    object-fit: contain;
    object-position: center;
    background: #EDE5D9;
    transition: transform .4s ease;
}

/* SUBTLE LUXURY HOVER */

.instagram-section .instagram-grid a:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 25px rgba(61, 58, 54, 0.12);
}

.instagram-section .instagram-grid a:hover img {
    transform: scale(1.025);
}

/* MOBILE GALLERY */

@media (max-width: 700px) {

    .instagram-section {
        padding: 50px 17px;
    }

    .instagram-section .instagram-heading {
        margin-bottom: 25px;
    }

    .instagram-section .instagram-heading h2 {
        font-size: 34px;
        line-height: 1.15;
    }

    .instagram-section .instagram-heading p {
        font-size: 12px;
        line-height: 1.7;
    }

    .instagram-section .instagram-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 11px;
        max-width: 440px;
    }

    .instagram-section .instagram-grid a {
        aspect-ratio: 1 / 1;
        border-radius: 8px;
    }

    .instagram-section .instagram-grid img {
        object-fit: contain;
    }
}

/* EXTRA SMALL PHONES */

@media (max-width: 360px) {

    .instagram-section {
        padding: 40px 12px;
    }

    .instagram-section .instagram-grid {
        gap: 8px;
    }
}

/* ACCESSIBILITY */

@media (prefers-reduced-motion: reduce) {
    .instagram-section .instagram-grid a,
    .instagram-section .instagram-grid img {
        transition: none;
    }
}
/* REMOVE EMPTY INSTAGRAM GALLERY SPACE */

.instagram-section {
    padding-bottom: 45px !important;
}

.instagram-section .instagram-grid {
    height: auto !important;
    min-height: 0 !important;
    align-items: start !important;
    grid-auto-rows: auto !important;
}

.instagram-section .instagram-grid > * {
    min-height: 0 !important;
    height: auto !important;
    aspect-ratio: 1 / 1;
    max-height: 220px;
    overflow: hidden;
}

.instagram-section .instagram-grid img {
    width: 100%;
    height: 100%;
    object-fit: contain;
}

/* MOBILE */

@media (max-width: 700px) {
    .instagram-section .instagram-grid > * {
        max-height: 160px;
    }

    .instagram-section {
        padding-bottom: 35px !important;
    }
}

/* ======================================
   INSTAGRAM LUXURY GALLERY - FINAL FIX
====================================== */

.instagram-section {
    padding: 65px 6% !important;
    background: #F9F6F1;
    overflow: hidden;
}

.instagram-section .instagram-grid {
    display: grid !important;
    grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
    gap: 16px !important;
    width: 100%;
    max-width: 900px;
    margin: 35px auto !important;
    height: auto !important;
    min-height: 0 !important;
    grid-auto-rows: auto !important;
}

.instagram-section .instagram-item {
    position: relative;
    display: block;
    width: 100%;
    aspect-ratio: 1 / 1;
    height: auto !important;
    min-height: 0 !important;
    max-height: none !important;
    overflow: hidden;
    border-radius: 9px;
    background: #EDE5D9;
    text-decoration: none;
}

.instagram-section .instagram-item img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: contain;
    object-position: center;
    background: #EDE5D9;
    transition: transform .4s ease;
}

.instagram-section .instagram-item:hover img {
    transform: scale(1.03);
}

.instagram-section .instagram-item span,
.instagram-section .instagram-item p {
    position: absolute;
    z-index: 2;
}

.instagram-section .instagram-item p {
    bottom: 8px;
    left: 10px;
    right: 10px;
    color: white;
    font-size: 10px;
    letter-spacing: 1px;
    text-shadow: 0 1px 5px rgba(0,0,0,.5);
}

/* FOLLOW AREA */

.instagram-section .instagram-follow {
    width: 100%;
    height: auto !important;
    min-height: 0 !important;
    margin: 25px auto 0 !important;
    padding: 15px 10px !important;
    text-align: center;
    background: transparent !important;
}

/* MOBILE */

@media (max-width: 700px) {

    .instagram-section {
        padding: 45px 16px !important;
    }

    .instagram-section .instagram-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
        gap: 11px !important;
        max-width: 440px;
        margin: 25px auto !important;
    }

    .instagram-section .instagram-item {
        aspect-ratio: 1 / 1;
    }

    .instagram-section .instagram-item p {
        font-size: 8px;
        bottom: 5px;
        left: 6px;
    }

    .instagram-section .instagram-follow {
        margin-top: 15px !important;
        padding: 10px 5px !important;
    }
}

/* =========================================
   PREMIUM EDITORIAL HOMEPAGE HERO
========================================= */

.hero {
    width: 100%;
    min-height: auto;
    display: grid;
    grid-template-columns: minmax(0, 1.1fr) minmax(300px, 0.9fr);
    align-items: center;
    gap: 35px;
    padding: 65px 7%;
    background: linear-gradient(
        120deg,
        #F9F6F1 0%,
        #F3EADF 100%
    );
    overflow: hidden;
}

/* HERO TEXT */

.hero-content {
    width: 100%;
    max-width: 650px;
    padding: 15px 0;
}

.hero-subtitle {
    font-size: 10px;
    line-height: 1.9;
    letter-spacing: 1.7px;
    color: #A18451;
    font-weight: 700;
    margin-bottom: 20px;
}

.hero-content h1 {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(42px, 4.5vw, 65px);
    line-height: 1.04;
    font-weight: 500;
    color: #3D3A36;
    margin-bottom: 22px;
}

.hero-description {
    max-width: 550px;
    font-size: 14px;
    line-height: 1.85;
    color: #655D54;
    margin-bottom: 22px;
}

.hero-location {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 10px;
    font-size: 12px;
    color: #746653;
    margin-bottom: 24px;
}

/* CTA BUTTONS */

.hero-buttons {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-bottom: 17px;
}

.primary-button,
.secondary-button {
    display: inline-flex;
    justify-content: center;
    align-items: center;
    min-height: 46px;
    padding: 12px 22px;
    border-radius: 30px;
    font-size: 12px;
    text-decoration: none;
    transition: all .3s ease;
}

.primary-button {
    background: #B8975B;
    color: white;
}

.primary-button:hover {
    background: #927344;
    transform: translateY(-2px);
}

.secondary-button {
    border: 1px solid #B8975B;
    color: #66553B;
}

.secondary-button:hover {
    background: #B8975B;
    color: white;
}

.hero-instagram {
    display: inline-block;
    color: #927344;
    font-size: 12px;
    text-decoration: none;
}

/* HERO PORTRAIT */

.hero-image {
    width: 100%;
    max-width: 470px;
    aspect-ratio: 4 / 5;
    height: auto;
    margin: 0 auto;
    padding: 7px;
    overflow: hidden;
    background: #E9DFD1;
    border: 1px solid rgba(184, 151, 91, .4);
    border-radius: 18px;
    box-shadow: 0 18px 45px rgba(61, 58, 54, .12);
}

.hero-image img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: contain;
    object-position: center;
    border-radius: 13px;
    background: #EDE5D9;
}

/* =========================================
   ABOUT SECTION WITHOUT SECOND PHOTO
========================================= */

.about-section {
    width: 100%;
    display: grid;
    grid-template-columns: minmax(0, 1.4fr) minmax(240px, .8fr);
    align-items: center;
    gap: 45px;
    padding: 75px 9%;
    background: #F9F6F1;
}

.about-content {
    width: 100%;
    padding: 0;
}

.about-content h2 {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(34px, 3.5vw, 46px);
    line-height: 1.08;
    font-weight: 500;
    margin-bottom: 20px;
}

.about-content p:not(.section-label) {
    font-size: 13px;
    line-height: 1.85;
    margin-bottom: 14px;
}

.about-quote {
    border-left: 1px solid #D8C6A7;
    padding: 25px 10px 25px 28px;
    text-align: left;
}

.about-quote blockquote {
    font-family: 'Cormorant Garamond', serif;
    font-size: 25px;
    line-height: 1.4;
    font-style: italic;
    color: #51483D;
}

/* =========================================
   TABLET
========================================= */

@media (max-width: 900px) {

    .hero {
        grid-template-columns: minmax(0, 1fr) minmax(250px, .8fr);
        gap: 22px;
        padding: 45px 5%;
    }

    .hero-content h1 {
        font-size: 46px;
    }

    .hero-description {
        font-size: 13px;
    }

    .hero-image {
        max-width: 350px;
    }

    .about-section {
        gap: 25px;
        padding: 55px 6%;
    }

}

/* =========================================
   MOBILE — EDITORIAL STACKED LAYOUT
========================================= */

@media (max-width: 700px) {

    .hero {
        display: flex;
        flex-direction: column;
        align-items: stretch;
        gap: 25px;
        width: 100%;
        padding: 35px 21px 40px;
        overflow: hidden;
    }

    .hero-content {
        width: 100%;
        max-width: 100%;
        padding: 0;
        text-align: left;
    }

    .hero-subtitle {
        font-size: 9px;
        letter-spacing: 1.2px;
        line-height: 1.8;
        margin-bottom: 16px;
    }

    .hero-content h1 {
        font-size: clamp(38px, 9vw, 48px);
        line-height: 1.06;
        margin-bottom: 18px;
    }

    .hero-description {
        width: 100%;
        max-width: 100%;
        font-size: 13px;
        line-height: 1.8;
        margin-bottom: 19px;
    }

    .hero-location {
        font-size: 11px;
        gap: 8px;
        margin-bottom: 20px;
    }

    .hero-buttons {
        display: flex;
        flex-direction: column;
        align-items: stretch;
        width: 100%;
        gap: 10px;
        margin-bottom: 15px;
    }

    .primary-button,
    .secondary-button {
        width: 100%;
        min-height: 45px;
        padding: 12px 15px;
        font-size: 12px;
        text-align: center;
    }

    .hero-instagram {
        font-size: 11px;
        margin-bottom: 3px;
    }

    /* IMAGE AFTER INTRODUCTION AND BUTTONS */

    .hero-image {
        width: 86%;
        max-width: 340px;
        aspect-ratio: 4 / 5;
        height: auto;
        margin: 0 auto;
        padding: 6px;
        border-radius: 15px;
    }

    .hero-image img {
        width: 100%;
        height: 100%;
        object-fit: contain;
        border-radius: 11px;
    }

    /* ABOUT TEXT AND QUOTE */

    .about-section {
        display: flex;
        flex-direction: column;
        align-items: stretch;
        gap: 22px;
        padding: 50px 23px;
    }

    .about-content {
        width: 100%;
    }

    .about-content h2 {
        font-size: 37px;
    }

    .about-content p:not(.section-label) {
        font-size: 13px;
        line-height: 1.8;
    }

    .about-quote {
        width: 100%;
        border-left: none;
        border-top: 1px solid #D8C6A7;
        padding: 22px 5px 10px;
        text-align: center;
    }

    .about-quote blockquote {
        font-size: 23px;
    }

}

/* =========================================
   EXTRA SMALL PHONES
========================================= */

@media (max-width: 380px) {

    .hero {
        padding: 28px 17px 32px;
        gap: 21px;
    }

    .hero-content h1 {
        font-size: 36px;
    }

    .hero-subtitle {
        font-size: 8px;
        letter-spacing: 1px;
    }

    .hero-image {
        width: 90%;
        max-width: 300px;
    }

    .about-section {
        padding: 40px 18px;
    }

}
.hero-eyebrow {
  font-size: 12px;
  font-weight: 650;
  line-height: 1.9;
  letter-spacing: 1.3px;
  color: #94764B;
  text-transform: uppercase;
  margin-bottom: 22px;
}

@media (max-width: 600px) {
  .hero-eyebrow {
    font-size: 10.5px;
    letter-spacing: 1px;
    line-height: 1.9;
    margin-bottom: 18px;
  }
}
.header {
  min-height: 90px;
  padding: 12px 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #FAF8F3;
}

.header-logo {
  width: 85px;
  height: 70px;
  object-fit: contain;
  object-position: center;
}

@media (max-width: 600px) {
  .header {
    min-height: 82px;
    padding: 10px 18px;
  }

  .header-logo {
    width: 78px;
    height: 65px;
  }
}

/* =========================================
   PREMIUM MOBILE HEADER & LOGO FIX
========================================= */

@media screen and (max-width: 700px) {

    /* HEADER */
    .header {
        width: 100%;
        min-height: 88px !important;
        height: auto !important;
        padding: 6px 16px !important;

        display: flex !important;
        flex-direction: row !important;
        align-items: center !important;
        justify-content: space-between !important;

        gap: 10px;
        background: #FBF8F2 !important;
        box-sizing: border-box;
    }

    /* LOGO CONTAINER */
    .header .logo {
        display: flex !important;
        align-items: center !important;
        justify-content: flex-start !important;

        flex: 0 0 auto !important;
        flex-shrink: 0 !important;

        width: auto !important;
        height: 75px !important;
        margin: 0 !important;
        padding: 0 !important;
    }

    /* LOGO LINK */
    .header .logo a {
        display: flex !important;
        align-items: center !important;
        justify-content: flex-start !important;

        width: 120px !important;
        height: 75px !important;
        padding: 0 !important;
        margin: 0 !important;
    }

    /* ORIGINAL HIGH-RESOLUTION LOGO */
    .header .logo img {
        display: block !important;

        width: 120px !important;
        height: 75px !important;

        max-width: none !important;
        max-height: none !important;

        object-fit: contain !important;
        object-position: left center !important;

        flex-shrink: 0 !important;
        margin: 0 !important;
        padding: 0 !important;

        border: none !important;
        background: transparent !important;
    }

    /* HAMBURGER MENU */
    .header .menu-toggle {
        display: inline-flex !important;
        align-items: center !important;
        justify-content: center !important;

        width: 42px !important;
        height: 42px !important;
        min-width: 42px !important;

        margin-left: auto !important;
        padding: 0 !important;

        font-size: 25px !important;
        line-height: 1 !important;
        color: #51483D !important;

        background: transparent !important;
        border: none !important;
        cursor: pointer;
    }

    /* HIDE DESKTOP NAVIGATION ELEMENTS */
    .header .book-button {
        display: none !important;
    }

    /* NAVIGATION DROPDOWN */
    .header .navbar {
        top: 88px !important;
    }

}

/* SMALLER MOBILE SCREENS */

@media screen and (max-width: 360px) {

    .header {
        padding-left: 12px !important;
        padding-right: 12px !important;
    }

    .header .logo a,
    .header .logo img {
        width: 115px !important;
    }

}
/* Card Grid */
.services-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 16px;
}

/* Card */
.service-card {
    width: 100%;
    overflow: hidden;
    border-radius: 14px;
}

/* Complete Image - No Cropping */
.service-card img {
    width: 100%;
    height: auto;
    display: block;
    object-fit: contain;
    object-position: center;
}

/* Mobile Responsive */
@media (max-width: 600px) {
    .services-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 10px;
    }

    .service-card {
        border-radius: 10px;
    }

    .service-card img {
        width: 100%;
        height: auto;
        object-fit: contain;
    }
}
/* FORCE FULL IMAGE VISIBILITY */
.service-card .card-image img {
    width: 100% !important;
    height: auto !important;
    max-height: none !important;
    aspect-ratio: auto !important;
    object-fit: contain !important;
    object-position: center center !important;
    display: block !important;
}

/* Remove fixed image container height */
.service-card .card-image {
    height: auto !important;
    min-height: 0 !important;
    aspect-ratio: auto !important;
    overflow: visible !important;
}
/* SERVICES GRID */
.services-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 20px;
    align-items: stretch;
}

/* SERVICE CARD */
.service-card {
    display: flex;
    flex-direction: column;
    min-width: 0;
    border-radius: 14px;
    overflow: hidden;
    height: 100%;
}

/* IMAGE */
.service-card img {
    width: 100%;
    height: 190px;
    object-fit: cover;
    object-position: center 35%;
    display: block;
}

/* CARD CONTENT */
.service-card-content {
    padding: 16px;
    display: flex;
    flex-direction: column;
    flex: 1;
}

/* MOBILE */
@media (max-width: 600px) {
    .services-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 10px;
    }

    .service-card img {
        height: 125px;
    }

    .service-card-content {
        padding: 10px;
    }

    .service-card h3 {
        font-size: 16px;
    }

    .service-card p,
    .service-card li {
        font-size: 11px;
        line-height: 1.5;
    }
}
/* SERVICES GRID */
.services-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 22px;
    align-items: stretch;
}

/* ALL CARDS */
.service-card {
    display: flex;
    flex-direction: column;
    height: 100%;
    min-width: 0;
    overflow: hidden;
    border-radius: 14px;
    background: #fff;
}

/* UNIFORM IMAGE AREA */
.service-card .service-image {
    width: 100%;
    aspect-ratio: 4 / 3;
    background: #f5f2ed;
    display: flex;
    justify-content: center;
    align-items: center;
    overflow: hidden;
    flex-shrink: 0;
}

/* SHOW COMPLETE IMAGE */
.service-card .service-image img {
    width: 100%;
    height: 100%;
    object-fit: contain !important;
    object-position: center;
    display: block;
}

/* CARD CONTENT */
.service-card .service-content {
    padding: 18px;
    display: flex;
    flex-direction: column;
    flex: 1;
}

/* INVESTMENT AND BUTTON ALIGNMENT */
.service-card .service-investment {
    margin-top: auto;
    padding-top: 18px;
}

.service-card button,
.service-card .enquire-btn {
    width: 100%;
}

/* TABLET AND MOBILE */
@media (max-width: 768px) {
    .services-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 12px;
    }

    .service-card .service-content {
        padding: 12px;
    }

    .service-card .service-image {
        aspect-ratio: 4 / 3;
    }
}

/* SMALL MOBILE */
@media (max-width: 420px) {
    .services-grid {
        grid-template-columns: 1fr;
        gap: 16px;
    }
}
/* =================================
   SERVICES SECTION - FINAL LAYOUT
================================= */

.services-container {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 22px;
    align-items: stretch;
    width: 100%;
}

/* EQUAL HEIGHT CARDS */
.service-card {
    display: flex;
    flex-direction: column;
    height: 100%;
    min-width: 0;
    overflow: hidden;
    border-radius: 14px;
    box-sizing: border-box;
}

/* SAME IMAGE SIZE IN EVERY CARD */
.service-image {
    width: 100%;
    height: clamp(140px, 24vw, 190px);
    flex-shrink: 0;
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #f7f5f1;
}

.service-image img {
    width: 100%;
    height: 100%;
    object-fit: cover !important;
    object-position: center 35%;
    display: block;
}

/* CONTENT ALIGNMENT */
.service-card-content {
    display: flex;
    flex-direction: column;
    flex: 1;
    padding: 18px;
    box-sizing: border-box;
}

.service-details {
    margin-bottom: 10px;
}

.service-details summary {
    color: #806B4D;
    cursor: pointer;
    font-size: 12px;
    font-weight: 600;
}

.service-details[open] summary {
    margin-bottom: 10px;
}

/* KEEP INVESTMENT AT SAME LEVEL */
.service-investment {
    margin-top: auto;
    padding-top: 20px;
}

/* BUTTON ALIGNMENT */
.service-button {
    display: block;
    width: 100%;
    text-align: center;
    margin-top: 12px;
    box-sizing: border-box;
}

/* TABLET AND MOBILE */
@media (max-width: 768px) {
    .services-container {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 12px;
    }

    .service-image {
        height: clamp(95px, 22vw, 135px);
    }

    .service-card-content {
        padding: 12px;
    }

    .service-number {
        font-size: 9px;
        margin-bottom: 7px;
    }

    .service-card h3 {
        font-size: 17px;
        line-height: 1.15;
        margin-bottom: 9px;
    }

    .service-details {
        margin-bottom: 6px;
    }

    .service-details summary {
        font-size: 11px;
    }

    .service-investment {
        margin-top: 8px;
        margin-bottom: 10px;
        padding-top: 10px;
    }

    .service-investment strong {
        font-size: 18px;
    }

    .service-button {
        font-size: 10px;
        line-height: 1.3;
        padding: 9px 6px;
        margin-top: 0;
    }
}

@media (max-width: 1000px) {
    .services-container {
        align-items: start;
    }

    .service-card {
        height: auto;
    }
}

/* VERY SMALL PHONES */
@media (max-width: 380px) {
    .services-container {
        grid-template-columns: 1fr;
    }
}

.testimonial-review-image {
    width: 100%;
    height: 220px;
    object-fit: contain;
    border-radius: 12px;
    display: block;
    background: #f8f6f2;
}

/* ==========================================
   ABOUT SECTION - LUXURY TEXT LAYOUT
========================================== */

.about-section {
    display: flex !important;
    flex-direction: column !important;
    align-items: center !important;
    width: 100% !important;
    max-width: 100% !important;
    gap: 0 !important;
    padding: 80px 8% !important;
    margin: 0 auto !important;
    box-sizing: border-box !important;
    background: #F9F6F1;
}

/* ABOUT TEXT */

.about-content {
    display: block !important;
    width: 100% !important;
    max-width: 850px !important;
    margin: 0 auto !important;
    padding: 0 !important;
}

.about-content h2 {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(40px, 5vw, 58px);
    line-height: 1.08;
    font-weight: 500;
    color: #3D3A36;
    margin: 15px 0 25px;
}

.about-content p:not(.section-label) {
    font-size: 14px;
    line-height: 1.9;
    color: #655D54;
    margin: 0 0 18px;
}

/* PERSONAL QUOTE */

.about-quote {
    position: relative;
    width: 100% !important;
    max-width: 850px !important;
    margin: 25px auto 0 !important;
    padding: 25px 30px !important;
    box-sizing: border-box;
    text-align: center;
    background: #F1E8DD;
    border: 1px solid rgba(184, 151, 91, 0.25);
    border-radius: 8px;
}

.quote-symbol {
    display: block;
    font-family: 'Cormorant Garamond', serif;
    font-size: 45px;
    line-height: 1;
    color: #B8975B;
}

.about-quote blockquote {
    font-family: 'Cormorant Garamond', serif;
    font-size: 25px;
    line-height: 1.45;
    font-style: italic;
    font-weight: 500;
    color: #51483D;
    margin: 5px 0 12px;
}

.quote-decoration {
    color: #B8975B;
    font-size: 18px;
}

/* MOBILE RESPONSIVE */

@media (max-width: 700px) {

    .about-section {
        padding: 48px 21px !important;
        gap: 0 !important;
    }

    .about-content {
        max-width: 100% !important;
    }

    .about-content h2 {
        font-size: 37px;
        line-height: 1.12;
        margin: 12px 0 20px;
    }

    .about-content p:not(.section-label) {
        font-size: 13px;
        line-height: 1.85;
        margin-bottom: 15px;
    }

    .about-quote {
        margin-top: 18px !important;
        padding: 20px 16px !important;
    }

    .about-quote blockquote {
        font-size: 22px;
        line-height: 1.4;
    }

    .quote-symbol {
        font-size: 38px;
    }
}

/* SMALL PHONES */

@media (max-width: 380px) {

    .about-section {
        padding: 40px 17px !important;
    }

    .about-content h2 {
        font-size: 34px;
    }

    .about-quote blockquote {
        font-size: 20px;
    }
}


/* =========================================
   TESTIMONIALS - 2 VIDEOS + 1 IMAGE
========================================= */

.testimonial-card {
    flex: 0 0 100%;
    min-width: 0;
    overflow: hidden;
    background: #FCFAF6;
    border: 1px solid rgba(184, 151, 91, .25);
    border-radius: 12px;
    box-shadow: 0 8px 25px rgba(70, 55, 35, .06);
}

/* BOTH VIDEOS AND THIRD IMAGE */

.testimonial-video,
.testimonial-review-image {
    display: block;
    width: 100%;
    height: 320px;
    max-height: 320px;
    object-fit: contain;
    object-position: center;
    background: #25221F;
}

/* CLIENT LABEL */

.testimonial-label {
    text-align: center;
    padding: 14px 8px;
    margin: 0;
    color: #A18451;
    font-size: 10px;
    letter-spacing: 1.5px;
}

/* MOBILE */

@media (max-width: 700px) {

    .testimonial-video,
    .testimonial-review-image {
        height: 230px;
        max-height: 230px;
        object-fit: contain;
    }

    .testimonial-label {
        padding: 11px 6px;
        font-size: 9px;
        letter-spacing: 1px;
    }
}

/* SMALL MOBILE */

@media (max-width: 380px) {

    .testimonial-video,
    .testimonial-review-image {
        height: 205px;
        max-height: 205px;
    }
}
/* =================================
   PREMIUM HEADER LOGO SIZE
================================= */

header {
    min-height: 110px;
}

.logo {
    display: flex;
    align-items: center;
    justify-content: flex-start;
    flex-shrink: 0;
}

.logo a {
    display: flex;
    align-items: center;
}

.logo img.logo-img {
    display: block;
    width: 150px !important;
    height: 90px !important;
    max-width: none !important;
    max-height: none !important;
    object-fit: contain;
    object-position: left center;
}

/* MOBILE LOGO */

@media (max-width: 768px) {

    header {
        min-height: 90px;
        padding: 8px 16px;
    }

    .logo img.logo-img {
        width: 125px !important;
        height: 75px !important;
    }
}

/* SMALL MOBILE */

@media (max-width: 380px) {

    .logo img.logo-img {
        width: 115px !important;
        height: 70px !important;
    }
}

/* =====================================
   INSTAGRAM GALLERY - COMPACT LUXURY
===================================== */

.instagram-section {
    overflow: hidden;
    padding-left: 20px;
    padding-right: 20px;
}

.instagram-section .instagram-grid {
    width: 100%;
    max-width: 1050px;
    margin: 35px auto;
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 18px;
}

/* CARD */

.instagram-section .instagram-grid .instagram-item {
    position: relative !important;
    display: block !important;
    width: 100% !important;
    min-width: 0;
    aspect-ratio: 1.15 / 1;
    overflow: hidden !important;
    border-radius: 12px;
    background: #E9DFD1;
    text-decoration: none !important;
    box-shadow: 0 5px 18px rgba(70, 55, 35, 0.08);
}

/* IMAGE */

.instagram-section .instagram-grid .instagram-item img {
    position: absolute;
    inset: 0;
    display: block;
    width: 100% !important;
    height: 100% !important;
    object-fit: cover;
    object-position: center;
    transition: transform 0.5s ease;
}

/* CAPTION AREA */

.instagram-section .instagram-grid .instagram-overlay {
    position: absolute !important;
    left: 0 !important;
    right: 0 !important;
    bottom: 0 !important;
    width: 100% !important;
    min-height: 58px;
    box-sizing: border-box;
    display: flex !important;
    flex-direction: row !important;
    align-items: center !important;
    justify-content: flex-start !important;
    gap: 9px;
    padding: 12px 14px !important;
    background: linear-gradient(
        to top,
        rgba(35, 29, 23, 0.88),
        rgba(35, 29, 23, 0.55)
    );
}

/* RESET OLD SYMBOL STYLING */

.instagram-section .instagram-overlay .instagram-icon {
    position: static !important;
    display: inline-flex !important;
    flex: 0 0 18px;
    width: 18px !important;
    height: auto !important;
    align-items: center;
    justify-content: center;
    margin: 0 !important;
    padding: 0 !important;
    color: #E8CE9D !important;
    font-size: 17px !important;
    line-height: 1 !important;
}

/* CAPTION TEXT */

.instagram-section .instagram-overlay p {
    position: static !important;
    display: block !important;
    flex: 1 1 auto;
    width: auto !important;
    max-width: 100%;
    margin: 0 !important;
    padding: 0 !important;
    color: #FFFFFF !important;
    font-family: 'Lato', sans-serif;
    font-size: 10px !important;
    font-weight: 600;
    letter-spacing: 1px;
    line-height: 1.5 !important;
    text-align: left !important;
    white-space: normal !important;
    overflow-wrap: anywhere;
}

/* HOVER */

.instagram-section .instagram-item:hover img {
    transform: scale(1.04);
}

/* =====================================
   TABLET
===================================== */

@media (max-width: 900px) {

    .instagram-section .instagram-grid {
        max-width: 680px;
        gap: 14px;
    }

}

/* =====================================
   MOBILE
===================================== */

@media (max-width: 600px) {

    .instagram-section {
        padding-left: 16px;
        padding-right: 16px;
    }

    .instagram-section .instagram-grid {
        max-width: 440px;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 12px;
        margin: 25px auto;
    }

    .instagram-section .instagram-grid .instagram-item {
        aspect-ratio: 1 / 1;
        border-radius: 9px;
    }

    .instagram-section .instagram-grid .instagram-overlay {
        min-height: 48px;
        gap: 6px;
        padding: 8px 9px !important;
    }

    .instagram-section .instagram-overlay .instagram-icon {
        flex-basis: 15px;
        width: 15px !important;
        font-size: 14px !important;
    }

    .instagram-section .instagram-overlay p {
        font-size: 8px !important;
        letter-spacing: 0.5px;
        line-height: 1.4 !important;
    }

}

/* SMALL MOBILE */

@media (max-width: 360px) {

    .instagram-section .instagram-grid {
        gap: 8px;
    }

    .instagram-section .instagram-grid .instagram-overlay {
        padding: 7px 6px !important;
        gap: 4px;
    }

    .instagram-section .instagram-overlay .instagram-icon {
        flex-basis: 12px;
        width: 12px !important;
        font-size: 12px !important;
    }

    .instagram-section .instagram-overlay p {
        font-size: 7px !important;
        letter-spacing: 0.3px;
    }

}
/* INSTAGRAM GALLERY */

.instagram-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 22px;
    max-width: 1050px;
    margin: 35px auto 0;
}

.instagram-item {
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;

    width: 100%;
    height: 260px;

    background: #eee7dc;
    border: 1px solid rgba(184, 151, 91, 0.25);
    border-radius: 14px;
    overflow: hidden;

    text-decoration: none;
    transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.instagram-item:hover {
    transform: translateY(-4px);
    box-shadow: 0 10px 25px rgba(61, 58, 54, 0.12);
}

/* SHOW THE COMPLETE IMAGE */

.instagram-item img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: contain;
    object-position: center;
    padding: 8px;
    box-sizing: border-box;
}

/* TEXT OVERLAY */

.instagram-overlay {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;

    display: flex;
    align-items: center;
    justify-content: flex-start;
    gap: 10px;

    min-height: 48px;
    padding: 10px 14px;

    background: rgba(35, 30, 25, 0.78);
    color: #fff;

    box-sizing: border-box;
}

.instagram-overlay p {
    margin: 0;
    font-family: 'Lato', sans-serif;
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.7px;
    line-height: 1.4;
    color: #fff;
}

.instagram-icon {
    flex-shrink: 0;
    color: #e4c991;
    font-size: 19px;
    line-height: 1;
}

/* TABLET */

@media (max-width: 900px) {
    .instagram-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 16px;
        padding: 0 20px;
    }

    .instagram-item {
        height: 230px;
    }
}

/* MOBILE */

@media (max-width: 600px) {
    .instagram-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 12px;
        padding: 0 14px;
        margin-top: 25px;
    }

    .instagram-item {
        height: 175px;
        border-radius: 10px;
    }

    .instagram-item img {
        padding: 5px;
        object-fit: contain;
    }

    .instagram-overlay {
        min-height: 39px;
        padding: 7px 8px;
        gap: 6px;
    }

    .instagram-overlay p {
        font-size: 9px;
        letter-spacing: 0.3px;
    }

    .instagram-icon {
        font-size: 15px;
    }
}

/* VERY SMALL MOBILE */

@media (max-width: 360px) {
    .instagram-item {
        height: 150px;
    }

    .instagram-overlay p {
        font-size: 8px;
    }
}

/* INSTAGRAM GALLERY - SHOW COMPLETE IMAGES */

.instagram-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 22px;
    max-width: 1120px;
    margin: 35px auto;
}

.instagram-item {
    position: relative;
    display: flex;
    flex-direction: column;
    width: 100%;
    height: 280px;
    overflow: hidden;
    border-radius: 14px;
    background: #eee7dc;
    border: 1px solid #e2d6c4;
    text-decoration: none;
}

.instagram-item img {
    display: block;
    width: 100%;
    height: 100%;
    min-height: 0;
    object-fit: contain !important;
    object-position: center;
    background: #eee7dc;
}

/* Text overlay */
.instagram-overlay {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    min-height: 58px;
    padding: 12px 14px;
    display: flex;
    align-items: center;
    gap: 10px;
    background: rgba(42, 35, 29, 0.82);
    box-sizing: border-box;
}

.instagram-overlay .instagram-icon {
    flex-shrink: 0;
    color: #e4c58d;
    font-size: 20px;
    line-height: 1;
}

.instagram-overlay p {
    margin: 0;
    color: #fff;
    font-size: 12px;
    line-height: 1.4;
    font-weight: 600;
    letter-spacing: 0.5px;
    text-align: left;
}

/* Tablet */
@media (max-width: 900px) {
    .instagram-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 16px;
        padding: 0 18px;
    }

    .instagram-item {
        height: 250px;
    }
}

/* Mobile */
@media (max-width: 600px) {
    .instagram-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 12px;
        padding: 0 12px;
        margin: 25px auto;
    }

    .instagram-item {
        height: 190px;
        border-radius: 10px;
    }

    .instagram-overlay {
        min-height: 45px;
        padding: 8px;
        gap: 6px;
    }

    .instagram-overlay .instagram-icon {
        font-size: 16px;
    }

    .instagram-overlay p {
        font-size: 9px;
        letter-spacing: 0.2px;
    }
}

@media (max-width: 360px) {
    .instagram-item {
        height: 165px;
    }
}

/* PREMIUM INSTAGRAM BUTTON */

.hero-instagram-button {
    width: 100%;
    min-height: 78px;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 14px;

    margin-top: 18px;
    padding: 18px 24px;

    border: 1.5px solid #B8975B;
    border-radius: 60px;

    background: transparent;
    color: #3D3A36;

    font-family: 'Lato', sans-serif;
    font-size: 20px;
    font-weight: 400;
    text-decoration: none;

    transition: all 0.3s ease;
}

.instagram-button-icon {
    width: 27px;
    height: 27px;
    flex-shrink: 0;
    color: #A8894E;
}

.instagram-arrow {
    font-size: 22px;
    color: #3D3A36;
}

.hero-instagram-button:hover {
    background: #B8975B;
    color: #ffffff;
}

.hero-instagram-button:hover .instagram-button-icon,
.hero-instagram-button:hover .instagram-arrow {
    color: #ffffff;
}

/* MOBILE RESPONSIVENESS */

@media (max-width: 600px) {

    .hero-instagram-button {
        min-height: 62px;
        padding: 14px 12px;
        margin-top: 14px;
        gap: 9px;
        font-size: 15px;
        border-radius: 50px;
    }

    .instagram-button-icon {
        width: 23px;
        height: 23px;
    }

    .instagram-arrow {
        font-size: 18px;
    }

}

/* HERO BUTTONS - MATCH THE CLIENT REFERENCE */

.hero-buttons {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: 16px;
    width: 100%;
}

.hero-buttons .primary-button,
.hero-buttons .secondary-button,
.hero-buttons .hero-instagram-button {
    width: 100%;
    min-height: 76px;
    box-sizing: border-box;
    margin: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 60px;
    font-size: 20px;
    text-decoration: none;
}

/* Instagram button should look like Connect With Me */

.hero-buttons .hero-instagram-button {
    background: transparent;
    color: #3D3A36;
    border: 1.5px solid #B8975B;
    gap: 12px;
    padding: 16px 20px;
}

.hero-buttons .instagram-button-icon {
    width: 27px;
    height: 27px;
    color: #A8894E;
    flex-shrink: 0;
}

.hero-buttons .instagram-arrow {
    color: #3D3A36;
    font-size: 22px;
}

.hero-buttons .hero-instagram-button:hover {
    background: #B8975B;
    color: white;
}

.hero-buttons .hero-instagram-button:hover .instagram-button-icon,
.hero-buttons .hero-instagram-button:hover .instagram-arrow {
    color: white;
}

/* Mobile */
@media (max-width: 600px) {
    .hero-buttons {
        gap: 13px;
    }

    .hero-buttons .primary-button,
    .hero-buttons .secondary-button,
    .hero-buttons .hero-instagram-button {
        min-height: 62px;
        font-size: 16px;
        padding: 13px 12px;
    }

    .hero-buttons .instagram-button-icon {
        width: 23px;
        height: 23px;
    }
}

/* HERO INSTAGRAM BUTTON */

.hero-instagram-button {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;

    width: 100%;
    min-height: 64px;
    margin-top: 18px;
    padding: 16px 24px;

    background: #B8975B;
    color: #ffffff;

    border: 1px solid #B8975B;
    border-radius: 50px;

    font-family: 'Lato', sans-serif;
    font-size: 17px;
    font-weight: 500;

    text-decoration: none;
    transition: all 0.3s ease;
}

.instagram-button-icon {
    width: 23px;
    height: 23px;
    flex-shrink: 0;
}

.instagram-arrow {
    font-size: 19px;
    line-height: 1;
}

.hero-instagram-button:hover {
    background: #A98A50;
    border-color: #A98A50;
    color: #ffffff;
}

/* MOBILE RESPONSIVE */

@media (max-width: 768px) {

    .hero-instagram-button {
        width: 100%;
        min-height: 58px;
        padding: 14px 12px;
        margin-top: 16px;
        gap: 9px;
        font-size: 15px;
    }

    .instagram-button-icon {
        width: 21px;
        height: 21px;
    }

    .instagram-arrow {
        font-size: 17px;
    }

}

/* RESTORE HERO TWO-COLUMN LAYOUT */

.hero {
    display: grid !important;
    grid-template-columns: 1fr 1fr !important;
    align-items: stretch;
}

.hero-content {
    min-width: 0;
}

.hero-image {
    display: block !important;
    visibility: visible !important;
    opacity: 1 !important;
    width: 100%;
    min-height: 610px;
    height: 100%;
    padding: 28px 25px 28px 0;
}

.hero-image img {
    display: block !important;
    visibility: visible !important;
    opacity: 1 !important;
    width: 100%;
    height: 100%;
    min-height: 610px;
    object-fit: cover;
    object-position: center 28%;
}

/* INSTAGRAM BUTTON */

.hero-instagram-button {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
    width: 100%;
    min-height: 58px;
    margin-top: 12px;
    padding: 14px 20px;
    background: #B8975B;
    color: white;
    border: 1px solid #B8975B;
    border-radius: 50px;
    font-size: 15px;
    text-decoration: none;
    text-align: center;
}

.instagram-button-icon {
    width: 22px;
    height: 22px;
    flex-shrink: 0;
}

.instagram-arrow {
    font-size: 18px;
}

/* MOBILE */

@media (max-width: 700px) {

    .hero {
        display: flex !important;
        flex-direction: column;
    }

    .hero-image {
        display: block !important;
        width: calc(100% - 34px);
        min-height: 0;
        height: 390px;
        margin: 0 17px 25px;
        padding: 0;
    }

    .hero-image img {
        width: 100%;
        height: 100%;
        min-height: 0;
        object-fit: cover;
        object-position: center 25%;
    }

    .hero-instagram-button {
        font-size: 14px;
        min-height: 54px;
    }
}

/* FINAL HERO IMAGE ALIGNMENT - DESKTOP */

.hero {
    align-items: center !important;
}

.hero-image {
    display: flex !important;
    justify-content: center !important;
    align-items: center !important;
    padding: 25px !important;
    min-height: 0 !important;
    height: 100% !important;
}

.hero-image img {
    display: block !important;
    width: 100% !important;
    max-width: 530px !important;
    height: auto !important;
    max-height: 680px !important;
    min-height: 0 !important;
    object-fit: contain !important;
    object-position: center center !important;
    margin: auto !important;
}

/* MOBILE IMAGE ALIGNMENT */

@media (max-width: 700px) {

    .hero {
        display: flex !important;
        flex-direction: column !important;
        align-items: center !important;
    }

    .hero-image {
        width: 100% !important;
        display: flex !important;
        justify-content: center !important;
        align-items: center !important;
        height: auto !important;
        min-height: 0 !important;
        margin: 20px auto 30px !important;
        padding: 0 20px !important;
    }

    .hero-image img {
        width: 100% !important;
        max-width: 430px !important;
        height: auto !important;
        max-height: none !important;
        min-height: 0 !important;
        object-fit: contain !important;
        object-position: center center !important;
        border-radius: 18px;
    }
}
/* =================================
   NEW AARTEE BAJAJ HEADER
================================= */

.header {
    width: 100%;
    background: #fffaf2;
    position: relative;
    z-index: 1000;
    display: block;
    padding: 0;
    border-bottom: 1px solid #e5dccb;
    box-shadow: none;
}

/* Main logo and hamburger row */
.header-main {
    width: 100%;
    min-height: 155px;
    padding: 15px 5.5%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    position: relative;
}

/* Logo */
.header .logo {
    display: flex;
    align-items: center;
    margin: 0;
}

.header .logo a {
    display: flex;
    align-items: center;
}

.header .logo-img {
    display: block;
    width:  min(750px, 75vw);
    max-width: 100%;
    height: auto;
    object-fit: contain;
}

/* Hamburger */
.header .menu-toggle {
    display: block;
    background: transparent;
    border: none;
    color: #29251c;
    font-size: 43px;
    line-height: 1;
    cursor: pointer;
    padding: 8px;
    margin-left: 20px;
}

/* Professional titles strip */
.header-tagline {
    width: 100%;
    min-height: 65px;
    padding: 15px 20px;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-wrap: wrap;
    gap: 12px;

    background: #fffaf2;
    border-top: 1px solid #e8dfd0;

    color: #98701f;
    font-family: 'Lato', sans-serif;
    font-size: 17px;
    font-weight: 700;
    letter-spacing: 2.5px;
    text-align: center;
}

.header-tagline span {
    color: #b18a3b;
}

/* Navigation dropdown */
.header .navbar {
    display: none;
    position: absolute;
    top: 100%;
    right: 5%;
    width: 240px;
    padding: 15px;
    background: #fffaf2;
    border: 1px solid #e5dccb;
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.10);
    flex-direction: column;
    gap: 0;
}

.header .navbar.active {
    display: flex;
}

.header .navbar a {
    display: block;
    padding: 12px 10px;
    color: #3c3325;
    text-decoration: none;
    font-size: 15px;
    border-bottom: 1px solid #eee5d7;
}

.header .navbar a:last-child {
    border-bottom: none;
}

/* Mobile adjustments */
@media (max-width: 600px) {

    .header-main {
        min-height: 105px;
        padding: 12px 18px;
    }

    .header .logo-img {
        width:  min(75vw, 430px);
    }

    .header .menu-toggle {
        font-size: 34px;
        margin-left: 8px;
    }

    .header-tagline {
        min-height: 55px;
        padding: 12px 10px;
        gap: 6px 9px;
        font-size: 11px;
        letter-spacing: 1.2px;
        line-height: 1.7;
    }
}
/* =================================
   MOBILE AND TABLET HEADER FIX
================================= */

@media (max-width: 900px) {

    .header {
        display: block !important;
        width: 100%;
        overflow: visible;
        background: #fffaf2;
    }

    .header-main {
        display: flex !important;
        flex-direction: row !important;
        align-items: center !important;
        justify-content: space-between !important;
        width: 100% !important;
        min-height: 105px;
        padding: 10px 18px !important;
        gap: 10px;
    }

    /* Logo and brand name */
    .header .logo {
        display: flex !important;
        align-items: center;
        flex: 1;
        min-width: 0;
    }

    .header .logo-link {
        display: flex !important;
        flex-direction: row;
        align-items: center;
        gap: 10px;
        text-decoration: none;
    }

    .header .logo-img {
        width: 75px !important;
        height: 75px !important;
        max-width: 75px !important;
        object-fit: contain;
        flex-shrink: 0;
    }

    .logo-brand-text {
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: 3px;
    }

    .logo-brand-name {
        color: #29251c;
        font-family: 'Cormorant Garamond', serif;
        font-size: clamp(23px, 5vw, 34px);
        font-weight: 600;
        white-space: nowrap;
    }

    .logo-brand-tagline {
        color: #98701f;
        font-family: 'Lato', sans-serif;
        font-size: 9px;
        letter-spacing: 2px;
        white-space: nowrap;
    }

    /* Hamburger at the right */
    .header .menu-toggle {
        display: block !important;
        position: static !important;
        flex-shrink: 0;
        margin: 0 !important;
        padding: 5px !important;
        font-size: 34px !important;
        color: #29251c;
    }

    /* Professional titles in their own full-width strip */
    .header-tagline {
        position: static !important;
        display: flex !important;
        width: 100% !important;
        min-height: 55px;
        flex-direction: row !important;
        justify-content: center !important;
        align-items: center !important;
        flex-wrap: wrap !important;
        padding: 10px 12px !important;
        gap: 5px 8px !important;
        text-align: center;
        background: #fffaf2;
        border-top: 1px solid #e8dfd0;

        color: #98701f;
        font-size: 10px !important;
        letter-spacing: 1.2px !important;
        line-height: 1.6;
    }

    .header-tagline span {
        display: inline;
    }

    .header .navbar {
        top: 100%;
        right: 12px;
        left: auto;
        width: 230px;
    }
}

/* Smaller phones */
@media (max-width: 400px) {

    .header-main {
        min-height: 90px;
        padding: 8px 12px !important;
    }

    .header .logo-img {
        width: 62px !important;
        height: 62px !important;
        max-width: 62px !important;
    }

    .header .logo-link {
        gap: 7px;
    }

    .logo-brand-name {
        font-size: 23px;
    }

    .logo-brand-tagline {
        font-size: 8px;
        letter-spacing: 1.5px;
    }

    .header-tagline {
        font-size: 9px !important;
        gap: 4px 6px !important;
    }
}
/* =====================================
   DESKTOP HEADER - BRAND NAME FIX
===================================== */

@media (min-width: 901px) {

    .header-main {
        display: flex !important;
        flex-direction: row !important;
        align-items: center !important;
        justify-content: space-between !important;
        min-height: 175px;
        padding: 15px 5.5% !important;
    }

    .header .logo {
        display: flex !important;
        align-items: center;
        flex: 1;
    }

    .header .logo-link {
        display: flex !important;
        flex-direction: row !important;
        align-items: center !important;
        gap: 25px;
        text-decoration: none !important;
    }

    .header .logo-img {
        width: 145px !important;
        height: 145px !important;
        max-width: 145px !important;
        object-fit: contain;
        flex-shrink: 0;
    }

    .logo-brand-text {
        display: flex !important;
        flex-direction: column;
        justify-content: center;
        gap: 5px;
    }

    .logo-brand-name {
        display: block;
        color: #211d16 !important;
        font-family: 'Cormorant Garamond', serif;
        font-size: 72px;
        font-weight: 500;
        line-height: 1;
        white-space: nowrap;
    }

    .logo-brand-tagline {
        display: block;
        color: #98701f !important;
        font-family: 'Lato', sans-serif;
        font-size: 20px;
        font-weight: 500;
        letter-spacing: 7px;
        white-space: nowrap;
    }

    .header .menu-toggle {
        display: block !important;
        flex-shrink: 0;
        font-size: 43px;
        margin-left: 25px;
    }

    .header-tagline {
        min-height: 65px;
        font-size: 17px;
        letter-spacing: 2.5px;
    }
}

/* Remove default link styling */
.header .logo-link,
.header .logo-link:hover,
.header .logo-link:visited {
    text-decoration: none !important;
}
/* Decorative card beside Service 05 */

.service-quote-card {
    display: flex;
    align-items: stretch;
    justify-content: center;
    overflow: hidden;
    padding: 0;
    height: 100%;
}

.service-quote-card img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: inherit;
}

/* Equal-sized cards in the mobile two-column layout */
@media (max-width: 600px) {
    .services-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        align-items: stretch;
        gap: 14px;
    }

    .services-grid > .service-card {
        width: 100%;
        min-width: 0;
        height: 100%;
    }

    .service-quote-card {
        min-height: 100%;
    }
}
/* Decorative service card */
.service-quote-card {
    display: flex;
    flex-direction: column;
    overflow: hidden;
    padding: 0;
    background: #fff;
    border: 1px solid #e8dfd0;
    border-radius: 20px;
    height: 100%;
}

.service-quote-card .service-image {
    width: 100%;
    height: 190px;
    overflow: hidden;
}

.service-quote-card .service-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
}

.service-quote-content {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    text-align: center;
    padding: 20px 12px;
    color: #30271e;
}

.service-quote-content p {
    color: #a98a3e;
    font-size: 30px;
    margin: 0 0 12px;
}

.service-quote-content h3 {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(18px, 2vw, 27px);
    font-style: italic;
    line-height: 1.25;
    font-weight: 500;
    margin: 0;
}

.service-quote-content span {
    color: #a98a3e;
    font-size: 30px;
    margin-top: 15px;
}

/* =====================================
   SERVICES SECTION - FINAL CARD LAYOUT
===================================== */

/* MAIN GRID - LAPTOP */

.services-container {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 22px;
    max-width: 1450px;
    margin: auto;
    align-items: stretch;
}

/* ALL SERVICE CARDS */

.service-card {
    width: 100%;
    min-width: 0;
    height: 100%;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    background-color: #FCFAF6;
    border: 1px solid #E6D9C8;
    border-radius: 13px;
    box-shadow: 0 5px 18px rgba(82, 63, 39, 0.06);
}

/* SERVICE IMAGES */

.service-image {
    width: 100%;
    height: 230px;
    overflow: hidden;
    flex-shrink: 0;
}

.service-image img {
    width: 100%;
    height: 100%;
    display: block;
    object-fit: cover;
}

/* DECORATIVE QUOTE CARD */

.service-card.service-quote-card {
    padding: 0;
    min-width: 0;
    overflow: hidden;
    display: flex;
    align-self: stretch;
    background-color: #FCFAF6;
}

.service-quote-card img {
    display: block;
    width: 100%;
    height: 100%;
    min-height: 100%;
    object-fit: cover;
}

/* TABLET */

@media (max-width: 1000px) {
    .services-container {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 16px;
    }
}

/* MOBILE */

@media (max-width: 600px) {

    .services-section {
        padding: 40px 4%;
    }

    .services-heading h2 {
        font-size: 35px;
    }

    .services-heading > p:last-child {
        font-size: 13px;
    }

    .services-container {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 12px;
        align-items: stretch;
    }

    .service-card {
        min-width: 0;
        height: 100%;
        border-radius: 12px;
    }

    .service-image {
        height: 125px;
    }

    .service-card-content {
        padding: 13px 10px;
    }

    .service-number {
        font-size: 8px;
        letter-spacing: 0.8px;
    }

    .service-card-content h3 {
        font-size: 17px;
        line-height: 1.15;
    }

    .service-investment {
        padding-top: 12px;
    }

    .service-investment span {
        font-size: 9px;
    }

    .service-investment strong {
        font-size: 17px;
    }

    .service-button {
        font-size: 9px;
        padding: 10px 4px;
    }

    /* QUOTE ARTWORK MATCHES LIFE COACHING CARD */

    .service-quote-card {
        min-height: 100%;
        padding: 0;
    }

    .service-quote-card img {
        width: 100%;
        height: 100%;
        min-height: 100%;
        object-fit: cover;
    }
}
/* DECORATIVE QUOTE CARD */

.service-quote-card {
    background: #FCFAF6;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    border-radius: 13px;
}

.service-quote-image {
    width: 100%;
    height: 230px;
    overflow: hidden;
}

.service-quote-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
}

.service-quote-content {
    flex: 1;
    min-height: 290px;
    padding: 25px 18px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    text-align: center;
}

.service-quote-content h3 {
    font-family: 'Cormorant Garamond', serif;
    font-size: 27px;
    font-weight: 500;
    font-style: italic;
    line-height: 1.15;
    color: #29251F;
    margin: 22px 0;
}

.quote-divider {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
    width: 85%;
    color: #A88A53;
}

.quote-divider span:first-child,
.quote-divider span:last-child {
    height: 1px;
    background: #B5A078;
    flex: 1;
}

.quote-sun {
    font-size: 27px;
}

.quote-lotus {
    font-size: 30px;
}

.quote-bottom {
    margin-top: 5px;
}

/* MOBILE SERVICE CARDS */

@media (max-width: 600px) {

    .services-container {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 12px;
    }

    .service-image,
    .service-quote-image {
        height: 125px;
    }

    .service-card-content {
        padding: 14px 11px;
    }

    .service-card-content h3 {
        font-size: 19px;
        line-height: 1.12;
    }

    .service-card-content h4 {
        font-size: 16px;
    }

    .service-card-content li {
        font-size: 10px;
    }

    .service-investment strong {
        font-size: 17px;
    }

    .service-button {
        font-size: 9px;
        padding: 10px 5px;
    }

    .service-quote-content {
        min-height: 190px;
        padding: 15px 8px;
    }

    .service-quote-content h3 {
        font-size: 19px;
        line-height: 1.2;
        margin: 15px 0;
    }

    .quote-sun {
        font-size: 21px;
    }

    .quote-lotus {
        font-size: 23px;
    }

    .quote-divider {
        gap: 7px;
        width: 95%;
    }
}
/* FIX SPACING IN ANCIENT WISDOM INSTAGRAM CARD */

.instagram-item .instagram-overlay {
    gap: 16px;
}

.instagram-item .instagram-icon {
    flex: 0 0 32px;
    width: 32px;
    text-align: center;
    margin-right: 5px;
}

@media (max-width: 600px) {
    .instagram-item .instagram-overlay {
        gap: 10px;
        padding: 8px 10px;
    }

    .instagram-item .instagram-icon {
        flex-basis: 25px;
        width: 25px;
        margin-right: 3px;
    }
}
.instagram-overlay p {
    margin: 0;
    flex: 1;
    line-height: 1.4;
}

.instagram-overlay .instagram-icon {
    flex-shrink: 0;
    margin-right: 5px;
}
/* SLIGHTLY INCREASE LOGO SIZE */
.logo img {
    width: 140px !important;
    height: auto !important;
    max-width: none !important;
    object-fit: contain;
}

/* LOGO SIZE ON MOBILE */
@media (max-width: 600px) {
    .logo img {
        width: 130px !important;
    }
}
/* MAKE HEADER LOGO MORE VISIBLE */
.header-main .logo img {
    width: 175px !important;
    min-width: 175px !important;
    max-width: 175px !important;
    height: auto !important;
    transform: scale(1.15);
    transform-origin: left center;
}

/* MOBILE LOGO */
@media (max-width: 600px) {
    .header-main .logo img {
        width: 155px !important;
        min-width: 155px !important;
        max-width: 155px !important;
        transform: scale(1.1);
        transform-origin: left center;
    }
}
/* ===== MAIN HEADER ===== */
/* ===== HEADER ===== */

.header-main {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    padding: 12px 3%;
    box-sizing: border-box;
    min-height: 145px;
}

/* LOGO */

.header-main .logo {
    margin: 0 !important;
    padding: 0 !important;
    flex-shrink: 0;
}

.header-main .logo-link {
    display: flex;
    align-items: center;
    text-decoration: none;
}

/* LOGO IMAGE */

.header-main .logo-img {
    width: 175px !important;
    min-width: 175px !important;
    max-width: 175px !important;
    height: auto !important;
    display: block;
    transform: none !important;
}

/* GOLDEN DIVIDER */

.header-main .logo-brand-text {
    border-left: 2px solid #B99A50;
    padding-left: 25px;
    margin-left: 25px;
    display: flex;
    flex-direction: column;
    justify-content: center;
}

/* AARTEE BAJAJ - SAME FONT, SLIGHTLY BOLDER */

.header-main .logo-brand-name {
    font-family: 'Cormorant Garamond', Georgia, serif !important;
    font-weight: 500 !important;
}

/* KEEP EXISTING TAGLINE FONT */
.header-main .logo-brand-tagline {
    font-family: 'Cormorant Garamond', Georgia, serif !important;
}

/* MENU */

.header-main .menu-toggle {
    margin-left: auto;
    flex-shrink: 0;
}

/* HEADER TAGLINE SPACING */

.header-tagline {
    position: relative;
    clear: both;
    display: block;
    margin-top: 12px;
    padding: 15px 10px;
    text-align: center;
    line-height: 1.8;
}

/* ===== TABLET ===== */

@media (max-width: 900px) and (min-width: 601px) {
    .header-main .logo-img {
        width: 140px !important;
        min-width: 140px !important;
        max-width: 140px !important;
    }

    .header-main .logo-brand-text {
        padding-left: 15px;
        margin-left: 15px;
    }
}

/* ===== MOBILE ===== */

@media (max-width: 600px) {

    .header-main {
        padding: 12px 8px 22px;
        min-height: 125px;
        gap: 5px;
    }

    .header-main .logo-img {
        width: 95px !important;
        min-width: 95px !important;
        max-width: 95px !important;
    }

    .header-main .logo-brand-text {
        padding-left: 10px;
        margin-left: 10px;
        border-left: 1.5px solid #B99A50;
    }

    .header-main .logo-brand-name {
        font-size: 27px !important;
        font-weight: 500 !important;
        white-space: nowrap;
    }

    .header-main .logo-brand-tagline {
        font-size: 9px !important;
        letter-spacing: 1.5px;
        white-space: nowrap;
    }

    .header-main .menu-toggle {
        font-size: 27px;
        padding: 0;
    }

    .header-tagline {
        margin-top: 8px;
        padding: 12px 8px;
        font-size: 10px;
        line-height: 1.9;
        text-align: center;
    }
}
/* ===== AARTEE BAJAJ HEADER - FINAL FIX ===== */

.header {
    width: 100%;
    max-width: 100%;
    margin: 0;
    background: #FCFAF6;
}

/* MAIN HEADER ROW */
.header .header-main {
    width: 100%;
    max-width: 100%;
    min-height: 0;
    padding: 15px 3%;
    margin: 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
    box-sizing: border-box;
    border-bottom: 1px solid #DED8CC;
}

/* LOGO */
.header .logo {
    margin: 0 !important;
    padding: 0 !important;
    flex-shrink: 0;
}

.header .logo-link {
    display: flex;
    align-items: center;
    text-decoration: none;
}

/* LOGO IMAGE */
.header .logo-img {
    width: 190px !important;
    min-width: 190px !important;
    max-width: 190px !important;
    height: auto !important;
    display: block;
    transform: none !important;
}

/* VERTICAL GOLDEN LINE */
.header .logo-brand-text {
    border-left: 2px solid #B99A50;
    margin-left: 25px;
    padding-left: 30px;
    display: flex;
    flex-direction: column;
    justify-content: center;
}

/* BRAND NAME - KEEP SAME FONT, SLIGHTLY BOLDER */
.header .logo-brand-name {
    font-family: 'Cormorant Garamond', Georgia, serif !important;
    font-weight: 500 !important;
    font-size: clamp(35px, 4.5vw, 68px) !important;
    line-height: 1.05;
    white-space: nowrap;
    color: #211F19;
}

/* BRAND TAGLINE */
.header .logo-brand-tagline {
    font-weight: 500;
    white-space: nowrap;
}

/* HAMBURGER */
.header .menu-toggle {
    margin-left: auto;
    flex-shrink: 0;
}

/* PROFESSION TAGLINE ROW */
.header .header-tagline {
    display: block;
    width: 100%;
    box-sizing: border-box;
    text-align: center;
    padding: 18px 10px;
    margin: 0;
    line-height: 1.8;
}

/* ===== TABLET AND MOBILE ===== */

@media (max-width: 600px) {

    .header .header-main {
        padding: 12px 10px;
        gap: 8px;
    }

    .header .logo-img {
        width: 110px !important;
        min-width: 110px !important;
        max-width: 110px !important;
    }

    .header .logo-brand-text {
        margin-left: 12px;
        padding-left: 12px;
        border-left: 1.5px solid #B99A50;
    }

    .header .logo-brand-name {
        font-size: 34px !important;
        font-weight: 500 !important;
    }

    .header .logo-brand-tagline {
        font-size: 9px !important;
        letter-spacing: 1.5px;
    }

    .header .menu-toggle {
        font-size: 27px;
        padding: 0;
    }

    .header .header-tagline {
        padding: 12px 8px;
        font-size: 10px;
        line-height: 2;
        text-align: center;
    }
}
/* MOBILE LOGO LEFT ALIGNMENT */
@media (max-width: 600px) {

    .header .header-main {
        padding-left: 3px !important;
        padding-right: 12px !important;
        gap: 5px;
    }

    .header .logo {
        margin-left: 0 !important;
        padding-left: 0 !important;
    }

    .header .logo-link {
        margin-left: 0 !important;
        padding-left: 0 !important;
    }

    .header .logo-img {
        width: 110px !important;
        min-width: 110px !important;
        max-width: 110px !important;
        margin-left: 0 !important;
    }

    .header .logo-brand-text {
        margin-left: 10px !important;
        padding-left: 12px !important;
    }

    .header .menu-toggle {
        margin-left: auto !important;
    }
}
@media (max-width: 600px) {

    .header .header-main {
        padding-left: 0px !important;
        padding-right: 10px !important;
    }

    .header .logo,
    .header .logo-link {
        margin-left: -8px !important;
        padding-left: 0 !important;
    }

    .header .logo-img {
        margin-left: 0 !important;
    }
}
/* FIX MOBILE HEADER MENU OVERLAPPING */

@media (max-width: 600px) {

    .header .header-main {
        display: flex !important;
        align-items: center !important;
        justify-content: space-between !important;
        width: 100%;
        padding: 12px 10px !important;
        gap: 8px;
        box-sizing: border-box;
    }

    .header .logo {
        flex: 1 1 auto;
        min-width: 0;
    }

    .header .logo-link {
        display: flex;
        align-items: center;
        min-width: 0;
    }

    .header .logo-img {
        width: 85px !important;
        min-width: 85px !important;
        max-width: 85px !important;
        flex-shrink: 0;
    }

    .header .logo-brand-text {
        margin-left: 8px !important;
        padding-left: 9px !important;
        min-width: 0;
    }

    .header .logo-brand-name {
        font-size: 27px !important;
        white-space: nowrap;
        font-weight: 500 !important;
    }

    .header .logo-brand-tagline {
        font-size: 8px !important;
        white-space: nowrap;
    }

    .header .menu-toggle {
        position: relative !important;
        flex: 0 0 38px !important;
        width: 38px !important;
        min-width: 38px !important;
        margin: 0 !important;
        padding: 0 !important;
        z-index: 10;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 25px;
    }
}
/* MOBILE HEADER ALIGNMENT FIX */
@media (max-width: 768px) {

    .header-main {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 15px 22px;
        gap: 15px;
    }

    .logo {
        flex: 1;
        min-width: 0;
    }

    .logo-link {
        display: flex;
        align-items: center;
        gap: 12px;
        width: 100%;
    }

    .logo-img {
        width: 75px;
        height: auto;
        flex-shrink: 0;
    }

    .logo-brand-text {
        flex: 1;
        min-width: 0;
    }

    .logo-brand-name {
        white-space: nowrap;
        font-weight: 600;
    }

    .menu-toggle {
        flex-shrink: 0;
        margin-left: auto;
        padding: 5px;
    }
}
