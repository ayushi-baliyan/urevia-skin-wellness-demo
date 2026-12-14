# Aurevia Skin & Wellness Clinic: landing page

A premium, responsive landing page for **Aurevia**, a **fictional** dermatology and aesthetic clinic in Dubai.
This is a demo project. The clinic, doctor, testimonials, phone number, email and address are all invented.

Built with React 18, TypeScript, Vite and Tailwind CSS. No other runtime dependencies.

## Quick start

Requires Node.js 18 or newer.

```bash
npm install
npm run dev        # http://localhost:5173
npm run typecheck  # TypeScript only
npm run build      # typecheck + production build into dist/
npm run preview    # serve the production build locally
```

## What is in the page

Header with mobile menu, hero, about, six treatment cards, why choose Aurevia, specialist profile,
sample testimonials, FAQ accordion, appointment form and footer.

- **Navigation**: anchor links with smooth scrolling, active-section highlight, skip link, Escape closes the mobile menu.
- **Treatment cards**: "Book this treatment" scrolls to the form and preselects that treatment.
- **Booking form**: client-side validation (name, phone, email, treatment, date within 6 months, time, consent),
  inline errors linked with `aria-describedby`, focus moves to the first invalid field, and a confirmation
  screen with a local reference code. **Nothing is sent or stored.**
- **Performance**: responsive `srcset`/`sizes`, lazy-loaded images except the hero, explicit aspect ratios (no layout shift),
  system-font fallbacks, ~59 kB gzipped JavaScript.
- **Accessibility**: semantic landmarks, one `h1`, labelled sections, visible focus rings, `prefers-reduced-motion` respected.
- **SEO**: title, description, Open Graph tags and `MedicalBusiness` JSON-LD in `index.html`.

## Project structure

```
src/
  App.tsx                      Page composition and "book this treatment" handler
  index.css                    Tailwind layers, focus and reduced-motion rules
  data/                        All copy and content: images, treatments, FAQs, testimonials, clinic details
  lib/validation.ts            Pure form validation (easy to unit test)
  hooks/                       useActiveSection, useScrolled
  components/
    layout/                    Header, Footer
    sections/                  Hero, About, Treatments, WhyChoose, Specialist, Testimonials, Faq, Booking, BookingForm
    ui/                        Button, Photo, Icon, Logo, Container, SectionHeading
```

To change wording, edit `src/data/*`. To change colours or fonts, edit `tailwind.config.ts` and the font link in `index.html`.

## Before using this for a real clinic

- Replace the fictional contact details in `src/data/content.ts` and the JSON-LD block in `index.html`.
- Replace the doctor profile and testimonials with real, consented content.
- Connect `handleSubmit` in `BookingForm.tsx` to your own backend, and add a privacy policy and consent wording
  that meets UAE data-protection and health-advertising rules.
- Swap the stock photos for your own.

## Image credits

Photos are hosted on Unsplash and used under the [Unsplash License](https://unsplash.com/license).
Photographers: Look Studio, kimia kazemi, Farhad Ibrahimzade, Patient Perfect, Dominique Rivas,
Vitaly Gariev, Ernesto Samaniego, Rosa Rafael.
If an image ever fails to load, `Photo` falls back to a neutral gradient so the layout never breaks.
The photo ids live in `src/data/images.ts`.

## Not included on purpose

No deployment config, analytics, tracking, CRM, payment gateway or patient-data handling.
