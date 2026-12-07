/*
    Ornate Creations & Co. - Master JavaScript File
    Built strictly within Course Syllabus Modules 6 & 7
    Uses: let/const, arrays, objects, loops, functions, DOM selection,
    classList, textContent, getAttribute/setAttribute, addEventListener, setInterval, setTimeout
*/

document.addEventListener("DOMContentLoaded", function () {
    // 1. Mobile Navigation Menu Toggle (Module 7.2 - 7.4)
    const menuToggle = document.getElementById("menu-toggle");
    const mainNav = document.getElementById("main-nav");

    if (menuToggle && mainNav) {
        menuToggle.addEventListener("click", function () {
            mainNav.classList.toggle("open");
            if (mainNav.classList.contains("open")) {
                menuToggle.textContent = "Close";
            } else {
                menuToggle.textContent = "Menu";
            }
        });
    }

    // 2. Sticky Header Scroll State (Module 7.4 scroll event)
    const siteHeader = document.getElementById("site-header");

    if (siteHeader) {
        window.addEventListener("scroll", function () {
            if (window.scrollY > 40) {
                siteHeader.classList.add("scrolled");
            } else {
                siteHeader.classList.remove("scrolled");
            }
        });
    }

    // 3. Studio X Dark Featured Projects Interactive List (mouseover & click)
    const featuredTriggers = document.querySelectorAll(".featured-trigger");
    const previewImg = document.getElementById("featured-preview-img");
    const previewMeta = document.getElementById("featured-preview-meta");
    const previewTitle = document.getElementById("featured-preview-title");
    const previewDesc = document.getElementById("featured-preview-desc");

    if (featuredTriggers.length > 0 && previewImg && previewTitle) {
        function activateFeatured(triggerBtn) {
            for (let i = 0; i < featuredTriggers.length; i++) {
                featuredTriggers[i].classList.remove("active");
            }
            triggerBtn.classList.add("active");

            previewImg.setAttribute("src", triggerBtn.getAttribute("data-img"));
            previewImg.setAttribute("alt", triggerBtn.getAttribute("data-alt"));
            previewMeta.textContent = triggerBtn.getAttribute("data-meta");
            previewTitle.textContent = triggerBtn.getAttribute("data-title");
            previewDesc.textContent = triggerBtn.getAttribute("data-desc");
        }

        for (let i = 0; i < featuredTriggers.length; i++) {
            featuredTriggers[i].addEventListener("mouseover", function (e) {
                activateFeatured(e.currentTarget);
            });
            featuredTriggers[i].addEventListener("click", function (e) {
                activateFeatured(e.currentTarget);
            });
        }
    }

    // 4. Studio X Split Testimonial Slider on Homepage (All 7 Real Testimonials)
    const testimonialQuoteEl = document.getElementById("t-quote");
    const testimonialAuthorEl = document.getElementById("t-author");
    const testimonialButtons = document.querySelectorAll(".testimonial-select");
    const testimonialPrevBtn = document.getElementById("t-prev");
    const testimonialNextBtn = document.getElementById("t-next");

    if (testimonialQuoteEl && testimonialAuthorEl && testimonialButtons.length > 0) {
        const testimonialsData = [
            {
                quote: "\"Your commitment to the daunting task we had at hand has been top-drawer. The result — a boardroom that is second to none in the country. Your single-minded attention to detail has paid rich dividends, which shall endure.\"",
                author: "Arun Jain — Chairman & Managing Director, Polaris Software"
            },
            {
                quote: "\"We are very pleased with the workmanship of Ornate Creations and also the commitment with which they pursued the completion of our work. It has been a pleasure dealing with their entire team.\"",
                author: "V.S. Pradeep Kumar — CEO, Sara Lee Household & Body Care India"
            },
            {
                quote: "\"Our dream house at Karur has now become a reality. This is due in no small measure to the unrelenting hard work put in by you and your team. Your commitment to the daunting task has been remarkable.\"",
                author: "N.R. Venkataachalam — Managing Director, Asian Fabrics"
            },
            {
                quote: "\"We wish to congratulate you and your team on the successful completion of our Office project. This project has indeed become a showcase for our business. Do keep up the good work.\"",
                author: "V. Ashok Ram Kumar — Director, Asian Handlooms"
            },
            {
                quote: "\"The contractor finished the work ahead of schedule and workmanship of them is par excellence. Especially the mini auditorium with a capacity of 40 plus and the other one with a capacity of 90 plus won them laurels.\"",
                author: "G. Kailash — Regional Coordinator, Quantum International"
            },
            {
                quote: "\"The interiors done by you has given the place a good look and is appreciated by us and many visitors. Thank you for the interior work that you have undertaken for our Corporate office premises.\"",
                author: "N. Nandakumar — CEO, Gramar IT Solutions"
            },
            {
                quote: "\"We are very pleased with their workmanship and appreciate their commitment for quality and timely completion. It has been a pleasure dealing with the entire team of Ornate.\"",
                author: "Mr. Kalaimani — Partner, Classics Handlooms"
            }
        ];

        let currentTestimonial = 0;

        function showTestimonial(targetIndex) {
            const total = testimonialsData.length;
            currentTestimonial = ((targetIndex % total) + total) % total;
            testimonialQuoteEl.textContent = testimonialsData[currentTestimonial].quote;
            testimonialAuthorEl.textContent = testimonialsData[currentTestimonial].author;

            for (let i = 0; i < testimonialButtons.length; i++) {
                if (i === currentTestimonial) {
                    testimonialButtons[i].classList.add("active");
                } else {
                    testimonialButtons[i].classList.remove("active");
                }
            }
        }

        for (let i = 0; i < testimonialButtons.length; i++) {
            testimonialButtons[i].addEventListener("click", function (e) {
                const idx = parseInt(e.currentTarget.getAttribute("data-tindex"), 10);
                showTestimonial(idx);
            });
        }

        if (testimonialPrevBtn) {
            testimonialPrevBtn.addEventListener("click", function () {
                showTestimonial(currentTestimonial - 1);
            });
        }

        if (testimonialNextBtn) {
            testimonialNextBtn.addEventListener("click", function () {
                showTestimonial(currentTestimonial + 1);
            });
        }
    }

    // 5. Studio X Dark Visual Gallery Image Slider on Homepage (Module 6.5, 7.3, 7.5)
    const sliderImg = document.getElementById("slider-img");
    const sliderMeta = document.getElementById("slider-meta");
    const sliderTitle = document.getElementById("slider-title");
    const sliderDesc = document.getElementById("slider-desc");
    const prevBtn = document.getElementById("slider-prev");
    const nextBtn = document.getElementById("slider-next");
    const slideDots = document.querySelectorAll(".slide-dot");

    if (sliderImg && sliderMeta && sliderTitle && sliderDesc) {
        let assetBase = "./assets/images/";
        if (window.location.pathname.indexOf("/pages/") !== -1) {
            assetBase = "../assets/images/";
        }

        const featuredSlides = [
            {
                src: `${assetBase}hero-1.jpg`,
                alt: "Ornate Creations turnkey interior execution showcase",
                meta: "01 / 06 · Turnkey Interiors",
                title: "Corporate & Executive Interior Showcase",
                desc: "Over 25 years of discipline, precision, and consistency delivering 300+ commercial and residential spaces across 10+ Indian cities."
            },
            {
                src: `${assetBase}project-office.jpg`,
                alt: "Ornate Creations IT and Corporate Office workspace project",
                meta: "02 / 06 · IT & Corporate",
                title: "IT Offices & Institutional Workspaces",
                desc: "Transforming workspaces for Polaris Software, Intellect Design Arena, Dun & Bradstreet, and Rane Holdings."
            },
            {
                src: `${assetBase}project-bank.jpg`,
                alt: "Ornate Creations Bank interior fit-out project",
                meta: "03 / 06 · Banking & Finance",
                title: "ABN Amro Bank & Financial Suites",
                desc: "Disciplined site execution, acoustic privacy, and refined customer lobbies delivered on schedule."
            },
            {
                src: `${assetBase}project-contemporary.jpg`,
                alt: "Ornate Creations contemporary residential living room interior",
                meta: "04 / 06 · Residential Contemporary",
                title: "Contemporary Residential Environments",
                desc: "Warm, balanced residential spaces designed around functional comfort and custom joinery."
            },
            {
                src: `${assetBase}project-classic.jpg`,
                alt: "Ornate Creations classic style residential interior",
                meta: "05 / 06 · Residential Classic",
                title: "Classic Architectural Interiors",
                desc: "Timeless wood panelling, detailed ceilings, and tailored upholstery crafted for enduring appeal."
            },
            {
                src: `${assetBase}project-victorian.jpg`,
                alt: "Ornate Creations Victorian style handcrafted furniture interior",
                meta: "06 / 06 · Specialities",
                title: "Handcrafted Victorian-Era Décor & Furniture",
                desc: "Customized handcrafted period furniture and ornate wooden details crafted from any client design or reference."
            }
        ];

        let currentSlide = 0;

        function showSlide(targetIndex) {
            const total = featuredSlides.length;
            currentSlide = ((targetIndex % total) + total) % total;
            const activeItem = featuredSlides[currentSlide];

            sliderImg.setAttribute("src", activeItem.src);
            sliderImg.setAttribute("alt", activeItem.alt);
            sliderMeta.textContent = activeItem.meta;
            sliderTitle.textContent = activeItem.title;
            sliderDesc.textContent = activeItem.desc;

            for (let i = 0; i < slideDots.length; i++) {
                if (i === currentSlide) {
                    slideDots[i].classList.add("active");
                } else {
                    slideDots[i].classList.remove("active");
                }
            }
        }

        if (prevBtn) {
            prevBtn.addEventListener("click", function () {
                showSlide(currentSlide - 1);
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener("click", function () {
                showSlide(currentSlide + 1);
            });
        }

        for (let i = 0; i < slideDots.length; i++) {
            slideDots[i].addEventListener("click", function (e) {
                const clickedIndex = parseInt(e.currentTarget.getAttribute("data-slide"), 10);
                showSlide(clickedIndex);
            });
        }

        setInterval(function () {
            showSlide(currentSlide + 1);
        }, 5000);
    }

    // 6. Projects Page Category Filter & Interactive Spotlight (Module 7.2 - 7.4)
    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card[data-category]");
    const spotlightBanner = document.getElementById("project-spotlight");

    if (filterButtons.length > 0 && projectCards.length > 0) {
        for (let i = 0; i < filterButtons.length; i++) {
            filterButtons[i].addEventListener("click", function (e) {
                const selectedFilter = e.currentTarget.getAttribute("data-filter");

                for (let j = 0; j < filterButtons.length; j++) {
                    filterButtons[j].classList.remove("active");
                }
                e.currentTarget.classList.add("active");

                let visibleCount = 0;
                for (let k = 0; k < projectCards.length; k++) {
                    const cardCategory = projectCards[k].getAttribute("data-category");
                    if (selectedFilter === "all" || cardCategory === selectedFilter) {
                        projectCards[k].classList.remove("hidden-card");
                        visibleCount++;
                    } else {
                        projectCards[k].classList.add("hidden-card");
                    }
                }

                if (spotlightBanner) {
                    spotlightBanner.textContent = `Showing ${visibleCount} project(s) for category: ${selectedFilter.toUpperCase()}.`;
                }
            });
        }
    }

    if (spotlightBanner && projectCards.length > 0) {
        for (let i = 0; i < projectCards.length; i++) {
            projectCards[i].addEventListener("mouseover", function (e) {
                const summary = e.currentTarget.getAttribute("data-summary");
                if (summary) {
                    spotlightBanner.textContent = `Active Preview: ${summary}`;
                }
            });

            projectCards[i].addEventListener("click", function (e) {
                const summary = e.currentTarget.getAttribute("data-summary");
                if (summary) {
                    spotlightBanner.textContent = `Selected Commission: ${summary}`;
                }
            });
        }
    }

    // 7. Contact Form Validation Check without e.preventDefault() (Module 6 & 7)
    const checkFormBtn = document.getElementById("check-form-btn");
    const formStatus = document.getElementById("form-status");

    if (checkFormBtn && formStatus) {
        checkFormBtn.addEventListener("click", function () {
            const fullNameInput = document.getElementById("full-name");
            const emailInput = document.getElementById("email");
            const phoneInput = document.getElementById("phone");
            const areaInput = document.getElementById("area-sqft");
            const briefInput = document.getElementById("project-brief");
            const consentInput = document.getElementById("consent-check");
            const sectorRadios = document.querySelectorAll("input[name='sector']");

            const nameValue = fullNameInput.value.trim();
            const emailValue = emailInput.value.trim();
            const phoneValue = phoneInput.value.trim();
            const areaValue = parseInt(areaInput.value, 10);
            const briefValue = briefInput.value.trim();

            let selectedSector = "Not selected";
            for (let i = 0; i < sectorRadios.length; i++) {
                if (sectorRadios[i].checked) {
                    selectedSector = sectorRadios[i].value;
                }
            }

            formStatus.classList.remove("status-error");
            formStatus.classList.remove("status-success");

            if (nameValue.length < 2) {
                formStatus.classList.add("status-error");
                formStatus.textContent = "Please enter your full name (at least 2 characters).";
                return;
            }

            if (emailValue.indexOf("@") < 1 || !emailValue.includes(".")) {
                formStatus.classList.add("status-error");
                formStatus.textContent = "Please enter a valid email address containing '@' and a domain.";
                return;
            }

            if (phoneValue.length < 10) {
                formStatus.classList.add("status-error");
                formStatus.textContent = "Please enter a valid phone number (at least 10 digits).";
                return;
            }

            if (isNaN(areaValue) || areaValue <= 0) {
                formStatus.classList.add("status-error");
                formStatus.textContent = "Please enter a positive site area in square feet.";
                return;
            }

            if (briefValue.length < 10) {
                formStatus.classList.add("status-error");
                formStatus.textContent = "Please write a brief project summary (at least 10 characters).";
                return;
            }

            if (!consentInput.checked) {
                formStatus.classList.add("status-error");
                formStatus.textContent = "Please tick the consent checkbox before sending your inquiry.";
                return;
            }

            formStatus.classList.add("status-success");
            formStatus.textContent = `Check passed for ${nameValue} (${selectedSector}, ${areaValue} sq. ft.). Click "Send Inquiry" to submit.`;

            setTimeout(function () {
                formStatus.textContent = `Ready to send: ${nameValue} · ${emailValue} · ${selectedSector}.`;
            }, 3500);
        });
    }
});
