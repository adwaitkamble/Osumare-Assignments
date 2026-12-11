document.addEventListener('DOMContentLoaded', () => {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach((item) => {
    const btn = item.querySelector('.faq-item__question');
    const answer = item.querySelector('.faq-item__answer');
    if (!btn || !answer) return;

    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');

      faqItems.forEach((other) => {
        other.classList.remove('is-open');
        const otherBtn = other.querySelector('.faq-item__question');
        const otherAns = other.querySelector('.faq-item__answer');
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
        if (otherAns) otherAns.hidden = true;
      });

      if (!isOpen) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
        answer.hidden = false;
      }
    });
  });

  const testimonials = [
    {
      name: 'Tabish khan',
      quote:
        "Osumare's expertise in pharma marketing is unparalleled. Their strategies helped us navigate complex regulations while driving remarkable growth.",
      poster: 'assets/figma/tabish-video.png',
      avatar: 'assets/figma/tabish-video.png',
    },
    {
      name: 'Tabish khan',
      quote:
        'Their data-driven real estate campaigns transformed our lead pipeline, turning online inquiries into qualified property site visits consistently.',
      poster: 'assets/figma/tabish-avatar-1.png',
      avatar: 'assets/figma/tabish-avatar-1.png',
    },
    {
      name: 'Tabish khan',
      quote:
        'From conversion-optimized landing pages to high-intent paid search, Osumare delivered measurable ROI across every stage of the buyer journey.',
      poster: 'assets/figma/tabish-avatar-2.png',
      avatar: 'assets/figma/tabish-avatar-2.png',
    },
  ];

  let activeIndex = 0;
  const posterEl = document.getElementById('testimonialPoster');
  const avatarEl = document.getElementById('testimonialAvatar');
  const nameEl = document.getElementById('testimonialName');
  const quoteEl = document.getElementById('testimonialQuote');
  const prevBtn = document.getElementById('prevTestimonial');
  const nextBtn = document.getElementById('nextTestimonial');
  const playBtn = document.getElementById('testimonialPlayBtn');

  function renderTestimonial(idx) {
    const t = testimonials[idx];
    if (!t) return;
    if (posterEl) posterEl.src = t.poster;
    if (avatarEl) avatarEl.src = t.avatar;
    if (nameEl) nameEl.textContent = t.name;
    if (quoteEl) quoteEl.textContent = t.quote;
  }

  prevBtn?.addEventListener('click', () => {
    activeIndex = (activeIndex - 1 + testimonials.length) % testimonials.length;
    renderTestimonial(activeIndex);
  });

  nextBtn?.addEventListener('click', () => {
    activeIndex = (activeIndex + 1) % testimonials.length;
    renderTestimonial(activeIndex);
  });

  playBtn?.addEventListener('click', () => {
    playBtn.classList.toggle('is-playing');
  });

  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      return;
    }
    if (formStatus) {
      formStatus.textContent = 'Thank you! Our digital marketing experts will connect with you shortly.';
    }
    contactForm.reset();
  });
});
