// ===== FORMULAIRES AVEC EMAILJS =====
// ─────────────────────────────────────────────────────────────────
//  CONFIGURATION  — remplacez les valeurs ci-dessous par les vôtres
//  après avoir créé votre compte sur https://www.emailjs.com
// ─────────────────────────────────────────────────────────────────
const EMAILJS_PUBLIC_KEY         = '2f5AfEA3h51Uvfv62';
const EMAILJS_SERVICE_ID         = 'service_pfxbhg9';
const EMAILJS_TEMPLATE_CONTACT   = 'template_p3uu1xp';
const EMAILJS_TEMPLATE_CARRIERE  = 'template_77y90qh';

document.addEventListener('DOMContentLoaded', () => {

  // Initialiser EmailJS
  if (typeof emailjs !== 'undefined') {
    emailjs.init(EMAILJS_PUBLIC_KEY);
  }

  // ---- Formulaire CONTACT ----
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!validateForm(contactForm)) return;

      const btn = contactForm.querySelector('button[type="submit"]');
      setLoading(btn, true);

      const params = {
        to_email:   'terangachicken79@gmail.com',
        prenom:     contactForm.prenom.value,
        nom:        contactForm.nom.value,
        email:      contactForm.email.value,
        telephone:  contactForm.telephone.value || 'Non renseigné',
        sujet:      contactForm.sujet.value,
        message:    contactForm.message.value,
      };

      try {
        await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_CONTACT, params);
        showSuccess(contactForm, '✅ Message envoyé ! Nous vous répondrons dans les plus brefs délais.');
      } catch (err) {
        showError(contactForm, '❌ Échec de l\'envoi. Vérifiez votre connexion ou contactez-nous directement au +221 77 621 86 78.');
        console.error('EmailJS error:', err);
      } finally {
        setLoading(btn, false);
      }
    });
  }

  // ---- Formulaire CANDIDATURE ----
  const carrierForm = document.getElementById('carrierForm');
  if (carrierForm) {
    const cvLien = document.getElementById('cvLien');

    carrierForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!validateForm(carrierForm)) return;

      // Le lien du CV est facultatif, mais s'il est rempli il doit être valide
      const lien = cvLien ? cvLien.value.trim() : '';
      if (lien && !/^https?:\/\/\S+\.\S+/.test(lien)) {
        cvLien.style.borderColor = '#e53935';
        cvLien.focus();
        return;
      }

      const btn = carrierForm.querySelector('button[type="submit"]');
      setLoading(btn, true);

      const params = {
        to_email:   'terangachicken79@gmail.com',
        prenom:     carrierForm.prenom.value,
        nom:        carrierForm.nom.value,
        email:      carrierForm.email.value,
        telephone:  carrierForm.telephone.value,
        poste:      carrierForm.poste.value,
        motivation: carrierForm.motivation.value,
        cv_fichier: cvLien?.value.trim() || 'Aucun lien de CV fourni',
      };

      try {
        await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_CARRIERE, params);
        showSuccess(carrierForm, '🎉 Candidature envoyée ! Nous examinerons votre dossier et vous contacterons.');
      } catch (err) {
        showError(carrierForm, '❌ Échec de l\'envoi. Réessayez ou envoyez votre candidature à terangachicken79@gmail.com');
        console.error('EmailJS error:', err);
      } finally {
        setLoading(btn, false);
      }
    });
  }

  // ─── UTILITAIRES ───────────────────────────────────────────────

  function validateForm(form) {
    let valid = true;
    form.querySelectorAll('[required]').forEach(field => {
      if (!field.value.trim()) {
        field.style.borderColor = '#e53935';
        valid = false;
      } else {
        field.style.borderColor = '';
      }
      if (field.type === 'email' && field.value) {
        const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value);
        if (!ok) { field.style.borderColor = '#e53935'; valid = false; }
      }
    });
    if (!valid) {
      form.querySelector('[style*="e53935"]')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    return valid;
  }

  function setLoading(btn, loading) {
    btn.disabled = loading;
    btn.textContent = loading ? 'Envoi en cours…' : btn.dataset.label || btn.textContent;
    if (!btn.dataset.label) btn.dataset.label = btn.textContent;
  }

  function showSuccess(form, msg) {
    form.reset();
    showBanner(form, msg, 'success');
  }

  function showError(form, msg) {
    showBanner(form, msg, 'error');
  }

  function showBanner(form, msg, type) {
    let el = form.querySelector('.success-msg');
    if (!el) { el = document.createElement('div'); el.className = 'success-msg'; form.appendChild(el); }
    el.textContent = msg;
    el.style.background = type === 'error' ? '#fdecea' : '';
    el.style.borderColor = type === 'error' ? '#e53935' : '';
    el.style.color       = type === 'error' ? '#c62828' : '';
    el.classList.add('show');
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setTimeout(() => el.classList.remove('show'), 10000);
  }

  document.querySelectorAll('input, textarea, select').forEach(field => {
    field.addEventListener('input', () => { field.style.borderColor = ''; });
  });
});
