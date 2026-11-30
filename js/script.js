/* =========================================================
   NEXUS SOUND LAB - Logica e Interactividad JavaScript
   1. Filtro dinamico de tarjetas por categoria (catalogo.html)
   2. Poblado dinamico de Modal de especificaciones (catalogo.html)
   3. Validacion de formulario con alertas dinamicas (contacto.html)
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  // --- FUNCIONALIDAD 1: Filtro de catalogo por categoria ---
  const filterButtons = document.querySelectorAll('[data-filter]');
  const catalogItems = document.querySelectorAll('.catalog-item');
  const counterBadge = document.getElementById('catalog-count');

  if (filterButtons.length > 0 && catalogItems.length > 0) {
    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterButtons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        const selectedCategory = btn.getAttribute('data-filter');
        let visibleCount = 0;

        catalogItems.forEach((item) => {
          const itemCat = item.getAttribute('data-category');
          if (selectedCategory === 'todos' || itemCat === selectedCategory) {
            item.classList.remove('d-none');
            visibleCount++;
          } else {
            item.classList.add('d-none');
          }
        });

        if (counterBadge) {
          counterBadge.textContent = `Mostrando ${visibleCount} equipos / servicios`;
        }
      });
    });
  }

  // --- FUNCIONALIDAD 2: Apertura dinamica de Modal con detalles ---
  const detailButtons = document.querySelectorAll('.btn-detalle');
  const modalTitle = document.getElementById('modalProductoTitulo');
  const modalImg = document.getElementById('modalProductoImg');
  const modalDesc = document.getElementById('modalProductoDesc');
  const modalSpecs = document.getElementById('modalProductoSpecs');
  const modalPrice = document.getElementById('modalProductoPrecio');

  if (detailButtons.length > 0 && modalTitle) {
    detailButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        modalTitle.textContent = btn.getAttribute('data-title');
        modalImg.src = btn.getAttribute('data-img');
        modalImg.alt = btn.getAttribute('data-title');
        modalDesc.textContent = btn.getAttribute('data-desc');
        modalPrice.textContent = btn.getAttribute('data-price');

        const specsRaw = btn.getAttribute('data-specs') || '';
        modalSpecs.innerHTML = '';
        specsRaw.split('|').forEach((spec) => {
          if (spec.trim()) {
            const li = document.createElement('li');
            li.className = 'mb-1';
            li.textContent = spec.trim();
            modalSpecs.appendChild(li);
          }
        });
      });
    });
  }

  // --- FUNCIONALIDAD 3: Validacion de formulario con alertas dinamicas ---
  const contactForm = document.getElementById('formContacto');
  const alertContainer = document.getElementById('alertaFormulario');

  if (contactForm && alertContainer) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const nombre = document.getElementById('nombre');
      const correo = document.getElementById('correo');
      const servicio = document.getElementById('servicio');
      const mensaje = document.getElementById('mensaje');

      let errores = [];
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      // Limpiar estados previos
      [nombre, correo, servicio, mensaje].forEach((el) => {
        el.classList.remove('is-invalid', 'is-valid');
      });

      if (nombre.value.trim().length < 3) {
        errores.push('Ingresa tu nombre completo (minimo 3 caracteres).');
        nombre.classList.add('is-invalid');
      } else {
        nombre.classList.add('is-valid');
      }

      if (!emailRegex.test(correo.value.trim())) {
        errores.push('Ingresa un correo electronico valido (ejemplo@dominio.com).');
        correo.classList.add('is-invalid');
      } else {
        correo.classList.add('is-valid');
      }

      if (!servicio.value) {
        errores.push('Selecciona un motivo o servicio de interes.');
        servicio.classList.add('is-invalid');
      } else {
        servicio.classList.add('is-valid');
      }

      if (mensaje.value.trim().length < 15) {
        errores.push('El mensaje debe tener al menos 15 caracteres para detallar tu consulta.');
        mensaje.classList.add('is-invalid');
      } else {
        mensaje.classList.add('is-valid');
      }

      if (errores.length > 0) {
        alertContainer.innerHTML = `
          <div class="alert alert-danger alert-dismissible fade show" role="alert">
            <strong>Corrige los siguientes campos antes de enviar:</strong>
            <ul class="mb-0 mt-1">
              ${errores.map((err) => `<li>${err}</li>`).join('')}
            </ul>
            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Cerrar"></button>
          </div>
        `;
      } else {
        alertContainer.innerHTML = `
          <div class="alert alert-success alert-dismissible fade show" role="alert">
            <strong>Solicitud enviada con exito, ${nombre.value.trim()}.</strong>
            Hemos registrado tu consulta sobre <em>${servicio.options[servicio.selectedIndex].text}</em> y te responderemos a <strong>${correo.value.trim()}</strong> en menos de 24 horas.
            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Cerrar"></button>
          </div>
        `;
        contactForm.reset();
        [nombre, correo, servicio, mensaje].forEach((el) => el.classList.remove('is-valid'));
      }
    });
  }
});
