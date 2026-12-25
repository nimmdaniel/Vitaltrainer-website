'use strict';

// Booking stays on the existing appointment site. No visitor data is collected.
const bookingBar = document.querySelector('#mobile-booking');
const heroBooking = document.querySelector('#hero-booking');
const finalBooking = document.querySelector('#buchen');

if (bookingBar && heroBooking && finalBooking && 'IntersectionObserver' in window) {
  let heroVisible = true;
  let footerVisible = false;
  const updateBookingBar = () => {
    bookingBar.hidden = heroVisible || footerVisible;
  };
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.target === heroBooking) heroVisible = entry.isIntersecting;
      if (entry.target === finalBooking) footerVisible = entry.isIntersecting;
    }
    updateBookingBar();
  }, { threshold: 0 });
  observer.observe(heroBooking);
  observer.observe(finalBooking);
}
