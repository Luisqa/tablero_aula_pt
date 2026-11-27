// SPDX-License-Identifier: AGPL-3.0-or-later
// Módulo de almacenamiento local y persistencia (LocalStorage + Export/Import)

const StorageManager = {
  KEYS: {
    PICTOS: 'aula_pt_pictogramas_v2',
    STUDENTS: 'aula_pt_estudiantes_v2',
    CATEGORIES: 'aula_pt_categorias_v2',
    SETTINGS: 'aula_pt_ajustes_v2'
  },

  // Cargar pictogramas o inicializar con defecto
  loadPictograms() {
    try {
      const data = localStorage.getItem(this.KEYS.PICTOS);
      if (data) {
        return JSON.parse(data);
      }
    } catch (e) {
      console.error('Error al leer pictogramas de localStorage', e);
    }
    this.savePictograms(DEFAULT_PICTOGRAMS);
    return JSON.parse(JSON.stringify(DEFAULT_PICTOGRAMS));
  },

  savePictograms(pictos) {
    try {
      localStorage.setItem(this.KEYS.PICTOS, JSON.stringify(pictos));
    } catch (e) {
      console.error('Error al guardar pictogramas en localStorage', e);
    }
  },

  // Cargar estudiantes o inicializar con los 6 por defecto
  loadStudents() {
    try {
      const data = localStorage.getItem(this.KEYS.STUDENTS);
      if (data) {
        return JSON.parse(data);
      }
    } catch (e) {
      console.error('Error al leer alumnos de localStorage', e);
    }
    this.saveStudents(DEFAULT_STUDENTS);
    return JSON.parse(JSON.stringify(DEFAULT_STUDENTS));
  },

  saveStudents(students) {
    try {
      localStorage.setItem(this.KEYS.STUDENTS, JSON.stringify(students));
    } catch (e) {
      console.error('Error al guardar alumnos en localStorage', e);
    }
  },

  // Cargar ajustes
  loadSettings() {
    try {
      const data = localStorage.getItem(this.KEYS.SETTINGS);
      if (data) return JSON.parse(data);
    } catch (e) {
      console.error('Error al leer ajustes', e);
    }
    return {
      soundEnabled: true,
      speechEnabled: true,
      speechRate: 0.9,
      mode: 'board'
    };
  },

  saveSettings(settings) {
    try {
      localStorage.setItem(this.KEYS.SETTINGS, JSON.stringify(settings));
    } catch (e) {
      console.error('Error al guardar ajustes', e);
    }
  },

  // Exportar copia de seguridad en JSON
  exportBackup() {
    const backup = {
      version: '2.0',
      source: 'ARASAAC / Aula PT',
      author: 'Luisqa',
      licenseCode: 'AGPL-3.0-or-later',
      licenseContent: 'CC-BY-SA-4.0',
      exportDate: new Date().toISOString(),
      pictograms: this.loadPictograms(),
      students: this.loadStudents(),
      settings: this.loadSettings()
    };
    const jsonStr = JSON.stringify(backup, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Copia_Seguridad_Aula_PT_ARASAAC_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  },

  // Exportar copia de seguridad ANONIMIZADA (sin nombres ni fotos personales)
  exportAnonymousBackup() {
    const students = this.loadStudents().map((s, index) => {
      const cloned = JSON.parse(JSON.stringify(s));
      cloned.name = `Alumno ${index + 1}`;
      cloned.customPhoto = null; // Elimina fotos reales
      return cloned;
    });

    const backup = {
      version: '2.0-anonima',
      source: 'ARASAAC / Aula PT (Modo Anonimizado)',
      author: 'Luisqa',
      licenseCode: 'AGPL-3.0-or-later',
      licenseContent: 'CC-BY-SA-4.0',
      exportDate: new Date().toISOString(),
      pictograms: this.loadPictograms(),
      students: students,
      settings: this.loadSettings()
    };
    const jsonStr = JSON.stringify(backup, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Copia_Seguridad_ANONIMIZADA_Aula_PT_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  },

  // Importar copia de seguridad desde archivo JSON
  importBackup(file, onSuccess, onError) {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);
        if (data.pictograms && data.students) {
          this.savePictograms(data.pictograms);
          this.saveStudents(data.students);
          if (data.settings) this.saveSettings(data.settings);
          if (onSuccess) onSuccess(data);
        } else {
          throw new Error('El archivo no contiene un formato válido del Aula PT');
        }
      } catch (err) {
        if (onError) onError(err);
      }
    };
    reader.onerror = () => {
      if (onError) onError(new Error('No se pudo leer el archivo'));
    };
    reader.readAsText(file);
  },

  // Reiniciar a valores de fábrica
  resetToDefaults() {
    localStorage.removeItem(this.KEYS.PICTOS);
    localStorage.removeItem(this.KEYS.STUDENTS);
    localStorage.removeItem(this.KEYS.SETTINGS);
  }
};
