const message = 'Olá, Arnon! Encontrei a Traço & Peça 3D e gostaria de conversar sobre um projeto.';
document.querySelectorAll('[data-wa]').forEach(link => link.href = `https://wa.me/5575992224009?text=${encodeURIComponent(message)}`);
