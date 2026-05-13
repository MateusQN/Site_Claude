# 🚀 Site Institucional - O que é Inteligência Artificial

Um site moderno, responsivo e totalmente interativo sobre Inteligência Artificial, desenvolvido com **HTML, CSS e JavaScript puros** (sem frameworks).

## 📋 Conteúdo

- ✅ **Navegação responsiva** com menu mobile
- ✅ **Hero section** com animações atrativas
- ✅ **Seções informativas** sobre IA
- ✅ **Cards interativos** com efeitos hover
- ✅ **Formulário de newsletter** com validação
- ✅ **Design moderno** com gradientes e sombras
- ✅ **100% responsivo** (Desktop, Tablet, Mobile)
- ✅ **Animações suaves** ao fazer scroll
- ✅ **Sem dependências externas**

## 📁 Estrutura de Arquivos

```
.
├── index.html      # Arquivo HTML principal
├── styles.css      # Estilos CSS
├── script.js       # Lógica JavaScript
└── README.md       # Este arquivo
```

## 🎯 Seções do Site

### 1. **Navegação (Navbar)**
- Logo interativo
- Menu de navegação flutuante
- Menu mobile com hamburger
- Links de navegação com efeitos hover

### 2. **Hero Section**
- Título impactante com gradiente
- Subtítulo descritivo
- Botão de call-to-action
- Animação de rede neural

### 3. **O que é Inteligência Artificial**
- 4 cards explicativos
- Ícones e descrições
- Efeitos de hover e animações

### 4. **Tipos de IA**
- IA Fraca (Narrow AI)
- IA Forte (General AI)
- IA Super (ASI)
- Cards com gradientes únicos

### 5. **Aplicações Práticas**
- 6 exemplos de uso real
- Medicina, Educação, Finanças, Transporte, Criatividade, Indústria
- Layout em grid responsivo

### 6. **Benefícios e Desafios**
- Lista de benefícios
- Lista de desafios
- Layout side-by-side em desktop

### 7. **Newsletter**
- Formulário de inscrição
- Validação de email em JavaScript
- Feedback visual ao enviar

### 8. **Contato**
- 3 formas de contato
- Email, Telefone, Endereço
- Cards interativos

### 9. **Footer**
- Links úteis
- Informações da empresa
- Copyright

## 🎨 Design System

### Cores Principais
- **Primary**: `#667eea` (Azul)
- **Secondary**: `#764ba2` (Roxo)
- **Accent**: `#f5576c` (Vermelho/Rosa)
- **Dark**: `#1a202c` (Texto escuro)
- **Light**: `#718096` (Texto claro)

### Tipografia
- **Font**: Segoe UI, Tahoma, Geneva, Verdana
- **Tamanhos**: 1rem (16px) base, escaláveis conforme o contexto

### Espaçamento
- Padding padrão: `2rem`
- Gap entre grids: `2rem`
- Margens: 0.5rem a 3rem

## 📱 Responsividade

### Breakpoints
- **Desktop**: 1200px +
- **Tablet**: 769px - 1199px
- **Mobile**: 480px - 768px
- **Mobile pequeno**: < 480px

Todos os elementos se adaptam automaticamente ao tamanho da tela.

## ⚙️ Funcionalidades JavaScript

### 1. Menu Mobile
- Toggle do menu hambúrguer
- Fechar ao clicar em um link
- Fechar ao clicar fora do menu
- Atalho com tecla ESC

### 2. Validação de Email
- Regex para validar formato de email
- Mensagens de erro e sucesso
- Feedback visual no formulário

### 3. Animações ao Scroll
- Fade-in de elementos ao entrar na viewport
- Usando Intersection Observer API
- Delay automático entre elementos

### 4. Navegação Ativa
- Destaca o link do menu conforme a seção visível
- Atualiza ao fazer scroll
- Transição suave

### 5. Scroll Suave
- Links âncora com scroll smooth
- Fallback para navegadores antigos
- Comportamento natural

## 🚀 Como Usar

### Abrir o Site
1. Abra o arquivo `index.html` no seu navegador
2. Ou hospede em um servidor web

### Editar Conteúdo
1. **HTML**: Edite `index.html` para mudar textos e estrutura
2. **CSS**: Edite `styles.css` para mudar cores e estilos
3. **JS**: Edite `script.js` para adicionar funcionalidades

### Adicionar Mais Seções
1. Crie uma nova `<section>` no HTML
2. Estile com classes CSS
3. Adicione interatividade no script.js se necessário

## 🎓 Exemplos de Customização

### Mudar a Cor Principal
No arquivo `styles.css`, encontre:
```css
:root {
    --primary-color: #667eea;
    --secondary-color: #764ba2;
    --accent-color: #f5576c;
    /* ... */
}
```

### Adicionar Novo Card
No arquivo `index.html`:
```html
<div class="card fade-in" style="--delay: 0.8s;">
    <div class="card-icon">🎯</div>
    <h3>Novo Tópico</h3>
    <p>Descrição do novo tópico aqui.</p>
</div>
```

### Modificar Animação
No arquivo `styles.css`, encontre `@keyframes` e customize:
```css
@keyframes fadeIn {
    from {
        opacity: 0;
        transform: translateY(20px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}
```

## 🔧 Tecnologias Utilizadas

- **HTML5**: Semântica e estrutura
- **CSS3**: Grid, Flexbox, Gradientes, Animações
- **JavaScript**: ES6+, Intersection Observer API
- **Responsive Design**: Mobile-first approach

## 📊 Performance

- ✅ Sem dependências externas
- ✅ Arquivo HTML: ~7KB
- ✅ Arquivo CSS: ~12KB
- ✅ Arquivo JS: ~8KB
- ✅ Tempo de carregamento: Ultra-rápido

## 🌐 Compatibilidade

- ✅ Chrome/Edge 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 📝 Notas Importantes

1. **Formulário**: O formulário de newsletter é apenas uma demo. Para produção, integre com um backend real.

2. **Dark Mode**: O código JavaScript para dark mode está comentado. Descomente se quiser adicionar essa funcionalidade.

3. **Animações**: Todas as animações são suaves e não afetam a performance.

4. **SEO**: Adicione meta tags específicas no `<head>` para melhor SEO.

5. **Analytics**: Adicione código de rastreamento (Google Analytics, etc.) no footer se necessário.

## 🎯 Próximos Passos

Para melhorar o site, você pode:

- [ ] Integrar com um backend para salvar emails da newsletter
- [ ] Adicionar mais conteúdo específico sobre IA
- [ ] Implementar dark mode funcional
- [ ] Adicionar testimoniais de clientes
- [ ] Criar página de blog
- [ ] Adicionar vídeos explicativos
- [ ] Implementar sistema de comentários

## 📞 Suporte

Se encontrar algum problema:
1. Verifique o console do navegador (F12)
2. Certifique-se de que todos os arquivos estão no mesmo diretório
3. Tente abrir em outro navegador

## 📄 Licença

Uso livre para projetos pessoais e comerciais.

---

**Desenvolvido com ❤️ para explicar Inteligência Artificial**

Aproveite! 🚀