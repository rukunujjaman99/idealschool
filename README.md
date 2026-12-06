# IDEAL STUDENTS CARE SCHOOL — Official Website

*Building Knowledge, Inspiring Futures.*

Static website: HTML5, CSS3, Bootstrap 5, vanilla JavaScript, Font Awesome, Google Fonts, Swiper. No build step.

## Run it
Unzip and open `index.html`. To publish, upload the whole folder to any web host.
Bootstrap, Swiper and Font Awesome are included locally. Google Fonts and Google Maps need internet.

## Add official details (one place)
Edit `window.SCHOOL` at the top of `assets/js/main.js`: address, phone, email, helpline, office hours,
admission session, statistics (counters animate once numbers are entered), social links, map and form endpoint.

For search engines and visitors without JavaScript, you can also find and replace the `[...]` text in the HTML.

## Content to replace before launch
Search the HTML files for `[` and "Sample".
| Content | Where |
|---|---|
| Principal name, qualifications; approve the draft message | index.html, pages/principal-message.html |
| History and dates | pages/history.html |
| Teacher names and profiles | index.html, teachers.html, teacher-details.html |
| News, events, notices (samples) | index.html, news*.html, events.html, notice-board.html |
| Class levels, routine, result format (samples) | academics.html, class-routine.html, results.html, admission.html |
| Facilities and program claims: keep only what the school offers | index.html, academics.html |
| Testimonials: genuine quotes only, with permission | index.html |
| Admission steps, documents, dates, fees | admission.html, admission-process.html |

Header and footer are repeated in each HTML file; use "find and replace in all files" to change them.

## Images
All images in `assets/images/` are original illustrations used as placeholders, not photographs of the school.
Replace them with real photos (WebP, same file names and similar proportions). Get guardian consent for photos of children.
Sizes: banner 1600×900, gallery 1200×800, news 900×580, facilities 800×520, teachers 600×660, principal 600×700.
The logo is `assets/images/logo/logo.svg`.

## Features that need a server
- **Contact, admission, newsletter forms:** validated in the browser. Set `formEndpoint` (your server or a form service) to receive them. Until then, visitors are told nothing was sent.
- **Student login and results:** front-end only. They need a secure backend with real authentication and server-side checks. The password is never stored or sent.

Teacher and news detail pages are templates switched by `?id=`. For better SEO, create one page per real story.
After choosing a domain, make the `og:image` links absolute and add `sitemap.xml` and canonical tags.

## Structure
    index.html
    pages/            18 inner pages
    assets/css/       bootstrap.min.css, style.css, responsive.css
    assets/js/        bootstrap.bundle.min.js, main.js, slider.js, validation.js
    assets/images/    logo, banner, teachers, news, gallery, facilities
    assets/vendor/    swiper, fontawesome
