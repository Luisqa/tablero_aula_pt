// SPDX-License-Identifier: AGPL-3.0-or-later
// ====================================================================
// TABLERO AULA PT - APLICACIÓN PRINCIPAL
// Integrado con la API oficial y Catálogo de ARASAAC (https://beta.arasaac.org)
// Comunicación Aumentativa, Horarios y Checklists para Pizarra Digital
// ====================================================================

const AppState = {
  pictograms: [],
  students: [],
  settings: {},
  selectedCategory: 'rutinas',
  sentenceStrip: [],
  isEditMode: false,
  activeStudentId: null,
  
  // Para modales de edición de pictogramas
  editingPictoId: null,
  selectedPictoIcon: 'saludo',
  selectedArasaacId: 4740,
  customPictoImage: null,

  // Para modal de edición de alumnos
  editingStudentId: null,
  customStudentPhoto: null,
  editingStudentTasks: []
};

// ================= INICIALIZACIÓN =================
document.addEventListener('DOMContentLoaded', () => {
  initApp();
});

function initApp() {
  // Cargar datos (con pictos y horarios vinculados a ARASAAC)
  AppState.pictograms = StorageManager.loadPictograms();
  AppState.students = StorageManager.loadStudents();
  AppState.settings = StorageManager.loadSettings();

  // Aplicar ajustes
  if (AppState.settings.speechRate) {
    AudioManager.speechRate = AppState.settings.speechRate;
  }
  if (AppState.settings.speechEnabled !== undefined) {
    AudioManager.speechEnabled = AppState.settings.speechEnabled;
    updateSpeechButtonUI();
  }

  // Render inicial
  renderPictograms();
  renderSentenceStrip();
  renderStudentsSidebar();

  // Registrar eventos
  setupEventListeners();
  initConfetti();
}

// ================= EVENT LISTENERS =================
function setupEventListeners() {
  // Filtros de categoría
  document.querySelectorAll('.cat-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
      const targetBtn = e.currentTarget;
      targetBtn.classList.add('active');
      AppState.selectedCategory = targetBtn.dataset.cat;
      AudioManager.playClick();
      renderPictograms();
    });
  });

  // Tira de frase: Hablar y Borrar
  document.getElementById('btn-speak-strip').addEventListener('click', () => {
    speakSentenceStrip();
  });

  document.getElementById('btn-clear-strip').addEventListener('click', () => {
    clearSentenceStrip();
  });

  // Modo Edición
  const btnToggleEdit = document.getElementById('btn-toggle-edit');
  btnToggleEdit.addEventListener('click', () => {
    AppState.isEditMode = !AppState.isEditMode;
    if (AppState.isEditMode) {
      btnToggleEdit.classList.add('edit-active');
      btnToggleEdit.querySelector('.btn-text').textContent = 'Modo Aula (Listo)';
      document.body.classList.add('edit-mode');
      showToast('✏️ Modo Edición activado: Puedes añadir, mover o editar pictogramas');
    } else {
      btnToggleEdit.classList.remove('edit-active');
      btnToggleEdit.querySelector('.btn-text').textContent = 'Modo Edición';
      document.body.classList.remove('edit-mode');
      showToast('🔒 Modo Aula activado: Protegido para uso de los alumnos');
    }
    renderPictograms();
  });

  // Alternar Voz
  document.getElementById('btn-toggle-speech').addEventListener('click', () => {
    AudioManager.speechEnabled = !AudioManager.speechEnabled;
    AppState.settings.speechEnabled = AudioManager.speechEnabled;
    StorageManager.saveSettings(AppState.settings);
    updateSpeechButtonUI();
    showToast(AudioManager.speechEnabled ? '🔊 Voz activada' : '🔇 Voz silenciada');
  });

  // Pantalla Completa
  document.getElementById('btn-fullscreen').addEventListener('click', () => {
    toggleFullscreen();
  });

  // Botón Nuevo Día / Reiniciar todas las checklists
  document.getElementById('btn-reset-all-schedules').addEventListener('click', () => {
    if (confirm('¿Quieres reiniciar las checklists de todos los alumnos para empezar un nuevo día?')) {
      resetAllStudentsDay();
    }
  });

  // Añadir Pictograma
  document.getElementById('btn-add-picto-main').addEventListener('click', () => {
    openPictoModal();
  });

  // Botón Catálogo Global ARASAAC
  document.getElementById('btn-open-arasaac-global').addEventListener('click', () => {
    openArasaacExplorerModal();
  });

  // Búsqueda ARASAAC en modal de añadir pictograma
  document.getElementById('btn-do-arasaac-search').addEventListener('click', () => {
    performArasaacSearchInModal();
  });

  document.getElementById('picto-arasaac-search-input').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      performArasaacSearchInModal();
    }
  });

  // Cargar ID directo de ARASAAC
  document.getElementById('btn-load-arasaac-id').addEventListener('click', () => {
    const rawVal = document.getElementById('picto-input-arasaac-id').value;
    const parsedId = ArasaacService.parseInputForId(rawVal);
    if (parsedId) {
      AppState.selectedArasaacId = parsedId;
      AppState.customPictoImage = null;
      updatePictoPreview();
      showToast(`✅ Pictograma ARASAAC #${parsedId} seleccionado`);
    } else {
      alert('Por favor introduce un ID numérico válido de ARASAAC (ej: 32446)');
    }
  });

  // Búsqueda en Explorador Global ARASAAC
  document.getElementById('btn-do-arasaac-explorer-search').addEventListener('click', () => {
    performArasaacExplorerSearch();
  });

  document.getElementById('arasaac-explorer-input').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      performArasaacExplorerSearch();
    }
  });

  // Modales - Cierres
  document.getElementById('btn-close-schedule-modal').addEventListener('click', () => {
    closeModal('modal-schedule');
  });

  document.getElementById('btn-close-picto-modal').addEventListener('click', () => {
    closeModal('modal-picto-form');
  });

  document.getElementById('btn-cancel-picto').addEventListener('click', () => {
    closeModal('modal-picto-form');
  });

  document.getElementById('btn-save-picto').addEventListener('click', () => {
    savePictoForm();
  });

  document.getElementById('btn-close-arasaac-explorer').addEventListener('click', () => {
    closeModal('modal-arasaac-explorer');
  });

  document.getElementById('btn-close-arasaac-explorer-foot').addEventListener('click', () => {
    closeModal('modal-arasaac-explorer');
  });

  // Modal Alumno: Reiniciar tareas y Personalizar
  document.getElementById('btn-reset-student-schedule').addEventListener('click', () => {
    if (AppState.activeStudentId) {
      resetStudentSchedule(AppState.activeStudentId);
    }
  });

  document.getElementById('btn-edit-student-schedule').addEventListener('click', () => {
    if (AppState.activeStudentId) {
      openStudentEditModal(AppState.activeStudentId);
    }
  });

  document.getElementById('btn-close-student-edit-modal').addEventListener('click', () => {
    closeModal('modal-student-edit');
  });

  document.getElementById('btn-cancel-student-edit').addEventListener('click', () => {
    closeModal('modal-student-edit');
  });

  document.getElementById('btn-save-student-edit').addEventListener('click', () => {
    saveStudentEditForm();
  });

  document.getElementById('btn-add-task-to-student').addEventListener('click', () => {
    addNewTaskToStudentDraft();
  });

  // Ajustes y Copia de seguridad
  document.getElementById('btn-open-settings').addEventListener('click', () => {
    openModal('modal-settings');
  });

  document.getElementById('btn-close-settings-modal').addEventListener('click', () => {
    closeModal('modal-settings');
  });

  document.getElementById('btn-save-settings').addEventListener('click', () => {
    closeModal('modal-settings');
  });

  document.getElementById('btn-export-backup').addEventListener('click', () => {
    StorageManager.exportBackup();
    showToast('💾 Copia de seguridad descargada con éxito');
  });

  document.getElementById('btn-export-anon-backup').addEventListener('click', () => {
    StorageManager.exportAnonymousBackup();
    showToast('🔒 Copia de seguridad ANONIMIZADA descargada con éxito');
  });

  // Atajo de accesibilidad por teclado: Escape para cerrar modales
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-overlay.active').forEach(m => m.classList.remove('active'));
    }
  });

  document.getElementById('backup-file-input').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
      StorageManager.importBackup(file, (data) => {
        AppState.pictograms = data.pictograms;
        AppState.students = data.students;
        renderPictograms();
        renderStudentsSidebar();
        closeModal('modal-settings');
        showToast('✅ Copia de seguridad restaurada correctamente');
      }, (err) => {
        alert('Error al importar la copia: ' + err.message);
      });
    }
  });

  document.getElementById('range-speech-rate').addEventListener('input', (e) => {
    AudioManager.speechRate = parseFloat(e.target.value);
    AppState.settings.speechRate = AudioManager.speechRate;
    StorageManager.saveSettings(AppState.settings);
  });

  document.getElementById('btn-reset-factory').addEventListener('click', () => {
    if (confirm('¿Seguro que deseas restablecer todos los alumnos, pictogramas y horarios con los datos de ARASAAC iniciales?')) {
      StorageManager.resetToDefaults();
      AppState.pictograms = StorageManager.loadPictograms();
      AppState.students = StorageManager.loadStudents();
      renderPictograms();
      renderStudentsSidebar();
      closeModal('modal-settings');
      showToast('🔄 Se han restablecido los valores de ARASAAC de fábrica');
    }
  });

  // Carga de archivo local para Pictograma
  document.getElementById('picto-file-input').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        AppState.customPictoImage = event.target.result;
        AppState.selectedArasaacId = null;
        updatePictoPreview();
        showToast('📁 Imagen propia cargada');
      };
      reader.readAsDataURL(file);
    }
  });

  // Carga de foto para Alumno
  document.getElementById('student-photo-file-input').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        AppState.customStudentPhoto = event.target.result;
        renderStudentEditAvatarPreview();
        showToast('📷 Foto del alumno actualizada');
      };
      reader.readAsDataURL(file);
    }
  });

  // Cerrar modales pulsando en el fondo oscuro
  document.querySelectorAll('.modal-overlay').forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('active');
      }
    });
  });
}

function updateSpeechButtonUI() {
  const btn = document.getElementById('btn-toggle-speech');
  if (AudioManager.speechEnabled) {
    btn.querySelector('.icon').textContent = '🔊';
    btn.querySelector('.btn-text').textContent = 'Voz: Activada';
  } else {
    btn.querySelector('.icon').textContent = '🔇';
    btn.querySelector('.btn-text').textContent = 'Voz: Silencio';
  }
}

function toggleFullscreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen().catch(err => {
      console.warn('Fullscreen no disponible', err);
    });
  } else {
    document.exitFullscreen().catch(err => console.warn(err));
  }
}

// ================= RENDERIZADO DE LOS PICTOGRAMAS DEL TABLERO =================
function renderPictograms() {
  const container = document.getElementById('pictograms-grid');
  container.innerHTML = '';

  // Filtrar según categoría seleccionada
  let filtered = AppState.pictograms;
  if (AppState.selectedCategory !== 'todas') {
    filtered = AppState.pictograms.filter(p => p.category === AppState.selectedCategory);
  }

  // Ordenar por orden guardado
  filtered.sort((a, b) => (a.order || 0) - (b.order || 0));

  filtered.forEach((picto, index) => {
    const card = document.createElement('div');
    card.className = 'picto-card';
    card.dataset.id = picto.id;
    card.dataset.category = picto.category;
    card.title = picto.title;
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', `Pictograma: ${picto.title}`);

    // Soporte de interacción por teclado (Enter / Espacio)
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        card.click();
      }
    });

    // Obtener imagen oficial de ARASAAC con fallback a SVG
    const imgHtml = getIconHtml(picto.iconId, picto.customImage, picto.arasaacId);

    card.innerHTML = `
      <div class="edit-controls">
        <button class="btn-mini-control" data-action="left" title="Mover a la izquierda">◀</button>
        <button class="btn-mini-control edit" data-action="edit" title="Editar">✎</button>
        <button class="btn-mini-control" data-action="right" title="Mover a la derecha">▶</button>
        <button class="btn-mini-control delete" data-action="delete" title="Eliminar">✕</button>
      </div>
      <div class="picto-image-container">
        ${imgHtml}
      </div>
      <div class="picto-card-title">${picto.title}</div>
    `;

    // Eventos táctiles y de click
    card.addEventListener('click', (e) => {
      // Si pulsa un botón de control en modo edición
      const actionBtn = e.target.closest('.btn-mini-control');
      if (actionBtn) {
        e.stopPropagation();
        const action = actionBtn.dataset.action;
        handlePictoAction(action, picto.id, index, filtered);
        return;
      }

      // Si estamos en modo edición, abrir editor
      if (AppState.isEditMode) {
        openPictoModal(picto.id);
        return;
      }

      // Modo normal de uso del alumno: Reproducir voz y añadir a la tira de frase
      handlePictoClick(picto);
    });

    container.appendChild(card);
  });
}

function handlePictoClick(picto) {
  AudioManager.playClick();
  AudioManager.speak(picto.speakText || picto.title);
  addToSentenceStrip(picto);
}

function handlePictoAction(action, pictoId, index, currentList) {
  if (action === 'delete') {
    if (confirm('¿Deseas eliminar este pictograma del tablero?')) {
      AppState.pictograms = AppState.pictograms.filter(p => p.id !== pictoId);
      StorageManager.savePictograms(AppState.pictograms);
      renderPictograms();
      showToast('🗑️ Pictograma eliminado');
    }
  } else if (action === 'edit') {
    openPictoModal(pictoId);
  } else if (action === 'left' && index > 0) {
    const prevPicto = currentList[index - 1];
    const tempOrder = picto.order;
    picto.order = prevPicto.order;
    prevPicto.order = tempOrder;
    StorageManager.savePictograms(AppState.pictograms);
    renderPictograms();
  } else if (action === 'right' && index < currentList.length - 1) {
    const nextPicto = currentList[index + 1];
    const tempOrder = picto.order;
    picto.order = nextPicto.order;
    nextPicto.order = tempOrder;
    StorageManager.savePictograms(AppState.pictograms);
    renderPictograms();
  }
}

// ================= TIRA DE COMUNICACIÓN =================
function addToSentenceStrip(picto) {
  AppState.sentenceStrip.push(picto);
  renderSentenceStrip();
}

function clearSentenceStrip() {
  if (AppState.sentenceStrip.length > 0) {
    AppState.sentenceStrip = [];
    AudioManager.playClick();
    renderSentenceStrip();
    showToast('🧹 Tira de frase vaciada');
  }
}

function speakSentenceStrip() {
  if (AppState.sentenceStrip.length === 0) return;
  const fullSentence = AppState.sentenceStrip.map(p => p.speakText || p.title).join(', ');
  AudioManager.speak(fullSentence);
}

function renderSentenceStrip() {
  const container = document.getElementById('sentence-strip');
  container.innerHTML = '';

  if (AppState.sentenceStrip.length === 0) {
    container.innerHTML = `
      <div class="strip-empty-hint">
        <span>👆 Pulsa sobre los pictogramas para formar una frase o reproducir su sonido</span>
      </div>
    `;
    return;
  }

  AppState.sentenceStrip.forEach((picto, idx) => {
    const item = document.createElement('div');
    item.className = 'strip-item';
    const imgHtml = getIconHtml(picto.iconId, picto.customImage, picto.arasaacId);
    item.innerHTML = `
      ${imgHtml}
      <span class="strip-item-title">${picto.title}</span>
    `;

    // Al tocar un elemento de la tira, pronunciarlo y permitir quitarlo
    item.addEventListener('click', () => {
      AudioManager.speak(picto.speakText || picto.title);
      AppState.sentenceStrip.splice(idx, 1);
      renderSentenceStrip();
    });

    container.appendChild(item);
  });

  // Auto-scroll al final de la tira
  container.scrollLeft = container.scrollWidth;
}

// ================= RENDERIZADO DE LOS 6 ALUMNOS (BARRA DERECHA) =================
function renderStudentsSidebar() {
  const container = document.getElementById('students-container');
  container.innerHTML = '';

  AppState.students.forEach((student) => {
    const totalTasks = student.schedule.length;
    const completedTasks = student.schedule.filter(t => t.completed).length;
    const percentage = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
    const isAllDone = totalTasks > 0 && completedTasks === totalTasks;

    const card = document.createElement('div');
    card.className = `student-card ${isAllDone ? 'all-completed' : ''}`;
    card.dataset.id = student.id;
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', `Horario de ${student.name}: ${completedTasks} de ${totalTasks} tareas completadas`);

    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        card.click();
      }
    });

    // Avatar: foto personalizada o svg
    let avatarHtml = '';
    if (student.customPhoto) {
      avatarHtml = `<img src="${student.customPhoto}" alt="${student.name}" />`;
    } else {
      avatarHtml = SVG_ICONS[student.avatarId] || SVG_ICONS['avatar-1'];
    }

    card.innerHTML = `
      <div class="student-avatar-wrapper">
        ${avatarHtml}
      </div>
      <div class="student-info">
        <div class="student-name-row">
          <span class="student-name">${student.name}</span>
          <span class="student-progress-text">${completedTasks}/${totalTasks}</span>
        </div>
        <div class="student-progress-bar-bg">
          <div class="student-progress-bar-fill" style="width: ${percentage}%;"></div>
        </div>
      </div>
      <div class="student-badge-all-done">¡HECHO! ✓</div>
    `;

    // Al pulsar en cualquier alumno: abrir su Horario Checklist
    card.addEventListener('click', () => {
      AudioManager.playClick();
      openScheduleModal(student.id);
    });

    container.appendChild(card);
  });
}

// ================= MODAL DEL HORARIO / CHECKLIST =================
function openScheduleModal(studentId) {
  AppState.activeStudentId = studentId;
  const student = AppState.students.find(s => s.id === studentId);
  if (!student) return;

  // Actualizar cabecera del modal
  document.getElementById('modal-student-name').textContent = `Horario de ${student.name}`;
  const avatarContainer = document.getElementById('modal-student-avatar');
  if (student.customPhoto) {
    avatarContainer.innerHTML = `<img src="${student.customPhoto}" alt="${student.name}" class="student-modal-avatar" />`;
  } else {
    avatarContainer.innerHTML = SVG_ICONS[student.avatarId] || SVG_ICONS['avatar-1'];
  }

  // Renderizar la checklist de tareas
  renderStudentScheduleList(student);

  // Abrir modal
  openModal('modal-schedule');
}

function renderStudentScheduleList(student) {
  const container = document.getElementById('modal-schedule-list');
  container.innerHTML = '';

  const total = student.schedule.length;
  const completed = student.schedule.filter(t => t.completed).length;
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  // Actualizar barra de progreso del modal
  document.getElementById('modal-schedule-progress-fill').style.width = `${percentage}%`;
  document.getElementById('modal-schedule-progress-text').textContent = `${completed} de ${total} tareas completadas (${percentage}%)`;

  student.schedule.forEach((task, index) => {
    const taskCard = document.createElement('div');
    taskCard.className = `schedule-task-card ${task.completed ? 'is-completed' : ''}`;
    taskCard.setAttribute('tabindex', '0');
    taskCard.setAttribute('role', 'button');
    taskCard.setAttribute('aria-label', `Tarea ${task.time || index + 1}: ${task.title}. Estado: ${task.completed ? 'completada' : 'pendiente'}`);

    taskCard.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        taskCard.click();
      }
    });
    
    // Obtener imagen de ARASAAC para la tarea
    const pictoHtml = getIconHtml(task.iconId, null, task.arasaacId);

    taskCard.innerHTML = `
      <div class="task-left">
        <div class="task-picto-icon">
          ${pictoHtml}
        </div>
        <div class="task-details">
          <span class="task-time-badge">${task.time || `Tarea ${index + 1}`}</span>
          <span class="task-title">${task.title}</span>
        </div>
      </div>
      <button class="task-check-btn" title="Marcar tarea como completada">
        <div class="task-check-circle">
          ${task.completed ? '✓' : ''}
        </div>
        <span>${task.completed ? '¡Completada!' : 'Marcar'}</span>
      </button>
    `;

    // Al tocar la tarea completa o el botón check: alternar estado
    taskCard.addEventListener('click', () => {
      toggleTaskState(student.id, task.id);
    });

    container.appendChild(taskCard);
  });
}

function toggleTaskState(studentId, taskId) {
  const student = AppState.students.find(s => s.id === studentId);
  if (!student) return;

  const task = student.schedule.find(t => t.id === taskId);
  if (!task) return;

  task.completed = !task.completed;

  // Guardar en almacenamiento
  StorageManager.saveStudents(AppState.students);

  // Sonido y feedback
  if (task.completed) {
    AudioManager.playTaskDone();
    AudioManager.speak(`${task.title}, ¡completado!`);

    // Comprobar si completó todas las tareas del día
    const allDone = student.schedule.every(t => t.completed);
    if (allDone) {
      setTimeout(() => {
        AudioManager.playCelebration();
        AudioManager.speak(`¡Enhorabuena ${student.name}! Has completado todas las tareas de hoy.`);
        triggerConfetti();
      }, 400);
    }
  } else {
    AudioManager.playClick();
  }

  // Re-renderizar checklist y barra lateral
  renderStudentScheduleList(student);
  renderStudentsSidebar();
}

function resetStudentSchedule(studentId) {
  const student = AppState.students.find(s => s.id === studentId);
  if (!student) return;

  student.schedule.forEach(t => t.completed = false);
  StorageManager.saveStudents(AppState.students);
  AudioManager.playClick();
  renderStudentScheduleList(student);
  renderStudentsSidebar();
  showToast(`🔄 Horario de ${student.name} reiniciado`);
}

function resetAllStudentsDay() {
  AppState.students.forEach(student => {
    student.schedule.forEach(t => t.completed = false);
  });
  StorageManager.saveStudents(AppState.students);
  AudioManager.playClick();
  renderStudentsSidebar();
  if (AppState.activeStudentId) {
    const student = AppState.students.find(s => s.id === AppState.activeStudentId);
    if (student) renderStudentScheduleList(student);
  }
  showToast('☀️ ¡Nuevo día iniciado! Todas las tareas están listas');
}

// ================= MODAL DE AÑADIR / EDITAR PICTOGRAMA CON ARASAAC =================
function openPictoModal(pictoId = null) {
  AppState.editingPictoId = pictoId;
  AppState.customPictoImage = null;

  const titleInput = document.getElementById('picto-input-title');
  const speakInput = document.getElementById('picto-input-speak');
  const catSelect = document.getElementById('picto-input-cat');
  const modalTitle = document.getElementById('picto-form-title');
  const arasaacSearchInput = document.getElementById('picto-arasaac-search-input');
  const arasaacResults = document.getElementById('picto-arasaac-results');

  arasaacResults.innerHTML = '<div class="arasaac-empty-text">Escribe una palabra y pulsa "Buscar" o selecciona abajo</div>';

  if (pictoId) {
    const picto = AppState.pictograms.find(p => p.id === pictoId);
    if (picto) {
      modalTitle.textContent = 'Editar Pictograma';
      titleInput.value = picto.title;
      speakInput.value = picto.speakText || picto.title;
      catSelect.value = picto.category;
      AppState.selectedPictoIcon = picto.iconId;
      AppState.selectedArasaacId = picto.arasaacId || null;
      AppState.customPictoImage = picto.customImage || null;
      arasaacSearchInput.value = picto.title;
      document.getElementById('picto-input-arasaac-id').value = picto.arasaacId || '';
    }
  } else {
    modalTitle.textContent = 'Añadir Nuevo Pictograma de ARASAAC';
    titleInput.value = '';
    speakInput.value = '';
    catSelect.value = AppState.selectedCategory !== 'todas' ? AppState.selectedCategory : 'rutinas';
    AppState.selectedPictoIcon = 'trabajo';
    AppState.selectedArasaacId = 6624; // Por defecto: trabajar
    arasaacSearchInput.value = '';
    document.getElementById('picto-input-arasaac-id').value = '';
  }

  updatePictoPreview();
  openModal('modal-picto-form');
}

async function performArasaacSearchInModal() {
  const query = document.getElementById('picto-arasaac-search-input').value.trim();
  const resultsContainer = document.getElementById('picto-arasaac-results');

  if (!query) {
    resultsContainer.innerHTML = '<div class="arasaac-empty-text">Por favor, escribe una palabra para buscar en ARASAAC</div>';
    return;
  }

  resultsContainer.innerHTML = '<div class="arasaac-empty-text">⏳ Consultando el catálogo oficial de ARASAAC...</div>';

  const results = await ArasaacService.search(query);

  if (!results || results.length === 0) {
    resultsContainer.innerHTML = `<div class="arasaac-empty-text">No se encontraron pictogramas para "${query}". Intenta con otra palabra parecida o búscalo en <a href="https://beta.arasaac.org/pictograms/search" target="_blank">beta.arasaac.org</a>.</div>`;
    return;
  }

  resultsContainer.innerHTML = '';
  results.forEach(item => {
    const card = document.createElement('div');
    card.className = `arasaac-result-card ${AppState.selectedArasaacId === item.id ? 'selected' : ''}`;
    card.innerHTML = `
      <img src="${item.imageUrl}" alt="${item.title}" loading="lazy" />
      <span title="${item.title}">${item.title}</span>
    `;

    card.addEventListener('click', () => {
      document.querySelectorAll('#picto-arasaac-results .arasaac-result-card').forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');

      AppState.selectedArasaacId = item.id;
      AppState.customPictoImage = null; // Priorizar ARASAAC

      // Autocompletar título y texto hablado si estaban vacíos o corresponden a una nueva selección
      const titleInput = document.getElementById('picto-input-title');
      const speakInput = document.getElementById('picto-input-speak');
      titleInput.value = item.title;
      speakInput.value = `Quiero ${item.title.toLowerCase()}`;
      document.getElementById('picto-input-arasaac-id').value = item.id;

      updatePictoPreview();
      AudioManager.speak(item.title);
    });

    resultsContainer.appendChild(card);
  });
}

function updatePictoPreview() {
  const previewBox = document.getElementById('picto-preview-box');
  const info = document.getElementById('picto-preview-info');

  previewBox.innerHTML = getIconHtml(AppState.selectedPictoIcon, AppState.customPictoImage, AppState.selectedArasaacId);

  if (AppState.selectedArasaacId) {
    info.textContent = `Pictograma Oficial ARASAAC (#${AppState.selectedArasaacId})`;
  } else if (AppState.customPictoImage) {
    info.textContent = 'Imagen personalizada subida';
  } else {
    info.textContent = 'Icono vectorial de reserva';
  }
}

function savePictoForm() {
  const title = document.getElementById('picto-input-title').value.trim();
  const speakText = document.getElementById('picto-input-speak').value.trim() || title;
  const category = document.getElementById('picto-input-cat').value;

  if (!title) {
    alert('Por favor, introduce un título para el pictograma.');
    return;
  }

  if (AppState.editingPictoId) {
    // Editar existente
    const picto = AppState.pictograms.find(p => p.id === AppState.editingPictoId);
    if (picto) {
      picto.title = title;
      picto.speakText = speakText;
      picto.category = category;
      picto.arasaacId = AppState.selectedArasaacId;
      picto.iconId = AppState.selectedPictoIcon;
      picto.customImage = AppState.customPictoImage;
    }
    showToast('✅ Pictograma actualizado correctamente');
  } else {
    // Crear nuevo pictograma
    const maxOrder = AppState.pictograms.reduce((max, p) => Math.max(max, p.order || 0), 0);
    const newPicto = {
      id: 'picto_' + Date.now(),
      title,
      speakText,
      category,
      arasaacId: AppState.selectedArasaacId,
      iconId: AppState.selectedPictoIcon,
      customImage: AppState.customPictoImage,
      order: maxOrder + 1
    };
    AppState.pictograms.push(newPicto);
    showToast('✨ Pictograma de ARASAAC añadido al tablero');
  }

  StorageManager.savePictograms(AppState.pictograms);
  renderPictograms();
  closeModal('modal-picto-form');
}

// ================= MODAL EXPLORADOR GLOBAL ARASAAC =================
function openArasaacExplorerModal() {
  const input = document.getElementById('arasaac-explorer-input');
  input.value = '';
  document.getElementById('arasaac-explorer-status').textContent = 'Escribe una palabra para buscar';
  document.getElementById('arasaac-explorer-results').innerHTML = '<div class="arasaac-empty-text">Escribe cualquier palabra arriba para consultar el catálogo de ARASAAC en directo</div>';
  openModal('modal-arasaac-explorer');
  setTimeout(() => input.focus(), 200);
}

async function performArasaacExplorerSearch() {
  const query = document.getElementById('arasaac-explorer-input').value.trim();
  const container = document.getElementById('arasaac-explorer-results');
  const status = document.getElementById('arasaac-explorer-status');

  if (!query) return;

  status.textContent = 'Buscando en ARASAAC...';
  container.innerHTML = '<div class="arasaac-empty-text">⏳ Conectando con ARASAAC...</div>';

  const results = await ArasaacService.search(query);

  if (!results || results.length === 0) {
    status.textContent = '0 resultados';
    container.innerHTML = `<div class="arasaac-empty-text">No se encontraron pictogramas en ARASAAC para "${query}". Visita <a href="https://beta.arasaac.org/pictograms/search" target="_blank">beta.arasaac.org</a> para explorar sinónimos.</div>`;
    return;
  }

  status.textContent = `${results.length} pictogramas encontrados en ARASAAC`;
  container.innerHTML = '';

  results.forEach(item => {
    const card = document.createElement('div');
    card.className = 'arasaac-result-card';
    card.style = 'aspect-ratio: 1/1.3; padding: 8px 6px;';
    card.innerHTML = `
      <img src="${item.imageUrl}" alt="${item.title}" loading="lazy" style="width: 80%; height: 60%; object-fit: contain;" />
      <span style="font-size: 12px; font-weight: 800; margin: 4px 0;" title="${item.title}">${item.title}</span>
      <div style="display: flex; gap: 4px; width: 100%;">
        <button class="btn-schedule-action" style="flex: 1; padding: 4px; font-size: 11px; justify-content: center; background: #0284C7; color: white; border: none;" title="Añadir al Tablero">➕ Tablero</button>
      </div>
    `;

    // Click en la tarjeta: escuchar pronunciación
    card.querySelector('img').addEventListener('click', () => {
      AudioManager.speak(item.title);
    });

    // Añadir directamente al tablero
    card.querySelector('button').addEventListener('click', (e) => {
      e.stopPropagation();
      closeModal('modal-arasaac-explorer');
      openPictoModal();
      document.getElementById('picto-input-title').value = item.title;
      document.getElementById('picto-input-speak').value = `Quiero ${item.title.toLowerCase()}`;
      AppState.selectedArasaacId = item.id;
      AppState.customPictoImage = null;
      updatePictoPreview();
      showToast(`✨ Pictograma "${item.title}" preparado para guardar`);
    });

    container.appendChild(card);
  });
}

// ================= MODAL DE PERSONALIZACIÓN DEL ALUMNO Y SU HORARIO =================
function openStudentEditModal(studentId) {
  AppState.editingStudentId = studentId;
  const student = AppState.students.find(s => s.id === studentId);
  if (!student) return;

  document.getElementById('student-edit-name').value = student.name;
  AppState.customStudentPhoto = student.customPhoto || null;
  // Clonar las tareas para edición
  AppState.editingStudentTasks = JSON.parse(JSON.stringify(student.schedule));

  renderStudentEditAvatarPreview();
  renderStudentEditTasks();

  closeModal('modal-schedule');
  openModal('modal-student-edit');
}

function renderStudentEditAvatarPreview() {
  const preview = document.getElementById('student-edit-avatar-preview');
  const student = AppState.students.find(s => s.id === AppState.editingStudentId);
  if (!student) return;

  if (AppState.customStudentPhoto) {
    preview.innerHTML = `<img src="${AppState.customStudentPhoto}" alt="Foto" style="width:100%; height:100%; border-radius: 9999px; object-fit:cover;" />`;
  } else {
    preview.innerHTML = SVG_ICONS[student.avatarId] || SVG_ICONS['avatar-1'];
  }
}

function renderStudentEditTasks() {
  const list = document.getElementById('student-edit-tasks-list');
  list.innerHTML = '';

  AppState.editingStudentTasks.forEach((task, index) => {
    const row = document.createElement('div');
    row.style = `
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 10px;
      background: #F8FAFC;
      border: 2px solid #E2E8F0;
      border-radius: 10px;
    `;

    row.innerHTML = `
      <div style="width: 44px; height: 44px; flex-shrink: 0;" class="preview-mini-picto">
        ${getIconHtml(task.iconId, null, task.arasaacId)}
      </div>
      <input type="text" class="edit-input task-time-input" value="${task.time || ''}" placeholder="09:00" style="width: 75px; font-size: 13px; padding: 6px;">
      <input type="text" class="edit-input task-title-input" value="${task.title}" placeholder="Nombre de la tarea" style="flex: 1; font-size: 14px; padding: 6px;">
      <input type="text" class="edit-input task-arasaac-input" value="${task.arasaacId || ''}" placeholder="ID ARASAAC" style="width: 95px; font-size: 12px; padding: 6px;" title="ID numérico de ARASAAC">
      <button class="btn-schedule-action btn-delete-task" style="padding: 6px 10px; color: #DC2626; border-color: #FCA5A5;" title="Eliminar tarea">✕</button>
    `;

    // Cambiar hora
    row.querySelector('.task-time-input').addEventListener('input', (e) => {
      task.time = e.target.value;
    });

    // Cambiar título
    row.querySelector('.task-title-input').addEventListener('input', (e) => {
      task.title = e.target.value;
    });

    // Cambiar ID de ARASAAC
    const arasaacInput = row.querySelector('.task-arasaac-input');
    arasaacInput.addEventListener('change', (e) => {
      const parsed = ArasaacService.parseInputForId(e.target.value);
      if (parsed) {
        task.arasaacId = parsed;
        row.querySelector('.preview-mini-picto').innerHTML = getIconHtml(task.iconId, null, task.arasaacId);
      }
    });

    // Eliminar tarea
    row.querySelector('.btn-delete-task').addEventListener('click', () => {
      AppState.editingStudentTasks.splice(index, 1);
      renderStudentEditTasks();
    });

    list.appendChild(row);
  });
}

function addNewTaskToStudentDraft() {
  AppState.editingStudentTasks.push({
    id: 'task_' + Date.now(),
    time: '10:00',
    title: 'Nueva tarea',
    arasaacId: 6624, // Trabajar
    iconId: 'trabajo',
    completed: false
  });
  renderStudentEditTasks();
}

function saveStudentEditForm() {
  const student = AppState.students.find(s => s.id === AppState.editingStudentId);
  if (!student) return;

  const newName = document.getElementById('student-edit-name').value.trim();
  if (newName) student.name = newName;
  if (AppState.customStudentPhoto) student.customPhoto = AppState.customStudentPhoto;

  student.schedule = AppState.editingStudentTasks;
  StorageManager.saveStudents(AppState.students);

  renderStudentsSidebar();
  closeModal('modal-student-edit');
  openScheduleModal(student.id);
  showToast(`✅ Alumno ${student.name} actualizado`);
}

// ================= MODALES AUXILIARES =================
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) modal.classList.add('active');
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) modal.classList.remove('active');
}

// ================= MENSAJES TOAST =================
let toastTimeout = null;
function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');

  if (toastTimeout) clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.remove('show');
  }, 2800);
}

// ================= MOTOR DE CONFETTI CELEBRACIÓN =================
let confettiCanvas, confettiCtx;
let particles = [];
let animationFrameId = null;

function initConfetti() {
  confettiCanvas = document.getElementById('confetti-canvas');
  if (!confettiCanvas) return;
  confettiCtx = confettiCanvas.getContext('2d');

  function resize() {
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize);
  resize();
}

function triggerConfetti() {
  if (!confettiCanvas || !confettiCtx) return;
  particles = [];
  const colors = ['#FF6B6B', '#4DABF7', '#51CF66', '#FCC419', '#845EC2', '#FF922B'];

  for (let i = 0; i < 90; i++) {
    particles.push({
      x: window.innerWidth * 0.5,
      y: window.innerHeight * 0.35,
      vx: (Math.random() - 0.5) * 16,
      vy: (Math.random() - 0.7) * 16,
      size: Math.random() * 8 + 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: 1,
      rotation: Math.random() * 360,
      vRot: (Math.random() - 0.5) * 10
    });
  }

  if (animationFrameId) cancelAnimationFrame(animationFrameId);
  animateConfetti();
}

function animateConfetti() {
  if (!confettiCtx) return;
  confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);

  let activeParticles = 0;
  particles.forEach(p => {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.35; // Gravedad
    p.vx *= 0.98;
    p.rotation += p.vRot;
    p.alpha -= 0.009;

    if (p.alpha > 0) {
      activeParticles++;
      confettiCtx.save();
      confettiCtx.translate(p.x, p.y);
      confettiCtx.rotate((p.rotation * Math.PI) / 180);
      confettiCtx.fillStyle = p.color;
      confettiCtx.globalAlpha = Math.max(0, p.alpha);
      confettiCtx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 1.4);
      confettiCtx.restore();
    }
  });

  if (activeParticles > 0) {
    animationFrameId = requestAnimationFrame(animateConfetti);
  } else {
    confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  }
}
