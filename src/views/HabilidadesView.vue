<template>
  <section class="habilidades-section">
    <div class="container">
      <h2 class="page-title animate__animated animate__fadeInUp">
        Minhas <span class="highlight">Habilidades</span>
      </h2>

      <div class="skills-grid">
        <div
          v-for="(group, gIndex) in skills"
          :key="gIndex"
          class="skill-category animate__animated animate__fadeInUp"
          :style="{ animationDelay: `${gIndex * 0.15}s` }"
        >
          <h3 class="category-title">{{ group.category }}</h3>
          <div class="tags-wrap">
            <span
              v-for="(item, iIndex) in group.items"
              :key="iIndex"
              class="skill-tag animate__animated animate__fadeInUp"
              :style="{ animationDelay: `${gIndex * 0.15 + iIndex * 0.07}s` }"
            >{{ item }}</span>
          </div>
        </div>
      </div>

      <div class="stats-grid">
        <div class="stat-card animate__animated animate__fadeInUp" style="animation-delay: 0.2s">
          <div class="stat-icon">💻</div>
          <h3 class="stat-number">6</h3>
          <p class="stat-label">Projetos</p>
        </div>

        <div class="stat-card animate__animated animate__fadeInUp" style="animation-delay: 0.3s">
          <div class="stat-icon">📚</div>
          <h3 class="stat-number">43.5h</h3>
          <p class="stat-label">Curso Vue.js</p>
        </div>

        <div class="stat-card animate__animated animate__fadeInUp" style="animation-delay: 0.4s">
          <div class="stat-icon">⚡</div>
          <h3 class="stat-number">76%</h3>
          <p class="stat-label">Curso Programador BR</p>
        </div>

        <div class="stat-card animate__animated animate__fadeInUp" style="animation-delay: 0.5s">
          <div class="stat-icon">🎯</div>
          <h3 class="stat-number">100%</h3>
          <p class="stat-label">Dedicação</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import { computed } from 'vue'
import { useStore } from 'vuex'

export default {
  name: 'HabilidadesView',
  setup() {
    const store = useStore()
    const skills = computed(() => store.state.skills)

    return { skills }
  }
}
</script>

<style scoped>
.habilidades-section {
  min-height: 100vh;
  padding: 6rem 0;
  position: relative;
}

.page-title {
  text-align: center;
  font-size: 3rem;
  margin-bottom: 4rem;
  font-weight: 900;
  position: relative;
  display: inline-block;
  width: 100%;
}

.page-title::after {
  content: '';
  position: absolute;
  bottom: -10px;
  left: 50%;
  transform: translateX(-50%);
  width: 100px;
  height: 4px;
  background: linear-gradient(90deg, var(--primary), var(--secondary));
  border-radius: 2px;
}

.highlight {
  color: var(--primary);
}

/* Grid de categorias */
.skills-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 2rem;
  margin-bottom: 4rem;
}

/* Bloco de uma categoria */
.skill-category {
  padding: 1.8rem;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: transform 0.3s, box-shadow 0.3s;
}

.skill-category:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 30px rgba(255, 77, 0, 0.2);
  border-color: rgba(255, 77, 0, 0.3);
}

.dark-mode .skill-category {
  background: rgba(26, 31, 58, 0.6);
}

.light-mode .skill-category {
  background: white;
  border: 1px solid rgba(0, 0, 0, 0.08);
}

/* Título da categoria */
.category-title {
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--primary);
  margin-bottom: 1rem;
  padding-bottom: 0.6rem;
  border-bottom: 2px solid rgba(255, 77, 0, 0.25);
}

/* Tags de habilidades */
.tags-wrap {
  display: flex;
  flex-wrap: wrap;
  gap: 0.55rem;
}

.skill-tag {
  display: inline-block;
  padding: 0.4rem 1rem;
  border-radius: 50px;
  font-size: 0.9rem;
  font-weight: 600;
  background: linear-gradient(135deg, rgba(255, 77, 0, 0.15), rgba(255, 107, 53, 0.1));
  border: 1px solid rgba(255, 77, 0, 0.3);
  color: var(--text);
  transition: background 0.3s, border-color 0.3s, transform 0.2s;
}

.skill-tag:hover {
  background: linear-gradient(135deg, rgba(255, 77, 0, 0.3), rgba(255, 107, 53, 0.25));
  border-color: var(--primary);
  transform: scale(1.05);
}

.light-mode .skill-tag {
  background: linear-gradient(135deg, rgba(255, 77, 0, 0.08), rgba(255, 107, 53, 0.06));
  color: #333;
}

/* Grid de Estatísticas */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 2rem;
  margin-top: 3rem;
}

@media (max-width: 768px) {
  .stats-grid {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 480px) {
  .stats-grid {
    grid-template-columns: 1fr;
  }
}

/* Cards de Estatísticas */
.stat-card {
  text-align: center;
  padding: 2rem;
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border-radius: 16px;
  transition: all 0.3s;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.light-mode .stat-card {
  background: white;
  border: 1px solid rgba(0,0,0,0.05);
}

.dark-mode .stat-card {
  background: rgba(26, 31, 58, 0.6);
  backdrop-filter: blur(10px);
}

.stat-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 12px 40px rgba(255, 77, 0, 0.3);
  border-color: rgba(255, 77, 0, 0.3);
}

.stat-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
  display: inline-block;
  animation: float 3s ease-in-out infinite;
}

@keyframes float {
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-10px);
  }
}

.stat-number {
  font-size: 2.5rem;
  font-weight: bold;
  color: var(--primary);
  margin-bottom: 0.5rem;
}

.stat-label {
  color: var(--text-dim);
  font-size: 1rem;
}

@media (max-width: 768px) {
  .page-title {
    font-size: 2rem;
  }

  .stat-number {
    font-size: 2rem;
  }

  .stat-icon {
    font-size: 2.5rem;
  }
}
</style>
