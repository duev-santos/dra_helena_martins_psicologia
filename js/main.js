// Carregar foto do dispositivo de forma independente para Home ou Sobre Mim via FileReader
function triggerDoctorPhotoUpload(target) {
    const inputId = target === 'about' ? 'about-photo-input' : 'hero-photo-input';
    const input = document.getElementById(inputId);
    if (input) input.click();
}

function handleDoctorPhotoChange(event, target) {
    const file = event.target.files && event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(e) {
        const dataUrl = e.target.result;
        if (target === 'about') {
            const aboutImg = document.getElementById('about-doctor-img');
            if (aboutImg) aboutImg.src = dataUrl;
        } else {
            const heroImg = document.getElementById('hero-doctor-img');
            if (heroImg) heroImg.src = dataUrl;
        }
    };
    reader.readAsDataURL(file);
}

// Expandir/Recolher itens da lista editorial na Home
function toggleHomeSpec(id, btn) {
    const el = document.getElementById(id);
    if (!el) return;
    const isHidden = el.classList.contains('hidden');
    if (isHidden) {
        el.classList.remove('hidden');
        btn.textContent = 'Fechar';
    } else {
        el.classList.add('hidden');
        btn.textContent = 'Explorar tema';
    }
}

// Dados das Perguntas Frequentes (FAQ)
const faqData = [
    {
        q: "Como saber se preciso de terapia neste momento?",
        a: "Você não precisa estar em uma crise extrema para iniciar a psicoterapia. Se você sente sobrecarga emocional, dificuldade para lidar com ansiedade, conflitos nos relacionamentos ou simplesmente deseja se conhecer melhor, a terapia já é um espaço valioso."
    },
    {
        q: "O atendimento online funciona tão bem quanto o presencial?",
        a: "Sim. Diversas pesquisas científicas comprovam que a psicoterapia online tem a mesma eficácia da presencial. Utilizamos plataformas seguras com criptografia, e você só precisa de um ambiente reservado e conexão estável."
    },
    {
        q: "Qual é a duração e frequência das sessões?",
        a: "Cada sessão tem duração de 50 minutos e ocorre, via de regra, uma vez por semana, em dia e horário reservados exclusivamente para você."
    },
    {
        q: "Como funcionam os valores e o reembolso pelo plano de saúde?",
        a: "De acordo com o Código de Ética do Psicólogo, os valores são informados diretamente no primeiro contato. Os atendimentos são particulares e emito nota fiscal para que você possa solicitar reembolso junto ao seu convênio."
    },
    {
        q: "Tudo o que eu disser na sessão é sigiloso?",
        a: "Sim, absolutamente. O sigilo profissional é um dever ético fundamental da Psicologia, garantindo que você tenha total segurança e liberdade para falar sobre qualquer assunto."
    }
];

// Dados dos Artigos do Blog
const blogPosts = [
    {
        id: 1,
        category: "Limites & Autocuidado",
        title: "A culpa de dizer 'não': por que colocar limites parece tão difícil?",
        readTime: "4 min de leitura",
        excerpt: "Muitas vezes aprendemos que ser acolhedora significa estar sempre disponível. Mas onde fica o espaço para as suas próprias necessidades?",
        image: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=800&q=80",
        content: [
            "Para muitas mulheres, dizer 'não' vem acompanhado de um imediato sentimento de culpa — como se estivéssemos falhando com alguém ou sendo egoístas.",
            "Na prática clínica, observamos que a dificuldade em estabelecer limites costuma nascer da necessidade de pertencimento e do medo da rejeição. No entanto, quando dizemos 'sim' para tudo o que nos adoece, estamos dizendo 'não' para a nossa própria saúde mental.",
            "Estabelecer limites saudáveis não é erguer muros para afastar as pessoas, mas construir portas com clareza: comunicar até onde você consegue ir com respeito e autenticidade."
        ]
    },
    {
        id: 2,
        category: "Ansiedade & Rotina",
        title: "O cansaço invisível de estar sempre em estado de alerta",
        readTime: "5 min de leitura",
        excerpt: "Mesmo nos momentos de descanso, sua mente continua revisando tarefas e antecipando problemas? Entenda como funciona a hipervigilância.",
        image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=80",
        content: [
            "Existe um tipo de exaustão que não passa apenas com uma boa noite de sono: é o cansaço mental de quem vive antecipando cenários e tentando controlar todas as variáveis ao redor.",
            "Na Terapia Cognitivo-Comportamental, compreendemos que a ansiedade crônica mantém o sistema nervoso ativado como se houvesse um perigo iminente o tempo todo.",
            "Aprender a desacelerar envolve reconhecer esses sinais no corpo, questionar pensamentos catastróficos e permitir-se experimentar pequenas pausas reais ao longo do dia."
        ]
    },
    {
        id: 3,
        category: "Identidade & Saúde Mental",
        title: "O peso de precisar ser 'forte o tempo inteiro'",
        readTime: "4 min de leitura",
        excerpt: "O arquétipo da mulher forte pode parecer um elogio, mas muitas vezes silencia vulnerabilidades legítimas e o direito ao cuidado.",
        image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=800&q=80",
        content: [
            "Ser reconhecida como alguém resiliente e resolutiva traz orgulho, mas também pode aprisionar. Quando todos esperam que você dê conta de tudo, quem cuida de você quando as forças diminuem?",
            "Especialmente para mulheres negras, a exigência histórica de força inabalável muitas vezes impede o pedido de ajuda e atrasa o cuidado emocional.",
            "A terapia oferece justamente esse contraponto: um lugar onde você não precisa sustentar nenhuma armadura e onde sua vulnerabilidade é acolhida com respeito."
        ]
    }
];

// Renderizar FAQs
function renderFAQs() {
    const containers = ['home-faq-container', 'full-faq-container'];
    containers.forEach(containerId => {
        const el = document.getElementById(containerId);
        if (!el) return;
        el.innerHTML = faqData.map((item, idx) => `
            <div class="bg-cream rounded-2xl border border-espresso/15 overflow-hidden">
                <button onclick="toggleAccordion('${containerId}-${idx}')" class="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-medium text-sm sm:text-base text-espresso hover:bg-sand/40 transition-colors">
                    <span>${item.q}</span>
                    <span id="icon-${containerId}-${idx}" class="text-lg transition-transform duration-200">+</span>
                </button>
                <div id="content-${containerId}-${idx}" class="hidden px-6 pb-5 text-sm text-espressoLight leading-relaxed border-t border-espresso/5 pt-3">
                    ${item.a}
                </div>
            </div>
        `).join('');
    });
}

function toggleAccordion(id) {
    const content = document.getElementById(`content-${id}`);
    const icon = document.getElementById(`icon-${id}`);
    const isHidden = content.classList.contains('hidden');
    if (isHidden) {
        content.classList.remove('hidden');
        icon.textContent = '−';
    } else {
        content.classList.add('hidden');
        icon.textContent = '+';
    }
}

// Renderizar Grade do Blog
function renderBlog() {
    const grid = document.getElementById('blog-grid');
    if (!grid) return;
    grid.innerHTML = blogPosts.map(post => `
        <article class="bg-white/80 rounded-3xl overflow-hidden border border-espresso/10 shadow-sm flex flex-col justify-between hover:shadow-md transition-all group">
            <div>
                <div class="aspect-[16/10] overflow-hidden bg-sand">
                    <img src="${post.image}" alt="${post.title}" onerror="this.onerror=null; this.src='https://placehold.co/600x380/EFECE6/2D2622?text=Reflex%C3%B5es';" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
                </div>
                <div class="p-6 space-y-3">
                    <div class="flex items-center justify-between text-xs text-espressoLight">
                        <span class="font-semibold uppercase tracking-wider">${post.category}</span>
                        <span>${post.readTime}</span>
                    </div>
                    <h2 class="font-serif text-2xl text-espresso leading-snug group-hover:text-espressoLight transition-colors">
                        ${post.title}
                    </h2>
                    <p class="text-sm text-espressoLight leading-relaxed">
                        ${post.excerpt}
                    </p>
                </div>
            </div>
            <div class="px-6 pb-6 pt-2">
                <button onclick="openArticle(${post.id})" class="text-xs font-semibold uppercase tracking-wider text-espresso underline underline-offset-4 hover:text-espressoLight">
                    Ler reflexão completa →
                </button>
            </div>
        </article>
    `).join('');
}

// Navegação SPA entre páginas
function navigateTo(viewName) {
    document.querySelectorAll('.page-view').forEach(el => {
        el.classList.add('hidden');
    });

    const target = document.getElementById(`view-${viewName}`);
    if (target) {
        target.classList.remove('hidden');
    }

    document.querySelectorAll('.nav-btn').forEach(btn => {
        if (btn.dataset.nav === viewName) {
            btn.classList.add('nav-link-active');
        } else {
            btn.classList.remove('nav-link-active');
        }
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Navegar diretamente para detalhe de especialidade
function openSpecialtyDetail(specKey) {
    navigateTo('especialidades');
    setTimeout(() => {
        const el = document.getElementById(`spec-${specKey}`);
        if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'center' });
            el.classList.add('ring-2', 'ring-sereneDark');
            setTimeout(() => el.classList.remove('ring-2', 'ring-sereneDark'), 1800);
        }
    }, 100);
}

// Menu Mobile
function toggleMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    menu.classList.toggle('hidden');
}

// Modal de Agendamento
function openBookingModal() {
    const modal = document.getElementById('booking-modal');
    document.getElementById('booking-form').classList.remove('hidden');
    document.getElementById('booking-success').classList.add('hidden');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function closeBookingModal() {
    const modal = document.getElementById('booking-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

// Troque pelo número da profissional: 55 + DDD + número, só dígitos
const WHATSAPP_NUMERO = '55DDDNUMERO';

function handleBookingSubmit(event) {
    event.preventDefault();
    const form = event.target;
    // texto visível da opção escolhida (ex.: "Sexta-feira")
    const escolhido = select => select.options[select.selectedIndex].text;
    const periodos = { manha: 'Manhã', tarde: 'Tarde', noite: 'Noite' };

    const linhas = [
        'Olá! Gostaria de agendar uma primeira sessão.',
        `Nome: ${form.elements.nome.value.trim()}`,
        `Telefone: ${form.elements.telefone.value.trim()}`,
        `Modalidade: ${escolhido(form.elements.modalidade)}`,
        `Dia preferido: ${escolhido(form.elements.dia)}`,
        `Turno: ${periodos[form.elements.periodo.value]}`
    ];
    const mensagem = form.elements.mensagem.value.trim();
    if (mensagem) linhas.push(`Mensagem: ${mensagem}`);

    // encodeURIComponent protege acentos, quebras de linha e símbolos na URL
    const url = `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(linhas.join('\n'))}`;
    document.getElementById('whatsapp-link').href = url;
    window.open(url, '_blank', 'noopener');

    form.classList.add('hidden');
    document.getElementById('booking-success').classList.remove('hidden');
    form.reset();
}

// Modal de Leitura de Artigo
function openArticle(id) {
    const post = blogPosts.find(p => p.id === id);
    if (!post) return;

    document.getElementById('modal-article-category').textContent = post.category;
    document.getElementById('modal-article-title').textContent = post.title;
    document.getElementById('modal-article-meta').textContent = `Por Dra. Helena Martins • ${post.readTime}`;
    document.getElementById('modal-article-body').innerHTML = post.content.map(p => `<p>${p}</p>`).join('');

    const modal = document.getElementById('article-modal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function closeArticleModal() {
    const modal = document.getElementById('article-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

// Fechar modais ao clicar fora do card
window.addEventListener('click', (e) => {
    const bookingModal = document.getElementById('booking-modal');
    const articleModal = document.getElementById('article-modal');
    if (e.target === bookingModal) closeBookingModal();
    if (e.target === articleModal) closeArticleModal();
});

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
    renderFAQs();
    renderBlog();
});
