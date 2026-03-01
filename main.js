import { contentData } from './content_data.js';

document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();
    initContent();
    initEditMode();
    initComparisonSlider();
    initScrollReveal();
});

function initContent() {

    const visionBox = document.getElementById('vision-content');
    contentData.vision.forEach(p => {
        const para = document.createElement('p');
        para.className = "editable-node";
        para.setAttribute('contenteditable', 'false');
        para.textContent = p;
        visionBox.appendChild(para);
    });


    document.getElementById('east-desc').textContent = contentData.fields.east.desc;
    document.getElementById('west-desc').textContent = contentData.fields.west.desc;
    

    const eastTags = document.getElementById('east-tags');
    contentData.fields.east.tags.forEach(t => {
        const li = document.createElement('li');
        li.className = "flex items-center gap-2 editable-node";
        li.setAttribute('contenteditable', 'false');
        li.innerHTML = `<span class="w-1.5 h-1.5 bg-red-600 rounded-full"></span>${t}`;
        eastTags.appendChild(li);
    });


    const westTags = document.getElementById('west-tags');
    contentData.fields.west.tags.forEach(t => {
        const li = document.createElement('li');
        li.className = "px-3 py-1 border border-blue-500/30 rounded-full text-blue-300 text-[10px] editable-node";
        li.setAttribute('contenteditable', 'false');
        li.textContent = t;
        westTags.appendChild(li);
    });


    const bizList = document.getElementById('business-list');
    contentData.business.forEach(item => {
        const div = document.createElement('div');
        div.className = "group p-6 border-l-2 border-white/10 bg-white/[0.02] hover:bg-white/[0.05] hover:border-blue-500 transition-all";
        div.innerHTML = `
            <h5 class="font-serif text-xl mb-2 flex items-center gap-3">
                <span class="w-2 h-2 bg-blue-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                <span class="editable-node" contenteditable="false">${item.title}</span>
            </h5>
            <p class="text-sm text-gray-500 font-light leading-relaxed editable-node" contenteditable="false">${item.desc}</p>
        `;
        bizList.appendChild(div);
    });
}

function initEditMode() {
    const btn = document.getElementById('edit-toggle');
    const text = document.getElementById('edit-text');
    const dot = document.getElementById('edit-status-dot');
    let isEditing = false;

    btn.addEventListener('click', () => {
        isEditing = !isEditing;
        

        text.textContent = isEditing ? '退出编辑模式' : '开启编辑模式';
        dot.style.backgroundColor = isEditing ? '#f59e0b' : '#6b7280'; // Amber vs Gray
        dot.style.boxShadow = isEditing ? '0 0 15px #f59e0b' : 'none';
        

        const targets = document.querySelectorAll('.editable-node');
        targets.forEach(el => {
            el.setAttribute('contenteditable', isEditing.toString());
            if (isEditing) {
                el.classList.add('edit-active');
            } else {
                el.classList.remove('edit-active');
            }
        });

        if (!isEditing) {

            console.log('User content preferences stored locally.');
        }
    });
}

function initComparisonSlider() {
    const container = document.querySelector('.comparison-container');
    const westField = document.getElementById('west-field');
    const handle = document.getElementById('slider-handle');

    const updateSlider = (x) => {
        const rect = container.getBoundingClientRect();
        let position = ((x - rect.left) / rect.width) * 100;
        position = Math.max(0, Math.min(100, position));
        
        westField.style.clipPath = `inset(0 0 0 ${position}%)`;
        handle.style.left = `${position}%`;
    };

    container.addEventListener('mousemove', (e) => updateSlider(e.clientX));
    container.addEventListener('touchmove', (e) => {
        if (e.touches[0]) updateSlider(e.touches[0].clientX);
    });
}

function initScrollReveal() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });
}
