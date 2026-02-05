import { createStore } from 'vuex'

export default createStore({
state: {

    //aqui vao ser os temas 
    darkMode: true,

    //aqui serao os projetos
    projects:[{
                id: 1,
                title: 'Portfólio Interativo Vue.js (Bruno Feliciano)',
                description: 'Portfólio pessoal desenvolvido com Vue 3, Vuex para gerenciamento de estado, Vue Router para navegação SPA e Animate.css. Implementa tema dark/light, filtros dinâmicos e animações fluidas.',
                tech: ['Vue.js 3', 'Vuex', 'Vue Router', 'JavaScript', 'HTML5', 'CSS3', 'Animate.css'],
                icon: '💻',
                github: 'https://github.com/BrunoDev111/Portifolio-Bruno-',
                demo: 'https://brunofeliciano-portifolio.netlify.app/',
                featured: true // Projeto em destaque
                },
            {
                id:2,
                title:'Baudelare',
                description: 'E-commerce de bolsas femininas com design elegante e minimalista.Catálogo de produtos com detalhes e preços.',
                tech:['HTML5', 'CSS3', 'JavaScript', 'Design Responsivo'],
                icon:'👜',
                github:'https://github.com/seu-usuario/baudelare',
                demo:'https://baudelare.com/'
            },{
                id:3,
                title:'Fashionni',
                description: 'Landing page de moda com coleções sazonais. Interface moderna e atrativa para e-commerce de moda.',
                tech:['HTML5', 'CSS3', 'JavaScript',],
                icon:'👗',
                github:'https://github.com/seu-usuario/fashionni',
                demo:'https://fashionni.netlify.app/'
            },{
                id: 4,
                title: 'Rodizio Organistas',
                description: 'Sistema de organização de rodízio de organistas para igreja. Calendário interativo com agenda de julho a dezembro 2025.',
                tech: ['HTML5', 'CSS3', 'JavaScript'],
                icon: '🎹',
                github: 'https://github.com/seu-usuario/organistas',
                demo: 'https://organistas-guarani.netlify.app/'
            },
            {
                id: 5,
                title: 'Portfólio Interativo Vue.js (Rafael Rezende)',
                description: 'Portfólio profissional desenvolvido com Vue 3, Vue Router e Animate.css. Apresenta experiência como Consultor SAP Basis, certificações técnicas e competências em infraestrutura SAP. Interface moderna com navegação fluida e animações suaves.',
                tech: ['Vue.js 3', 'Vuex', 'Vue Router', 'JavaScript', 'HTML5', 'CSS3', 'Animate.css'],
                icon: '💻',
                github: 'https://github.com/BrunoDev111/Rafeal-Portifolio',
                demo: 'https://rafaelrezende-portifolio.netlify.app/',
                featured: true // Projeto em destaque
                },
            {
                id: 6,
                title: 'Sistema de Gestão para Restaurante',
                description: 'Sistema completo de pedidos com gestão de cardápio e controle de mesas. Módulo de estoque, fornecedores e relatórios de vendas com controle financeiro.',
                tech: ['Vue.js', 'TypeScript', 'Node.js', 'Express.js', 'MySQL'],
                icon: '🍽️',
                github: '',
                demo: '',
                inProgress: true
            },
        ],
    skills:[
                { category: 'Front-end', items: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'Vue.js (v2/v3)', 'Vuex', 'Bootstrap 5', 'jQuery'] },
                { category: 'Back-end', items: ['Node.js', 'Express.js', 'Python', 'Java'] },
                { category: 'Banco de Dados', items: ['MySQL', 'MongoDB', 'Firebase'] },
                { category: 'Ferramentas & Outros', items: ['Git/GitHub', 'SAP BASIS', 'Sistemas PDV'] }
            ],
            currentFilter: 'Todos',
            searchQuery: ''
    },
getters: {
    //tema do site
    isDarkMode: state => state.darkMode,

    //projetos filtrados
    fiteredPorjects: state =>{
        let filtered = state.projects

    //filtro por busca
    if(state.searchQuery){
        filtered = filtered.filter(project =>
            project.title.toLowerCase().includes(state.searchQuery.toLowerCase()) || 
            project.description.toLowerCase().includes(state.searchQuery.toLowerCase())
        )}

    //filtro por tecnologia    
    if(state.currentFilter !== 'Todos'){
        filtered = filtered.filter(project =>
            project.tech.some(tech =>
                tech.toLowerCase().includes(state.currentFilter.toLowerCase())
            )
        )
    }
        return filtered 
    },

     // tecnologias únicas para filtros
    uniqueTechs: state =>{
        const techs = new Set()
        state.projects.forEach(project =>{
            project.tech.forEach(tech => techs.add(tech))
        })
        return['Todos', ...Array.from(techs)]
    }
},

mutations:{

    //toggle tema    
    TOGGLE_THEME(state){
        state.darkMode = !state.darkMode
        localStorage.setItem('darkMode', state.darkMode)
    },

    //inicializar o  tema do localstorage
    INIT_THEME(state){
        const savedTheme = localStorage.getItem('darkMode')
        if(savedTheme !== null){
            state.darkMode = savedTheme === 'true'
        }
    },
    // atualizar filtro de projetos
    SET_FILTER(state, filter) {
      state.currentFilter = filter
    },
    // atualizar busca
    SET_SEARCH(state, query) {
      state.searchQuery = query
    },
    // limpar filtros
    CLEAR_FILTERS(state) {
      state.currentFilter = 'Todos'
      state.searchQuery = ''
    }
},
actions: {
    // Toggle tema com animação
    toggleTheme({ commit }) {
      commit('TOGGLE_THEME')
      document.body.classList.toggle('dark-mode')
      document.body.classList.toggle('light-mode')
    },
    
    // Inicializar app
    initApp({ commit, state }) {
      commit('INIT_THEME')
      // Aplicar tema no body
      if (state.darkMode) {
        document.body.classList.add('dark-mode')
        document.body.classList.remove('light-mode')
      } else {
        document.body.classList.add('light-mode')
        document.body.classList.remove('dark-mode')
      }
    },
    
    // Atualizar filtro
    updateFilter({ commit }, filter) {
      commit('SET_FILTER', filter)
    },
    
    // Atualizar busca
    updateSearch({ commit }, query) {
      commit('SET_SEARCH', query)
    },
    
    // Limpar todos os filtros
    clearAllFilters({ commit }) {
      commit('CLEAR_FILTERS')
    }
  }
})